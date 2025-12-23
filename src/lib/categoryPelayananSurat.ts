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
      { key: "nik", name: "NIK", desc: "Nomor Induk Kependudukan" },
      { key: "nama", name: "Nama Lengkap", desc: "Nama sesuai KTP" },
      { key: "tempat_lahir", name: "Tempat Lahir", desc: "Tempat lahir pemohon" },
      { key: "tanggal_lahir", name: "Tanggal Lahir", desc: "Tanggal lahir pemohon" },
      { key: "jenis_kelamin", name: "Jenis Kelamin", desc: "Jenis kelamin pemohon" },
      { key: "alamat", name: "Alamat", desc: "Alamat lengkap tempat tinggal" },
      { key: "pekerjaan", name: "Pekerjaan", desc: "Pekerjaan pemohon" },
      { key: "dokumen", name: "Nama Dokumen", desc: "Jenis dokumen yang mengalami perbedaan biodata (cth : ijazah, sertifikat, dll)" },
      { key: "data_dokumen", name: "Data Dokumen", desc: "Data dokumen yg berbeda (cth : nama, tempat lahir, tanggal lahir, jenis kelamin, alamat, pekerjaan)" },
      { key: "dokumen_a", name: "Data pada Dokumen A", desc: "Data biodata yang tertulis pada dokumen pertama" },
      { key: "dokumen_b", name: "Data pada Dokumen B", desc: "Data biodata yang tertulis pada dokumen kedua" }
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
      { key: "nik", name: "NIK", desc: "Nomor Induk Kependudukan" },
      { key: "nama", name: "Nama Lengkap", desc: "Nama sesuai KTP" },
      { key: "tempat_lahir", name: "Tempat Lahir", desc: "Tempat lahir pemohon" },
      { key: "tanggal_lahir", name: "Tanggal Lahir", desc: "Tanggal lahir pemohon" },
      { key: "jenis_kelamin", name: "Jenis Kelamin", desc: "Jenis kelamin pemohon" },
      { key: "alamat", name: "Alamat", desc: "Alamat tempat tinggal" },
      { key: "agama", name: "Agama", desc: "Agama pemohon" },
      { key: "pekerjaan", name: "Pekerjaan", desc: "Pekerjaan pemohon" }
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
      { key: "nama_organisasi", name: "Nama Organisasi", desc: "Nama resmi organisasi" },
      { key: "jenis_organisasi", name: "Jenis Organisasi", desc: "Jenis atau bentuk organisasi" },
      { key: "alamat_organisasi", name: "Alamat Organisasi", desc: "Alamat sekretariat organisasi" },
      { key: "no_telepon", name: "Nomor Telepon", desc: "Nomor telepon organisasi" },
      { key: "nama_pimpinan", name: "Nama Pimpinan", desc: "Nama pimpinan organisasi" },
      { key: "keperluan", name: "Keperluan", desc: "Keperluan pembuatan surat" }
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
      { key: "nama_anak", name: "Nama Anak", desc: "Nama bayi/anak" },
      { key: "tanggal_lahir_anak", name: "Tanggal Lahir Anak", desc: "Tanggal lahir anak" },
      { key: "pukul_lahir", name: "Pukul Lahir", desc: "Waktu kelahiran anak" },
      { key: "tempat_lahir", name: "Tempat Lahir", desc: "Tempat kelahiran anak" },
      { key: "jenis_kelamin", name: "Jenis Kelamin Anak", desc: "Jenis kelamin anak" },
      { key: "anak_ke", name: "Anak Ke-", desc: "Urutan kelahiran anak" },
      { key: "nik_ibu", name: "NIK Ibu", desc: "NIK ibu kandung" },
      { key: "nama_ibu", name: "Nama Ibu", desc: "Nama lengkap ibu" },
      { key: "tempat_lahir_ibu", name: "Tempat Lahir Ibu", desc: "Tempat lahir ibu kandung" },
      { key: "tanggal_lahir_ibu", name: "Tanggal Lahir Ibu", desc: "Tanggal lahir ibu kandung" },
      { key: "pekerjaan_ibu", name: "Pekerjaan Ibu", desc: "Pekerjaan ibu kandung" },
      { key: "alamat_ibu", name: "Alamat Ibu", desc: "Alamat ibu kandung" },
      { key: "nama_ayah", name: "Nama Ayah", desc: "Nama lengkap ayah" },
      { key: "nik_ayah", name: "NIK Ayah", desc: "NIK ayah kandung" },
      { key: "tempat_lahir_ayah", name: "Tempat Lahir Ayah", desc: "Tempat lahir ayah kandung" },
      { key: "tanggal_lahir_ayah", name: "Tanggal Lahir Ayah", desc: "Tanggal lahir ayah kandung" },
      { key: "pekerjaan_ayah", name: "Pekerjaan Ayah", desc: "Pekerjaan ayah kandung" },
      { key: "alamat_ayah", name: "Alamat Ayah", desc: "Alamat ayah kandung" },
      { key: "nama_pelapor", name: "Nama Pelapor", desc: "Nama pihak yang melaporkan" },
      { key: "hubungan_pelapor", name: "Hubungan Pelapor", desc: "Hubungan pelapor dengan anak" },
      { key: "alamat_pelapor", name: "Alamat Pelapor", desc: "Alamat pelapor" }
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
      { key: "nik", name: "NIK", desc: "Nomor Induk Kependudukan" },
      { key: "nama", name: "Nama Lengkap", desc: "Nama sesuai KTP" },
      { key: "tempat_lahir", name: "Tempat Lahir", desc: "Tempat lahir" },
      { key: "tanggal_lahir", name: "Tanggal Lahir", desc: "Tanggal lahir" },
      { key: "jenis_kelamin", name: "Jenis Kelamin", desc: "Jenis kelamin pemohon" },
      { key: "agama", name: "Agama", desc: "Agama pemohon" },
      { key: "alamat", name: "Alamat", desc: "Alamat tempat tinggal" },
      { key: "pekerjaan", name: "Pekerjaan", desc: "Pekerjaan pemohon" },
      { key: "polsek", name: "Polsek Tujuan", desc: "Polsek tujuan pembuatan SKCK" }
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
      { key: "nik_pelapor", name: "NIK Pelapor", desc: "Nomor Induk Kependudukan pelapor" },
      { key: "nama_pelapor", name: "Nama Pelapor", desc: "Nama lengkap pelapor" },
      { key: "pekerjaan_pelapor", name: "Pekerjaan Pelapor", desc: "Pekerjaan pelapor" },
      { key: "alamat_pelapor", name: "Alamat Pelapor", desc: "Alamat tempat tinggal pelapor" },
      { key: "hubungan_pelapor", name: "Hubungan dengan Almarhum", desc: "Hubungan pelapor dengan almarhum" },
      { key: "nama_almarhum", name: "Nama Almarhum", desc: "Nama lengkap almarhum" },
      { key: "nik_almarhum", name: "NIK Almarhum", desc: "Nomor Induk Kependudukan almarhum" },
      { key: "tempat_lahir_almarhum", name: "Tempat Lahir Almarhum", desc: "Tempat lahir almarhum" },
      { key: "tanggal_lahir_almarhum", name: "Tanggal Lahir Almarhum", desc: "Tanggal lahir almarhum" },
      { key: "alamat_almarhum", name: "Alamat Almarhum", desc: "Alamat terakhir almarhum" },
      { key: "agama_almarhum", name: "Agama Almarhum", desc: "Agama almarhum" },
      { key: "tanggal_kematian", name: "Tanggal Kematian", desc: "Tanggal meninggal dunia" },
      { key: "waktu_kematian", name: "Waktu Kematian", desc: "Waktu meninggal dunia" },
      { key: "tempat_kematian", name: "Tempat Kematian", desc: "Tempat meninggal dunia" },
      { key: "penyebab_kematian", name: "Penyebab Kematian", desc: "Penyebab meninggal dunia" }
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
      { key: "nama", name: "Nama Lengkap", desc: "Nama pemohon" },
      { key: "tempat_lahir", name: "Tempat Lahir", desc: "Tempat lahir" },
      { key: "tanggal_lahir", name: "Tanggal Lahir", desc: "Tanggal lahir" },
      { key: "jenis_kelamin", name: "Jenis Kelamin", desc: "Jenis kelamin pemohon" },
      { key: "alamat", name: "Alamat", desc: "Alamat tempat tinggal" },
      { key: "pekerjaan", name: "Pekerjaan", desc: "Pekerjaan pemohon/orang tua" },
      { key: "penghasilan", name: "Penghasilan", desc: "Jumlah penghasilan per bulan" },
      { key: "alasan", name: "Alasan Permohonan", desc: "Alasan pengajuan surat penghasilan" }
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
      { key: "nik", name: "NIK", desc: "Nomor Induk Kependudukan" },
      { key: "nama_pemilik", name: "Nama Pemilik", desc: "Nama pemilik usaha" },
      { key: "tempat_lahir", name: "Tempat Lahir", desc: "Tempat lahir" },
      { key: "tanggal_lahir", name: "Tanggal Lahir", desc: "Tanggal lahir" },
      { key: "alamat_pemilik", name: "Alamat Pemilik", desc: "Alamat pemilik usaha" },
      { key: "nama_usaha", name: "Nama Usaha", desc: "Nama usaha" },
      { key: "bidang_usaha", name: "Bidang Usaha", desc: "Bidang atau jenis usaha" },
      { key: "alamat_usaha", name: "Alamat Usaha", desc: "Alamat lokasi usaha" },
      { key: "status_tempat", name: "Status Tempat Usaha", desc: "Status kepemilikan tempat usaha" },
      { key: "luas_usaha", name: "Luas Tempat Usaha", desc: "Luas tempat usaha (m²)" },
      { key: "jumlah_karyawan", name: "Jumlah Karyawan", desc: "Jumlah tenaga kerja" },
      { key: "tujuan", name: "Tujuan Pembuatan Surat", desc: "Tujuan pembuatan surat keterangan" }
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
      {
        key: "nik",
        name: "NIK",
        desc: "Nomor Induk Kependudukan pemohon"
      },
      {
        key: "nama",
        name: "Nama Lengkap",
        desc: "Nama lengkap pemohon"
      },
      {
        key: "tempat_lahir",
        name: "Tempat Lahir",
        desc: "Tempat lahir pemohon"
      },
      {
        key: "tanggal_lahir",
        name: "Tanggal Lahir",
        desc: "Tanggal lahir pemohon"
      },
      {
        key: "alamat",
        name: "Alamat",
        desc: "Alamat tempat tinggal pemohon"
      },
      {
        key: "alasan",
        name: "Alasan Permohonan",
        desc: "Alasan pengajuan Surat Keterangan Tidak Mampu"
      }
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
      { key: "nama", name: "Nama Lengkap", desc: "Nama pemilik usaha" },
      { key: "jenis_kelamin", name: "Jenis Kelamin", desc: "Jenis kelamin pemilik usaha" },
      { key: "tempat_lahir", name: "Tempat Lahir", desc: "Tempat lahir" },
      { key: "tanggal_lahir", name: "Tanggal Lahir", desc: "Tanggal lahir" },
      { key: "negara", name: "Kewarganegaraan", desc: "Kewarganegaraan pemilik usaha" },
      { key: "agama", name: "Agama", desc: "Agama pemilik usaha" },
      { key: "status_perkawinan", name: "Status Perkawinan", desc: "Status perkawinan" },
      { key: "alamat", name: "Alamat", desc: "Alamat tempat tinggal" },
      { key: "pekerjaan", name: "Pekerjaan", desc: "Pekerjaan pemilik usaha" },
      { key: "jenis_usaha", name: "Jenis Usaha", desc: "Jenis usaha yang dijalankan" },
      { key: "alamat_usaha", name: "Alamat Usaha", desc: "Alamat lokasi usaha" }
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
      { key: "nik", name: "NIK", desc: "Nomor Induk Kependudukan" },
      { key: "nama", name: "Nama Lengkap", desc: "Nama anak" },
      { key: "tempat_lahir", name: "Tempat Lahir Anak", desc: "Tempat lahir anak" },
      { key: "tanggal_lahir", name: "Tanggal Lahir Anak", desc: "Tanggal lahir anak" },
      { key: "jenis_kelamin", name: "Jenis Kelamin", desc: "Jenis kelamin anak" },
      { key: "alamat", name: "Alamat", desc: "Alamat tempat tinggal" },
      { key: "pekerjaan", name: "Pekerjaan", desc: "Pekerjaan (jika ada)" },
      { key: "nama_ayah", name: "Nama Ayah", desc: "Nama ayah kandung" },
      { key: "status_ayah", name: "Status Ayah", desc: "Status ayah (hidup / meninggal)" },
      { key: "nama_ibu", name: "Nama Ibu", desc: "Nama ibu kandung" },
      { key: "status_ibu", name: "Status Ibu", desc: "Status ibu (hidup / meninggal)" }
    ]
  }
];
