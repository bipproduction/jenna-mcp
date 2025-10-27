import { Elysia } from "elysia";
import { v4 as uuidv4 } from "uuid";

const API_KEY = process.env.MCP_API_KEY ?? "super-secret-key";
const PORT = Number(process.env.PORT ?? 3000);
const PING_INTERVAL_MS = 25_000;

// =====================
// Store session & clients
// =====================
type Client = {
    id: string;
    send: (data: string) => void;
    close: () => void;
};

const sessions = new Map<string, Set<Client>>();

// =====================
// Helper Functions
// =====================
function isAuthorized(headers: Headers) {
    const authHeader = headers.get("authorization");
    if (authHeader?.startsWith("Bearer ")) {
        const token = authHeader.substring(7);
        return token === API_KEY;
    }
    return headers.get("x-api-key") === API_KEY;
}

function formatSSE(event: string, data: any, id?: string) {
    const payload = typeof data === "string" ? data : JSON.stringify(data);
    const lines: string[] = [];

    if (id) lines.push(`id: ${id}`);
    if (event) lines.push(`event: ${event}`);

    // Split data into multiple data: lines if needed
    payload.split("\n").forEach(line => {
        lines.push(`data: ${line}`);
    });

    lines.push(""); // Empty line to end the message
    return lines.join("\n") + "\n";
}

function broadcast(sessionId: string, event: string, data: any) {
    const clients = sessions.get(sessionId);
    if (!clients) return 0;
    const messageId = uuidv4();
    const message = formatSSE(event, data, messageId);

    for (const client of clients) {
        try {
            client.send(message);
        } catch {
            clients.delete(client);
        }
    }
    return clients.size;
}

// =====================
// Tools Definition
// =====================
type Tool = {
    name: string;
    description: string;
    inputSchema?: {
        type: string;
        properties?: Record<string, any>;
        required?: string[];
    };
    run: (input?: any) => Promise<any>;
};

const tools: Tool[] = [
    {
        name: "ping",
        description: "Mengembalikan timestamp saat ini dari server.",
        inputSchema: {
            type: "object",
            properties: {},
        },
        run: async () => ({ pong: Date.now() }),
    },
    {
        name: "uuid",
        description: "Menghasilkan UUID v4 unik.",
        inputSchema: {
            type: "object",
            properties: {},
        },
        run: async () => ({ uuid: uuidv4() }),
    },
    {
        name: "echo",
        description: "Mengembalikan data yang dikirim.",
        inputSchema: {
            type: "object",
            properties: {
                message: {
                    type: "string",
                    description: "Message to echo back",
                },
            },
        },
        run: async (input) => ({ echo: input }),
    },
];

// =====================
// Server Initialization
// =====================
export const MCPRoute = new Elysia()
    // =====================
    // SSE Stream
    // =====================
    .get("/mcp/:sessionId", ({ params, set, request }) => {
        const { sessionId } = params;

        // Check authorization for SSE connection
        if (!isAuthorized(request.headers)) {
            set.status = 401;
            return { error: "Unauthorized" };
        }

        set.headers["Content-Type"] = "text/event-stream";
        set.headers["Cache-Control"] = "no-cache, no-transform";
        set.headers["Connection"] = "keep-alive";
        set.headers["Access-Control-Allow-Origin"] = "*";
        set.headers["X-Accel-Buffering"] = "no";

        const stream = new TransformStream();
        const writer = stream.writable.getWriter();
        const encoder = new TextEncoder();

        const client: Client = {
            id: uuidv4(),
            send: (data) => {
                try {
                    writer.write(encoder.encode(data));
                } catch (e) {
                    console.error("Error writing to stream:", e);
                }
            },
            close: () => {
                try {
                    writer.close();
                } catch (e) {
                    // Stream already closed
                }
                const set = sessions.get(sessionId);
                if (set) {
                    set.delete(client);
                    if (set.size === 0) sessions.delete(sessionId);
                }
            },
        };

        if (!sessions.has(sessionId)) sessions.set(sessionId, new Set());
        sessions.get(sessionId)!.add(client);

        // Send initial connection message
        client.send(formatSSE("connected", {
            sessionId,
            clientId: client.id,
            timestamp: Date.now()
        }));

        // Send tools list on connection
        client.send(formatSSE("tools", {
            tools: tools.map(({ name, description, inputSchema }) => ({
                name,
                description,
                inputSchema
            }))
        }));

        // Setup ping interval
        const ping = setInterval(() => {
            try {
                client.send(formatSSE("ping", { ts: Date.now() }));
            } catch (e) {
                clearInterval(ping);
            }
        }, PING_INTERVAL_MS);

        const readable = stream.readable;

        // Cleanup on connection close
        readable.pipeTo(new WritableStream()).catch(() => {
            clearInterval(ping);
            client.close();
        });

        return new Response(readable, {
            headers: {
                "Content-Type": "text/event-stream",
                "Cache-Control": "no-cache, no-transform",
                "Connection": "keep-alive",
                "Access-Control-Allow-Origin": "*",
                "X-Accel-Buffering": "no",
            },
            status: 200,
        });
    })

    // =====================
    // MCP Session Status
    // =====================
    .get("/mcp/:sessionId/status", ({ params, set }) => {
        set.headers["Access-Control-Allow-Origin"] = "*";
        const clients = sessions.get(params.sessionId);
        return {
            sessionId: params.sessionId,
            connected: clients?.size ?? 0,
            clients: Array.from(clients || []).map(c => c.id),
        };
    })

    // =====================
    // MCP Broadcast
    // =====================
    .post("/mcp/:sessionId", async ({ params, request, set }) => {
        set.headers["Access-Control-Allow-Origin"] = "*";
        if (!isAuthorized(request.headers)) {
            set.status = 401;
            return { error: "Unauthorized" };
        }

        const body = await request.json();
        const event = body.event ?? "message";
        const data = body.data ?? body;

        const sentTo = broadcast(params.sessionId, event, data);
        return { ok: true, sentTo };
    })

    // =====================
    // Delete /mcp/:sessionId
    // =====================
    .delete("/mcp/:sessionId", ({ params, request, set }) => {
        set.headers["Access-Control-Allow-Origin"] = "*";
        if (!isAuthorized(request.headers)) {
            set.status = 401;
            return { error: "Unauthorized" };
        }

        const clients = sessions.get(params.sessionId);
        if (clients) {
            for (const c of clients) c.close();
            sessions.delete(params.sessionId);
        }
        return { ok: true };
    })

    // =====================
    // Tools Introspection (Fixed path)
    // =====================
    .get("/mcp/:sessionId/tools", ({ params, set, request }) => {
        set.headers["Access-Control-Allow-Origin"] = "*";

        // Optional: Check auth if needed
        // if (!isAuthorized(request.headers)) {
        //     set.status = 401;
        //     return { error: "Unauthorized" };
        // }

        return {
            tools: tools.map(({ name, description, inputSchema }) => ({
                name,
                description,
                inputSchema
            }))
        };
    })

    // Alternative global tools endpoint
    .get("/tools", ({ set }) => {
        set.headers["Access-Control-Allow-Origin"] = "*";
        return {
            tools: tools.map(({ name, description, inputSchema }) => ({
                name,
                description,
                inputSchema
            }))
        };
    })

    // =====================
    // Run Tool (Fixed path)
    // =====================
    .post("/mcp/:sessionId/tools/:toolName", async ({ params, request, set }) => {
        set.headers["Access-Control-Allow-Origin"] = "*";
        if (!isAuthorized(request.headers)) {
            set.status = 401;
            return { error: "Unauthorized" };
        }

        const tool = tools.find((t) => t.name === params.toolName);
        if (!tool) {
            set.status = 404;
            return { error: `Tool '${params.toolName}' not found` };
        }

        try {
            const body = await request.json().catch(() => ({}));
            const result = await tool.run(body);

            // Broadcast tool execution result to session
            broadcast(params.sessionId, "tool_result", {
                tool: tool.name,
                result,
                timestamp: Date.now(),
            });

            return {
                ok: true,
                tool: tool.name,
                result
            };
        } catch (error: any) {
            set.status = 500;
            return {
                error: "Tool execution failed",
                message: error.message
            };
        }
    })

    // Alternative global tool execution
    .post("/tools/:toolName", async ({ params, request, set }) => {
        set.headers["Access-Control-Allow-Origin"] = "*";
        if (!isAuthorized(request.headers)) {
            set.status = 401;
            return { error: "Unauthorized" };
        }

        const tool = tools.find((t) => t.name === params.toolName);
        if (!tool) {
            set.status = 404;
            return { error: `Tool '${params.toolName}' not found` };
        }

        try {
            const body = await request.json().catch(() => ({}));
            const result = await tool.run(body);
            return {
                ok: true,
                tool: tool.name,
                result
            };
        } catch (error: any) {
            set.status = 500;
            return {
                error: "Tool execution failed",
                message: error.message
            };
        }
    })

    // =====================
    // CORS preflight
    // =====================
    .options("/mcp/:sessionId", ({ set }) => {
        set.headers["Access-Control-Allow-Origin"] = "*";
        set.headers["Access-Control-Allow-Methods"] = "GET,POST,DELETE,OPTIONS";
        set.headers["Access-Control-Allow-Headers"] = "Content-Type,X-API-Key,Authorization";
        set.status = 204;
        return "";
    })

    .options("/mcp/:sessionId/tools", ({ set }) => {
        set.headers["Access-Control-Allow-Origin"] = "*";
        set.headers["Access-Control-Allow-Methods"] = "GET,POST,OPTIONS";
        set.headers["Access-Control-Allow-Headers"] = "Content-Type,X-API-Key,Authorization";
        set.status = 204;
        return "";
    })

    .options("/mcp/:sessionId/tools/:toolName", ({ set }) => {
        set.headers["Access-Control-Allow-Origin"] = "*";
        set.headers["Access-Control-Allow-Methods"] = "POST,OPTIONS";
        set.headers["Access-Control-Allow-Headers"] = "Content-Type,X-API-Key,Authorization";
        set.status = 204;
        return "";
    });