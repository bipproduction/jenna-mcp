import { Elysia, t } from "elysia";

export const MCPRoute = new Elysia({
    prefix: "/mcp-server",
    tags: ["mcp-server"],
})

    // ✅ 1. GET untuk handshake n8n - Mengembalikan protocol info
    .get("/mcp", ({ set }) => {
        set.headers["Content-Type"] = "application/json";
        return {
            jsonrpc: "2.0",
            result: {
                protocolVersion: "2024-11-05",
                capabilities: {
                    tools: {},
                    resources: {}
                },
                serverInfo: {
                    name: "tentang-darmasaba-mcp",
                    version: "1.0.0"
                }
            }
        };
    })

    // ✅ 2. POST untuk komunikasi JSON-RPC (non-streaming untuk kompatibilitas)
    .post("/mcp", async ({ body, set }) => {
        const { id, method, params } = body as any;

        set.headers["Content-Type"] = "application/json";

        // Initialize response
        if (method === "initialize") {
            return {
                jsonrpc: "2.0",
                id,
                result: {
                    protocolVersion: "2024-11-05",
                    capabilities: {
                        tools: {},
                        resources: {}
                    },
                    serverInfo: {
                        name: "tentang-darmasaba-mcp",
                        version: "1.0.0"
                    }
                }
            };
        }

        // List tools
        if (method === "tools/list") {
            return {
                jsonrpc: "2.0",
                id,
                result: {
                    tools: [
                        {
                            name: "sayHello",
                            description: "Greets user with a friendly message",
                            inputSchema: {
                                type: "object",
                                properties: {
                                    name: {
                                        type: "string",
                                        description: "Name of the person to greet"
                                    }
                                },
                                required: ["name"]
                            }
                        },
                        {
                            name: "getTentangDarmasaba",
                            description: "Get information about Tentang Darmasaba",
                            inputSchema: {
                                type: "object",
                                properties: {}
                            }
                        }
                    ]
                }
            };
        }

        // Call tool
        if (method === "tools/call") {
            const toolName = params?.name;
            const args = params?.arguments || {};

            if (toolName === "sayHello") {
                return {
                    jsonrpc: "2.0",
                    id,
                    result: {
                        content: [
                            {
                                type: "text",
                                text: `Hello ${args.name || "User"}! Welcome to Tentang Darmasaba MCP Server! 👋`
                            }
                        ]
                    }
                };
            }

            if (toolName === "getTentangDarmasaba") {
                return {
                    jsonrpc: "2.0",
                    id,
                    result: {
                        content: [
                            {
                                type: "text",
                                text: "Tentang Darmasaba adalah platform untuk belajar tentang Darmasaba. Server MCP ini menyediakan tools untuk berinteraksi dengan sistem."
                            }
                        ]
                    }
                };
            }

            // Tool not found
            return {
                jsonrpc: "2.0",
                id,
                error: {
                    code: -32602,
                    message: `Tool '${toolName}' not found`
                }
            };
        }

        // Method not found
        return {
            jsonrpc: "2.0",
            id,
            error: {
                code: -32601,
                message: `Method '${method}' not found`
            }
        };
    }, {
        body: t.Object({
            jsonrpc: t.String(),
            method: t.String(),
            params: t.Optional(t.Any()),
            id: t.Union([t.String(), t.Number()]),
        }),
    });

export default MCPRoute;