// src/routes/mcp_route.ts
import { Elysia } from "elysia";

export const MCPRoute = new Elysia({
    prefix: "/mcp-server",
})
    .get("/mcp", ({ set, query }) => {
        // n8n akan mengirim method & params lewat query seperti:
        // ?method=tools/list atau ?method=tools/sayHello&name=Malik

        const id = query.id ?? 1;
        const method = query.method as string;
        const params = query;

        // ✅ Header wajib agar n8n mau streaming
        set.headers["Content-Type"] = "application/json; charset=utf-8";
        set.headers["Cache-Control"] = "no-cache, no-transform";
        set.headers["Connection"] = "keep-alive";
        set.headers["Transfer-Encoding"] = "chunked";
        set.headers["X-Accel-Buffering"] = "no"; // Untuk Cloudflare & Nginx

        const stream = new ReadableStream({
            async start(controller) {
                // --- Handle mcp/version ---
                if (method === "mcp/version") {
                    controller.enqueue(
                        JSON.stringify({
                            jsonrpc: "2.0",
                            id,
                            result: {
                                protocol: "2024-11-05",
                                capabilities: {
                                    "tools/list": true,
                                    "tools/call": true,
                                },
                            },
                        }) + "\n"
                    );
                    return; // Tidak ditutup → tetap open
                }

                // --- Handle tools/list ---
                if (method === "tools/list") {
                    controller.enqueue(
                        JSON.stringify({
                            jsonrpc: "2.0",
                            id,
                            result: [
                                {
                                    name: "sayHello",
                                    description: "Greets a user",
                                    inputSchema: {
                                        type: "object",
                                        properties: {
                                            name: { type: "string", description: "Your name" },
                                        },
                                    },
                                },
                            ],
                        }) + "\n"
                    );
                    return;
                }

                // --- Handle tools/sayHello (progress streaming) ---
                if (method === "tools/sayHello") {
                    controller.enqueue(
                        JSON.stringify({
                            jsonrpc: "2.0",
                            id,
                            result: { status: "Processing..." },
                        }) + "\n"
                    );
                    await Bun.sleep(500);

                    controller.enqueue(
                        JSON.stringify({
                            jsonrpc: "2.0",
                            id,
                            result: { message: `Hello ${params?.name || "User"}` },
                        }) + "\n"
                    );
                    return;
                }

                // --- Jika method tidak dikenal ---
                controller.enqueue(
                    JSON.stringify({
                        jsonrpc: "2.0",
                        id,
                        error: {
                            code: -32601,
                            message: `Method "${method}" not found`,
                        },
                    }) + "\n"
                );
            },
        });

        return new Response(stream);
    });

export default MCPRoute;
