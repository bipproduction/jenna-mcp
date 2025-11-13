import Elysia, { t } from "elysia";
import type { User } from "generated/prisma";
import { prisma } from "../lib/prisma";

const UserRoute = new Elysia({
    prefix: "user",
    tags: ["user"],
})
    .get('/find', (ctx) => {
        const { user } = ctx as any
        return {
            user: user as User
        }
    }, {
        detail: {
            summary: "find",
            description: "find user",
        }
    })
    .post("/upsert", async (ctx) => {
        const { name, phone } = ctx.body
        const upsert = await prisma.user.upsert({
            where: {
                phone
            },
            update: {
                name
            },
            create: {
                name,
                phone
            }
        })

        return {
            success: true,
            upsert
        }

    }, {
        body: t.Object({
            name: t.String({ minLength: 1, error: "name is required" }),
            phone: t.String({ minLength: 1, error: "phone is required" })
        }),
        detail: {
            summary: "upsert",
            description: "upsert user",
        }
    })
    .post("/update-password", async ({ body }) => {
        const { password, id } = body
        const update = await prisma.user.update({
            where: {
                id
            },
            data: {
                password
            }
        })

        return {
            success: true,
            message: "Password updated successfully",
        }
    }, {
        body: t.Object({
            password: t.String({ minLength: 1, error: "password is required" }),
            id: t.String({ minLength: 1, error: "id is required" })
        }),
        detail: {
            summary: "update password",
            description: "update password user",
        }
    })
    .post("/update", async ({ body }) => {
        const { name, phone, id, roleId } = body
        const update = await prisma.user.update({
            where: {
                id
            },
            data: {
                name,
                phone,
                roleId
            }
        })

        return {
            success: true,
            message: "User updated successfully",
        }
    }, {
        body: t.Object({
            name: t.String({ minLength: 1, error: "name is required" }),
            phone: t.String({ minLength: 1, error: "phone is required" }),
            id: t.String({ minLength: 1, error: "id is required" }),
            roleId: t.String({ minLength: 1, error: "roleId is required" })
        }),
        detail: {
            summary: "update",
            description: "update user",
        }
    })

export default UserRoute