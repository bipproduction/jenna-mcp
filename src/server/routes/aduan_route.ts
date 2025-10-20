import Elysia from "elysia";
import { t } from "elysia";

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
    .post("/aduan-sampah", () => {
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
            summary: "aduan sampah",
            description: "tool untuk membuat aduan sampah liar",
        }
    })

export default AduanRoute
