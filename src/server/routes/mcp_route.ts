import { Elysia } from "elysia";

export const MCPRoute = new Elysia()
  .get("/mcp/:sessionId", ({ set, params }) => {
    set.headers["Content-Type"] = "text/event-stream; charset=utf-8";
    set.headers["Cache-Control"] = "no-cache";
    set.headers["Connection"] = "keep-alive";

    const encoder = new TextEncoder();

    const stream = new ReadableStream({
      start(controller) {
        const send = (obj: any) => {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(obj)}\n\n`));
        };

        // Kirim pesan pembuka
        send({
          jsonrpc: "2.0",
          id: null,
          result: {
            protocol: "2024-11-05",
            capabilities: {
              "tools/list": true,
              "tools/call": true,
            },
            status: `MCP Stream aktif untuk session ${params.sessionId}`,
          },
        });

        // Keep connection alive
        const interval = setInterval(() => {
          send({ ping: Date.now() });
        }, 15000);

        // Simpan handle agar bisa dibersihkan nanti
        (controller as any)._interval = interval;
      },

      cancel() {
        // Ketika stream dibatalkan oleh client
        console.log("🔌 Stream closed by client");
        // Bersihkan interval
        clearInterval((this as any)._interval);
      },
    });

    return stream;
  });
