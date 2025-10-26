import { Elysia } from "elysia";

export const MCPRoute = new Elysia()
  // handshake awal (optional)
  .get("/mcp", ({ set }) => {
    set.headers["Content-Type"] = "application/json; charset=utf-8";
    return {
      jsonrpc: "2.0",
      id: null,
      result: {
        protocol: "2024-11-05",
        capabilities: {
          "tools/list": true,
          "tools/call": true,
        },
        status: "MCP Server Ready",
      },
    };
  })

  // endpoint MCP streaming
  .get("/mcp/:sessionId", async ({ set }) => {
    set.headers["Content-Type"] = "text/event-stream; charset=utf-8";
    set.headers["Cache-Control"] = "no-cache";
    set.headers["Connection"] = "keep-alive";

    const encoder = new TextEncoder();

    const send = (obj: any) => encoder.encode(`data: ${JSON.stringify(obj)}\n\n`);

    const stream = new ReadableStream({
      start(controller) {
        // kirim pesan awal
        controller.enqueue(
          send({
            jsonrpc: "2.0",
            id: null,
            result: {
              protocol: "2024-11-05",
              capabilities: {
                "tools/list": true,
                "tools/call": true,
              },
              status: "MCP Server Ready",
            },
          })
        );
      },
    });

    return stream;
  })

  // handler untuk JSONRPC POST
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
          result: {
            message: "Berhasil menerima pengajuan KTP",
            data: args,
          },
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
