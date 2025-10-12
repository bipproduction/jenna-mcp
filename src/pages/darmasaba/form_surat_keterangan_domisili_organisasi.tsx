import {
  Accordion,
  ActionIcon,
  Box,
  Button,
  Card,
  Container,
  Divider,
  FileInput,
  Grid,
  Group,
  Select,
  Stack,
  Switch,
  Text,
  TextInput,
  Textarea,
  Tooltip,
} from "@mantine/core";
import { DatePicker } from "@mantine/dates";
import { useForm } from "@mantine/form";
import {
  IconBuildingStore,
  IconCalendar,
  IconCheck,
  IconFileUpload,
  IconInfoCircle,
  IconMapPin,
  IconShieldCheck,
  IconUser,
  IconX,
} from "@tabler/icons-react";
import React from "react";

/* ---------------------------
   Types (strong typing)
   --------------------------- */

type MasaBerlaku = {
  mulai: Date | null;
  sampai: Date | null;
};

type Organisasi = {
  namaOrganisasi?: string;
  jenisOrganisasi?: string;
  bidangKegiatan?: string;
  aktePendirian?: string;
  npwp?: string;
};

type AlamatDomisili = {
  alamatLengkap?: string;
  rt?: string;
  rw?: string;
  desaKelurahan?: string;
  kecamatan?: string;
  kabupatenKota?: string;
  provinsi?: string;
  kodePos?: string;
};

type PenanggungJawab = {
  namaLengkap?: string;
  nik?: string;
  jabatan?: string;
  kontak?: string;
};

type Pengesahan = {
  dikeluarkanDi?: string;
  tanggalDikeluarkan?: Date | null;
  lurahAtauCamat?: string;
  jabatanPejabat?: string;
  tandaTanganStempel?: File | null;
};

export type SkdoFormValues = {
  nomorSurat?: string;
  organisasi: Organisasi;
  alamatDomisili: AlamatDomisili;
  penanggungJawab: PenanggungJawab;
  keperluan?: string;
  masaBerlaku: MasaBerlaku;
  pengesahan: Pengesahan;
  // extra helpers (e.g. draft toggle)
  isDraft?: boolean;
};

/* ---------------------------
   Reusable smaller components
   --------------------------- */

/** Label with an info tooltip icon */
function LabelWithInfo({
  label,
  info,
  Icon = IconInfoCircle,
}: {
  label: string;
  info?: string;
  Icon?: React.FC<any>;
}) {
  return (
    <Group gap="xs" justify="apart" align="center" style={{ width: "100%" }}>
      <Text fw={600} size="sm">
        {label}
      </Text>
      {info ? (
        <Tooltip label={info} withArrow>
          <ActionIcon aria-label={`${label} info`}>
            <Icon size={16} />
          </ActionIcon>
        </Tooltip>
      ) : null}
    </Group>
  );
}

/* ---------------------------
   Main Form Component
   --------------------------- */

export default function FormSuratKeteranganDomisiliOrganisasi() {
  // sensible defaults (smart defaults)
  const form = useForm<SkdoFormValues>({
    initialValues: {
      nomorSurat: "",
      organisasi: {
        namaOrganisasi: "",
        jenisOrganisasi: "",
        bidangKegiatan: "",
        aktePendirian: "",
        npwp: "",
      },
      alamatDomisili: {
        alamatLengkap: "",
        rt: "",
        rw: "",
        desaKelurahan: "",
        kecamatan: "",
        kabupatenKota: "",
        provinsi: "",
        kodePos: "",
      },
      penanggungJawab: {
        namaLengkap: "",
        nik: "",
        jabatan: "",
        kontak: "",
      },
      keperluan: "",
      masaBerlaku: {
        mulai: null,
        sampai: null,
      },
      pengesahan: {
        dikeluarkanDi: "",
        tanggalDikeluarkan: null,
        lurahAtauCamat: "",
        jabatanPejabat: "",
        tandaTanganStempel: null,
      },
      isDraft: false,
    },
    validate: {
      // nomorSurat optional, but validate length if filled
      nomorSurat: (value) =>
        value && value.length > 100 ? "Nomor surat terlalu panjang" : null,
      organisasi: {
        namaOrganisasi: (v: any) =>
          !v || v.trim().length === 0 ? "Nama organisasi wajib diisi" : null,
        // jenisOrganisasi optional but if "Lainnya" require additional explanation? (not in schema)
      } as any,
      penanggungJawab: {
        namaLengkap: (v: any) =>
          !v || v.trim().length === 0
            ? "Nama penanggung jawab wajib diisi"
            : null,
        nik: (v: any) => {
          if (!v) return "NIK wajib diisi";
          const digits = v.replace(/\D/g, "");
          if (digits.length !== 16) return "NIK harus 16 digit";
          return null;
        },
        kontak: (v: any) => {
          if (!v) return "Kontak wajib diisi";
          if (!/^[\d+\-\s()]{6,20}$/.test(v))
            return "Masukkan nomor telepon/HP yang valid";
          return null;
        },
      } as any,
      keperluan: (v) =>
        !v || v.trim().length === 0 ? "Keperluan wajib diisi" : null,
      masaBerlaku: {
        mulai: (v: any) => (v === null ? "Tanggal mulai wajib diisi" : null),
        sampai: (v: any, values: any) => {
          if (v === null) return "Tanggal sampai wajib diisi";
          if (values.masaBerlaku.mulai && v < values.masaBerlaku.mulai)
            return "Tanggal sampai harus setelah atau sama dengan tanggal mulai";
          return null;
        },
      } as any,
      pengesahan: {
        tanggalDikeluarkan: (v: any) =>
          v === null ? "Tanggal dikeluarkan wajib diisi" : null,
        lurahAtauCamat: (v: any) => (!v ? "Nama pejabat wajib diisi" : null),
      } as any,
    },
  });

  /* ---------------------------
     Submit & Reset handlers
     --------------------------- */

  const handleSubmit = (values: SkdoFormValues) => {
    // In a real app: send to API, show toast, handle file upload, etc.
    // Here we simply log the values (and convert File to name).
    const sanitized = {
      ...values,
      pengesahan: {
        ...values.pengesahan,
        tandaTanganStempel: values.pengesahan.tandaTanganStempel
          ? (values.pengesahan.tandaTanganStempel as File).name
          : null,
      },
    };
    // Simple success UX: console + accessible focus
    // Replace with notifications/toasts in production

    console.log("SKDO Submitted:", sanitized);
    // accessible focus to top message (not implemented here) or show UI feedback
    alert("Form submitted — lihat console untuk data (demo)");
  };

  const handleReset = () => form.reset();

  /* ---------------------------
     UI Layout
     --------------------------- */

  return (
    <Container size="md" w="100%">
      <Card radius="md" p="lg" withBorder>
        <Stack gap="md">
          {/* Header */}
          <Group justify="apart" align="center" gap="sm">
            <Group align="center" gap="sm">
              <IconShieldCheck size={28} />
              <Box>
                <Text fw={700} size="lg">
                  Surat Keterangan Domisili Organisasi (SKDO)
                </Text>
                <Text size="sm" c="dimmed">
                  Blangko resmi untuk permohonan pembuatan Surat Keterangan
                  Domisili Organisasi.
                </Text>
              </Box>
            </Group>

            <Group>
              <Switch
                aria-label="Save as draft"
                label="Simpan sebagai draft"
                checked={form.values.isDraft}
                onChange={(e) =>
                  form.setFieldValue("isDraft", e.currentTarget.checked)
                }
              />
            </Group>
          </Group>

          <Divider />

          {/* Top-level basic fields */}
          <Grid>
            <Grid.Col span={6}>
              <Stack gap="xs">
                <LabelWithInfo
                  label="Nomor Surat"
                  info="Nomor surat (diisi oleh kantor kelurahan/kecamatan jika ada)."
                />
                <TextInput
                  placeholder="e.g. 123/SKDO/2025"
                  {...form.getInputProps("nomorSurat")}
                  aria-label="Nomor Surat"
                />
              </Stack>
            </Grid.Col>

            <Grid.Col span={6}>
              <Stack gap="xs">
                <LabelWithInfo
                  label="Keperluan"
                  info="Tujuan pembuatan surat domisili."
                />
                <Textarea
                  placeholder="Contoh: Pengajuan izin operasional / Pendaftaran NPWP / Pembukaan rekening bank"
                  minRows={2}
                  {...form.getInputProps("keperluan")}
                  aria-label="Keperluan"
                />
              </Stack>
            </Grid.Col>
          </Grid>

          {/* Organisasi section */}
          <Accordion variant="contained" chevronPosition="right" multiple>
            <Accordion.Item value="organisasi">
              <Accordion.Control icon={<IconBuildingStore />}>
                Data Organisasi
              </Accordion.Control>
              <Accordion.Panel>
                <Grid>
                  <Grid.Col span={12}>
                    <Stack gap="xs">
                      <LabelWithInfo
                        label="Nama Organisasi"
                        info="Nama lengkap organisasi/lembaga."
                        Icon={IconBuildingStore}
                      />
                      <TextInput
                        placeholder="Nama organisasi"
                        {...form.getInputProps("organisasi.namaOrganisasi")}
                        aria-label="Nama Organisasi"
                      />
                    </Stack>
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <LabelWithInfo
                      label="Jenis Organisasi"
                      info="Pilih jenis organisasi."
                    />
                    <Select
                      placeholder="Pilih jenis organisasi"
                      data={[
                        "Yayasan",
                        "Perkumpulan",
                        "Lembaga Sosial",
                        "Organisasi Keagamaan",
                        "Komunitas",
                        "Lainnya",
                      ]}
                      {...form.getInputProps("organisasi.jenisOrganisasi")}
                      aria-label="Jenis Organisasi"
                    />
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <LabelWithInfo
                      label="Bidang Kegiatan"
                      info="Contoh: sosial, pendidikan, lingkungan, olahraga."
                    />
                    <TextInput
                      placeholder="Bidang kegiatan"
                      {...form.getInputProps("organisasi.bidangKegiatan")}
                      aria-label="Bidang Kegiatan"
                    />
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <LabelWithInfo
                      label="Nomor Akta Pendirian"
                      info="Jika ada."
                    />
                    <TextInput
                      placeholder="Nomor akta (opsional)"
                      {...form.getInputProps("organisasi.aktePendirian")}
                      aria-label="Akte Pendirian"
                    />
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <LabelWithInfo label="NPWP Organisasi" info="Jika ada." />
                    <TextInput
                      placeholder="NPWP (opsional)"
                      {...form.getInputProps("organisasi.npwp")}
                      aria-label="NPWP Organisasi"
                    />
                  </Grid.Col>
                </Grid>
              </Accordion.Panel>
            </Accordion.Item>

            {/* Alamat Domisili */}
            <Accordion.Item value="alamat">
              <Accordion.Control icon={<IconMapPin />}>
                Alamat Domisili
              </Accordion.Control>
              <Accordion.Panel>
                <Grid>
                  <Grid.Col span={12}>
                    <LabelWithInfo
                      label="Alamat Lengkap"
                      info="Alamat tempat organisasi berdomisili."
                    />
                    <Textarea
                      minRows={2}
                      placeholder="Jalan, nomor gedung, blok, dsb."
                      {...form.getInputProps("alamatDomisili.alamatLengkap")}
                      aria-label="Alamat Lengkap"
                    />
                  </Grid.Col>

                  <Grid.Col span={2}>
                    <Text fw={700} size="sm">
                      RT
                    </Text>
                    <TextInput
                      placeholder="001"
                      {...form.getInputProps("alamatDomisili.rt")}
                      aria-label="RT"
                    />
                  </Grid.Col>

                  <Grid.Col span={2}>
                    <Text fw={700} size="sm">
                      RW
                    </Text>
                    <TextInput
                      placeholder="002"
                      {...form.getInputProps("alamatDomisili.rw")}
                      aria-label="RW"
                    />
                  </Grid.Col>

                  <Grid.Col span={4}>
                    <LabelWithInfo label="Desa / Kelurahan" />
                    <TextInput
                      placeholder="Nama desa/kelurahan"
                      {...form.getInputProps("alamatDomisili.desaKelurahan")}
                      aria-label="Desa Kelurahan"
                    />
                  </Grid.Col>

                  <Grid.Col span={4}>
                    <LabelWithInfo label="Kecamatan" />
                    <TextInput
                      placeholder="Nama kecamatan"
                      {...form.getInputProps("alamatDomisili.kecamatan")}
                      aria-label="Kecamatan"
                    />
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <LabelWithInfo label="Kabupaten / Kota" />
                    <TextInput
                      placeholder="Nama kabupaten/kota"
                      {...form.getInputProps("alamatDomisili.kabupatenKota")}
                      aria-label="Kabupaten Kota"
                    />
                  </Grid.Col>

                  <Grid.Col span={4}>
                    <LabelWithInfo label="Provinsi" />
                    <TextInput
                      placeholder="Nama provinsi"
                      {...form.getInputProps("alamatDomisili.provinsi")}
                      aria-label="Provinsi"
                    />
                  </Grid.Col>

                  <Grid.Col span={2}>
                    <LabelWithInfo label="Kode Pos" />
                    <TextInput
                      placeholder="Kode pos"
                      {...form.getInputProps("alamatDomisili.kodePos")}
                      aria-label="Kode Pos"
                    />
                  </Grid.Col>
                </Grid>
              </Accordion.Panel>
            </Accordion.Item>

            {/* Penanggung Jawab */}
            <Accordion.Item value="penanggungJawab">
              <Accordion.Control icon={<IconUser />}>
                Penanggung Jawab
              </Accordion.Control>
              <Accordion.Panel>
                <Grid>
                  <Grid.Col span={6}>
                    <LabelWithInfo
                      label="Nama Lengkap"
                      info="Nama lengkap ketua/penanggung jawab organisasi."
                    />
                    <TextInput
                      placeholder="Nama lengkap"
                      {...form.getInputProps("penanggungJawab.namaLengkap")}
                      aria-label="Nama Penanggung Jawab"
                    />
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <LabelWithInfo
                      label="NIK"
                      info="16 digit Nomor Induk Kependudukan"
                    />
                    <TextInput
                      placeholder="16 digit NIK"
                      {...form.getInputProps("penanggungJawab.nik")}
                      aria-label="NIK"
                      inputMode="numeric"
                    />
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <LabelWithInfo label="Jabatan" />
                    <TextInput
                      placeholder="Ketua / Sekretaris / Direktur"
                      {...form.getInputProps("penanggungJawab.jabatan")}
                      aria-label="Jabatan"
                    />
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <LabelWithInfo
                      label="Kontak"
                      info="Nomor telepon/HP penanggung jawab"
                    />
                    <TextInput
                      placeholder="+62 812-3456-7890"
                      {...form.getInputProps("penanggungJawab.kontak")}
                      aria-label="Kontak"
                      inputMode="tel"
                    />
                  </Grid.Col>
                </Grid>
              </Accordion.Panel>
            </Accordion.Item>

            {/* Masa Berlaku */}
            <Accordion.Item value="masa">
              <Accordion.Control icon={<IconCalendar />}>
                Masa Berlaku
              </Accordion.Control>
              <Accordion.Panel>
                <Grid>
                  <Grid.Col span={6}>
                    <LabelWithInfo
                      label="Mulai"
                      info="Tanggal mulai berlaku."
                      Icon={IconCalendar}
                    />
                    <DatePicker
                      {...form.getInputProps("masaBerlaku.mulai")}
                      aria-label="Tanggal Mulai"
                      style={{
                        "&::after": {
                          content: " *",
                          color: "red",
                        },
                      }}
                    />
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <LabelWithInfo
                      label="Sampai"
                      info="Tanggal berakhir berlaku."
                      Icon={IconCalendar}
                    />
                    <DatePicker
                      {...form.getInputProps("masaBerlaku.sampai")}
                      aria-label="Tanggal Sampai"
                      style={{
                        "&::after": {
                          content: " *",
                          color: "red",
                        },
                      }}
                    />
                  </Grid.Col>
                </Grid>
              </Accordion.Panel>
            </Accordion.Item>

            {/* Pengesahan */}
            <Accordion.Item value="pengesahan">
              <Accordion.Control icon={<IconShieldCheck />}>
                Pengesahan
              </Accordion.Control>
              <Accordion.Panel>
                <Grid>
                  <Grid.Col span={6}>
                    <LabelWithInfo label="Dikeluarkan di" />
                    <TextInput
                      placeholder="Nama kota/kabupaten"
                      {...form.getInputProps("pengesahan.dikeluarkanDi")}
                      aria-label="Dikeluarkan Di"
                    />
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <LabelWithInfo label="Tanggal Dikeluarkan" />
                    <DatePicker
                      {...form.getInputProps("pengesahan.tanggalDikeluarkan")}
                      aria-label="Tanggal Dikeluarkan"
                      style={{
                        "&::after": {
                          content: " *",
                          color: "red",
                        },
                      }}
                    />
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <LabelWithInfo label="Nama Pejabat (Lurah/Camat)" />
                    <TextInput
                      placeholder="Nama pejabat penandatangan"
                      {...form.getInputProps("pengesahan.lurahAtauCamat")}
                      aria-label="Nama Pejabat"
                    />
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <LabelWithInfo label="Jabatan Pejabat" />
                    <TextInput
                      placeholder="Jabatan pejabat (mis. Lurah Kelurahan Sukamaju)"
                      {...form.getInputProps("pengesahan.jabatanPejabat")}
                      aria-label="Jabatan Pejabat"
                    />
                  </Grid.Col>

                  <Grid.Col span={12}>
                    <LabelWithInfo
                      label="Tanda Tangan & Stempel (scan)"
                      info="Upload file scan tanda tangan dan stempel resmi."
                      Icon={IconFileUpload}
                    />
                    <FileInput
                      placeholder="Pilih file (jpg, png, pdf)"
                      {...form.getInputProps("pengesahan.tandaTanganStempel")}
                      accept="image/*,application/pdf"
                      leftSection={<IconFileUpload size={16} />}
                      aria-label="Tanda Tangan Stempel"
                    />
                  </Grid.Col>
                </Grid>
              </Accordion.Panel>
            </Accordion.Item>
          </Accordion>

          <Divider />

          {/* Action buttons */}
          <Group justify="right" gap="sm">
            <Button
              variant="default"
              onClick={handleReset}
              leftSection={<IconX />}
              aria-label="Reset form"
            >
              Reset
            </Button>

            <Button
              onClick={() => form.onSubmit(handleSubmit)}
              leftSection={<IconCheck />}
              aria-label="Submit form"
            >
              Submit
            </Button>
          </Group>

          {/* Minimal accessibility & developer hints */}
          <Text size="xs" c="dimmed">
            Tip: Gunakan Tab / Shift+Tab untuk navigasi keyboard. Semua input
            memiliki label yang dapat dibaca screen reader.
          </Text>
        </Stack>
      </Card>
    </Container>
  );
}
