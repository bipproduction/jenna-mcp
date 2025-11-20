import _ from "lodash";

export default function SKDomisiliOrganisasi({ data }: { data: any }) {
   const getValue = (jenis: string) =>
      _.upperFirst(
         data.surat.dataText.find((item: any) => item.jenis === jenis)?.value || ""
      );

   return (
      <div style={{ lineHeight: "1.3" }}>
         {/* HEADER */}
         <div style={{ textAlign: "center", marginBottom: "10px" }}>
            <b>PEMERINTAH KABUPATEN {_.upperCase(data.setting.desaKabupaten)}</b><br />
            <b>KECAMATAN {_.upperCase(data.setting.desaKecamatan)}</b><br />
            <b>DESA / KELURAHAN {_.upperCase(data.setting.desaNama)}</b><br />
            Alamat: {data.setting.desaAlamat}<br />
            Kode Pos: {data.setting.desaPos}
         </div>

         {/* JUDUL */}
         <div style={{ textAlign: "center", margin: "20px 0" }}>
            <b><u>SURAT KETERANGAN DOMISILI ORGANISASI</u></b><br />
            Nomor: {data.surat.noSurat}
         </div>

         {/* YANG BERTANDA TANGAN */}
         <div style={{ marginTop: "15px" }}>
            Yang bertanda tangan di bawah ini:
            <table style={{ width: "100%", marginTop: "5px" }}>
               <tbody>
                  <tr>
                     <td style={{ width: "160px" }}>Nama</td>
                     <td style={{ width: "10px" }}>:</td>
                     <td>{data.setting.perbekelNama}</td>
                  </tr>
                  <tr>
                     <td>Jabatan</td>
                     <td>:</td>
                     <td>{data.setting.perbekelJabatan}</td>
                  </tr>
                  <tr>
                     <td>Alamat Kantor</td>
                     <td>:</td>
                     <td>{data.setting.desaAlamat}</td>
                  </tr>
               </tbody>
            </table>
         </div>

         {/* IDENTITAS ORANG YG MEMINTA SURAT */}
         <div style={{ marginTop: "20px" }}>
            Dengan ini menerangkan bahwa:
            <table style={{ width: "100%", marginTop: "5px" }}>
               <tbody>
                  <tr><td style={{ width: "160px" }}>Nama Organisasi</td><td style={{ width: "10px" }}>:</td><td>{getValue("nama")}</td></tr>
                  <tr><td>Jenis Organisasi</td><td>:</td><td>{getValue("jenis kelamin")}</td></tr>
                  <tr><td>Alamat</td><td>:</td><td>{getValue("tempat tanggal lahir")}</td></tr>
                  <tr><td>Nomor Telepon</td><td>:</td><td>{getValue("negara")}</td></tr>
                  <tr><td>Nama Pimpinan</td><td>:</td><td>{getValue("agama")}</td></tr>
               </tbody>
            </table>
         </div>

         <div style={{ marginTop: "20px" }}>
            Benar bahwa organisasi tersebut berdomisili di wilayah Desa / Kelurahan {data.setting.desaNama}, Kecamatan {data.setting.desaKecamatan}, Kabupaten {data.setting.desaKabupaten}.
            Dan sampai saat ini masih aktif melakukan kegiatan sesuai dengan bidangnya.<br />
            Surat keterangan ini dibuat untuk keperluan {getValue("keperluan")}.
         </div>

         <div style={{ marginTop: "20px" }}>
            Demikian surat keterangan ini dibuat dengan sebenarnya agar dapat digunakan sebagaimana mestinya.
         </div>

         <div style={{ marginTop: "20px" }}>
            Dikeluarkan di {data.setting.desaNama} <br />
            Pada tanggal {data.surat.createdAt}
         </div>

         {/* TANDA TANGAN */}
         <div style={{ marginTop: "40px", display: "flex", justifyContent: "flex-end", width: "100%" }}>
            <div style={{ textAlign: "center" }}>

               <br /><br />
               Kepala Desa / Lurah {data.setting.desaNama}
               <br /><br /><br /><br />
               {data.setting.perbekelNama} <br />
               NIP. {data.setting.perbekelNIP}
            </div>
         </div>

      </div>
   );
}
