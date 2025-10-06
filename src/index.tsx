
import Elysia from "elysia";
import Swagger from "@elysiajs/swagger";
import html from "./index.html"

const Docs = new Elysia({})
  .use(Swagger({
    path: "/docs",
  }))


const Api = new Elysia({
  prefix: "/api",
})
  .use(Docs)
  .post("/hello", () => "Hello, world!")


const app = new Elysia()
  .use(Api)
  .get("/*", html)
  .listen(3000, () => {
    console.log("Server running at http://localhost:3000");
  });


export type Server = typeof app;

