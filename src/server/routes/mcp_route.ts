// src/routes/mcp_route.ts
import { Elysia, t } from "elysia";

export const MCPRoute = new Elysia({
  prefix: "/mcp",
})
  // POST endpoint untuk MCP protocol (standard)
  .post("/", async ({ body, set }) => {
    const { id, method, params } = body as any;

    set.headers["Content-Type"] = "application/json";

    try {
      // 1. Initialize - Version handshake
      if (method === "initialize") {
        return {
          jsonrpc: "2.0",
          id,
          result: {
            protocolVersion: "2024-11-05",
            capabilities: {
              tools: {
                listChanged: false
              }
            },
            serverInfo: {
              name: "elysia-mcp-server",
              version: "1.0.0"
            }
          }
        };
      }

      // 2. List available tools
      if (method === "tools/list") {
        return {
          jsonrpc: "2.0",
          id,
          result: {
            tools: [
              {
                name: "sayHello",
                description: "Greets a user by name",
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
                name: "getCurrentTime",
                description: "Returns the current server time",
                inputSchema: {
                  type: "object",
                  properties: {}
                }
              }
            ]
          }
        };
      }

      // 3. Call tool - Execute the requested tool
      if (method === "tools/call") {
        const toolName = params?.name;
        const toolArgs = params?.arguments || {};

        if (toolName === "sayHello") {
          const userName = toolArgs.name || "User";
          return {
            jsonrpc: "2.0",
            id,
            result: {
              content: [
                {
                  type: "text",
                  text: `Hello, ${userName}! Welcome to the MCP server.`
                }
              ]
            }
          };
        }

        if (toolName === "getCurrentTime") {
          const currentTime = new Date().toISOString();
          return {
            jsonrpc: "2.0",
            id,
            result: {
              content: [
                {
                  type: "text",
                  text: `Current server time: ${currentTime}`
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
            message: `Tool "${toolName}" not found`
          }
        };
      }

      // Method not found
      return {
        jsonrpc: "2.0",
        id,
        error: {
          code: -32601,
          message: `Method "${method}" not found`
        }
      };

    } catch (error: any) {
      return {
        jsonrpc: "2.0",
        id,
        error: {
          code: -32603,
          message: error.message || "Internal error"
        }
      };
    }
  }, {
    body: t.Object({
      jsonrpc: t.String(),
      method: t.String(),
      params: t.Optional(t.Any()),
      id: t.Union([t.String(), t.Number()])
    })
  })
  
  // GET endpoint untuk testing / health check
  .get("/", () => {
    return {
      status: "ok",
      message: "MCP Server is running",
      endpoints: {
        main: "POST /mcp",
        methods: ["initialize", "tools/list", "tools/call"]
      }
    };
  })
  
  // Health check endpoint
  .get("/health", () => {
    return {
      status: "healthy",
      timestamp: new Date().toISOString()
    };
  });

export default MCPRoute;