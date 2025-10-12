/* eslint-disable @typescript-eslint/no-explicit-any */
// pages/surat-keterangan-belum-kawin/page.tsx
import { useState } from "react";
import {
  Container,
  Card,
  Stack,
  Title,
  Text,
  Divider,
  Group,
  SimpleGrid,
  TextInput,
  Textarea,
  Select,
  RadioGroup,
  Radio,
  FileInput,
  Button,
  Tooltip,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { DatePicker } from "@mantine/dates";
import { showNotification } from "@mantine/notifications";
import {
  IconFileText,
  IconUser,
  IconId,
  IconMapPin,
  IconCalendar,
  IconBuildingStore,
  IconBadge,
  IconUpload,
  IconCheck,
  IconX,
  IconAlertCircle,
} from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";

export default function FormSuratKeteranganBelumKawin() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [ttdPreview, setTtdPreview] = useState<string | null>(null);
  const [stempelPreview, setStempelPreview] = useState<string | null>(null);

  // Mantine form state + validation rules
  const form = useForm({
    initialValues: {
      instansiPenerbit: {
        kabupatenKota: "",
        kecamatan: "",
        desaKelurahan: "",
        nomorSurat: "",
      },
      dataPemohon: {
        namaLengkap: "",
        nik: "",
        tempatTanggalLahir: "",
        jenisKelamin: "Laki-laki",
        agama: "Islam",
        pekerjaan: "",
        alamat: "",
        statusPerkawinan: "Belum Kawin",
      },
      isiSurat: {
        pernyataan:
          "Yang bertanda tangan di bawah ini menerangkan bahwa yang bersangkutan benar-benar belum pernah menikah sampai dengan tanggal surat ini.",
        tujuan: "",
      },
      tanggalPenerbitan: null,
      pengesahan: {
        kepalaDesaLurah: "",
        jabatan: "",
        tandaTangan: null,
        stempel: null,
      },
    },
    validate: {
      instansiPenerbit: {
        kabupatenKota: (value: any) =>
          value.trim().length > 0 ? null : "Kabupaten/Kota wajib diisi.",
        kecamatan: (value: any) =>
          value.trim().length > 0 ? null : "Kecamatan wajib diisi.",
        desaKelurahan: (value: any) =>
          value.trim().length > 0 ? null : "Desa/Kelurahan wajib diisi.",
        nomorSurat: (value: any) =>
          value.trim().length > 0 ? null : "Nomor surat wajib diisi.",
      },
      dataPemohon: {
        namaLengkap: (value: any) =>
          value.trim() ? null : "Nama lengkap wajib diisi.",
        nik: (value: any) =>
          /^\d{16}$/.test(value)
            ? null
            : "NIK harus 16 digit angka tanpa spasi.",
        tempatTanggalLahir: (value: any) =>
          value.trim().length > 0
            ? null
            : "Tempat dan tanggal lahir wajib diisi.",
        pekerjaan: (value: any) =>
          value.trim() ? null : "Pekerjaan wajib diisi.",
        alamat: (value: any) => (value.trim() ? null : "Alamat wajib diisi."),
      },
      isiSurat: {
        pernyataan: (value: any) =>
          value.trim().length > 20
            ? null
            : "Pernyataan harus singkat tapi jelas (min 20 karakter).",
        tujuan: (value: any) =>
          value.trim() ? null : "Sebutkan tujuan penerbitan surat.",
      },
      tanggalPenerbitan: (value: any) =>
        value ? null : "Tanggal penerbitan wajib dipilih.",
      pengesahan: {
        kepalaDesaLurah: (value: any) =>
          value.trim() ? null : "Nama kepala desa/lurah wajib diisi.",
        jabatan: (value: any) => (value.trim() ? null : "Jabatan wajib diisi."),
      },
    },
  });

  // Handle file inputs and provide previews
  const handleTtdChange = (file: File | null) => {
    form.setFieldValue("pengesahan.tandaTangan", file as any);
    if (file) {
      const url = URL.createObjectURL(file);
      setTtdPreview(url);
    } else {
      setTtdPreview(null);
    }
  };

  const handleStempelChange = (file: File | null) => {
    form.setFieldValue("pengesahan.stempel", file as any);
    if (file) {
      const url = URL.createObjectURL(file);
      setStempelPreview(url);
    } else {
      setStempelPreview(null);
    }
  };

  // Simulate submit (replace with real API call)
  const handleSubmit = async (values: any) => {
    setLoading(true);
    try {
      // Example: prepare form data for file upload
      const payload = new FormData();
      payload.append(
        "data",
        JSON.stringify({
          ...values,
          tanggalPenerbitan:
            values.tanggalPenerbitan?.toISOString().slice(0, 10) ?? null,
        }),
      );
      if (values.pengesahan.tandaTangan) {
        payload.append("tandaTangan", values.pengesahan.tandaTangan);
      }
      if (values.pengesahan.stempel) {
        payload.append("stempel", values.pengesahan.stempel);
      }

      // Replace the URL below with your API endpoint
      const res = await fetch("/api/surat/belum-kawin", {
        method: "POST",
        body: payload,
      });

      if (!res.ok) throw new Error("Gagal mengirim data ke server.");

      showNotification({
        title: "Sukses",
        message: "Surat berhasil diajukan / disimpan.",
        color: "green",
        icon: <IconCheck />,
      });

      // optional: navigate back or clear form
      navigate("/darmasaba");
      form.reset();
      setTtdPreview(null);
      setStempelPreview(null);
    } catch (err: any) {
      showNotification({
        title: "Terjadi Kesalahan",
        message: err?.message || "Gagal mengirim data.",
        color: "red",
        icon: <IconX />,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container size="md" py="xl">
      <Stack gap="xl">
        <Group justify="apart" align="center">
          <Title order={2}>
            <Group gap="xs">
              <IconFileText />
              <span>Surat Keterangan Belum Kawin</span>
            </Group>
          </Title>
        </Group>

        <Text color="dimmed">
          Blangko resmi untuk menyatakan bahwa seseorang belum pernah menikah.
          Lengkapi semua data lalu tekan <strong>Ajukan</strong>.
        </Text>

        <Card withBorder radius="md" p="lg" aria-labelledby="instansi-heading">
          <Stack gap="sm">
            <Group justify="apart" align="center">
              <Title order={4} id="instansi-heading">
                <Group gap="xs">
                  <IconBuildingStore />
                  Instansi Penerbit
                </Group>
              </Title>
            </Group>
            <Divider />

            <SimpleGrid cols={2} spacing="md">
              <TextInput
                required
                label="Kabupaten / Kota"
                placeholder="Contoh: Kabupaten Badung"
                description="Nama Kabupaten/Kota penerbit surat"
                leftSection={<IconBadge />}
                {...form.getInputProps("instansiPenerbit.kabupatenKota")}
                aria-label="Kabupaten atau Kota"
              />

              <TextInput
                required
                label="Kecamatan"
                placeholder="Contoh: Kuta"
                description="Nama Kecamatan penerbit surat"
                leftSection={<IconMapPin />}
                {...form.getInputProps("instansiPenerbit.kecamatan")}
                aria-label="Kecamatan"
              />

              <TextInput
                required
                label="Desa / Kelurahan"
                placeholder="Contoh: Desa XYZ"
                description="Nama Desa atau Kelurahan penerbit"
                {...form.getInputProps("instansiPenerbit.desaKelurahan")}
                aria-label="Desa atau Kelurahan"
              />

              <TextInput
                required
                label="Nomor Surat"
                placeholder="Format: 123/ABC/2025"
                description="Nomor surat sesuai register desa/kelurahan"
                {...form.getInputProps("instansiPenerbit.nomorSurat")}
                aria-label="Nomor surat"
              />
            </SimpleGrid>
          </Stack>
        </Card>

        <Card withBorder radius="md" p="lg" aria-labelledby="pemohon-heading">
          <Stack gap="sm">
            <Group justify="apart" align="center">
              <Title order={4} id="pemohon-heading">
                <Group gap="xs">
                  <IconUser />
                  Data Pemohon
                </Group>
              </Title>
            </Group>
            <Divider />

            <SimpleGrid cols={2} spacing="md">
              <TextInput
                required
                label="Nama Lengkap"
                placeholder="Nama sesuai KTP"
                description="Masukkan nama lengkap seperti tertera di KTP"
                leftSection={<IconUser />}
                {...form.getInputProps("dataPemohon.namaLengkap")}
              />

              <TextInput
                required
                label="NIK (16 digit)"
                placeholder="Contoh: 3272011201010001"
                description="Nomor Induk Kependudukan, 16 digit tanpa spasi"
                leftSection={<IconId />}
                {...form.getInputProps("dataPemohon.nik")}
                inputMode="numeric"
                maxLength={16}
              />

              <TextInput
                required
                label="Tempat, Tanggal Lahir"
                placeholder="Contoh: Denpasar, 01 Januari 1990"
                description="Masukkan tempat dan tanggal lahir"
                {...form.getInputProps("dataPemohon.tempatTanggalLahir")}
              />

              <Select
                label="Agama"
                placeholder="Pilih agama"
                data={[
                  "Islam",
                  "Kristen",
                  "Katolik",
                  "Hindu",
                  "Buddha",
                  "Konghucu",
                  "Lainnya",
                ]}
                description="Agama sesuai identitas"
                {...form.getInputProps("dataPemohon.agama")}
              />
              <RadioGroup
                label="Jenis Kelamin"
                {...form.getInputProps("dataPemohon.jenisKelamin")}
              >
                <Radio value="Laki-laki" label="Laki-laki" />
                <Radio value="Perempuan" label="Perempuan" />
              </RadioGroup>

              <TextInput
                label="Pekerjaan"
                placeholder="Contoh: Petani / PNS / Swasta"
                {...form.getInputProps("dataPemohon.pekerjaan")}
              />

              <Textarea
                minRows={2}
                label="Alamat"
                placeholder="Alamat lengkap sesuai domisili"
                description="Contoh: Jl. Mawar No. 1 RT 01 RW 02"
                {...form.getInputProps("dataPemohon.alamat")}
              />

              <TextInput
                label="Status Perkawinan"
                description="Dalam surat ini nilai default harus 'Belum Kawin'"
                {...form.getInputProps("dataPemohon.statusPerkawinan")}
                readOnly
              />
            </SimpleGrid>
          </Stack>
        </Card>

        <Card withBorder radius="md" p="lg" aria-labelledby="isi-heading">
          <Stack gap="sm">
            <Group justify="apart" align="center">
              <Title order={4} id="isi-heading">
                <Group gap="xs">
                  <IconFileText />
                  Isi Surat
                </Group>
              </Title>
            </Group>
            <Divider />

            <Textarea
              label="Pernyataan"
              minRows={4}
              description="Teks pernyataan resmi (boleh diedit)."
              placeholder="Tulis pernyataan singkat yang menyatakan pemohon belum pernah menikah..."
              {...form.getInputProps("isiSurat.pernyataan")}
            />

            <TextInput
              label="Tujuan Penerbitan Surat"
              placeholder="Contoh: Untuk syarat pernikahan / beasiswa / administrasi"
              description="Jelaskan singkat tujuan pembuatan surat"
              {...form.getInputProps("isiSurat.tujuan")}
            />
          </Stack>
        </Card>

        <Card withBorder radius="md" p="lg" aria-labelledby="tanggal-heading">
          <Stack gap="sm">
            <Group justify="apart" align="center">
              <Title order={4} id="tanggal-heading">
                <Group gap="xs">
                  <IconCalendar />
                  Tanggal Penerbitan
                </Group>
              </Title>
            </Group>
            <Divider />

            <DatePicker
              {...form.getInputProps("tanggalPenerbitan")}
              aria-label="Tanggal penerbitan surat"
            />
          </Stack>
        </Card>

        <Card
          withBorder
          radius="md"
          p="lg"
          aria-labelledby="pengesahan-heading"
        >
          <Stack gap="sm">
            <Group justify="apart" align="center">
              <Title order={4} id="pengesahan-heading">
                <Group gap="xs">
                  <IconBadge />
                  Pengesahan
                </Group>
              </Title>
            </Group>
            <Divider />

            <SimpleGrid cols={2} spacing="md">
              <TextInput
                label="Nama Kepala Desa / Lurah"
                placeholder="Nama pejabat yang menandatangani"
                description="Masukkan nama pejabat yang menandatangani"
                {...form.getInputProps("pengesahan.kepalaDesaLurah")}
              />

              <TextInput
                label="Jabatan"
                placeholder="Contoh: Kepala Desa"
                description="Jabatan pejabat yang mengesahkan"
                {...form.getInputProps("pengesahan.jabatan")}
              />

              <FileInputWrapper
                label="Tanda Tangan (scan)"
                placeholder="Upload file tanda tangan (jpg,png,pdf)"
                accept="image/*,application/pdf"
                onChange={handleTtdChange}
                preview={ttdPreview}
                name="pengesahan.tandaTangan"
              />

              <FileInputWrapper
                label="Stempel (scan)"
                placeholder="Upload file stempel (jpg,png,pdf)"
                accept="image/*,application/pdf"
                onChange={handleStempelChange}
                preview={stempelPreview}
                name="pengesahan.stempel"
              />
            </SimpleGrid>
          </Stack>
        </Card>

        <Group justify="right" mt="md">
          <Tooltip
            label="Pastikan semua data sudah benar sebelum mengajukan"
            withArrow
          >
            <Button
              leftSection={<IconUpload />}
              onClick={() =>
                form.validate() && form.isValid() && handleSubmit(form.values)
              }
              loading={loading}
            >
              Ajukan
            </Button>
          </Tooltip>
          <Button
            variant="outline"
            onClick={() => {
              form.reset();
              setTtdPreview(null);
              setStempelPreview(null);
            }}
            disabled={loading}
            leftSection={<IconAlertCircle />}
          >
            Reset
          </Button>
        </Group>

        <Text size="sm" color="dimmed">
          Catatan: Dokumen yang diupload hanya akan dipakai untuk verifikasi
          administrasi. Pastikan file bersih dan terbaca.
        </Text>
      </Stack>
    </Container>
  );
}

/**
 * Small wrapper component for file input + preview with accessible labels.
 * Kept inside the same file for simplicity — extract to components/ when reusing.
 */
function FileInputWrapper({
  label,
  placeholder,
  accept,
  onChange,
  preview,
  name,
}: {
  label: string;
  placeholder?: string;
  accept?: string;
  onChange: (file: File | null) => void;
  preview?: string | null;
  name: string;
}) {
  return (
    <Stack gap="xs">
      <Group justify="apart" align="center">
        <Text fw={500}>{label}</Text>
        <Tooltip label="Upload scan yang jelas (jpg/png/pdf)">
          <IconFileText size={16} />
        </Tooltip>
      </Group>

      <FileInput
        accept={accept}
        placeholder={placeholder}
        onChange={(f) => onChange(f)}
        leftSection={<IconUpload />}
        aria-label={label}
        name={name}
      />

      {preview ? (
        <div>
          <Text size="xs" color="dimmed">
            Preview:
          </Text>
          {/* If preview is an image it will show; pdf preview might not render as image */}
          {/* Use <object> or <img> depending on file type — keep simple here */}
          <div style={{ marginTop: 6 }}>
            <img
              src={preview}
              alt={`${label} preview`}
              style={{ maxWidth: "200px", borderRadius: 4 }}
            />
          </div>
        </div>
      ) : null}
    </Stack>
  );
}
