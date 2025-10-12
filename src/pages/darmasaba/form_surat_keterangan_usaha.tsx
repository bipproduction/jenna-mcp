/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Accordion,
  Button,
  Card,
  Container,
  Divider,
  FileInput,
  Grid,
  Group,
  Notification,
  Select,
  Stack,
  Text,
  TextInput,
  Textarea,
  Title,
  Tooltip,
} from "@mantine/core";
import { DatePicker } from "@mantine/dates";
import { useForm } from "@mantine/form";
import {
  IconBuildingStore,
  IconCheck,
  IconClipboardText,
  IconFileText,
  IconId,
  IconInfoCircle,
  IconUser,
  IconX,
} from "@tabler/icons-react";
import React from "react";

/* -------------------------
   Types derived from schema
   ------------------------- */
type PemohonData = {
  namaLengkap: string;
  nik: string;
  tempatTanggalLahir: string;
  jenisKelamin: "Laki-laki" | "Perempuan" | "";
  pekerjaan: string;
  alamat: string;
  desaKelurahan: string;
  kecamatan: string;
  kabupatenKota: string;
};

type UsahaData = {
  namaUsaha: string;
  jenisUsaha: string;
  alamatUsaha: string;
  lamaUsaha: string;
  statusTempat: "Milik Sendiri" | "Sewa/Kontrak" | "Pinjam" | "";
};

type PemohonSignature = {
  nama: string;
  tandaTangan: File | null;
};

type Pengesahan = {
  kepalaDesaLurah: string;
  camat?: string;
  stempel?: File | null;
};

export type SkuFormValues = {
  dataPemohon: PemohonData;
  dataUsaha: UsahaData;
  tujuanPembuatan: string;
  tanggalPengajuan: Date | null;
  pemohon: PemohonSignature;
  pengesahan: Pengesahan;
};

/* -------------------------
   Reusable small components
   ------------------------- */

/**
 * FormField:
 * Maps a tiny field descriptor to a Mantine input with label, description and error handling.
 * For brevity each field mapping is explicit — easy to extend to a dynamic mapping.
 */
function FormField(props: {
  id: string;
  label: string;
  description?: string;
  children: React.ReactNode;
}) {
  const { id, label, description, children } = props;
  return (
    <Stack style={{ width: "100%" }}>
      <Group justify="apart" style={{ alignItems: "flex-start" }}>
        <Text fw={600} c="dark" id={`${id}-label`}>
          {label}
        </Text>
        {description ? (
          <Tooltip label={description} withArrow>
            <IconInfoCircle size={18} aria-hidden />
          </Tooltip>
        ) : null}
      </Group>
      <div aria-labelledby={`${id}-label`}>{children}</div>
      {description ? (
        <Text size="xs" c="dimmed">
          {description}
        </Text>
      ) : null}
    </Stack>
  );
}

/**
 * FormSection:
 * Collapsible card/accordion for grouping nested objects (dataPemohon, dataUsaha, pengesahan).
 */
function FormSection(props: {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  defaultOpened?: boolean;
}) {
  const { title, icon, children, defaultOpened = true } = props;
  return (
    <Accordion multiple defaultValue={defaultOpened ? ["section"] : []}>
      <Accordion.Item value="section">
        <Accordion.Control icon={icon ?? <IconClipboardText size={18} />}>
          <Text fw={700}>{title}</Text>
        </Accordion.Control>
        <Accordion.Panel>{children}</Accordion.Panel>
      </Accordion.Item>
    </Accordion>
  );
}

/* -------------------------
   Main Dynamic Form Component
   ------------------------- */

export default function FormSuratKeteranganUsaha() {
  // initial values follow the schema and provide sensible defaults.
  const form = useForm<SkuFormValues>({
    initialValues: {
      dataPemohon: {
        namaLengkap: "",
        nik: "",
        tempatTanggalLahir: "",
        jenisKelamin: "",
        pekerjaan: "",
        alamat: "",
        desaKelurahan: "",
        kecamatan: "",
        kabupatenKota: "",
      },
      dataUsaha: {
        namaUsaha: "",
        jenisUsaha: "",
        alamatUsaha: "",
        lamaUsaha: "",
        statusTempat: "",
      },
      tujuanPembuatan: "",
      tanggalPengajuan: null,
      pemohon: {
        nama: "",
        tandaTangan: null,
      },
      pengesahan: {
        kepalaDesaLurah: "",
        camat: "",
        stempel: null,
      },
    },

    // Validation rules inspired by schema descriptions
    validate: {
      dataPemohon: {
        namaLengkap: (v) =>
          v.trim().length === 0 ? "Nama lengkap harus diisi" : null,
        nik: (v) =>
          v.trim().length === 0
            ? "NIK harus diisi"
            : !/^\d{16}$/.test(v.trim())
              ? "NIK harus berupa 16 digit angka"
              : null,
        tempatTanggalLahir: (v) =>
          v.trim().length === 0 ? "Tempat/tanggal lahir harus diisi" : null,
        jenisKelamin: (v) => (v === "" ? "Pilih jenis kelamin" : null),
        pekerjaan: (v) =>
          v.trim().length === 0 ? "Pekerjaan harus diisi" : null,
        alamat: (v) => (v.trim().length === 0 ? "Alamat harus diisi" : null),
        desaKelurahan: (v) =>
          v.trim().length === 0 ? "Nama desa/kelurahan harus diisi" : null,
        kecamatan: (v) =>
          v.trim().length === 0 ? "Kecamatan harus diisi" : null,
        kabupatenKota: (v) =>
          v.trim().length === 0 ? "Kabupaten/Kota harus diisi" : null,
      },
      dataUsaha: {
        namaUsaha: (v) =>
          v.trim().length === 0 ? "Nama usaha harus diisi" : null,
        jenisUsaha: (v) =>
          v.trim().length === 0 ? "Jenis usaha harus diisi" : null,
        alamatUsaha: (v) =>
          v.trim().length === 0 ? "Alamat usaha harus diisi" : null,
        lamaUsaha: (v) =>
          v.trim().length === 0 ? "Lama usaha harus diisi" : null,
        statusTempat: (v) =>
          v === "" ? "Pilih status kepemilikan tempat usaha" : null,
      },
      tujuanPembuatan: (v) =>
        v.trim().length === 0 ? "Tujuan pembuatan harus diisi" : null,
      tanggalPengajuan: (v) => (v === null ? "Pilih tanggal pengajuan" : null),
      pemohon: {
        nama: (v) =>
          v.trim().length === 0 ? "Nama pemohon harus diisi" : null,
        // tandaTangan optional but we can require at least a file for UX if desired:
        tandaTangan: (_) => null,
      },
      pengesahan: {
        kepalaDesaLurah: (v) =>
          v.trim().length === 0 ? "Nama kepala desa/lurah harus diisi" : null,
        camat: () => null,
        stempel: () => null,
      },
    },
  });

  // Simulated submit handler — replace with real API call.
  const [submitStatus, setSubmitStatus] = React.useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const handleSubmit = (values: SkuFormValues) => {
    // We intentionally don't send anything asynchronously here in this demo.
    // Convert File objects to metadata strings for preview if present.
    const payload = {
      ...values,
      pemohon: {
        ...values.pemohon,
        tandaTangan: values.pemohon.tandaTangan
          ? values.pemohon.tandaTangan.name
          : null,
      },
      pengesahan: {
        ...values.pengesahan,
        stempel: values.pengesahan.stempel
          ? values.pengesahan.stempel.name
          : null,
      },
      tanggalPengajuan: values.tanggalPengajuan
        ? values.tanggalPengajuan.toISOString().slice(0, 10)
        : null,
    };

    // For now: show success and JSON preview
    setSubmitStatus({
      success: true,
      message: "Form berhasil divalidasi. Lihat payload.",
    });

    console.log("SKU payload:", payload);
  };

  const handleReset = () => {
    form.reset();
    setSubmitStatus(null);
  };

  return (
    <Container size={"md"} w={"100%"}>
      <Card shadow="sm" radius="md" p="lg">
        <Stack gap="md">
          <Group justify="apart" gap="sm">
            <Title order={3}>
              <Group>
                <IconClipboardText size={22} />
                <span>Surat Keterangan Usaha (SKU)</span>
              </Group>
            </Title>
            <Text size="sm" c="dimmed">
              Blangko resmi dari desa/kelurahan
            </Text>
          </Group>

          <Text size="sm" c="dimmed">
            Blangko resmi untuk keterangan usaha dari pemerintah desa/kelurahan
            sebagai syarat administrasi.
          </Text>

          {/* Data Pemohon Section */}
          <FormSection title="Data Pemohon" icon={<IconUser size={18} />}>
            <Grid>
              <Grid.Col span={12}>
                <FormField
                  id="namaLengkap"
                  label="Nama Lengkap"
                  description="Nama lengkap pemohon sesuai KTP."
                >
                  <TextInput
                    placeholder="Contoh: Budi Santoso"
                    {...form.getInputProps("dataPemohon.namaLengkap")}
                    aria-describedby="namaLengkap-desc"
                  />
                </FormField>
              </Grid.Col>

              <Grid.Col span={6}>
                <FormField
                  id="nik"
                  label="NIK"
                  description="Nomor Induk Kependudukan (16 digit)."
                >
                  <TextInput
                    placeholder="16 digit NIK"
                    maxLength={16}
                    inputMode="numeric"
                    {...form.getInputProps("dataPemohon.nik")}
                    aria-describedby="nik-desc"
                    leftSection={<IconId size={16} />}
                  />
                </FormField>
              </Grid.Col>

              <Grid.Col span={6}>
                <FormField
                  id="ttl"
                  label="Tempat, Tanggal Lahir"
                  description="Contoh: Denpasar, 1 Januari 1990"
                >
                  <TextInput
                    placeholder="Tempat, Tanggal Lahir"
                    {...form.getInputProps("dataPemohon.tempatTanggalLahir")}
                  />
                </FormField>
              </Grid.Col>

              <Grid.Col span={6}>
                <FormField
                  id="jenisKelamin"
                  label="Jenis Kelamin"
                  description="Pilih jenis kelamin pemohon."
                >
                  <Select
                    placeholder="Pilih"
                    data={["Laki-laki", "Perempuan"]}
                    {...form.getInputProps("dataPemohon.jenisKelamin")}
                  />
                </FormField>
              </Grid.Col>

              <Grid.Col span={6}>
                <FormField
                  id="pekerjaan"
                  label="Pekerjaan"
                  description="Pekerjaan utama pemohon."
                >
                  <TextInput
                    placeholder="Pekerjaan"
                    {...form.getInputProps("dataPemohon.pekerjaan")}
                  />
                </FormField>
              </Grid.Col>

              <Grid.Col span={12}>
                <FormField
                  id="alamat"
                  label="Alamat"
                  description="Alamat lengkap sesuai domisili."
                >
                  <Textarea
                    placeholder="Alamat lengkap"
                    minRows={2}
                    {...form.getInputProps("dataPemohon.alamat")}
                  />
                </FormField>
              </Grid.Col>

              <Grid.Col span={4}>
                <FormField
                  id="desaKelurahan"
                  label="Desa / Kelurahan"
                  description="Nama desa/kelurahan."
                >
                  <TextInput
                    {...form.getInputProps("dataPemohon.desaKelurahan")}
                  />
                </FormField>
              </Grid.Col>

              <Grid.Col span={4}>
                <FormField
                  id="kecamatan"
                  label="Kecamatan"
                  description="Nama kecamatan."
                >
                  <TextInput {...form.getInputProps("dataPemohon.kecamatan")} />
                </FormField>
              </Grid.Col>

              <Grid.Col span={4}>
                <FormField
                  id="kabupatenKota"
                  label="Kabupaten / Kota"
                  description="Nama kabupaten/kota."
                >
                  <TextInput
                    {...form.getInputProps("dataPemohon.kabupatenKota")}
                  />
                </FormField>
              </Grid.Col>
            </Grid>
          </FormSection>

          <Divider />

          {/* Data Usaha Section */}
          <FormSection
            title="Data Usaha"
            icon={<IconBuildingStore size={18} />}
          >
            <Grid>
              <Grid.Col span={6}>
                <FormField id="namaUsaha" label="Nama Usaha">
                  <TextInput
                    placeholder="Nama usaha"
                    {...form.getInputProps("dataUsaha.namaUsaha")}
                  />
                </FormField>
              </Grid.Col>

              <Grid.Col span={6}>
                <FormField
                  id="jenisUsaha"
                  label="Jenis Usaha"
                  description="Contoh: warung makan, bengkel, toko kelontong"
                >
                  <TextInput
                    placeholder="Jenis usaha"
                    {...form.getInputProps("dataUsaha.jenisUsaha")}
                  />
                </FormField>
              </Grid.Col>

              <Grid.Col span={12}>
                <FormField id="alamatUsaha" label="Alamat Usaha">
                  <Textarea
                    placeholder="Alamat lengkap lokasi usaha"
                    {...form.getInputProps("dataUsaha.alamatUsaha")}
                  />
                </FormField>
              </Grid.Col>

              <Grid.Col span={6}>
                <FormField
                  id="lamaUsaha"
                  label="Lama Usaha"
                  description="Contoh: 3 tahun"
                >
                  <TextInput
                    placeholder="Lama usaha (mis. 3 tahun)"
                    {...form.getInputProps("dataUsaha.lamaUsaha")}
                  />
                </FormField>
              </Grid.Col>

              <Grid.Col span={6}>
                <FormField
                  id="statusTempat"
                  label="Status Tempat"
                  description="Pilih status kepemilikan tempat usaha"
                >
                  <Select
                    placeholder="Pilih..."
                    data={["Milik Sendiri", "Sewa/Kontrak", "Pinjam"]}
                    {...form.getInputProps("dataUsaha.statusTempat")}
                  />
                </FormField>
              </Grid.Col>
            </Grid>
          </FormSection>

          <Divider />

          {/* Tujuan & Tanggal */}
          <Grid>
            <Grid.Col span={8}>
              <FormField
                id="tujuanPembuatan"
                label="Tujuan Pembuatan"
                description="Contoh: pengajuan kredit bank"
              >
                <Textarea
                  placeholder="Tujuan permohonan SKU"
                  minRows={2}
                  {...form.getInputProps("tujuanPembuatan")}
                />
              </FormField>
            </Grid.Col>

            <Grid.Col span={4}>
              <FormField
                id="tanggalPengajuan"
                label="Tanggal Pengajuan"
                description="Tanggal pemohon mengajukan permohonan."
              >
                <DatePicker
                  value={form.values.tanggalPengajuan}
                  onChange={(d) =>
                    form.setFieldValue("tanggalPengajuan", d as any)
                  }
                  aria-label="Tanggal Pengajuan"
                />
              </FormField>
            </Grid.Col>
          </Grid>

          <Divider />

          {/* Pemohon Signature */}
          <FormSection
            title="Pemohon (Tanda Tangan)"
            icon={<IconFileText size={18} />}
          >
            <Grid>
              <Grid.Col span={6}>
                <FormField
                  id="pemohonNama"
                  label="Nama Pemohon"
                  description="Ditulis ulang sebagai tanda tangan."
                >
                  <TextInput
                    {...form.getInputProps("pemohon.nama")}
                    placeholder="Nama pemohon"
                  />
                </FormField>
              </Grid.Col>

              <Grid.Col span={6}>
                <FormField
                  id="tandaTangan"
                  label="Tanda Tangan (scan/file)"
                  description="Unggah file tanda tangan (scan)."
                >
                  <FileInput
                    placeholder="Pilih file"
                    accept="image/*, .pdf"
                    value={form.values.pemohon.tandaTangan}
                    onChange={(f) =>
                      form.setFieldValue("pemohon.tandaTangan", f)
                    }
                  />
                </FormField>
              </Grid.Col>
            </Grid>
          </FormSection>

          <Divider />

          {/* Pengesahan */}
          <FormSection title="Pengesahan" icon={<IconCheck size={18} />}>
            <Grid>
              <Grid.Col span={6}>
                <FormField id="kepalaDesa" label="Kepala Desa / Lurah">
                  <TextInput
                    {...form.getInputProps("pengesahan.kepalaDesaLurah")}
                  />
                </FormField>
              </Grid.Col>

              <Grid.Col span={6}>
                <FormField id="camat" label="Camat (opsional)">
                  <TextInput {...form.getInputProps("pengesahan.camat")} />
                </FormField>
              </Grid.Col>

              <Grid.Col span={12}>
                <FormField
                  id="stempel"
                  label="Stempel (opsional)"
                  description="Unggah gambar stempel resmi jika tersedia."
                >
                  <FileInput
                    placeholder="Pilih file stempel"
                    accept="image/*, .pdf"
                    value={form.values.pengesahan.stempel}
                    onChange={(f) =>
                      form.setFieldValue("pengesahan.stempel", f)
                    }
                  />
                </FormField>
              </Grid.Col>
            </Grid>
          </FormSection>

          {/* Submit / Reset actions */}
          <Group justify="right" gap="sm">
            <Button
              variant="default"
              onClick={handleReset}
              leftSection={<IconX size={16} />}
            >
              Reset
            </Button>
            <Button
              onClick={() => {
                const result = form.validate();
                if (result.hasErrors) {
                  setSubmitStatus({
                    success: false,
                    message:
                      "Terdapat kesalahan pada form. Mohon periksa kembali.",
                  });
                  // scroll to first error? could enhance later.
                  return;
                }
                handleSubmit(form.values);
              }}
              leftSection={<IconCheck size={16} />}
            >
              Submit
            </Button>
          </Group>

          {/* Submission feedback */}
          {submitStatus ? (
            <Notification
              color={submitStatus.success ? "teal" : "red"}
              icon={submitStatus.success ? <IconCheck /> : <IconX />}
            >
              {submitStatus.message}
            </Notification>
          ) : null}
        </Stack>
      </Card>
    </Container>
  );
}
