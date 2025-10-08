import { Elysia, t } from 'elysia';
import { randomUUID } from 'node:crypto';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { isInitializeRequest } from '@modelcontextprotocol/sdk/types.js';

// Map untuk menyimpan transport berdasarkan sessionId
const transports: Record<string, StreamableHTTPServerTransport> = {};

const McpRoute = new Elysia()
    .post(
        '/mcp',
        async ({ body, request, set }) => {
            const sessionId = request.headers.get('mcp-session-id') ?? undefined;
            let transport: StreamableHTTPServerTransport;

            // Jika ada sessionId lama, gunakan ulang transport-nya
            if (sessionId && transports[sessionId]) {
                transport = transports[sessionId];
            }
            // Jika request inisialisasi baru
            else if (!sessionId && isInitializeRequest(body)) {
                transport = new StreamableHTTPServerTransport({
                    sessionIdGenerator: () => randomUUID(),
                    onsessioninitialized: (sid) => {
                        transports[sid] = transport;
                    },
                });

                transport.onclose = () => {
                    if (transport.sessionId) delete transports[transport.sessionId];
                };

                // Inisialisasi MCP Server
                const server = new McpServer({
                    name: 'example-server',
                    version: '1.0.0',
                });

                // Tambahkan resource, tools, dsb di sini jika perlu
                await server.connect(transport);

                // Tunggu sampai session terbentuk
                await new Promise<void>((resolve) => {
                    const check = () => {
                        if (transport.sessionId) return resolve();
                        setTimeout(check, 5);
                    };
                    check();
                });

                // Kirim sessionId kembali ke client
                set.headers['mcp-session-id'] = transport.sessionId!;
                set.status = 200;
                return { sessionId: transport.sessionId };
            }
            // Jika request invalid
            else {
                set.status = 400;
                return {
                    jsonrpc: '2.0',
                    error: {
                        code: -32000,
                        message: 'Bad Request: No valid session ID provided',
                    },
                    id: null,
                };
            }

            // Jalankan handler HTTP MCP
            return await transport.handleRequest(request, new Response(), body);
        },
        {
            body: t.Any(),
        }
    )
    // Handler GET untuk SSE (server → client)
    .get('/mcp', async ({ request, set }) => {
        const sessionId = request.headers.get('mcp-session-id') ?? undefined;
        const transport = sessionId ? transports[sessionId] : undefined;

        if (!transport) {
            set.status = 400;
            return 'Invalid or missing session ID';
        }

        set.status = 200;
        return await transport.handleRequest(request, new Response());
    })
    // DELETE untuk terminasi session
    .delete('/mcp', async ({ request, set }) => {
        const sessionId = request.headers.get('mcp-session-id') ?? undefined;
        const transport = sessionId ? transports[sessionId] : undefined;

        if (!transport) {
            set.status = 400;
            return 'Invalid or missing session ID';
        }

        set.status = 200;
        return await transport.handleRequest(request, new Response());
    })

export default McpRoute