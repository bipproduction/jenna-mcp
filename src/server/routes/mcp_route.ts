import { Elysia } from "elysia";

const MCPRoute = new Elysia({ prefix: "" }) // tanpa prefix agar langsung /mcp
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

        const { id, method, params } = body as { id: string; method: string; params: any };

        if (method === "getTools") {
            return {
                jsonrpc: "2.0",
                id,
                result: {
                    tools: [
                        { name: "sayHello", description: "Returns a greeting" },
                        { name: "getTime", description: "Current server time" },
                    ],
                },
            };
        }

        // Default jika method salah
        return {
            jsonrpc: "2.0",
            id,
            error: {
                code: -32601,
                message: `Method ${method} not found`,
            },
        };
    });

export default MCPRoute;