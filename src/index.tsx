
import Swagger from "@elysiajs/swagger";
import Elysia from "elysia";
import type { User } from "generated/prisma";
import html from "./index.html";
import apiAuth from "./server/middlewares/apiAuth";
import ApiKeyRoute from "./server/routes/apikey_route";
import Auth from "./server/routes/auth_route";
import CredentialRoute from "./server/routes/credential_route";
import DarmasabaRoute from "./server/routes/darmasaba_route";
import { convertOpenApiToMcp } from "./server/lib/mcp-converter";

function encode(str: string) {
  return new TextEncoder().encode(str);
}

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

const Docs = new Elysia()
  .use(Swagger({
    path: "/docs",
  }))

const ApiUser = new Elysia({
  prefix: "/user",
})
  .get('/find', (ctx) => {
    const { user } = ctx as any
    return {
      user: user as User
    }
  })

const Api = new Elysia({
  prefix: "/api",
})
  .use(apiAuth)
  .use(ApiKeyRoute)
  .use(DarmasabaRoute)
  .use(ApiUser)
  .use(CredentialRoute)

const app = new Elysia()
  .use(Api)
  .use(Docs)
  .use(Auth)
  .get("/.well-known/mcp.json", async () => {
    const baseUrl = process.env.BUN_PUBLIC_BASE_URL!
    return await convertOpenApiToMcp(baseUrl)
  }, {
    detail: {
      description: "MCP manifest",
      tags: ["MCP"],
    }
  })
  .get("/mcp", () => {
    // Buat stream SSE
    const stream = new ReadableStream({
      async start(controller) {
        // Kirim event pertama
        controller.enqueue(encode("event: ready\ndata: " + JSON.stringify({ ok: true }) + "\n\n"));
  
        // Kirim event tiap 5 detik
        while (true) {
          controller.enqueue(encode("event: status\ndata: " + JSON.stringify({ timestamp: Date.now() }) + "\n\n"));
          await sleep(5000);
        }
      },
      cancel() {
        console.log("SSE client disconnected");
      }
    });
  
    // Kembalikan Response manual
    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive"
      }
    });
  })
  
  .get("*", html)
  .listen(3000, () => {
    console.log("Server running at http://localhost:3000");
  });


export type ServerApp = typeof app;

