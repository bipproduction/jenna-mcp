import { Elysia } from "elysia";

const MCPRoute = new Elysia({
  prefix: "/mcp",
  tags: ["mcp"],
})
  // ✅ n8n Fetch Tools → HARUS format { data: [...] }
  .get("/", ({ set }) => {
    set.headers["Content-Type"] = "application/json; charset=utf-8";
    return {
      data: [
        {
          name: "sayHello",
          value: "sayHello",
          description: "Greets a user",
          inputSchema: {
            type: "object",
            properties: {
              name: { type: "string", description: "Your name" },
            },
            required: ["name"],
            additionalProperties: false,
          },
        },
      ],
    };
  })

  // ✅ Tools Execution (Streaming / JSON-RPC Optional)
  .get("/call", ({ set, query }) => {
    const method = query.method;
    const name = query.name || "User";

    set.headers["Content-Type"] = "application/json; charset=utf-8";
    set.headers["Cache-Control"] = "no-cache";
    set.headers["Connection"] = "keep-alive";
    set.headers["Transfer-Encoding"] = "chunked";

    const stream = new ReadableStream({
      async start(controller) {
        controller.enqueue(":\n\n"); // Heartbeat

        if (method === "sayHello") {
          controller.enqueue(JSON.stringify({ status: "processing" }) + "\n");
          await Bun.sleep(500);

          controller.enqueue(
            JSON.stringify({ result: `Hello ${name}` }) + "\n"
          );
          controller.close();
          return;
        }

        controller.enqueue(
          JSON.stringify({ error: `Method ${method} not found` }) + "\n"
        );
        controller.close();
      },
    });

    return new Response(stream);
  });

export default MCPRoute;
