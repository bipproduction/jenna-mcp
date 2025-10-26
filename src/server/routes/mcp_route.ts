import Elysia from "elysia";
import { t } from "elysia";

export const MCPRoute = new Elysia({
    prefix: "/mcp-server",
    tags: ["mcp-server"],
})
    .post("/mcp", ({ body }) => {
        const { id, method, params } = body;

        // ==== TOOLS EXECUTION ====
        if (method === "tools/sayHello") {
            
            return {
                jsonrpc: "2.0",
                id,
                result: {
                    message: `Hello from MCP Server`,
                },
            };
        }

        // ==== LIST ALL TOOLS ====
        if (method === "tools/list") {
            return {
                jsonrpc: "2.0",
                id,
                result: [
                    {
                        name: "sayHello",
                        description: "Greets a user with a name",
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
        }

        // ==== IF METHOD NOT FOUND ====
        return {
            jsonrpc: "2.0",
            id,
            error: {
                code: -32601,
                message: `Method '${method}' not found`,
            },
        };
    }, {
        // ✅ Body JSON-RPC 2.0 schema (params & id bisa optional)
        body: t.Object({
            jsonrpc: t.Optional(t.String()),
            method: t.String(),
            params: t.Optional(t.Record(t.String(), t.Any())),
            id: t.Optional(t.Union([t.String(), t.Number()])),
        }),
        detail: {
            summary: "MCP Server Endpoint",
            description: "Handle MCP JSON-RPC requests for tools and discovery.",
        },
    });

export default MCPRoute;
