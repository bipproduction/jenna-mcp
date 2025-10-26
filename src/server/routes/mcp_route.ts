import { Elysia } from "elysia";

const MCPRoute = new Elysia()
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
                            description: "untuk melakukan pengajuan pembuatan ktp",
                            inputSchema: {
                                type: "object",
                                properties: {
                                    JSON: { type: "object" },
                                },
                                required: ["JSON"],
                                additionalProperties: true,
                            },
                        },
                        // ... tambahkan tool lain
                    ],
                },
            };
        }

        if (method === "tools/call") {
            // contoh sederhana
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
    })

export default MCPRoute;