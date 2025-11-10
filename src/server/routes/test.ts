import Elysia, { t } from "elysia";

const TestRoute = new Elysia({
    prefix: "test",
    tags: ["mcp", "test"],
}).post("/test-info-rapat", ({ body }) => {
    if (!body.gambar) {
        return {
            success: false,
            message: "gambar harus diisi",
        }
    }
    return {
        success: true,
        message: "data info rapat berhasil diambil",
        chunk: body.gambar.substring(22)
    }
}, {
    body: t.Object({
        judul: t.String(),
        tanggal: t.String(),
        deskripsi: t.String(),
        gambar: t.String(),
    }),
    detail: {
        summary: "test simpan data rapat",
        description: "test simpan data rapat memerlukan base64 gambar",
    }
})

export default TestRoute

