// src/routes/mcp_route.ts
import { Elysia, t } from "elysia";

export const MCPRoute = new Elysia({
  prefix: "/mcp",
})
  .get("/", ({ set, query }) => {
    const id = query.id ?? 1;
    const method = query.method as string;
    const params = query;

    // Header untuk SSE / Streaming agar diterima oleh n8n
    set.headers["Content-Type"] = "application/json; charset=utf-8";
    set.headers["Cache-Control"] = "no-cache, no-transform";
    set.headers["Connection"] = "keep-alive";
    set.headers["Transfer-Encoding"] = "chunked";
    set.headers["X-Accel-Buffering"] = "no"; // Matikan buffering (nginx/cloudflare)

    const stream = new ReadableStream({
      async start(controller) {
        // ✅ Heartbeat agar tidak time-out di Cloudflare / n8n
        controller.enqueue(":\n\n");

        // 1. Handshake MCP Version
        if (method === "mcp/version") {
          controller.enqueue(
            JSON.stringify({
              jsonrpc: "2.0",
              id,
              result: {
                protocol: "2024-11-05",
                capabilities: {
                  "tools/list": true,
                  "tools/call": true,
                },
              },
            }) + "\n"
          );
          return; // ❗ biarkan stream tetap terbuka
        }

        // 2. tools/list → Informasi tools ke n8n
        if (method === "tools/list") {
          controller.enqueue(
            JSON.stringify({
              jsonrpc: "2.0",
              id,
              result: [
                {
                  name: "sayHello",
                  description: "Greets a user",
                  inputSchema: {
                    type: "object",
                    properties: {
                      name: { type: "string", description: "Your name" },
                    },
                    required: ["name"],
                  },
                },
              ],
            }) + "\n"
          );
          return;
        }

        // 3. tools/sayHello → kirim progres lalu hasil
        if (method === "tools/sayHello") {
          controller.enqueue(
            JSON.stringify({
              jsonrpc: "2.0",
              id,
              result: { status: "Processing..." },
            }) + "\n"
          );
          await Bun.sleep(500);

          controller.enqueue(
            JSON.stringify({
              jsonrpc: "2.0",
              id,
              result: { message: `Hello ${params?.name || "User"}` },
            }) + "\n"
          );
          return;
        }

        // 4. Unknown method
        controller.enqueue(
          JSON.stringify({
            jsonrpc: "2.0",
            id,
            error: {
              code: -32601,
              message: `Method "${method}" not found`,
            },
          }) + "\n"
        );
      },
      cancel() {
        console.log("🔴 Stream closed by client");
      },
    });

    return new Response(stream);
  })
  // Optional: juga izinkan MCP pakai POST request JSON-RPC
  .post("/", async ({ body, set }) => {
    const { id, method, params } = body as any;

    set.headers["Content-Type"] = "application/json; charset=utf-8";
    set.headers["Connection"] = "keep-alive";
    set.headers["Transfer-Encoding"] = "chunked";
    set.headers["X-Accel-Buffering"] = "no";

    const stream = new ReadableStream({
      async start(controller) {
        controller.enqueue(":\n\n");

        if (method === "mcp/version") {
          controller.enqueue(
            JSON.stringify({
              jsonrpc: "2.0",
              id,
              result: {
                protocol: "2024-11-05",
                capabilities: {
                  "tools/list": true,
                  "tools/call": true,
                },
              },
            }) + "\n"
          );
          return;
        }

        if (method === "tools/list") {
          controller.enqueue(
            JSON.stringify({
              jsonrpc: "2.0",
              id,
              result: [
                {
                  name: "sayHello",
                  description: "Greets a user",
                  inputSchema: {
                    type: "object",
                    properties: {
                      name: { type: "string" },
                    },
                  },
                },
              ],
            }) + "\n"
          );
          return;
        }

        if (method === "tools/sayHello") {
          controller.enqueue(
            JSON.stringify({
              jsonrpc: "2.0",
              id,
              result: { status: "Processing..." },
            }) + "\n"
          );
          await Bun.sleep(500);

          controller.enqueue(
            JSON.stringify({
              jsonrpc: "2.0",
              id,
              result: { message: `Hello ${params?.name || ""}` },
            }) + "\n"
          );
          return;
        }
      },
    });

    return new Response(stream);
  }, {
    body: t.Object({
      jsonrpc: t.Optional(t.String()),
      method: t.String(),
      params: t.Optional(t.Record(t.String(), t.Any())),
      id: t.Optional(t.Union([t.String(), t.Number()])),
    }),
  });

export default MCPRoute;
