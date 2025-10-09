import Elysia, { t } from "elysia";

const url = "https://cld-dkr-makuro-seafile.wibudev.com/api2"
const TOKEN = "fa49bf1774cad2ec89d2882ae2c6ac1f5d7df445"
const REPO_ID = "de64ff3c-0081-45f3-a5a6-6c799a098649"

const DarmasabaRoute = new Elysia({
    prefix: "/darmasaba",
    tags: ["darmasaba"]
})
    .get("/repos", async () => {
        const res = await fetch(url + "/repos", {
            headers: {
                Authorization: "Bearer " + TOKEN
            }
        })

        if (!res.ok) {
            console.log(res)
            return {
                message: "Failed to fetch directory"
            }
        }
        const data = await res.json() as { name: string, id: string, type: string }[]
        return data.map((v) => {
            return {
                name: v.name,
                id: v.id,
                type: v.type
            }
        })
    }, {
        detail: {
            summary: "repos",
            description: "get list of repositories"
        }
    })
    .get("/ls", async () => {
        const res = await fetch(url + `/repos/${REPO_ID}/dir/?p=${encodeURIComponent('darmasaba')}`, {
            headers: {
                Authorization: "Bearer " + TOKEN
            }
        })

        if (!res.ok) {
            console.log(res)
            return {
                message: "Failed to fetch directory"
            }
        }
        const data = await res.json() as { name: string, id: string, type: string }[]
        return data.map((v) => {
            return {
                name: v.name,
                id: v.id,
                type: v.type
            }
        })
    }, {
        detail: {
            summary: "ls",
            description: "get list of dir in darmasaba",

        },
    })
    .get("/ls/:dir", async ({ params }) => {
        const { dir } = params
        const res = await fetch(url + `/repos/${REPO_ID}/dir/?p=${encodeURIComponent('darmasaba/' + dir)}`, {
            headers: {
                Authorization: "Bearer " + TOKEN
            }
        })

        if (!res.ok) {
            console.log(res)
            return {
                message: "Failed to fetch directory"
            }
        }
        const data = await res.json() as { name: string, id: string, type: string }[]
        return data.map((v) => {
            return {
                name: v.name,
                id: v.id,
                type: v.type
            }
        })
    }, {
        params: t.Object({
            dir: t.String()
        }),
        detail: {
            summary: "ls",
            description: "get list of files in darmasaba/<dir>"
        }
    })
    .get("/file/:dir/:file_name", async ({ params }) => {
        const { dir, file_name } = params
        const res = await fetch(url + `/repos/${REPO_ID}/file/?p=${encodeURIComponent('darmasaba/' + dir + '/' + file_name)}`, {
            headers: {
                Authorization: "Bearer " + TOKEN
            }
        })

        if (!res.ok) {
            console.log(res)
            return {
                message: "Failed to fetch directory"
            }
        }

        const downloadUrl = (await res.text()).replace(/"/g, '');

        const resText = await fetch(downloadUrl, {
            headers: {
                Authorization: "Bearer " + TOKEN
            }
        })

        return resText.text()
    }, {
        params: t.Object({
            dir: t.String(),
            file_name: t.String()
        }),
        detail: {
            summary: "file",
            description: "get content of file in darmasaba/<dir>/<file_name>"
        }
    })
    .get("/list-pengetahuan-umum", async () => {

        const res = await fetch(url + `/repos/${REPO_ID}/dir/?p=${encodeURIComponent('darmasaba/pengetahuan-umum')}`, {
            headers: {
                Authorization: "Bearer " + TOKEN
            }
        })

        if (!res.ok) {
            console.log(res)
            return {
                message: "Failed to fetch directory"
            }
        }
        const data = await res.json() as { name: string, id: string, type: string }[]
        return data.map((v) => {
            return {
                name: v.name,
                id: v.id,
                type: v.type
            }
        })
    }, {
        detail: {
            summary: "list-pengetahuan-umum",
            description: "get list of files in darmasaba/pengetahuan-umum"
        }
    })
    .get("/pengetahuan-umum/:file_name", async ({ params }) => {
        const { file_name } = params
        const res = await fetch(url + `/repos/${REPO_ID}/file/?p=${encodeURIComponent('darmasaba/pengetahuan-umum/' + file_name)}`, {
            headers: {
                Authorization: "Bearer " + TOKEN
            }
        })

        if (!res.ok) {
            console.log(res)
            return {
                message: "Failed to fetch directory"
            }
        }

        const downloadUrl = (await res.text()).replace(/"/g, '');

        const resText = await fetch(downloadUrl, {
            headers: {
                Authorization: "Bearer " + TOKEN
            }
        })

        return resText.text()
    }, {
        params: t.Object({
            file_name: t.String()
        }),
        detail: {
            summary: "pengetahuan-umum",
            description: "get content of file in darmasaba/pengetahuan-umum/<file_name>"
        }
    })
    .post("/buat-laporan", ({ body }) => {
        const { jenis_laporan, name, phone, detail } = body

        return `
        ${JSON.stringify(body)}

        laporan sudah diterima dan akan segera di tindak lanjuti`

    }, {
        body: t.Object({
            jenis_laporan: t.String(),
            name: t.String(),
            phone: t.String(),
            detail: t.String()
        }),
        detail: {
            summary: "buat-laporan atau pengaduan",
            description: `
            tool untuk membuat laporan atau pengaduan warga kepada desa darmasaba
            
            `
        }
    })


export default DarmasabaRoute
