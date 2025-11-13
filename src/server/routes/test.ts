import Elysia, { t } from "elysia";

const TestRoute = new Elysia({
    prefix: "test",
    tags: ["mcp", "test"],
})
.get("/info-rapat-list", () => {
    return {
        success: true,
        message: "data info rapat berhasil diambil",
        data: [
            {
                judul: "Info Rapat",
                tanggal: "2025-11-10",
                deskripsi: "Info rapat",
                gambar: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII="
            }
        ]
    }
}, {
    detail: {
        summary: "mendapatkan list rapat",
        description: "mendapatkan list rapat dari database",
    }
})
    
.post("/simpan-rapat", ({ body }) => {
    if (!body.image_name) {
        return {
            success: false,
            message: "gambar harus diisi",
        }
    }
    return {
        success: true,
        message: "data info rapat berhasil diambil",
        chunk: body.image_name.substring(22)
    }
}, {
    body: t.Object({
        judul: t.String(),
        tanggal: t.String(),
        deskripsi: t.String(),
        image_name: t.Required(t.String()),
    }),
    detail: {
        summary: "simpan data rapat",
        description: "simpan data rapat memerlukan base64 gambar",
    }
})

export default TestRoute

