/* eslint-disable @typescript-eslint/no-explicit-any */
// pages/surat-keterangan-kelakuan-baik/page.tsx
// Single-file Next.js App Router page implementing the form described by the JSON schema.
// Also contains TypeScript interfaces and some small reusable components/hooks for clarity.

import React, { useState, useMemo } from "react";
import {
  Container,
  Card,
  Title,
  Text,
  Divider,
  Stack,
  Group,
  SimpleGrid,
  TextInput,
  Select,
  Textarea,
  Button,
  Badge,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { DatePicker } from "@mantine/dates";
import { showNotification } from "@mantine/notifications";
import {
  IconUser,
  IconMapPin,
  IconCalendar,
  IconFileText,
  IconBuildingBank,
  IconChecklist,
  IconCheck,
  IconX,
  IconCards,
  IconFile,
} from "@tabler/icons-react";

// ----------------------
// TypeScript interfaces
// ----------------------

export interface Instansi {
  kabupatenKota: string;
  kecamatan: string;
  desaKelurahan: string;
}

export type JenisKelamin = "Laki-laki" | "Perempuan";
export type Agama =
  | "Islam"
  | "Kristen"
  | "Katolik"
  | "Hindu"
  | "Buddha"
  | "Konghucu"
  | "Lainnya";
export type StatusPerkawinan =
  | "Belum Kawin"
  | "Kawin"
  | "Cerai Hidup"
  | "Cerai Mati";

export interface DataPemohon {
  namaLengkap: string;
  nik: string; // expected 16 digits
  tempatTanggalLahir: string;
  jenisKelamin: JenisKelamin;
  agama: Agama;
  statusPerkawinan: StatusPerkawinan;
  pekerjaan: string;
  alamat: string;
}

export interface Pengesahan {
  tempatTerbit: string;
  tanggalTerbit: string; // ISO date
  kepalaDesaLurah: string;
  jabatan: string;
  tandaTanganCap: string;
}

export interface SKCKPengantarForm {
  formTitle: string;
  description?: string;
  instansi: Instansi;
  nomorSurat: string;
  dataPemohon: DataPemohon;
  keterangan: string;
  keperluan: string;
  berlakuHingga: string; // ISO date
  pengesahan: Pengesahan;
}

// ----------------------
// Helper validation
// ----------------------

function isValidNIK(nik: string) {
  // strict: 16 digits numeric
  return /^\d{16}$/.test(nik);
}

// ----------------------
// Reusable small component
// ----------------------

function SectionCard({
  title,
  icon,
  children,
  description,
}: {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  description?: string;
}) {
  return (
    <Card shadow="sm" radius="md" withBorder aria-labelledby={title}>
      <Group justify="apart" align="center" style={{ marginBottom: 10 }}>
        <Group>
          {icon}
          <div>
            <Title order={4} id={title} style={{ lineHeight: 1 }}>
              {title}
            </Title>
            {description && (
              <Text size="sm" color="dimmed">
                {description}
              </Text>
            )}
          </div>
        </Group>
      </Group>
      <Divider my="sm" />
      <div>{children}</div>
    </Card>
  );
}

// ----------------------
// Main Page Component
// ----------------------

export default function FormSuratKeteranganKelakuanBaik() {
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<any>({
    initialValues: {
      formTitle: "Surat Keterangan Kelakuan Baik (Pengantar SKCK)",
      description:
        "Blangko resmi dari Kelurahan/Desa sebagai pengantar untuk pembuatan SKCK di Kepolisian.",
      instansi: {
        kabupatenKota: "",
        kecamatan: "",
        desaKelurahan: "",
      },
      nomorSurat: "",
      dataPemohon: {
        namaLengkap: "",
        nik: "",
        tempatTanggalLahir: "",
        jenisKelamin: "Laki-laki",
        agama: "Islam",
        statusPerkawinan: "Belum Kawin",
        pekerjaan: "",
        alamat: "",
      },
      keterangan: "",
      keperluan: "",
      berlakuHingga: new Date().toISOString().slice(0, 10),
      pengesahan: {
        tempatTerbit: "",
        tanggalTerbit: new Date().toISOString().slice(0, 10),
        kepalaDesaLurah: "",
        jabatan: "",
        tandaTanganCap: "",
      },
    },

    validate: {
      // top-level validations
      nomorSurat: (value) =>
        value.trim().length === 0 ? "Nomor surat wajib diisi" : null,
      keperluan: (value) =>
        value.trim().length === 0 ? "Keperluan wajib diisi" : null,
      keterangan: (value) =>
        value.trim().length === 0 ? "Keterangan wajib diisi" : null,

      "dataPemohon.namaLengkap": (value: string) =>
        !value || value.trim().length < 3
          ? "Nama lengkap minimal 3 karakter"
          : null,
      "dataPemohon.nik": (value: string) =>
        !isValidNIK(value) ? "NIK harus 16 digit angka tanpa spasi" : null,
      "dataPemohon.tempatTanggalLahir": (value: string) =>
        !value ? "Tempat dan tanggal lahir wajib diisi" : null,
      "dataPemohon.pekerjaan": (value: string) =>
        !value ? "Pekerjaan wajib diisi" : null,
      "dataPemohon.alamat": (value: string) =>
        !value ? "Alamat wajib diisi" : null,

      "pengesahan.tempatTerbit": (value: string) =>
        !value ? "Tempat terbit wajib diisi" : null,
      "pengesahan.tanggalTerbit": (value: string) =>
        !value ? "Tanggal terbit wajib diisi" : null,
      "pengesahan.kepalaDesaLurah": (value: string) =>
        !value ? "Nama penandatangan wajib diisi" : null,
    },
  });

  const agamaOptions = useMemo(
    () => [
      "Islam",
      "Kristen",
      "Katolik",
      "Hindu",
      "Buddha",
      "Konghucu",
      "Lainnya",
    ],
    [],
  );

  const statusOptions = useMemo(
    () => ["Belum Kawin", "Kawin", "Cerai Hidup", "Cerai Mati"],
    [],
  );

  async function handleSubmit() {
    setSubmitting(true);
    try {
      // simulate API call - replace with your actual endpoint
      await new Promise((r) => setTimeout(r, 800));

      showNotification({
        title: "Berhasil",
        message: "Surat pengantar berhasil disimpan.",
        icon: <IconCheck size={18} />,
        color: "green",
      });

      // Optionally redirect or reset form
      // router.push('/surat/list')
    } catch (error) {
      console.log(error);
      showNotification({
        title: "Gagal",
        message: "Terjadi kesalahan saat menyimpan. Coba lagi.",
        icon: <IconX size={18} />,
        color: "red",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Container size="lg" py="xl">
      <Stack gap="lg">
        <Group justify="apart" align="center">
          <div>
            <Title order={2}>
              Surat Keterangan Kelakuan Baik (Pengantar SKCK)
            </Title>
            <Text color="dimmed">
              Blangko resmi dari Kelurahan/Desa sebagai pengantar pembuatan SKCK
              di Kepolisian.
            </Text>
          </div>
          <Badge variant="outline" radius="sm">
            Formulir Resmi
          </Badge>
        </Group>

        <form
          onSubmit={form.onSubmit(() => handleSubmit())}
          aria-label="Formulir Pengantar SKCK"
        >
          <Stack gap="md">
            <SimpleGrid cols={3} spacing="md">
              <SectionCard
                title="Identitas Instansi"
                icon={<IconBuildingBank size={28} />}
                description="Informasi penerbit (kelurahan/desa)"
              >
                <SimpleGrid cols={3} spacing="sm">
                  <TextInput
                    label="Kabupaten / Kota"
                    placeholder="Contoh: Badung"
                    leftSection={<IconMapPin size={16} />}
                    required
                    {...form.getInputProps("instansi.kabupatenKota")}
                    aria-label="kabupaten-kota"
                  />

                  <TextInput
                    label="Kecamatan"
                    placeholder="Contoh: Kuta"
                    leftSection={<IconMapPin size={16} />}
                    required
                    {...form.getInputProps("instansi.kecamatan")}
                    aria-label="kecamatan"
                  />

                  <TextInput
                    label="Desa / Kelurahan"
                    placeholder="Contoh: Tuban"
                    leftSection={<IconMapPin size={16} />}
                    required
                    {...form.getInputProps("instansi.desaKelurahan")}
                    aria-label="desa-kelurahan"
                  />
                </SimpleGrid>
              </SectionCard>

              <SectionCard
                title="Nomor & Masa Berlaku"
                icon={<IconFileText size={28} />}
                description="Nomor registrasi surat dan tanggal masa berlaku"
              >
                <SimpleGrid cols={2} spacing="sm">
                  <TextInput
                    label="Nomor Surat"
                    placeholder="2025/KT-001/123"
                    leftSection={<IconFileText size={16} />}
                    required
                    {...form.getInputProps("nomorSurat")}
                    aria-label="nomor-surat"
                  />

                  <DatePicker
                    {...form.getInputProps("berlakuHingga")}
                    value={
                      form.values.berlakuHingga
                        ? new Date(form.values.berlakuHingga)
                        : null
                    }
                    onChange={(d) =>
                      form.setFieldValue("berlakuHingga", d as any)
                    }
                    aria-label="berlaku-hingga"
                  />
                </SimpleGrid>
              </SectionCard>

              <SectionCard
                title="Data Pemohon"
                icon={<IconUser size={28} />}
                description="Data pemohon sesuai KTP"
              >
                <Stack gap="sm">
                  <SimpleGrid cols={2}>
                    <TextInput
                      label="Nama Lengkap"
                      placeholder="Nama sesuai KTP"
                      required
                      {...form.getInputProps("dataPemohon.namaLengkap")}
                      leftSection={<IconUser size={16} />}
                      aria-label="nama-lengkap"
                    />

                    <TextInput
                      label="NIK (16 digit)"
                      placeholder="Contoh: 3574xxxxxxxxxxxx"
                      required
                      {...form.getInputProps("dataPemohon.nik")}
                      leftSection={<IconCards size={16} />}
                      aria-label="nik"
                    />
                  </SimpleGrid>

                  <SimpleGrid cols={2} spacing={"md"}>
                    <TextInput
                      label="Tempat, Tanggal Lahir"
                      placeholder="Contoh: Denpasar, 01 Januari 1990"
                      required
                      {...form.getInputProps("dataPemohon.tempatTanggalLahir")}
                      leftSection={<IconCalendar size={16} />}
                      aria-label="tempat-tanggal-lahir"
                    />

                    <Select
                      label="Jenis Kelamin"
                      data={[
                        { value: "Laki-laki", label: "Laki-laki" },
                        { value: "Perempuan", label: "Perempuan" },
                      ]}
                      {...form.getInputProps("dataPemohon.jenisKelamin")}
                      aria-label="jenis-kelamin"
                    />
                  </SimpleGrid>

                  <SimpleGrid cols={3} spacing={"md"}>
                    <Select
                      label="Agama"
                      data={agamaOptions.map((a) => ({ value: a, label: a }))}
                      {...form.getInputProps("dataPemohon.agama")}
                      aria-label="agama"
                    />

                    <Select
                      label="Status Perkawinan"
                      data={statusOptions.map((s) => ({ value: s, label: s }))}
                      {...form.getInputProps("dataPemohon.statusPerkawinan")}
                      aria-label="status-perkawinan"
                    />

                    <TextInput
                      label="Pekerjaan"
                      placeholder="Contoh: Buruh, PNS, Wiraswasta"
                      {...form.getInputProps("dataPemohon.pekerjaan")}
                      aria-label="pekerjaan"
                    />
                  </SimpleGrid>

                  <Textarea
                    label="Alamat Domisili"
                    placeholder="Alamat lengkap sesuai KTP"
                    autosize
                    minRows={2}
                    {...form.getInputProps("dataPemohon.alamat")}
                    aria-label="alamat"
                  />
                </Stack>
              </SectionCard>

              <SectionCard
                title="Keterangan & Keperluan"
                icon={<IconChecklist size={28} />}
                description="Pernyataan resmi kelurahan/desa"
              >
                <Stack>
                  <Textarea
                    label="Keterangan"
                    placeholder="Contoh: Pemohon berkelakuan baik..."
                    minRows={3}
                    required
                    {...form.getInputProps("keterangan")}
                    leftSection={<IconFileText size={16} />}
                    aria-label="keterangan"
                  />
                  <TextInput
                    label="Keperluan"
                    placeholder="Contoh: Melamar pekerjaan di PT. X"
                    required
                    {...form.getInputProps("keperluan")}
                    aria-label="keperluan"
                  />
                </Stack>
              </SectionCard>

              <SectionCard
                title="Pengesahan & Penandatangan"
                icon={<IconFile size={28} />}
                description="Informasi pejabat yang menandatangani dan cap instansi"
              >
                <SimpleGrid cols={2} spacing={"md"}>
                  <TextInput
                    label="Tempat Terbit"
                    placeholder="Contoh: Kuta"
                    {...form.getInputProps("pengesahan.tempatTerbit")}
                    aria-label="tempat-terbit"
                  />

                  <DatePicker
                    value={
                      form.values.pengesahan.tanggalTerbit
                        ? new Date(form.values.pengesahan.tanggalTerbit)
                        : null
                    }
                    {...form.getInputProps("pengesahan.tanggalTerbit")}
                    aria-label="tanggal-terbit"
                  />
                </SimpleGrid>

                <SimpleGrid cols={2} spacing={"md"}>
                  <TextInput
                    label="Nama Kepala Desa / Lurah"
                    placeholder="Nama penandatangan"
                    {...form.getInputProps("pengesahan.kepalaDesaLurah")}
                    aria-label="kepala-desa"
                  />

                  <TextInput
                    label="Jabatan"
                    placeholder="Contoh: Kepala Desa"
                    {...form.getInputProps("pengesahan.jabatan")}
                    aria-label="jabatan"
                  />
                </SimpleGrid>

                <Textarea
                  label="Tanda Tangan & Cap (keterangan)"
                  placeholder="Contoh: Tanda tangan basah, cap stempel instansi"
                  minRows={2}
                  {...form.getInputProps("pengesahan.tandaTanganCap")}
                  aria-label="tanda-tangan-cap"
                />
              </SectionCard>
            </SimpleGrid>

            <Group justify="right" mt="md">
              <Button
                variant="outline"
                onClick={() => form.reset()}
                leftSection={<IconX size={16} />}
                aria-label="reset-form"
              >
                Reset
              </Button>
              <Button
                type="submit"
                leftSection={<IconChecklist size={16} />}
                loading={submitting}
                aria-label="submit-form"
              >
                Simpan & Cetak
              </Button>
            </Group>
          </Stack>
        </form>

        <Text size="xs" color="dimmed">
          Pastikan semua data sesuai dokumen resmi. SKCK biasanya berlaku 3
          bulan sejak diterbitkan.
        </Text>
      </Stack>
    </Container>
  );
}
