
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
  },{
    detail: {
      summary: "find",
      description: "find user",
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
  // .use(McpRoute)
  .get("*", html)
  .listen(3000, () => {
    console.log("Server running at http://localhost:3000");
  });


export type ServerApp = typeof app;

