import { prisma } from "./prisma"

export async function createSurat({ idPengajuan, idCategory, idWarga, noSurat }: { idPengajuan: string, idCategory: string, idWarga: string, noSurat: string }) {
   try {
      const surat = await prisma.suratPelayanan.create({
         data: {
            idPengajuanLayanan: idPengajuan,
            idCategory,
            idWarga,
            noSurat,
         }
      })

      if (!surat.id) {
         return { success: false, message: 'gagal membuat surat' }
      }

      return { success: true, message: 'surat sudah dibuat' }
   } catch (error) {
      console.log(error)
      return { success: false, message: 'gagal membuat surat' }
   }

}
