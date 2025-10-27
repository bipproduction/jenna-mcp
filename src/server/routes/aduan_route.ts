import Elysia from "elysia";
import { t } from "elysia";
import { prisma } from "../lib/prisma";

const AduanRoute = new Elysia({
    prefix: "aduan",
    tags: ["aduan"],
})
    .post("/create", () => {
        return {
            success: true,
            data: ""
        }
    }, {
        body: t.Object({
            title: t.String(),
            description: t.String(),
        }),
        detail: {
            summary: "create",
            description: "create aduan",
        }
    })
    .post("/aduan-sampah", async (ctx) => {
        const { judul, deskripsi } = ctx.body;
        // await prisma.pengaduanSampah.create({
        //     data: {
        //         judul,
        //         deskripsi,
        //     }
        // })
        return {
            success: true,
            data: "berhasil membuat aduan sampah"
        }
    }, {
        body: t.Object({
            judul: t.String(),
            deskripsi: t.String(),
        }),
        detail: {
            summary: "aduan sampah",
            description: "tool untuk membuat aduan sampah liar",
        }
    })
    .get("/list-aduan-sampah", async () => {
        // const data = await prisma.pengaduanSampah.findMany()
        // return {
        //     success: true,
        //     data: data
        // }
    }, {
        detail: {
            summary: "list aduan sampah",
            description: "tool untuk melihat list aduan sampah liar",
        }
    })

export default AduanRoute
