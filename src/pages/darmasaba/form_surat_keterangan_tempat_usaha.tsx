/* eslint-disable @typescript-eslint/no-explicit-any */
// pages/sktu/page.tsx
import React, { useState } from "react";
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
  NumberInput,
  Textarea,
  Select,
  FileInput,
  Button,
  Notification,
  Tooltip,
  Loader,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { DatePicker } from "@mantine/dates";
import {
  IconCheck,
  IconX,
  IconInfoCircle,
  IconUser,
  IconId,
  IconMapPin,
  IconPhone,
  IconBuildingStore,
  IconCategory,
  IconSquarePlus,
  IconRuler,
  IconUsers,
  IconFileText,
  IconSignature,
} from "@tabler/icons-react";

// types/form-types.ts
export type StatusTempat =
  | "Milik Sendiri"
  | "Kontrak/Sewa"
  | "Pinjam Pakai"
  | "Lainnya";

export interface SKTUFormValues {
  // Data Pemohon
  namaLengkap: string;
  nik: string;
  tempatTanggalLahir: string;
  alamatPemohon: string;
  telepon: string;

  // Data Usaha
  namaUsaha: string;
  jenisUsaha: string;
  bidangUsaha: string;
  alamatUsaha: string;
  statusTempat: StatusTempat;
  luasTempat: string; // kept as string to allow free-text like "36" or "36 (sebagian)"
  jumlahKaryawan: number;
  npwp?: string;

  // Keterangan Tambahan
  keteranganTambahan?: string;

  // Tanggal pengajuan
  tanggalPengajuan: Date | null;

  // Pemohon (penandatangan)
  pemohon_nama: string;
  pemohon_tandaTangan: File | null;

  // Pengesahan
  kepalaDesaLurah: string;
  camat: string;
  petugasRegistrasi: string;
}

export default function FormSuratKeteranganTempatUsaha() {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<SKTUFormValues>({
    initialValues: {
      // dataPemohon
      namaLengkap: "",
      nik: "",
      tempatTanggalLahir: "",
      alamatPemohon: "",
      telepon: "",
      // dataUsaha
      namaUsaha: "",
      jenisUsaha: "",
      bidangUsaha: "",
      alamatUsaha: "",
      statusTempat: "Milik Sendiri",
      luasTempat: "",
      jumlahKaryawan: 0,
      npwp: "",
      // keteranganTambahan
      keteranganTambahan: "",
      // tanggalPengajuan
      tanggalPengajuan: null,
      // pemohon
      pemohon_nama: "",
      pemohon_tandaTangan: null,
      // pengesahan
      kepalaDesaLurah: "",
      camat: "",
      petugasRegistrasi: "",
    },
    validate: {
      namaLengkap: (v: any) =>
        v.trim().length > 0 ? null : "Nama lengkap pemohon diperlukan.",
      nik: (v: any) => {
        const digits = v.replace(/\D/g, "");
        if (!digits) return "NIK diperlukan.";
        if (digits.length !== 16) return "NIK harus 16 digit angka.";
        return null;
      },
      tempatTanggalLahir: (v: any) =>
        v.trim().length > 0 ? null : "Tempat dan tanggal lahir diperlukan.",
      alamatPemohon: (v: any) =>
        v.trim().length > 0 ? null : "Alamat sesuai KTP diperlukan.",
      telepon: (v: any) => {
        const digits = v.replace(/\D/g, "");
        if (!digits) return "Nomor telepon diperlukan.";
        if (digits.length < 8) return "Nomor telepon tampak terlalu pendek.";
        return null;
      },
      namaUsaha: (v: any) => (v.trim() ? null : "Nama usaha diperlukan."),
      jenisUsaha: (v: any) => (v.trim() ? null : "Jenis usaha diperlukan."),
      alamatUsaha: (v: any) => (v.trim() ? null : "Alamat usaha diperlukan."),
      luasTempat: (v: any) => {
        if (!v.trim()) return "Luas tempat diperlukan.";
        const n = Number(v);
        if (Number.isNaN(n) || n <= 0)
          return "Masukkan luas valid (nomor > 0).";
        return null;
      },
      jumlahKaryawan: (v: any) =>
        typeof v === "number" && v >= 0 ? null : "Jumlah karyawan harus >= 0.",
      tanggalPengajuan: (v: any) =>
        v ? null : "Tanggal pengajuan harus diisi.",
      pemohon_nama: (v: any) =>
        v.trim() ? null : "Nama pemohon (penandatangan) diperlukan.",
      kepalaDesaLurah: (v: any) =>
        v.trim() ? null : "Nama kepala desa/lurah diperlukan.",
      camat: (v: any) => (v.trim() ? null : "Nama camat diperlukan."),
      petugasRegistrasi: (v: any) =>
        v.trim() ? null : "Nama petugas registrasi diperlukan.",
    },
  });

  async function handleSubmit(values: SKTUFormValues) {
    setError(null);
    setSuccess(null);
    setSubmitting(true);

    try {
      // Simulasi panggilan API
      await new Promise((res) => setTimeout(res, 1100));

      // Example: convert file to metadata, transform date to ISO
      const payload = {
        ...values,
        tanggalPengajuan: values.tanggalPengajuan
          ? values.tanggalPengajuan.toISOString()
          : null,
        pemohon_tandaTangan: values.pemohon_tandaTangan
          ? values.pemohon_tandaTangan.name
          : null,
      };

      // TODO: ganti dengan fetch() ke API nyata
      console.log("SKTU payload", payload);

      setSuccess("Permohonan SKTU berhasil dikirim.");
      form.reset();
    } catch (err) {
      console.error(err);
      setError("Gagal mengirim permohonan. Coba lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Container size="sm" py="xl">
      <Stack justify="xl">
        <Card shadow="sm" radius="md" withBorder>
          <Group justify="apart" align="flex-start" wrap="nowrap">
            <div>
              <Title order={2} aria-live="polite">
                Formulir Surat Keterangan Tempat Usaha (SKTU)
              </Title>
              <Text size="sm" color="dimmed" mt={6}>
                Blangko resmi untuk pengajuan SKTU — digunakan sebagai bukti
                legalitas usaha.
              </Text>
            </div>
            <Tooltip
              label="Form ini membantu mengumpulkan data pemohon dan usaha"
              withArrow
            >
              <IconInfoCircle size={20} aria-hidden />
            </Tooltip>
          </Group>

          <Divider my="md" />

          <form onSubmit={form.onSubmit(handleSubmit)} aria-label="Form SKTU">
            <Stack justify="lg">
              {/* Data Pemohon */}
              <Card
                withBorder
                radius="md"
                p="md"
                aria-labelledby="pemohon-heading"
              >
                <Group justify="apart" align="flex-start" wrap="nowrap">
                  <Title order={4} id="pemohon-heading">
                    Data Pemohon
                  </Title>
                </Group>

                <SimpleGrid cols={1} mt="md">
                  <TextInput
                    required
                    label="Nama Lengkap"
                    placeholder="Nama sesuai KTP"
                    leftSection={<IconUser size={18} />}
                    {...form.getInputProps("namaLengkap")}
                    aria-label="Nama Lengkap"
                    description="Nama pemilik usaha sesuai KTP."
                  />

                  <TextInput
                    required
                    label="NIK"
                    placeholder="16 digit NIK"
                    leftSection={<IconId size={18} />}
                    {...form.getInputProps("nik")}
                    aria-label="NIK"
                    inputMode="numeric"
                    description="Masukkan 16 digit NIK (hanya angka)."
                  />
                </SimpleGrid>

                <SimpleGrid cols={1} mt="sm">
                  <TextInput
                    required
                    label="Tempat & Tanggal Lahir"
                    placeholder="Contoh: Denpasar, 01 Januari 1990"
                    leftSection={<IconMapPin size={18} />}
                    {...form.getInputProps("tempatTanggalLahir")}
                    aria-label="Tempat dan tanggal lahir"
                    description="Cantumkan tempat dan tanggal lahir (format bebas)."
                  />

                  <TextInput
                    required
                    label="Telepon"
                    placeholder="08xxxxxxxxxx"
                    leftSection={<IconPhone size={18} />}
                    {...form.getInputProps("telepon")}
                    aria-label="Telepon"
                    description="Nomor yang dapat dihubungi untuk verifikasi."
                  />
                </SimpleGrid>

                <Textarea
                  mt="sm"
                  required
                  label="Alamat Pemohon"
                  placeholder="Alamat lengkap sesuai KTP"
                  minRows={2}
                  {...form.getInputProps("alamatPemohon")}
                  aria-label="Alamat Pemohon"
                />
              </Card>

              {/* Data Usaha */}
              <Card
                withBorder
                radius="md"
                p="md"
                aria-labelledby="usaha-heading"
              >
                <Title order={4} id="usaha-heading">
                  Data Usaha
                </Title>

                <SimpleGrid cols={1} mt="md">
                  <TextInput
                    required
                    label="Nama Usaha"
                    placeholder="Nama usaha / toko"
                    leftSection={<IconBuildingStore size={18} />}
                    {...form.getInputProps("namaUsaha")}
                    aria-label="Nama Usaha"
                    description="Nama dagang yang digunakan di lapangan."
                  />

                  <TextInput
                    required
                    label="Jenis Usaha"
                    placeholder="Contoh: Dagang, Jasa, Produksi"
                    leftSection={<IconCategory size={18} />}
                    {...form.getInputProps("jenisUsaha")}
                    aria-label="Jenis Usaha"
                    description="Pilih/isi jenis usaha secara singkat."
                  />
                </SimpleGrid>

                <TextInput
                  mt="sm"
                  label="Bidang Usaha"
                  placeholder="Contoh: Warung makan, bengkel motor"
                  {...form.getInputProps("bidangUsaha")}
                  description="Spesifikkan bidang usaha Anda (opsional tapi direkomendasikan)."
                  leftSection={<IconSquarePlus size={18} />}
                />

                <Textarea
                  mt="sm"
                  required
                  label="Alamat Usaha"
                  placeholder="Alamat lengkap tempat usaha"
                  minRows={2}
                  {...form.getInputProps("alamatUsaha")}
                  leftSection={<IconMapPin size={18} />}
                />

                <SimpleGrid cols={1} mt="sm">
                  <Select
                    label="Status Tempat"
                    data={[
                      "Milik Sendiri",
                      "Kontrak/Sewa",
                      "Pinjam Pakai",
                      "Lainnya",
                    ]}
                    {...form.getInputProps("statusTempat")}
                    description="Status kepemilikan atau penggunaan tempat usaha."
                    aria-label="Status Tempat"
                  />

                  <TextInput
                    label="Luas Tempat (m²)"
                    placeholder="Contoh: 36"
                    leftSection={<IconRuler size={18} />}
                    {...form.getInputProps("luasTempat")}
                    aria-label="Luas Tempat"
                    description="Isi angka luas bangunan / ruangan (meter persegi)."
                  />

                  <NumberInput
                    label="Jumlah Karyawan"
                    min={0}
                    step={1}
                    {...form.getInputProps("jumlahKaryawan")}
                    leftSection={<IconUsers size={18} />}
                    aria-label="Jumlah Karyawan"
                    description="Jumlah pekerja tetap/harian di usaha ini."
                  />
                </SimpleGrid>

                <TextInput
                  mt="sm"
                  label="NPWP (jika ada)"
                  placeholder="Nomor NPWP"
                  {...form.getInputProps("npwp")}
                  leftSection={<IconFileText size={18} />}
                />
              </Card>

              {/* Keterangan Tambahan & Tanggal */}
              <Card withBorder radius="md" p="md">
                <Title order={5}>Keterangan Tambahan & Tanggal</Title>

                <Textarea
                  mt="sm"
                  label="Keterangan Tambahan (opsional)"
                  placeholder="Informasi tambahan mengenai usaha"
                  minRows={3}
                  {...form.getInputProps("keteranganTambahan")}
                />

                <DatePicker
                  mt="sm"
                  {...form.getInputProps("tanggalPengajuan")}
                  aria-label="Tanggal Pengajuan"
                />
              </Card>

              {/* Pemohon (penandatangan) */}
              <Card withBorder radius="md" p="md">
                <Title order={5}>Pemohon (Penandatangan)</Title>

                <SimpleGrid cols={1} mt="md">
                  <TextInput
                    required
                    label="Nama Pemohon (penandatangan)"
                    placeholder="Nama yang menandatangani surat"
                    {...form.getInputProps("pemohon_nama")}
                    leftSection={<IconUser size={18} />}
                    aria-label="Nama Penandatangan"
                  />

                  <FileInput
                    label="Tanda Tangan (scan / file)"
                    placeholder="Upload file tanda tangan (jpg, png, pdf)"
                    accept="image/png, image/jpeg, application/pdf"
                    {...form.getInputProps("pemohon_tandaTangan")}
                    leftSection={<IconSignature size={18} />}
                    aria-label="Tanda Tangan"
                    description="Scan tanda tangan yang digunakan untuk verifikasi."
                  />
                </SimpleGrid>
              </Card>

              {/* Pengesahan */}
              <Card withBorder radius="md" p="md">
                <Title order={5}>Pengesahan</Title>

                <SimpleGrid cols={1} mt="md">
                  <TextInput
                    required
                    label="Kepala Desa / Lurah"
                    placeholder="Nama Kepala Desa atau Lurah"
                    {...form.getInputProps("kepalaDesaLurah")}
                    aria-label="Kepala Desa Lurah"
                  />
                  <TextInput
                    required
                    label="Camat"
                    placeholder="Nama Camat"
                    {...form.getInputProps("camat")}
                    aria-label="Camat"
                  />
                  <TextInput
                    required
                    label="Petugas Registrasi"
                    placeholder="Nama petugas registrasi"
                    {...form.getInputProps("petugasRegistrasi")}
                    aria-label="Petugas Registrasi"
                  />
                </SimpleGrid>
              </Card>

              {/* Submission + Feedback */}
              <Group justify="right" mt="md">
                <Button
                  type="submit"
                  leftSection={
                    submitting ? <Loader size={16} /> : <IconCheck size={16} />
                  }
                  disabled={submitting}
                >
                  {submitting ? "Mengirim..." : "Kirim Permohonan"}
                </Button>
              </Group>

              {success && (
                <Notification
                  icon={<IconCheck size={18} />}
                  color="teal"
                  onClose={() => setSuccess(null)}
                  title="Berhasil"
                >
                  {success}
                </Notification>
              )}

              {error && (
                <Notification
                  icon={<IconX size={18} />}
                  color="red"
                  onClose={() => setError(null)}
                  title="Error"
                >
                  {error}
                </Notification>
              )}
            </Stack>
          </form>
        </Card>

        <Text size="xs" color="dimmed" ta="center">
          Pastikan semua data telah terisi sesuai dokumen resmi. Untuk bantuan,
          hubungi kantor kelurahan setempat.
        </Text>
      </Stack>
    </Container>
  );
}
