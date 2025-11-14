import Elysia, { t } from "elysia";
import { prisma } from "../lib/prisma";
import { generateNoPengaduan } from "../lib/no-pengaduan";
import { normalizePhoneNumber } from "../lib/normalizePhone";

const TestPengaduanRoute = new Elysia({
    prefix: "online-pengaduan"
})
    .get("/category", async () => {
        const data = await prisma.categoryPengaduan.findMany({
            where: {
                isActive: true
            },
            orderBy: {
                name: "asc"
            },
            select: {
                id: true,
                name: true,
            }
        })


        return { data }
    }, {
        detail: {
            summary: "List Kategori Pengaduan",
            description: `tool untuk mendapatkan list kategori pengaduan`,
            tags: ["test"]
        }
    })

    .post("/create", async ({ body }) => {
        const { judulPengaduan, detailPengaduan, lokasi, namaGambar, kategoriId, wargaId, noTelepon } = body
        let imageFix = namaGambar
        const noPengaduan = await generateNoPengaduan()
        let idCategoryFix = kategoriId
        let idWargaFix = wargaId
        const category = await prisma.categoryPengaduan.findUnique({
            where: {
                id: kategoriId,
            }
        })

        if (!category) {
            const cariCategory = await prisma.categoryPengaduan.findFirst({
                where: {
                    name: kategoriId,
                }
            })

            if (!cariCategory) {
                idCategoryFix = "lainnya"
            } else {
                idCategoryFix = cariCategory.id
            }

        }

        const warga = await prisma.warga.findUnique({
            where: {
                id: wargaId,
            }
        })

        if (!warga) {
            const nomorHP = normalizePhoneNumber({ phone: noTelepon })
            const cariWarga = await prisma.warga.findUnique({
                where: {
                    phone: nomorHP,
                }
            })

            if (!cariWarga) {
                const wargaCreate = await prisma.warga.create({
                    data: {
                        name: wargaId,
                        phone: nomorHP,
                    },
                    select: {
                        id: true
                    }
                })
                idWargaFix = wargaCreate.id
            } else {
                idWargaFix = cariWarga.id
            }

        }

        const pengaduan = await prisma.pengaduan.create({
            data: {
                title: judulPengaduan,
                detail: detailPengaduan,
                idCategory: idCategoryFix,
                idWarga: idWargaFix,
                location: lokasi,
                image: imageFix,
                noPengaduan,
            },
            select: {
                id: true,
            }
        })

        if (!pengaduan.id) {
            return { success: false, message: 'gagal membuat pengaduan' }
        }

        await prisma.historyPengaduan.create({
            data: {
                idPengaduan: pengaduan.id,
                deskripsi: "Pengaduan dibuat",
            }
        })

        return { success: true, message: 'pengaduan sudah dibuat dengan nomer ' + noPengaduan + ', nomer ini akan digunakan untuk mengakses pengaduan ini' }
    }, {
        body: t.Object({
            judulPengaduan: t.String({
                minLength: 3,
                error: "Judul pengaduan harus diisi dan minimal 3 karakter",
                examples: ["Sampah menumpuk di depan rumah"],
                description: "Judul singkat dari pengaduan warga"
            }),

            detailPengaduan: t.String({
                minLength: 5,
                error: "Deskripsi pengaduan harus diisi dan minimal 10 karakter",
                examples: ["Terdapat sampah yang menumpuk selama seminggu di depan rumah saya"],
                description: "Penjelasan lebih detail mengenai pengaduan"
            }),

            lokasi: t.String({
                minLength: 5,
                error: "Lokasi pengaduan harus diisi",
                examples: ["Jl. Raya No. 1, RT 01 RW 02, Darmasaba"],
                description: "Alamat atau titik lokasi pengaduan"
            }),

            namaGambar: t.String({
                optional: true,
                examples: ["sampah.jpg"],
                description: "Nama file gambar yang telah diupload (opsional)"
            }),

            kategoriId: t.String({
                minLength: 1,
                error: "ID kategori pengaduan harus diisi",
                examples: ["kebersihan"],
                description: "ID atau nama kategori pengaduan (contoh: kebersihan, keamanan, lainnya)"
            }),

            wargaId: t.String({
                minLength: 1,
                error: "ID warga harus diisi",
                examples: ["budiman"],
                description: "ID unik warga yang melapor (jika sudah terdaftar)"
            }),

            noTelepon: t.String({
                minLength: 1,
                error: "Nomor telepon harus diisi",
                examples: ["08123456789", "+628123456789"],
                description: "Nomor telepon warga pelapor"
            }),
        }),

        detail: {
            summary: "Buat Pengaduan Warga",
            description: `
    Endpoint ini digunakan untuk membuat data pengaduan (laporan) baru dari warga.
    
    Alur proses:
    1. Sistem memvalidasi kategori pengaduan berdasarkan ID.
       - Jika ID kategori tidak ditemukan, sistem akan mencari berdasarkan nama kategori.
       - Jika tetap tidak ditemukan, kategori akan diset menjadi "lainnya".
    2. Sistem memvalidasi data warga berdasarkan ID.
       - Jika warga tidak ditemukan, sistem akan mencari berdasarkan nomor telepon.
       - Jika tetap tidak ditemukan, data warga baru akan dibuat secara otomatis.
    3. Sistem menghasilkan nomor pengaduan unik (noPengaduan).
    4. Data pengaduan akan disimpan ke database, termasuk judul, detail, lokasi, gambar (opsional), dan data warga.
    5. Sistem juga membuat catatan riwayat awal pengaduan dengan deskripsi "Pengaduan dibuat".
    
    Respon:
    - success: true jika pengaduan berhasil dibuat.
    - message: berisi pesan sukses dan nomor pengaduan yang dapat digunakan untuk melacak status pengaduan.`,
            tags: ["test"]
        }
    })

export default TestPengaduanRoute

