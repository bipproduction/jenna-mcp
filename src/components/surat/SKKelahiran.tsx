import _ from "lodash";
import { useEffect, useState } from "react";
import notification from "../notificationGlobal";

export default function SKKelahiran({ data }: { data: any }) {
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
    <div style={{ lineHeight: "1.2" }}>
      {/* HEADER */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <b>
          PEMERINTAH KABUPATEN/KOTA {_.upperCase(data.setting.desaKabupaten)}
        </b>
        <br />
        <b>KECAMATAN {_.upperCase(data.setting.desaKecamatan)}</b>
        <br />
        <b>DESA / KELURAHAN {_.upperCase(data.setting.desaNama)}</b>
        <br />
        Alamat: {data.setting.desaAlamat}
      </div>

      {/* JUDUL */}
      <div style={{ textAlign: "center", margin: "20px 0" }}>
        <b>
          <u>SURAT KETERANGAN KELAHIRAN</u>
        </b>
        <br />
        Nomor : {data.surat.noSurat}
      </div>

      {/* PEMBUKA */}
      <div>
        Yang bertanda tangan di bawah ini, {data.setting.perbekelJabatan}
        {` ${data.setting.desaNama}, Kecamatan ${data.setting.desaKecamatan}, Kabupaten/Kota ${data.setting.desaKabupaten}`}
        , dengan ini menerangkan bahwa:
      </div>

      {/* DATA KELAHIRAN ANAK */}
      <div style={{ marginTop: "20px" }}>
        Telah lahir seorang anak pada:
        <table style={{ width: "100%", marginTop: "5px" }}>
          <tbody>
            <tr>
              <td style={{ width: "200px" }}>Tanggal Lahir</td>
              <td>:</td>
              <td>{getValue("tanggal lahir anak")}</td>
            </tr>
            <tr>
              <td>Pukul</td>
              <td>:</td>
              <td>{getValue("pukul lahir anak")}</td>
            </tr>
            <tr>
              <td>Tempat Kelahiran</td>
              <td>:</td>
              <td>{getValue("tempat lahir anak")}</td>
            </tr>
            <tr>
              <td>Jenis Kelamin</td>
              <td>:</td>
              <td>{getValue("jenis kelamin anak")}</td>
            </tr>
            <tr>
              <td>Anak ke</td>
              <td>:</td>
              <td>{getValue("anak ke")}</td>
            </tr>
            <tr>
              <td>Nama Anak</td>
              <td>:</td>
              <td>{getValue("nama anak")}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* DATA IBU */}
      <div style={{ marginTop: "20px" }}>
        Dari seorang ibu bernama:
        <table style={{ width: "100%", marginTop: "5px" }}>
          <tbody>
            <tr>
              <td style={{ width: "200px" }}>Nama Lengkap Ibu</td>
              <td>:</td>
              <td>{getValue("nama ibu")}</td>
            </tr>
            <tr>
              <td>NIK</td>
              <td>:</td>
              <td>{getValue("nik ibu")}</td>
            </tr>
            <tr>
              <td>Tempat & Tanggal Lahir</td>
              <td>:</td>
              <td>{getValue("tempat tanggal lahir ibu")}</td>
            </tr>
            <tr>
              <td>Pekerjaan</td>
              <td>:</td>
              <td>{getValue("pekerjaan ibu")}</td>
            </tr>
            <tr>
              <td>Alamat</td>
              <td>:</td>
              <td>{getValue("alamat ibu")}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* DATA AYAH */}
      <div style={{ marginTop: "20px" }}>
        Dan seorang ayah bernama:
        <table style={{ width: "100%", marginTop: "5px" }}>
          <tbody>
            <tr>
              <td style={{ width: "200px" }}>Nama Lengkap Ayah</td>
              <td>:</td>
              <td>{getValue("nama ayah")}</td>
            </tr>
            <tr>
              <td>NIK</td>
              <td>:</td>
              <td>{getValue("nik ayah")}</td>
            </tr>
            <tr>
              <td>Tempat & Tanggal Lahir</td>
              <td>:</td>
              <td>{getValue("tempat tanggal lahir ayah")}</td>
            </tr>
            <tr>
              <td>Pekerjaan</td>
              <td>:</td>
              <td>{getValue("pekerjaan ayah")}</td>
            </tr>
            <tr>
              <td>Alamat</td>
              <td>:</td>
              <td>{getValue("alamat ayah")}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* DATA PELAPOR */}
      <div style={{ marginTop: "20px" }}>
        Berdasarkan laporan dari:
        <table style={{ width: "100%", marginTop: "5px" }}>
          <tbody>
            <tr>
              <td style={{ width: "200px" }}>Nama Pelapor</td>
              <td>:</td>
              <td>{getValue("nama pelapor")}</td>
            </tr>
            <tr>
              <td>Hubungan dengan Anak</td>
              <td>:</td>
              <td>{getValue("hubungan pelapor")}</td>
            </tr>
            <tr>
              <td>Alamat</td>
              <td>:</td>
              <td>{getValue("alamat pelapor")}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* PENUTUP */}
      <div style={{ marginTop: "20px", textAlign: "justify" }}>
        Demikian Surat Keterangan Kelahiran ini dibuat dengan sebenarnya agar
        dapat digunakan sebagaimana mestinya.
      </div>

      {/* TEMPAT TANGGAL */}
      <table style={{ width: "100%", marginTop: "20px" }}>
        <tbody>
          <tr>
            <td style={{ width: "200px" }}>Dikeluarkan di</td>
            <td>:</td>
            <td>{data.setting.desaNama}</td>
          </tr>
          <tr>
            <td>Pada tanggal</td>
            <td>:</td>
            <td>{data.surat.createdAt}</td>
          </tr>
        </tbody>
      </table>

      {/* TANDA TANGAN */}
      <div
        style={{
          marginTop: "40px",
          width: "100%",
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <div style={{ textAlign: "center" }}>
          Kepala Desa / Lurah {data.setting.desaNama}
          <br />
          <img src={viewImg || undefined} alt="ttd perbekel" width={100} />{" "}
          <br />
          <u>{data.setting.perbekelNama}</u> <br />
          NIP. {data.setting.perbekelNIP}
        </div>
      </div>
    </div>
  );
}
