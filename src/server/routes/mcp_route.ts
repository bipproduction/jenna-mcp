// src/routes/mcp_route.ts
import { Elysia, t } from "elysia";

const MCPRoute = new Elysia({ prefix: "/mcp" })
  .post("/", async ({ body, set }) => {
    const { id = "123", method = "getTools" } = body;

    // Header wajib untuk MCP
    set.status = 200;
    set.headers["Content-Type"] = "application/json";
    set.headers["Transfer-Encoding"] = "chunked";
    set.headers["Connection"] = "keep-alive";

    // ✔ Streaming response (langsung kirim chunk pertama)
    const encoder = new TextEncoder();

    const stream = new ReadableStream({
      start(controller) {
        if (method === "getTools") {
          const firstChunk = JSON.stringify({
            jsonrpc: "2.0",
            id: id || "123",
            result: {
              data: [
                {
                  name: "Calculator",
                  value: "Calculator",
                  description: "Calculate math expression",
                  inputSchema: {
                    type: "object",
                    properties: { input: { type: "string" } },
                    required: ["input"],
                    additionalProperties: true
                  }
                }
              ]
            }
          });

          controller.enqueue(encoder.encode(firstChunk + "\n"));
          controller.close(); // jika tidak mau streaming penuh, tutup
        } else {
          controller.enqueue(encoder.encode(JSON.stringify({
            jsonrpc: "2.0",
            id: id || "123",
            error: { code: -32601, message: "Method not found" }
          })));
          controller.close();
        }
      }
    });

    return stream;
  },{
    body: t.Any()
  });

export default MCPRoute;