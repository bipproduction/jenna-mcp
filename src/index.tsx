import Swagger from "@elysiajs/swagger";
import Elysia from "elysia";
import html from "./index.html";
import apiAuth from "./server/middlewares/apiAuth";
import AduanRoute from "./server/routes/aduan_route";
import ApiKeyRoute from "./server/routes/apikey_route";
import Auth from "./server/routes/auth_route";
import CredentialRoute from "./server/routes/credential_route";
import DarmasabaRoute from "./server/routes/darmasaba_route";
import LayananRoute from "./server/routes/layanan_route";
import UserRoute from "./server/routes/user_route";
import { MCPRoute } from "./server/routes/mcp_route";
import PengaduanRoute from "./server/routes/pengaduan_route";
import cors from "@elysiajs/cors";

const PORT = process.env.PORT || 3000;

const Docs = new Elysia({
  tags: ["docs"],
}).use(
  Swagger({
    path: "/docs",
  }),
);

const Api = new Elysia({
  prefix: "/api",
  tags: ["api"],
})
  .use(Docs)
  .use(apiAuth)
  .use(ApiKeyRoute)
  .use(DarmasabaRoute)
  .use(CredentialRoute)
  .use(UserRoute)
  .use(LayananRoute)
  .use(AduanRoute)
  .use(PengaduanRoute);

const app = new Elysia()
  .use(cors())
  .use(Auth)
  .use(Api)
  .use(MCPRoute)
  .get("/*", html)
  .listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });

export type ServerApp = typeof app;
