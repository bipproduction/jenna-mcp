import _ from "lodash";

export default function SKTidakMampu({ data }: { data: any }) {
   const getValue = (key: string) =>
      _.upperFirst(data.surat.dataText.find((i: any) => i.jenis === key)?.value || "");

   return (
      <div style={{ lineHeight: "1.5" }}>
         {/* TITLE */}
         <div style={{ textAlign: "center", marginBottom: "20px" }}>
            <b style={{ fontSize: "16px" }}>SURAT KETERANGAN TIDAK MAMPU</b><br />
            Nomor: {data.surat.noSurat}
         </div>

         {/* ISI */}
         <div>
            <div style={{ marginBottom: "10px" }}>
               Yang bertanda tangan dibawah ini, saya
            </div>

            {/* DATA PEJABAT */}
            <div style={{ marginLeft: "20px" }}>

               <Row label="Nama" value={data.setting.perbekelNama} />
               <Row label="Alamat" value={data.setting.desaAlamat} />
               <Row label="Jabatan" value={data.setting.perbekelJabatan} />

            </div>

            <br />

            <div>Dengan ini menerangkan bahwa:</div>

            {/* DATA WARGA */}
            <div style={{ marginLeft: "20px" }}>

               <Row label="Nama" value={getValue("nama")} />
               <Row label="Tempat Tgl Lahir" value={getValue("tempat tanggal lahir")} />
               <Row label="Alamat" value={getValue("alamat")} />
               <Row label="NIK" value={getValue("nik")} />

            </div>

            <br />

            <p style={{ textAlign: "justify" }}>
               Orang tersebut benar-benar penduduk desa {data.setting.desaNama} dan termasuk keluarga tidak mampu.
               Surat keterangan ini dipergunakan untuk
               <b>{getValue("alasan permohonan")}.</b>
            </p>

            <p style={{ textAlign: "justify" }}>
               Demikian surat keterangan ini kami buat dengan sebenar-benarnya untuk dapat dipergunakan
               sebagaimana mestinya.
            </p>

            <br /><br />

            {/* TANDA TANGAN */}
            <div style={{ width: "100%", display: "flex", justifyContent: "flex-end" }}>
               <div style={{ textAlign: "center" }}>
                  {data.setting.desaNama}, {data.surat.createdAt} <br /><br /><br />

                  <b><u>{data.setting.perbekelNama}</u></b><br />
                  {data.setting.perbekelJabatan + " " + data.setting.desaNama}
               </div>
            </div>
         </div>
      </div>
   );
}

function Row({ label, value }: { label: string, value: string }) {
   return (
      <div style={{ display: "flex", marginBottom: "4px" }}>
         <div style={{ width: "180px" }}>{label}</div>
         <div style={{ width: "10px" }}>:</div>
         <div>{value}</div>
      </div>
   );
}
