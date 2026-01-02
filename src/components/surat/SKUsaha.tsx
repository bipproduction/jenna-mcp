import _ from "lodash";
import { useEffect, useState } from "react";
import notification from "../notificationGlobal";

export default function SKUsaha({ data }: { data: any }) {
  const [viewImg, setViewImg] = useState<string>("");
  const getValue = (jenis: string) =>
    _.upperFirst(
      data.surat.dataText.find((item: any) => item.jenis === jenis)?.value ||
        "",
    );

  const loadImage = async () => {
    try {
      setViewImg("");
      if (!data.setting.perbekelTTD) return;

      const urlApi =
        "/api/pengaduan/image?folder=lainnya&fileName=" +
        data.setting.perbekelTTD;
      // Fetch manual agar mendapatkan Response asli
      const res = await fetch(urlApi);
      if (!res.ok)
        return notification({
          title: "Error",
          message: "Failed to load image sign",
          type: "error",
        });
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);

      setViewImg(url);
    } catch (err) {
      console.error("Gagal load gambar:", err);
    }
  };

  useEffect(() => {
    loadImage();
  }, [data]);

  return (
    <div style={{ lineHeight: "1.3" }}>
      {/* HEADER */}
      <div style={{ textAlign: "center", marginBottom: "10px" }}>
        <b>PEMERINTAH KABUPATEN {_.upperCase(data.setting.desaKabupaten)}</b>
        <br />
        <b>KECAMATAN {_.upperCase(data.setting.desaKecamatan)}</b>
        <br />
        <b>DESA / KELURAHAN {_.upperCase(data.setting.desaNama)}</b>
        <br />
        Alamat: {data.setting.desaAlamat}
        <br />
        Kode Pos: {data.setting.desaPos}
      </div>

      {/* JUDUL */}
      <div style={{ textAlign: "center", margin: "15px 0" }}>
        <b>
          <u>SURAT KETERANGAN USAHA</u>
        </b>
        <br />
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
              <td>Kecamatan</td>
              <td>:</td>
              <td>{data.setting.desaKecamatan}</td>
            </tr>
            <tr>
              <td>Kabupaten</td>
              <td>:</td>
              <td>{data.setting.desaKabupaten}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* IDENTITAS ORANG YG MEMINTA SURAT */}
      <div style={{ marginTop: "20px" }}>
        Dengan ini menerangkan dengan sesungguhnya bahwa:
        <table style={{ width: "100%", marginTop: "5px" }}>
          <tbody>
            <tr>
              <td style={{ width: "160px" }}>Nama</td>
              <td style={{ width: "10px" }}>:</td>
              <td>{getValue("nama")}</td>
            </tr>
            <tr>
              <td>Jenis Kelamin</td>
              <td>:</td>
              <td>{getValue("jenis_kelamin")}</td>
            </tr>
            <tr>
              <td>Tempat / Tanggal Lahir</td>
              <td>:</td>
              <td>{`${getValue("tempat_lahir")}, ${getValue("tanggal_lahir")}`}</td>
            </tr>
            <tr>
              <td>Warga Negara</td>
              <td>:</td>
              <td>{getValue("negara")}</td>
            </tr>
            <tr>
              <td>Agama</td>
              <td>:</td>
              <td>{getValue("agama")}</td>
            </tr>
            <tr>
              <td>Status</td>
              <td>:</td>
              <td>{getValue("status_perkawinan")}</td>
            </tr>
            <tr>
              <td>Pekerjaan</td>
              <td>:</td>
              <td>{getValue("pekerjaan")}</td>
            </tr>
            <tr>
              <td>Alamat</td>
              <td>:</td>
              <td>{getValue("alamat")}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* DOMISILI */}
      <div style={{ marginTop: "20px" }}>
        Bahwa orang tersebut di atas benar-benar penduduk:
        <table style={{ width: "100%", marginTop: "5px" }}>
          <tbody>
            <tr>
              <td style={{ width: "160px" }}>Desa / Kelurahan</td>
              <td style={{ width: "10px" }}>:</td>
              <td>{data.setting.desaNama}</td>
            </tr>
            <tr>
              <td>Kecamatan</td>
              <td>:</td>
              <td>{data.setting.desaKecamatan}</td>
            </tr>
            <tr>
              <td>Kabupaten</td>
              <td>:</td>
              <td>{data.setting.desaKabupaten}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* USAHA */}
      <div style={{ marginTop: "20px" }}>
        Dan yang bersangkutan benar memiliki usaha:
        <table style={{ width: "100%", marginTop: "5px" }}>
          <tbody>
            <tr>
              <td style={{ width: "160px" }}>Jenis Usaha</td>
              <td style={{ width: "10px" }}>:</td>
              <td>{getValue("jenis_usaha")}</td>
            </tr>
            <tr>
              <td>Alamat Usaha</td>
              <td>:</td>
              <td>{getValue("alamat_usaha")}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: "20px" }}>
        Surat keterangan ini dibuat dengan sebenarnya untuk dipergunakan
        sebagaimana mestinya.
      </div>

      <div style={{ marginTop: "20px" }}>
        Dikeluarkan di {data.setting.desaNama} <br />
        Pada tanggal {data.surat.createdAt}
      </div>

      {/* TANDA TANGAN */}
      <div
        style={{
          marginTop: "10px",
          display: "flex",
          justifyContent: "flex-end",
          width: "100%",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <br />
          Kepala Desa / Lurah {data.setting.desaNama}
          <br />
          <br />
          <img src={viewImg || undefined} alt="ttd perbekel" width={100} />
          <br />
          <u>{data.setting.perbekelNama}</u> <br />
          NIP. {data.setting.perbekelNIP}
        </div>
      </div>
    </div>
  );
}
