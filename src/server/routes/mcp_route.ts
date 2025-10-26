import { Elysia } from "elysia";

export const MCPRoute = new Elysia()
  .get("/mcp/:sessionId", async ({ params, set }) => {
    set.headers["Content-Type"] = "text/event-stream; charset=utf-8";
    set.headers["Cache-Control"] = "no-cache";
    set.headers["Connection"] = "keep-alive";
    set.headers["Access-Control-Allow-Origin"] = "*";

    const encoder = new TextEncoder();

    const stream = new ReadableStream({
      start(controller) {
        // kirim pesan handshake awal
        const initial = {
          jsonrpc: "2.0",
          id: null,
          result: {
            protocol: "2024-11-05",
            capabilities: {
              "tools/list": true,
              "tools/call": true,
            },
            status: `MCP session ${params.sessionId} aktif`,
          },
        };

        controller.enqueue(encoder.encode(`data: ${JSON.stringify(initial)}\n\n`));

        // jaga stream tetap hidup setiap 10 detik
        const interval = setInterval(() => {
          controller.enqueue(encoder.encode(`: ping\n\n`)); // komentar SSE
        }, 10000);

        // ketika stream ditutup
        controller.enqueue(encoder.encode(`: stream ready\n\n`));
      },
    });

    return stream;
  })

  .post("/mcp", async ({ body, set }) => {
    set.headers["Content-Type"] = "application/json; charset=utf-8";
    const { id, method, params } = body as any;

    if (method === "tools/list") {
      return {
        jsonrpc: "2.0",
        id,
        result: {
          tools: [
            {
              name: "pengajuan-pembuatan-ktp",
              description: "untuk melakukan pengajuan pembuatan ktp\nmembutuhkan :\n- jenis\n- name\n- deskripsi",
              inputSchema: {
                type: "object",
                properties: {
                  JSON: { type: "object" },
                },
                required: ["JSON"],
                additionalProperties: true,
                $schema: "http://json-schema.org/draft-07/schema#",
              },
            },
            {
              name: "pengetahuan_malik_kurosaki",
              description: "penjelasan tentang malik kurosaki",
              inputSchema: {
                type: "object",
                properties: {
                  input: { type: "string" },
                },
                additionalProperties: true,
                $schema: "http://json-schema.org/draft-07/schema#",
              },
            },
          ],
        },
      };
    }

    if (method === "tools/call") {
      const { tool, arguments: args } = params;
      if (tool === "pengajuan-pembuatan-ktp") {
        return {
          jsonrpc: "2.0",
          id,
          result: { message: "Berhasil menerima pengajuan KTP", data: args },
        };
      }
    }

    return {
      jsonrpc: "2.0",
      id,
      error: {
        code: -32601,
        message: `Method ${method} tidak dikenali`,
      },
    };
  });
