import {
  Accordion,
  ActionIcon,
  Badge,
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
  Text,
  TextInput,
  Textarea,
  Tooltip,
} from "@mantine/core";
import { DatePicker } from "@mantine/dates";
import { useForm } from "@mantine/form";
import {
  IconBuildingCommunity,
  IconCalendarEvent,
  IconInfoCircle,
  IconMailCheck,
  IconMapPin,
  IconUser,
} from "@tabler/icons-react";
import React from "react";

// =========================
// Types (strong typing for the form state)
// =========================

type Header = {
  instansi: string;
  kecamatan: string;
  desaKelurahan: string;
  nomorSurat: string;
};

type DataPemohon = {
  namaLengkap: string;
  nik: string;
  tempatTanggalLahir: string;
  jenisKelamin: "Laki-laki" | "Perempuan" | "";
  agama: string;
  statusPerkawinan: string;
  pekerjaan: string;
  alamat: string;
  rt: string;
  rw: string;
  desaKelurahan: string;
  kecamatan: string;
  kabupatenKota: string;
};

type Keterangan = {
  isiSurat: string;
  keperluan: string;
};

type Penutup = {
  tempat: string;
  tanggal: Date | null;
};

type Pengesahan = {
  kepalaDesaLurah: string;
  jabatan: string;
  tandaTangan: File | null;
  stempel: File | null;
};

type SKTMFormValues = {
  header: Header;
  dataPemohon: DataPemohon;
  keterangan: Keterangan;
  penutup: Penutup;
  pengesahan: Pengesahan;
};

// =========================
// Reusable UI components
// =========================

function FieldLabel({ label, hint }: { label: string; hint?: string }) {
  return (
    <Group justify="apart" gap="xs" align="center">
      <Text fw={600}>{label}</Text>
      {hint && (
        <Tooltip label={hint} withArrow>
          <ActionIcon size={24} variant="subtle">
            <IconInfoCircle size={16} />
          </ActionIcon>
        </Tooltip>
      )}
    </Group>
  );
}

function FormSection({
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
    <Card radius="md" shadow="sm" withBorder>
      <Group justify="apart" align="center" mb="xs">
        <Group align="center" gap="xs">
          {icon}
          <Text fw={700}>{title}</Text>
        </Group>
        {description && <Badge variant="light">{description}</Badge>}
      </Group>

      <Divider mb="sm" />
      <Stack gap="sm">{children}</Stack>
    </Card>
  );
}

// =========================
// Helper validators
// =========================

const isRequired = (val: any) =>
  val === undefined || val === null || String(val).trim() === ""
    ? "Wajib diisi"
    : null;
const validateNIK = (val: string) => {
  if (!val) return "Wajib diisi";
  const digits = val.replace(/\D/g, "");
  if (digits.length !== 16) return "NIK harus 16 digit";
  return null;
};

// =========================
// Main form component
// =========================

export default function FormSuratKeteranganTidakMampu() {
  // initialize form with sensible defaults
  const form = useForm<SKTMFormValues>({
    initialValues: {
      header: {
        instansi: "PEMERINTAH KABUPATEN / KOTA",
        kecamatan: "",
        desaKelurahan: "",
        nomorSurat: "",
      },
      dataPemohon: {
        namaLengkap: "",
        nik: "",
        tempatTanggalLahir: "",
        jenisKelamin: "",
        agama: "",
        statusPerkawinan: "",
        pekerjaan: "",
        alamat: "",
        rt: "",
        rw: "",
        desaKelurahan: "",
        kecamatan: "",
        kabupatenKota: "",
      },
      keterangan: {
        isiSurat: "",
        keperluan: "",
      },
      penutup: {
        tempat: "",
        tanggal: null,
      },
      pengesahan: {
        kepalaDesaLurah: "",
        jabatan: "Kepala Desa",
        tandaTangan: null,
        stempel: null,
      },
    },

    validate: {
      // header validators
      header: {
        instansi: (val) => isRequired(val),
        kecamatan: (val) => isRequired(val),
        desaKelurahan: (val) => isRequired(val),
        nomorSurat: (val) => isRequired(val),
      },
      // data pemohon validators
      dataPemohon: {
        namaLengkap: (val) => isRequired(val),
        nik: (val) => validateNIK(val),
        tempatTanggalLahir: (val) => isRequired(val),
        jenisKelamin: (val) => (val ? null : "Pilih jenis kelamin"),
        agama: (val) => isRequired(val),
        statusPerkawinan: (val) => isRequired(val),
        pekerjaan: (val) => isRequired(val),
        alamat: (val) => isRequired(val),
        rt: (val) => isRequired(val),
        rw: (val) => isRequired(val),
        desaKelurahan: (val) => isRequired(val),
        kecamatan: (val) => isRequired(val),
        kabupatenKota: (val) => isRequired(val),
      },
      // keterangan
      keterangan: {
        isiSurat: (val) => isRequired(val),
        keperluan: (val) => isRequired(val),
      },
      // penutup
      penutup: {
        tempat: (val) => isRequired(val),
        tanggal: (val) => (val ? null : "Pilih tanggal penerbitan"),
      },
      // pengesahan
      pengesahan: {
        kepalaDesaLurah: (val) => isRequired(val),
        jabatan: (val) => isRequired(val),
      },
    },
  });

  // Submit handler
  const handleSubmit = (values: SKTMFormValues) => {
    // Convert files to metadata or prepare multipart form if needed.
    // Here we'll just console.log for demo purposes.
    console.log("Form submitted:", values);
    // In production: send to API endpoint (multipart/form-data) or convert File to base64.
  };

  return (
    <Container size="md" w={"100%"}>
      <Box>
        <Stack gap="lg">
          <Group justify="apart" align="center">
            <Group align="center">
              <IconBuildingCommunity size={28} />
              <div>
                <Text fw={800} size="xl">
                  Surat Keterangan Tidak Mampu (SKTM)
                </Text>
                <Text size="sm" c="dimmed">
                  Blangko resmi untuk pengajuan Surat Keterangan Tidak Mampu —
                  digunakan untuk keperluan pendidikan, kesehatan, atau
                  administrasi.
                </Text>
              </div>
            </Group>
            <Group>
              <Badge radius="sm">Form Length: 5 Sections</Badge>
            </Group>
          </Group>

          <form
            onSubmit={form.onSubmit((values) => {
              handleSubmit(values);
            })}
          >
            <Stack gap="lg">
              {/* Header Section */}
              <FormSection
                title="Header Surat"
                icon={<IconMailCheck size={20} />}
                description="Informasi identitas surat"
              >
                <Grid>
                  <Grid.Col span={6}>
                    <TextInput
                      label={
                        <FieldLabel
                          label="Instansi Penerbit"
                          hint="Contoh: PEMERINTAH KABUPATEN/KOTA"
                        />
                      }
                      placeholder="PEMERINTAH KABUPATEN/KOTA"
                      {...form.getInputProps("header.instansi")}
                      leftSection={<IconBuildingCommunity size={16} />}
                    />
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <TextInput
                      label={
                        <FieldLabel
                          label="Nomor Surat"
                          hint="Nomor resmi surat"
                        />
                      }
                      placeholder="123/SKTM/2025"
                      {...form.getInputProps("header.nomorSurat")}
                    />
                  </Grid.Col>

                  <Grid.Col span={4}>
                    <TextInput
                      label={<FieldLabel label="Kecamatan" />}
                      placeholder="Kecamatan"
                      {...form.getInputProps("header.kecamatan")}
                    />
                  </Grid.Col>

                  <Grid.Col span={4}>
                    <TextInput
                      label={<FieldLabel label="Desa / Kelurahan" />}
                      placeholder="Desa / Kelurahan"
                      {...form.getInputProps("header.desaKelurahan")}
                    />
                  </Grid.Col>
                </Grid>
              </FormSection>

              {/* Data Pemohon Section */}
              <Accordion variant="separated" radius="md" defaultValue="pemohon">
                <Accordion.Item value="pemohon">
                  <Accordion.Control icon={<IconUser size={16} />}>
                    Data Pemohon
                  </Accordion.Control>
                  <Accordion.Panel>
                    <FormSection
                      title="Data Pemohon"
                      description="Informasi identitas pemohon"
                    >
                      <Grid>
                        <Grid.Col span={6}>
                          <TextInput
                            label={
                              <FieldLabel
                                label="Nama Lengkap"
                                hint="Sesuai KTP"
                              />
                            }
                            placeholder="Nama lengkap"
                            {...form.getInputProps("dataPemohon.namaLengkap")}
                          />
                        </Grid.Col>

                        <Grid.Col span={6}>
                          <TextInput
                            label={
                              <FieldLabel
                                label="NIK"
                                hint="16 digit, tanpa spasi"
                              />
                            }
                            placeholder="3201xxxxxxxxxxxx"
                            {...form.getInputProps("dataPemohon.nik")}
                          />
                        </Grid.Col>

                        <Grid.Col span={6}>
                          <TextInput
                            label={
                              <FieldLabel
                                label="Tempat, Tanggal Lahir"
                                hint="Contoh: Denpasar, 31-12-1990"
                              />
                            }
                            placeholder="Tempat, tanggal lahir"
                            {...form.getInputProps(
                              "dataPemohon.tempatTanggalLahir",
                            )}
                          />
                        </Grid.Col>

                        <Grid.Col span={6}>
                          <Select
                            label={<FieldLabel label="Jenis Kelamin" />}
                            placeholder="Pilih jenis kelamin"
                            data={["Laki-laki", "Perempuan"]}
                            {...form.getInputProps("dataPemohon.jenisKelamin")}
                          />
                        </Grid.Col>

                        <Grid.Col span={6}>
                          <Select
                            label={<FieldLabel label="Agama" />}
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
                            {...form.getInputProps("dataPemohon.agama")}
                          />
                        </Grid.Col>

                        <Grid.Col span={6}>
                          <Select
                            label={<FieldLabel label="Status Perkawinan" />}
                            placeholder="Pilih status"
                            data={[
                              "Belum Kawin",
                              "Kawin",
                              "Cerai Hidup",
                              "Cerai Mati",
                            ]}
                            {...form.getInputProps(
                              "dataPemohon.statusPerkawinan",
                            )}
                          />
                        </Grid.Col>

                        <Grid.Col span={6}>
                          <TextInput
                            label={<FieldLabel label="Pekerjaan" />}
                            placeholder="Pekerjaan"
                            {...form.getInputProps("dataPemohon.pekerjaan")}
                          />
                        </Grid.Col>

                        <Grid.Col span={12}>
                          <Textarea
                            label={<FieldLabel label="Alamat Lengkap" />}
                            placeholder="Alamat domisili"
                            minRows={2}
                            {...form.getInputProps("dataPemohon.alamat")}
                          />
                        </Grid.Col>

                        <Grid.Col span={2}>
                          <TextInput
                            label={<FieldLabel label="RT" />}
                            placeholder="001"
                            {...form.getInputProps("dataPemohon.rt")}
                          />
                        </Grid.Col>

                        <Grid.Col span={2}>
                          <TextInput
                            label={<FieldLabel label="RW" />}
                            placeholder="002"
                            {...form.getInputProps("dataPemohon.rw")}
                          />
                        </Grid.Col>

                        <Grid.Col span={4}>
                          <TextInput
                            label={<FieldLabel label="Desa / Kelurahan" />}
                            placeholder="Desa"
                            {...form.getInputProps("dataPemohon.desaKelurahan")}
                          />
                        </Grid.Col>

                        <Grid.Col span={4}>
                          <TextInput
                            label={<FieldLabel label="Kecamatan" />}
                            placeholder="Kecamatan"
                            {...form.getInputProps("dataPemohon.kecamatan")}
                          />
                        </Grid.Col>

                        <Grid.Col span={4}>
                          <TextInput
                            label={<FieldLabel label="Kabupaten / Kota" />}
                            placeholder="Kabupaten / Kota"
                            {...form.getInputProps("dataPemohon.kabupatenKota")}
                          />
                        </Grid.Col>
                      </Grid>
                    </FormSection>
                  </Accordion.Panel>
                </Accordion.Item>
              </Accordion>

              {/* Keterangan Section */}
              <FormSection
                title="Keterangan"
                icon={<IconMapPin size={18} />}
                description="Isi pernyataan SKTM"
              >
                <Textarea
                  label={
                    <FieldLabel
                      label="Isi Surat"
                      hint="Jelaskan kondisi ekonomi secara singkat"
                    />
                  }
                  placeholder="Pernyataan resmi bahwa yang bersangkutan benar-benar tergolong keluarga tidak mampu..."
                  minRows={4}
                  {...form.getInputProps("keterangan.isiSurat")}
                />

                <TextInput
                  label={
                    <FieldLabel
                      label="Keperluan"
                      hint="Contoh: Beasiswa pendidikan / Perawatan kesehatan"
                    />
                  }
                  placeholder="Keperluan surat"
                  {...form.getInputProps("keterangan.keperluan")}
                />
              </FormSection>

              {/* Penutup Section */}
              <FormSection
                title="Penutup"
                icon={<IconCalendarEvent size={18} />}
                description="Tempat dan tanggal penerbitan"
              >
                <Grid>
                  <Grid.Col span={6}>
                    <TextInput
                      label={<FieldLabel label="Tempat" />}
                      placeholder="Contoh: Denpasar"
                      {...form.getInputProps("penutup.tempat")}
                    />
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <DatePicker {...form.getInputProps("penutup.tanggal")} />
                  </Grid.Col>
                </Grid>
              </FormSection>

              {/* Pengesahan Section */}
              <FormSection
                title="Pengesahan"
                description="Tanda tangan & stempel instansi"
              >
                <Grid>
                  <Grid.Col span={6}>
                    <TextInput
                      label={<FieldLabel label="Kepala Desa / Lurah" />}
                      placeholder="Nama pejabat"
                      {...form.getInputProps("pengesahan.kepalaDesaLurah")}
                    />
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <TextInput
                      label={<FieldLabel label="Jabatan" />}
                      placeholder="Contoh: Kepala Desa"
                      {...form.getInputProps("pengesahan.jabatan")}
                    />
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <FileInput
                      label={
                        <FieldLabel
                          label="Scan Tanda Tangan"
                          hint="Upload file scan tanda tangan (PNG/JPG/PDF)"
                        />
                      }
                      placeholder="Pilih file..."
                      accept="image/png, image/jpeg, .pdf"
                      {...form.getInputProps("pengesahan.tandaTangan")}
                    />
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <FileInput
                      label={
                        <FieldLabel
                          label="Stempel / Cap"
                          hint="Upload file stempel (PNG/JPG/PDF)"
                        />
                      }
                      placeholder="Pilih file..."
                      accept="image/png, image/jpeg, .pdf"
                      {...form.getInputProps("pengesahan.stempel")}
                    />
                  </Grid.Col>
                </Grid>
              </FormSection>

              {/* Actions */}
              <Group justify="right" mt="md">
                <Button variant="default" onClick={() => form.reset()}>
                  Reset
                </Button>
                <Button type="submit">Kirim / Simpan</Button>
              </Group>
            </Stack>
          </form>

          <Text size="xs" c="dimmed">
            Tip: Form ini otomatis menerjemahkan skema JSON ke komponen Mantine.
            Anda dapat memperluas validasi (contoh: cek format NIK, unggah file
            maksimal 2MB, dsb) sesuai kebutuhan produksi.
          </Text>
        </Stack>
      </Box>
    </Container>
  );
}
