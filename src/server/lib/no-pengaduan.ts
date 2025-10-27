import { prisma } from "./prisma"

export const generateNoPengaduan = async () => {
   const date = new Date()
   const year = String(date.getFullYear()).slice(-2) // ambil 2 digit terakhir
   const month = String(date.getMonth() + 1).padStart(2, "0")
   const day = String(date.getDate()).padStart(2, "0")

   const prefix = `PGD-${day}${month}${year}`

   const count = await prisma.pengaduan.count({
      where: {
         noPengaduan: {
            contains: prefix
         }
      }
   })

   // pastikan nomor urut selalu 3 digit
   const number = String(count + 1).padStart(3, "0")

   return `${prefix}-${number}`
}
