import { enumAgama, enumJenisKelamin, enumStatusHidup, enumStatusPerkawinan, enumStatusTempatUsaha } from "./valueEnum";

export const categoryPelayananSurat = [
  {
    id: "skbedabiodata",
    name: "Surat Keterangan Beda Biodata Diri",
    syaratDokumen: [
      {
        key: "pengantar_kelian",
        name: "Pengantar Kelian",
        desc: "Surat Pengantar Kelian Banjar Dinas di Wilayah Masing-masing"
      },
      {
        key: "ktp_kk",
        name: "KTP / KK",
        desc: "Fotokopi KTP atau Kartu Keluarga"
      },
      {
        key: "dokumen_beda",
        name: "Dokumen Pendukung",
        desc: "Fotokopi dokumen yang terdapat perbedaan biodata (ijazah, sertifikat, dll)"
      }
    ],
    dataText: [],
    dataPelengkap: [
      { key: "nik", name: "NIK", desc: "Nomor Induk Kependudukan", type: "number" },
      { key: "nama", name: "Nama Lengkap", desc: "Nama sesuai KTP", type: "text" },
      { key: "tempat_lahir", name: "Tempat Lahir", desc: "Tempat lahir pemohon", type: "text" },
      { key: "tanggal_lahir", name: "Tanggal Lahir", desc: "Tanggal lahir pemohon", type: "date" },
      {
        key: "jenis_kelamin",
        name: "Jenis Kelamin",
        desc: "Jenis kelamin pemohon",
        type: "enum",
        options: enumJenisKelamin
      },
      { key: "alamat", name: "Alamat", desc: "Alamat lengkap tempat tinggal", type: "text" },
      { key: "pekerjaan", name: "Pekerjaan", desc: "Pekerjaan pemohon", type: "text" },
      {
        key: "dokumen",
        name: "Nama Dokumen",
        desc: "Jenis dokumen yang mengalami perbedaan biodata (cth : ijazah, sertifikat, dll)",
        type: "text"
      },
      {
        key: "data_dokumen",
        name: "Data Dokumen",
        desc: "Data dokumen yg berbeda (cth : nama, tempat lahir, tanggal lahir, jenis kelamin, alamat, pekerjaan)",
        type: "text"
      },
      {
        key: "dokumen_a",
        name: "Data pada Dokumen A",
        desc: "Data biodata yang tertulis pada dokumen pertama",
        type: "text"
      },
      {
        key: "dokumen_b",
        name: "Data pada Dokumen B",
        desc: "Data biodata yang tertulis pada dokumen kedua",
        type: "text"
      }
    ]
  },
  {
    id: "skbelumkawin",
    name: "Surat Keterangan Belum Kawin",
    syaratDokumen: [
      {
        key: "pengantar_kelian",
        name: "Pengantar Kelian",
        desc: "Surat Pengantar Kelian Banjar Dinas"
      },
      {
        key: "ktp_kk",
        name: "KTP / KK",
        desc: "Fotokopi KTP atau Kartu Keluarga"
      },
      {
        key: "akta_cerai",
        name: "Akta Cerai",
        desc: "Fotokopi akta cerai (jika berstatus janda/duda)"
      }
    ],
    dataText: [],
    dataPelengkap: [
      { key: "nik", name: "NIK", desc: "Nomor Induk Kependudukan", type: "number" },
      { key: "nama", name: "Nama Lengkap", desc: "Nama sesuai KTP", type: "text" },
      { key: "tempat_lahir", name: "Tempat Lahir", desc: "Tempat lahir pemohon", type: "text" },
      { key: "tanggal_lahir", name: "Tanggal Lahir", desc: "Tanggal lahir pemohon", type: "date" },
      {
        key: "jenis_kelamin",
        name: "Jenis Kelamin",
        desc: "Jenis kelamin pemohon",
        type: "enum",
        options: enumJenisKelamin
      },
      { key: "alamat", name: "Alamat", desc: "Alamat tempat tinggal", type: "text" },
      {
        key: "agama",
        name: "Agama",
        desc: "Agama pemohon",
        type: "enum",
        options: enumAgama
      },
      { key: "pekerjaan", name: "Pekerjaan", desc: "Pekerjaan pemohon", type: "text" }
    ]
  },
  {
    id: "skdomisiliorganisasi",
    name: "Surat Keterangan Domisili Organisasi",
    syaratDokumen: [
      {
        key: "pengantar_kelian",
        name: "Pengantar Kelian",
        desc: "Surat Pengantar Kelian Banjar Dinas"
      },
      {
        key: "skt_organisasi",
        name: "SKT Organisasi",
        desc: "Fotokopi SKT Organisasi atau pengukuhan kelompok"
      },
      {
        key: "susunan_pengurus",
        name: "Susunan Pengurus",
        desc: "Susunan pengurus lengkap dengan kop organisasi"
      }
    ],
    dataText: [],
    dataPelengkap: [
      { key: "nama_organisasi", name: "Nama Organisasi", desc: "Nama resmi organisasi", type: "text" },
      { key: "jenis_organisasi", name: "Jenis Organisasi", desc: "Jenis atau bentuk organisasi", type: "text" },
      { key: "alamat_organisasi", name: "Alamat Organisasi", desc: "Alamat sekretariat organisasi", type: "text" },
      { key: "no_telepon", name: "Nomor Telepon", desc: "Nomor telepon organisasi", type: "text" },
      { key: "nama_pimpinan", name: "Nama Pimpinan", desc: "Nama pimpinan organisasi", type: "text" },
      { key: "keperluan", name: "Keperluan", desc: "Keperluan pembuatan surat", type: "text" }
    ]
  },
  {
    id: "skkelahiran",
    name: "Surat Keterangan Kelahiran",
    syaratDokumen: [
      {
        key: "pengantar_kelian",
        name: "Pengantar Kelian",
        desc: "Surat Pengantar Kelian Banjar Dinas"
      },
      {
        key: "surat_lahir",
        name: "Surat Keterangan Lahir",
        desc: "Surat keterangan lahir dari bidan/dokter (jika ada)"
      }
    ],
    dataText: [],
    dataPelengkap: [
      { key: "nama_anak", name: "Nama Anak", desc: "Nama bayi/anak", type: "text" },
      { key: "tanggal_lahir_anak", name: "Tanggal Lahir Anak", desc: "Tanggal lahir anak", type: "date" },
      { key: "pukul_lahir", name: "Pukul Lahir", desc: "Waktu kelahiran anak", type: "text" },
      { key: "tempat_lahir", name: "Tempat Lahir", desc: "Tempat kelahiran anak", type: "text" },
      {
        key: "jenis_kelamin",
        name: "Jenis Kelamin Anak",
        desc: "Jenis kelamin anak",
        type: "enum",
        options: enumJenisKelamin
      },
      { key: "anak_ke", name: "Anak Ke-", desc: "Urutan kelahiran anak", type: "number" },
      { key: "nik_ibu", name: "NIK Ibu", desc: "NIK ibu kandung", type: "number" },
      { key: "nama_ibu", name: "Nama Ibu", desc: "Nama lengkap ibu", type: "text" },
      { key: "tempat_lahir_ibu", name: "Tempat Lahir Ibu", desc: "Tempat lahir ibu kandung", type: "text" },
      { key: "tanggal_lahir_ibu", name: "Tanggal Lahir Ibu", desc: "Tanggal lahir ibu kandung", type: "date" },
      { key: "pekerjaan_ibu", name: "Pekerjaan Ibu", desc: "Pekerjaan ibu kandung", type: "text" },
      { key: "alamat_ibu", name: "Alamat Ibu", desc: "Alamat ibu kandung", type: "text" },
      { key: "nama_ayah", name: "Nama Ayah", desc: "Nama lengkap ayah", type: "text" },
      { key: "nik_ayah", name: "NIK Ayah", desc: "NIK ayah kandung", type: "number" },
      { key: "tempat_lahir_ayah", name: "Tempat Lahir Ayah", desc: "Tempat lahir ayah kandung", type: "text" },
      { key: "tanggal_lahir_ayah", name: "Tanggal Lahir Ayah", desc: "Tanggal lahir ayah kandung", type: "date" },
      { key: "pekerjaan_ayah", name: "Pekerjaan Ayah", desc: "Pekerjaan ayah kandung", type: "text" },
      { key: "alamat_ayah", name: "Alamat Ayah", desc: "Alamat ayah kandung", type: "text" },
      { key: "nama_pelapor", name: "Nama Pelapor", desc: "Nama pihak yang melaporkan", type: "text" },
      { key: "hubungan_pelapor", name: "Hubungan Pelapor", desc: "Hubungan pelapor dengan anak", type: "text" },
      { key: "alamat_pelapor", name: "Alamat Pelapor", desc: "Alamat pelapor", type: "text" }
    ]

  },
  {
    id: "skkelakuanbaik",
    name: "Surat Keterangan Kelakuan Baik (Pengantar SKCK)",
    syaratDokumen: [
      {
        key: "pengantar_kelian",
        name: "Pengantar Kelian",
        desc: "Surat Pengantar Kelian Banjar Dinas"
      },
      {
        key: "ktp_kk",
        name: "KTP / KK",
        desc: "Fotokopi KTP atau Kartu Keluarga"
      }
    ],
    dataText: [],
    dataPelengkap: [
      { key: "nik", name: "NIK", desc: "Nomor Induk Kependudukan", type: "number" },
      { key: "nama", name: "Nama Lengkap", desc: "Nama sesuai KTP", type: "text" },
      { key: "tempat_lahir", name: "Tempat Lahir", desc: "Tempat lahir", type: "text" },
      { key: "tanggal_lahir", name: "Tanggal Lahir", desc: "Tanggal lahir", type: "date" },
      {
        key: "jenis_kelamin",
        name: "Jenis Kelamin",
        desc: "Jenis kelamin pemohon",
        type: "enum",
        options: enumJenisKelamin
      },
      {
        key: "agama",
        name: "Agama",
        desc: "Agama pemohon",
        type: "enum",
        options: enumAgama
      },
      { key: "alamat", name: "Alamat", desc: "Alamat tempat tinggal", type: "text" },
      { key: "pekerjaan", name: "Pekerjaan", desc: "Pekerjaan pemohon", type: "text" },
      { key: "polsek", name: "Polsek Tujuan", desc: "Polsek tujuan pembuatan SKCK", type: "text" }
    ]

  },
  {
    id: "skkematian",
    name: "Surat Keterangan Kematian",
    syaratDokumen: [
      {
        key: "pengantar_kelian",
        name: "Pengantar Kelian",
        desc: "Surat Pengantar Kelian Banjar Dinas"
      },
      {
        key: "ktp_kk",
        name: "KTP / KK",
        desc: "Fotokopi KTP atau Kartu Keluarga"
      },
      {
        key: "surat_kematian",
        name: "Surat Keterangan Kematian",
        desc: "Surat keterangan kematian dari rumah sakit/dokter (jika ada)"
      }
    ],
    dataText: [],
    dataPelengkap: [
      { key: "nik_pelapor", name: "NIK Pelapor", desc: "Nomor Induk Kependudukan pelapor", type: "number" },
      { key: "nama_pelapor", name: "Nama Pelapor", desc: "Nama lengkap pelapor", type: "text" },
      { key: "pekerjaan_pelapor", name: "Pekerjaan Pelapor", desc: "Pekerjaan pelapor", type: "text" },
      { key: "alamat_pelapor", name: "Alamat Pelapor", desc: "Alamat tempat tinggal pelapor", type: "text" },
      { key: "hubungan_pelapor", name: "Hubungan dengan Almarhum", desc: "Hubungan pelapor dengan almarhum", type: "text" },
      { key: "nama_almarhum", name: "Nama Almarhum", desc: "Nama lengkap almarhum", type: "text" },
      { key: "nik_almarhum", name: "NIK Almarhum", desc: "Nomor Induk Kependudukan almarhum", type: "number" },
      { key: "tempat_lahir_almarhum", name: "Tempat Lahir Almarhum", desc: "Tempat lahir almarhum", type: "text" },
      { key: "tanggal_lahir_almarhum", name: "Tanggal Lahir Almarhum", desc: "Tanggal lahir almarhum", type: "date" },
      { key: "alamat_almarhum", name: "Alamat Almarhum", desc: "Alamat terakhir almarhum", type: "text" },
      {
        key: "agama_almarhum",
        name: "Agama Almarhum",
        desc: "Agama almarhum",
        type: "enum",
        options: enumAgama
      },
      { key: "tanggal_kematian", name: "Tanggal Kematian", desc: "Tanggal meninggal dunia", type: "date" },
      { key: "waktu_kematian", name: "Waktu Kematian", desc: "Waktu meninggal dunia", type: "text" },
      { key: "tempat_kematian", name: "Tempat Kematian", desc: "Tempat meninggal dunia", type: "text" },
      { key: "penyebab_kematian", name: "Penyebab Kematian", desc: "Penyebab meninggal dunia", type: "text" }
    ]
  },
  {
    id: "skpenghasilan",
    name: "Surat Keterangan Penghasilan",
    syaratDokumen: [
      {
        key: "pengantar_kelian",
        name: "Pengantar Kelian",
        desc: "Surat Pengantar Kelian Banjar Dinas"
      },
      {
        key: "ktp_ortu_kk",
        name: "KTP Orang Tua / KK",
        desc: "Fotokopi KTP orang tua atau Kartu Keluarga"
      },
      {
        key: "surat_pernyataan",
        name: "Surat Pernyataan",
        desc: "Surat pernyataan penghasilan bermaterai"
      }
    ],
    dataText: [],
    dataPelengkap: [
      { key: "nama", name: "Nama Lengkap", desc: "Nama pemohon", type: "text" },
      { key: "tempat_lahir", name: "Tempat Lahir", desc: "Tempat lahir", type: "text" },
      { key: "tanggal_lahir", name: "Tanggal Lahir", desc: "Tanggal lahir", type: "date" },
      {
        key: "jenis_kelamin",
        name: "Jenis Kelamin",
        desc: "Jenis kelamin pemohon",
        type: "enum",
        options: enumJenisKelamin
      },
      { key: "alamat", name: "Alamat", desc: "Alamat tempat tinggal", type: "text" },
      { key: "pekerjaan", name: "Pekerjaan", desc: "Pekerjaan pemohon/orang tua", type: "text" },
      { key: "penghasilan", name: "Penghasilan", desc: "Jumlah penghasilan per bulan", type: "number" },
      { key: "alasan", name: "Alasan Permohonan", desc: "Alasan pengajuan surat penghasilan", type: "text" }
    ]
  },
  {
    id: "sktempatusaha",
    name: "Surat Keterangan Tempat Usaha",
    syaratDokumen: [
      {
        key: "pengantar_kelian",
        name: "Pengantar Kelian",
        desc: "Surat Pengantar Kelian Banjar Dinas"
      },
      {
        key: "ktp_kk",
        name: "KTP / KK",
        desc: "Fotokopi KTP atau Kartu Keluarga"
      },
      {
        key: "foto_lokasi",
        name: "Foto Lokasi Usaha",
        desc: "Foto lokasi usaha dicetak dan distempel oleh Kelian"
      },
      {
        key: "dokumen_lahan",
        name: "Dokumen Lahan",
        desc: "SPPT, Sertifikat, atau surat sewa tempat usaha"
      }
    ],
    dataText: [],
    dataPelengkap: [
      { key: "nik", name: "NIK", desc: "Nomor Induk Kependudukan", type: "number" },
      { key: "nama_pemilik", name: "Nama Pemilik", desc: "Nama pemilik usaha", type: "text" },
      { key: "tempat_lahir", name: "Tempat Lahir", desc: "Tempat lahir", type: "text" },
      { key: "tanggal_lahir", name: "Tanggal Lahir", desc: "Tanggal lahir", type: "date" },
      { key: "alamat_pemilik", name: "Alamat Pemilik", desc: "Alamat pemilik usaha", type: "text" },
      { key: "nama_usaha", name: "Nama Usaha", desc: "Nama usaha", type: "text" },
      { key: "bidang_usaha", name: "Bidang Usaha", desc: "Bidang atau jenis usaha", type: "text" },
      { key: "alamat_usaha", name: "Alamat Usaha", desc: "Alamat lokasi usaha", type: "text" },
      { key: "status_tempat", name: "Status Tempat Usaha", desc: "Status kepemilikan tempat usaha", type: "enum", options: enumStatusTempatUsaha },
      { key: "luas_usaha", name: "Luas Tempat Usaha", desc: "Luas tempat usaha (m²)", type: "number" },
      { key: "jumlah_karyawan", name: "Jumlah Karyawan", desc: "Jumlah tenaga kerja", type: "number" },
      { key: "tujuan", name: "Tujuan Pembuatan Surat", desc: "Tujuan pembuatan surat keterangan", type: "text" }
    ]
  },
  {
    id: "sktidakmampu",
    name: "Surat Keterangan Tidak Mampu",
    syaratDokumen: [
      {
        key: "pengantar_kelian",
        name: "Pengantar Kelian",
        desc: "Surat Pengantar Kelian Banjar Dinas"
      },
      {
        key: "ktp_kia_kk",
        name: "KTP / KIA / KK",
        desc: "Fotokopi KTP, KIA, atau Kartu Keluarga"
      }
    ],
    dataText: [],
    dataPelengkap: [
      { key: "nik", name: "NIK", desc: "Nomor Induk Kependudukan pemohon", type: "number" },
      { key: "nama", name: "Nama Lengkap", desc: "Nama lengkap pemohon", type: "text" },
      { key: "tempat_lahir", name: "Tempat Lahir", desc: "Tempat lahir pemohon", type: "text" },
      { key: "tanggal_lahir", name: "Tanggal Lahir", desc: "Tanggal lahir pemohon", type: "date" },
      { key: "alamat", name: "Alamat", desc: "Alamat tempat tinggal pemohon", type: "text" },
      { key: "alasan", name: "Alasan Permohonan", desc: "Alasan pengajuan Surat Keterangan Tidak Mampu", type: "text" }
    ]
  },
  {
    id: "skusaha",
    name: "Surat Keterangan Usaha",
    syaratDokumen: [
      {
        key: "pengantar_kelian",
        name: "Pengantar Kelian",
        desc: "Surat Pengantar Kelian Banjar Dinas"
      },
      {
        key: "ktp_kk",
        name: "KTP / KK",
        desc: "Fotokopi KTP atau Kartu Keluarga"
      },
      {
        key: "foto_lokasi",
        name: "Foto Lokasi Usaha",
        desc: "Foto lokasi usaha dicetak dan distempel oleh Kelian"
      }
    ],
    dataText: [],
    dataPelengkap: [
      { key: "nama", name: "Nama Lengkap", desc: "Nama pemilik usaha", type: "text" },
      {
        key: "jenis_kelamin",
        name: "Jenis Kelamin",
        desc: "Jenis kelamin pemilik usaha",
        type: "enum",
        options: enumJenisKelamin
      },
      { key: "tempat_lahir", name: "Tempat Lahir", desc: "Tempat lahir", type: "text" },
      { key: "tanggal_lahir", name: "Tanggal Lahir", desc: "Tanggal lahir", type: "date" },
      { key: "negara", name: "Kewarganegaraan", desc: "Kewarganegaraan pemilik usaha", type: "text" },
      {
        key: "agama",
        name: "Agama",
        desc: "Agama pemilik usaha",
        type: "enum",
        options: enumAgama
      },
      {
        key: "status_perkawinan",
        name: "Status Perkawinan",
        desc: "Status perkawinan",
        type: "enum",
        options: enumStatusPerkawinan
      },
      { key: "alamat", name: "Alamat", desc: "Alamat tempat tinggal", type: "text" },
      { key: "pekerjaan", name: "Pekerjaan", desc: "Pekerjaan pemilik usaha", type: "text" },
      { key: "jenis_usaha", name: "Jenis Usaha", desc: "Jenis usaha yang dijalankan", type: "text" },
      { key: "alamat_usaha", name: "Alamat Usaha", desc: "Alamat lokasi usaha", type: "text" }
    ]
  },
  {
    id: "skyatimpiatu",
    name: "Surat Keterangan Yatim / Piatu / Yatim Piatu",
    syaratDokumen: [
      {
        key: "pengantar_kelian",
        name: "Pengantar Kelian",
        desc: "Surat Pengantar Kelian Banjar Dinas"
      },
      {
        key: "ktp_kia_kk",
        name: "KTP / KIA / KK",
        desc: "Fotokopi KTP, KIA, atau Kartu Keluarga"
      }
    ],
    dataText: [],
    dataPelengkap: [
      { key: "nik", name: "NIK", desc: "Nomor Induk Kependudukan", type: "number" },
      { key: "nama", name: "Nama Lengkap", desc: "Nama anak", type: "text" },
      { key: "tempat_lahir", name: "Tempat Lahir Anak", desc: "Tempat lahir anak", type: "text" },
      { key: "tanggal_lahir", name: "Tanggal Lahir Anak", desc: "Tanggal lahir anak", type: "date" },
      {
        key: "jenis_kelamin",
        name: "Jenis Kelamin",
        desc: "Jenis kelamin anak",
        type: "enum",
        options: enumJenisKelamin
      },
      { key: "alamat", name: "Alamat", desc: "Alamat tempat tinggal", type: "text" },
      { key: "pekerjaan", name: "Pekerjaan", desc: "Pekerjaan (jika ada)", type: "text" },

      { key: "nama_ayah", name: "Nama Ayah", desc: "Nama ayah kandung", type: "text" },
      {
        key: "status_ayah",
        name: "Status Ayah",
        desc: "Status ayah (hidup / meninggal)",
        type: "enum",
        options: enumStatusHidup
      },
      { key: "nama_ibu", name: "Nama Ibu", desc: "Nama ibu kandung", type: "text" },
      {
        key: "status_ibu",
        name: "Status Ibu",
        desc: "Status ibu (hidup / meninggal)",
        type: "enum",
        options: enumStatusHidup
      }
    ]

  }
];
