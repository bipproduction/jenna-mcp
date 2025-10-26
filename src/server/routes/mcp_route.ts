import { Elysia } from "elysia";

export const MCPRoute = new Elysia()
  .get("/mcp/:sessionId", ({ params }) => {
    const encoder = new TextEncoder();

    let interval: Timer | null = null;

    const stream = new ReadableStream({
      start(controller) {
        // kirim event awal (flush langsung)
        const init = {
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

        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify(init)}\n\n`)
        );

        // SSE heartbeat
        interval = setInterval(() => {
          controller.enqueue(encoder.encode(`: ping ${Date.now()}\n\n`));
        }, 10000);
      },
      cancel() {
        if (interval) clearInterval(interval);
        console.log(`[SSE] koneksi session ${params.sessionId} ditutup`);
      },
    });

    // gunakan Response manual agar Bun flush data pertama
    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
        "Access-Control-Allow-Origin": "*",
      },
    });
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
              description:
                "untuk melakukan pengajuan pembuatan ktp\nmembutuhkan :\n- jenis\n- name\n- deskripsi",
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
