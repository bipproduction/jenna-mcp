import { Elysia } from "elysia";

const tools = [
  {
    name: "pengajuan-pembuatan-ktp",
    value: "pengajuan-pembuatan-ktp",
    description: "untuk melakukan pengajuan pembuatan ktp\nmembutuhkan :\n- jenis\n- name\n- deskripsi",
    inputSchema: {
      type: "object",
      properties: { JSON: {} },
      required: ["JSON"],
      additionalProperties: true,
      $schema: "http://json-schema.org/draft-07/schema#"
    }
  },
  {
    name: "list-layanan-desa-darmasaba",
    value: "list-layanan-desa-darmasaba",
    description: "mendapatkan list layanan desa darmasaba",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: true,
      $schema: "http://json-schema.org/draft-07/schema#"
    }
  }
];

const MCPRoute = new Elysia({ prefix: "/mcp" })
  .post("/", async ({ body, set }) => {
    set.headers["Content-Type"] = "application/json; charset=utf-8";

    const { methodName } = body as { methodName: string };

    if (methodName === "getTools") {
      return { data: tools }; // ✅ sesuai format yang n8n minta
    }

    return { error: "Unsupported method" };
  });

export default MCPRoute;
