import { Elysia } from "elysia";

export const MCPRoute = new Elysia({
  prefix: "/mcp",
  tags: ["mcp"],
})
  // ✅ GET /mcp → Harus balikan format MCP metadata + tools (tanpa stream)
  .get("/", ({ set }) => {
    set.headers["Content-Type"] = "application/json; charset=utf-8";

    return {
      protocol: "2024-11-05",
      capabilities: {
        "tools/list": true,
        "tools/call": true,
      },
      tools: [
        {
          name: "sayHello",
          description: "Greets a user and returns a message",
          inputSchema: {
            type: "object",
            properties: {
              name: { type: "string", description: "Name of the person" },
            },
            required: ["name"],
          },
        },
      ],
    };
  })

  // ✅ GET /mcp/tools/list → Untuk eksplisit list tool
  .get("/tools/list", ({ set }) => {
    set.headers["Content-Type"] = "application/json; charset=utf-8";
    return {
      tools: [
        {
          name: "sayHello",
          description: "Greets a user",
          inputSchema: {
            type: "object",
            properties: {
              name: { type: "string" },
            },
            required: ["name"],
          },
        },
      ],
    };
  })

  // ✅ GET /mcp/tools/call?name=sayHello&name=Malik → streaming output
  .get("/tools/call", ({ set, query }) => {
    const toolName = query.name ?? "";
    const user = query.user ?? "User";

    set.headers["Content-Type"] = "application/json; charset=utf-8";
    set.headers["Cache-Control"] = "no-cache";
    set.headers["Connection"] = "keep-alive";
    set.headers["Transfer-Encoding"] = "chunked";

    const stream = new ReadableStream({
      async start(controller) {
        controller.enqueue(":\n\n"); // Heartbeat

        if (toolName === "sayHello") {
          controller.enqueue(JSON.stringify({ status: "processing" }) + "\n");
          await Bun.sleep(500);
          controller.enqueue(
            JSON.stringify({ result: `Hello ${user}! 👋` }) + "\n"
          );
          controller.close();
        } else {
          controller.enqueue(
            JSON.stringify({ error: `Unknown tool: ${toolName}` }) + "\n"
          );
          controller.close();
        }
      },
    });

    return new Response(stream);
  });

export default MCPRoute;
