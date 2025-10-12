import {
  Accordion,
  ActionIcon,
  Button,
  Card,
  Container,
  Divider,
  FileButton,
  Grid,
  Group,
  Select,
  Stack,
  Text,
  Textarea,
  TextInput,
} from "@mantine/core";
import { DatePicker } from "@mantine/dates";
import { useForm } from "@mantine/form";
import {
  IconBuildingBank,
  IconCalendar,
  IconCheck,
  IconId,
  IconInfoCircle,
  IconUpload,
  IconUser,
  IconX,
} from "@tabler/icons-react";
import React, { useState } from "react";

// ---------------------------
// Types - strong typing for schema-driven form
// ---------------------------

type EnumField = {
  type: "enum";
  options: string[];
  description?: string;
};

type PrimitiveField = {
  type: "string" | "number" | "boolean";
  format?: string; // e.g. date
  description?: string;
};

type ObjectField = {
  [key: string]: PrimitiveField | EnumField;
};

type KTPSchema = {
  formTitle: string;
  description?: string;
  jenisPermohonan: EnumField;
  dataPemohon: ObjectField;
  pernyataanPemohon: PrimitiveField;
  tanggalPengajuan: PrimitiveField & { format?: string };
  pengesahan: ObjectField;
};

// ---------------------------
// Helper: convert file to base64 (used for foto/tandaTangan/sidikJari)
// ---------------------------
async function fileToBase64(file: File | null): Promise<string | null> {
  if (!file) return null;
  return await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
}

// ---------------------------
// Reusable small components
// ---------------------------

function FieldLabel({
  label,
  description,
}: {
  label: React.ReactNode;
  description?: string;
}) {
  return (
    <div>
      <Group justify="apart" style={{ width: "100%" }}>
        <Group gap={6}>
          <Text size="sm" fw={600}>
            {label}
          </Text>
          {description && (
            <ActionIcon size={18} variant="subtle" aria-hidden>
              <IconInfoCircle size={16} />
            </ActionIcon>
          )}
        </Group>
      </Group>
      {description && (
        <Text size="sm" c="dimmed" mt={4} style={{ lineHeight: 1.2 }}>
          {description}
        </Text>
      )}
    </div>
  );
}

// ---------------------------
// Main Form Component
// ---------------------------

const schema: KTPSchema = {
  formTitle: "Formulir Permohonan Kartu Tanda Penduduk (KTP)",
  description:
    "Blangko resmi untuk pengajuan KTP elektronik (e-KTP). Digunakan untuk pembuatan KTP baru, penggantian karena hilang/rusak, atau perubahan data.",
  jenisPermohonan: {
    type: "enum",
    options: [
      "Baru",
      "Perpanjangan",
      "Penggantian Hilang",
      "Penggantian Rusak",
      "Perubahan Data",
    ],
    description: "Jenis permohonan pembuatan atau perubahan KTP.",
  },
  dataPemohon: {
    namaLengkap: {
      type: "string",
      description: "Nama lengkap sesuai akta kelahiran.",
    },
    nik: {
      type: "string",
      description: "Nomor Induk Kependudukan (16 digit).",
    },
    jenisKelamin: {
      type: "enum",
      options: ["Laki-laki", "Perempuan"],
      description: "Jenis kelamin pemohon.",
    } as any,
    tempatTanggalLahir: {
      type: "string",
      description: "Tempat dan tanggal lahir pemohon.",
    },
    golonganDarah: {
      type: "enum",
      options: ["A", "B", "AB", "O", "Tidak Tahu"],
      description: "Golongan darah pemohon.",
    } as any,
    alamat: { type: "string", description: "Alamat lengkap domisili." },
    rt: { type: "string", description: "Nomor RT." },
    rw: { type: "string", description: "Nomor RW." },
    desaKelurahan: {
      type: "string",
      description: "Nama desa atau kelurahan tempat tinggal.",
    },
    kecamatan: {
      type: "string",
      description: "Nama kecamatan tempat tinggal.",
    },
    kabupatenKota: { type: "string", description: "Nama kabupaten atau kota." },
    agama: {
      type: "enum",
      options: [
        "Islam",
        "Kristen",
        "Katolik",
        "Hindu",
        "Buddha",
        "Konghucu",
        "Lainnya",
      ],
      description: "Agama pemohon.",
    } as any,
    statusPerkawinan: {
      type: "enum",
      options: ["Belum Kawin", "Kawin", "Cerai Hidup", "Cerai Mati"],
      description: "Status perkawinan pemohon.",
    } as any,
    pekerjaan: { type: "string", description: "Jenis pekerjaan pemohon." },
    kewarganegaraan: {
      type: "enum",
      options: ["WNI", "WNA"],
      description: "Kewarganegaraan pemohon.",
    } as any,
    foto: {
      type: "string",
      description: "File foto pemohon ukuran 4x6 (upload path/base64).",
    },
    tandaTangan: {
      type: "string",
      description: "Tanda tangan digital pemohon (upload path/base64).",
    },
    sidikJari: {
      type: "string",
      description: "Hasil rekam sidik jari pemohon (scan/file).",
    },
  },
  pernyataanPemohon: {
    type: "string",
    description: "Pernyataan bahwa data yang diberikan benar dan sah.",
  },
  tanggalPengajuan: {
    type: "string",
    format: "date",
    description: "Tanggal pengajuan formulir.",
  },
  pengesahan: {
    petugasRegistrasi: {
      type: "string",
      description: "Nama petugas registrasi kependudukan yang memproses.",
    },
    kepalaDinas: {
      type: "string",
      description:
        "Nama Kepala Dinas Kependudukan dan Catatan Sipil yang mengesahkan.",
    },
  },
};

export default function FormKartuTandaPenduduk() {
  // Initial values - sensible defaults / smart placeholders
  const form = useForm({
    initialValues: {
      jenisPermohonan: schema.jenisPermohonan.options[0],
      // dataPemohon
      namaLengkap: "",
      nik: "",
      jenisKelamin: "",
      tempatTanggalLahir: "",
      golonganDarah: "",
      alamat: "",
      rt: "",
      rw: "",
      desaKelurahan: "",
      kecamatan: "",
      kabupatenKota: "",
      agama: "",
      statusPerkawinan: "",
      pekerjaan: "",
      kewarganegaraan: "WNI",
      foto: null as string | null,
      tandaTangan: null as string | null,
      sidikJari: null as string | null,
      pernyataanPemohon:
        "Saya menyatakan data yang saya berikan adalah benar dan sah.",
      tanggalPengajuan: null as Date | null,
      petugasRegistrasi: "",
      kepalaDinas: "",
    },

    validate: {
      namaLengkap: (value) => (!value ? "Nama lengkap harus diisi" : null),
      nik: (value) => {
        if (!value) return "NIK harus diisi";
        const digits = value.replace(/\D/g, "");
        if (digits.length !== 16) return "NIK harus 16 digit";
        return null;
      },
      jenisKelamin: (v) => (!v ? "Pilih jenis kelamin" : null),
      alamat: (v) => (!v ? "Alamat harus diisi" : null),
      pernyataanPemohon: (v) =>
        !v || v.length < 10
          ? "Pernyataan harus diisi minimal 10 karakter"
          : null,
      tanggalPengajuan: (v) => (!v ? "Pilih tanggal pengajuan" : null),
    },
  });

  // local UI state for file upload previews
  const [fotoName, setFotoName] = useState<string | null>(null);
  const [ttdName, setTtdName] = useState<string | null>(null);
  const [sidikName, setSidikName] = useState<string | null>(null);

  // submit handler - in real app this would call an API
  const handleSubmit = async (values: typeof form.values) => {
    // For demo: convert any stored File objects into base64 is handled at selection time.
    // Compose payload
    const payload = {
      ...values,
      tanggalPengajuan: values.tanggalPengajuan
        ? values.tanggalPengajuan.toISOString().slice(0, 10)
        : null,
    };

    // Here you'd normally POST to server
    // We'll just console.log and show success
    console.log("Submitting KTP form:", payload);
    alert("Form submitted — cek console (development).\nNIK: " + values.nik);
  };

  return (
    <Container size="md" w={"100%"}>
      <Card shadow="sm" radius="md" p="xl">
        <Stack gap="md">
          <Group justify="apart">
            <Group>
              <IconBuildingBank size={28} />
              <div>
                <Text fw={700} size="lg">
                  {schema.formTitle}
                </Text>
                <Text size="sm" c="dimmed">
                  {schema.description}
                </Text>
              </div>
            </Group>
          </Group>

          <form
            onSubmit={form.onSubmit(async (values) => {
              await handleSubmit(values);
              form.reset();
            })}
          >
            <Stack gap="lg">
              {/* Jenis Permohonan */}
              <Card withBorder p="md">
                <FieldLabel
                  label={<span>Jenis Permohonan</span>}
                  description={schema.jenisPermohonan.description}
                />
                <Select
                  mt="sm"
                  data={schema.jenisPermohonan.options}
                  placeholder="Pilih jenis permohonan"
                  {...form.getInputProps("jenisPermohonan")}
                  leftSection={<IconId size={16} />}
                  aria-label="jenis permohonan"
                />
              </Card>

              {/* Data Pemohon - collapsible */}
              <Accordion variant="separated" defaultValue="dataPemohon">
                <Accordion.Item value="dataPemohon">
                  <Accordion.Control icon={<IconUser size={16} />}>
                    Data Pemohon
                  </Accordion.Control>
                  <Accordion.Panel>
                    <Grid>
                      <Grid.Col span={6}>
                        <TextInput
                          label="Nama Lengkap"
                          placeholder="Contoh: Budi Santoso"
                          description={
                            schema.dataPemohon?.namaLengkap?.description
                          }
                          {...form.getInputProps("namaLengkap")}
                          required
                        />
                      </Grid.Col>

                      <Grid.Col span={6}>
                        <TextInput
                          label="NIK"
                          placeholder="16 digit NIK"
                          description={schema.dataPemohon?.nik?.description}
                          {...form.getInputProps("nik")}
                          required
                        />
                      </Grid.Col>

                      <Grid.Col span={6}>
                        <Select
                          label="Jenis Kelamin"
                          placeholder="Pilih..."
                          data={["Laki-laki", "Perempuan"]}
                          description={
                            schema.dataPemohon?.jenisKelamin?.description
                          }
                          {...form.getInputProps("jenisKelamin")}
                          required
                        />
                      </Grid.Col>

                      <Grid.Col span={6}>
                        <TextInput
                          label="Tempat, Tanggal Lahir"
                          placeholder="Contoh: Denpasar, 01 Januari 1990"
                          description={
                            schema.dataPemohon?.tempatTanggalLahir?.description
                          }
                          {...form.getInputProps("tempatTanggalLahir")}
                        />
                      </Grid.Col>

                      <Grid.Col span={6}>
                        <Select
                          label="Golongan Darah"
                          placeholder="Pilih..."
                          data={["A", "B", "AB", "O", "Tidak Tahu"]}
                          description={
                            schema.dataPemohon?.golonganDarah?.description
                          }
                          {...form.getInputProps("golonganDarah")}
                        />
                      </Grid.Col>

                      <Grid.Col span={12}>
                        <Textarea
                          label="Alamat"
                          placeholder="Alamat lengkap domisili"
                          description={schema.dataPemohon?.alamat?.description}
                          autosize
                          minRows={2}
                          {...form.getInputProps("alamat")}
                        />
                      </Grid.Col>

                      <Grid.Col span={3}>
                        <TextInput label="RT" {...form.getInputProps("rt")} />
                      </Grid.Col>
                      <Grid.Col span={3}>
                        <TextInput label="RW" {...form.getInputProps("rw")} />
                      </Grid.Col>
                      <Grid.Col span={6}>
                        <TextInput
                          label="Desa / Kelurahan"
                          {...form.getInputProps("desaKelurahan")}
                        />
                      </Grid.Col>

                      <Grid.Col span={6}>
                        <TextInput
                          label="Kecamatan"
                          {...form.getInputProps("kecamatan")}
                        />
                      </Grid.Col>
                      <Grid.Col span={6}>
                        <TextInput
                          label="Kabupaten / Kota"
                          {...form.getInputProps("kabupatenKota")}
                        />
                      </Grid.Col>

                      <Grid.Col span={6}>
                        <Select
                          label="Agama"
                          data={[
                            "Islam",
                            "Kristen",
                            "Katolik",
                            "Hindu",
                            "Buddha",
                            "Konghucu",
                            "Lainnya",
                          ]}
                          {...form.getInputProps("agama")}
                        />
                      </Grid.Col>

                      <Grid.Col span={6}>
                        <Select
                          label="Status Perkawinan"
                          data={[
                            "Belum Kawin",
                            "Kawin",
                            "Cerai Hidup",
                            "Cerai Mati",
                          ]}
                          {...form.getInputProps("statusPerkawinan")}
                        />
                      </Grid.Col>

                      <Grid.Col span={6}>
                        <TextInput
                          label="Pekerjaan"
                          {...form.getInputProps("pekerjaan")}
                        />
                      </Grid.Col>

                      <Grid.Col span={6}>
                        <Select
                          label="Kewarganegaraan"
                          data={["WNI", "WNA"]}
                          {...form.getInputProps("kewarganegaraan")}
                        />
                      </Grid.Col>

                      {/* Uploads: foto, tanda tangan, sidik jari */}
                      <Grid.Col span={4}>
                        <FieldLabel
                          label={<span>Foto (4x6)</span>}
                          description={schema.dataPemohon?.foto?.description}
                        />
                        <FileButton
                          onChange={async (file) => {
                            if (!file) return;
                            const base64 = await fileToBase64(file);
                            form.setFieldValue("foto", base64);
                            setFotoName(file.name);
                          }}
                          accept="image/*"
                        >
                          {(props) => (
                            <Button
                              leftSection={<IconUpload size={16} />}
                              {...props}
                              mt="sm"
                            >
                              {fotoName || "Upload Foto"}
                            </Button>
                          )}
                        </FileButton>
                      </Grid.Col>

                      <Grid.Col span={4}>
                        <FieldLabel
                          label={<span>Tanda Tangan</span>}
                          description={
                            schema.dataPemohon?.tandaTangan?.description
                          }
                        />
                        <FileButton
                          onChange={async (file) => {
                            if (!file) return;
                            const base64 = await fileToBase64(file);
                            form.setFieldValue("tandaTangan", base64);
                            setTtdName(file.name);
                          }}
                          accept="image/*"
                        >
                          {(props) => (
                            <Button
                              leftSection={<IconUpload size={16} />}
                              {...props}
                              mt="sm"
                            >
                              {ttdName || "Upload TTD"}
                            </Button>
                          )}
                        </FileButton>
                      </Grid.Col>

                      <Grid.Col span={4}>
                        <FieldLabel
                          label={<span>Sidik Jari</span>}
                          description={
                            schema.dataPemohon?.sidikJari?.description
                          }
                        />
                        <FileButton
                          onChange={async (file) => {
                            if (!file) return;
                            const base64 = await fileToBase64(file);
                            form.setFieldValue("sidikJari", base64);
                            setSidikName(file.name);
                          }}
                          accept="image/*,application/pdf"
                        >
                          {(props) => (
                            <Button
                              leftSection={<IconUpload size={16} />}
                              {...props}
                              mt="sm"
                            >
                              {sidikName || "Upload Sidik Jari"}
                            </Button>
                          )}
                        </FileButton>
                      </Grid.Col>
                    </Grid>
                  </Accordion.Panel>
                </Accordion.Item>

                {/* Pernyataan Pemohon */}
                <Accordion.Item value="pernyataanPemohon">
                  <Accordion.Control icon={<IconInfoCircle size={16} />}>
                    Pernyataan Pemohon
                  </Accordion.Control>
                  <Accordion.Panel>
                    <Textarea
                      label="Pernyataan"
                      autosize
                      minRows={3}
                      {...form.getInputProps("pernyataanPemohon")}
                    />
                  </Accordion.Panel>
                </Accordion.Item>

                {/* Tanggal Pengajuan */}
                <Accordion.Item value="tanggal">
                  <Accordion.Control icon={<IconCalendar size={16} />}>
                    Tanggal Pengajuan
                  </Accordion.Control>
                  <Accordion.Panel>
                    <DatePicker {...form.getInputProps("tanggalPengajuan")} />
                  </Accordion.Panel>
                </Accordion.Item>

                {/* Pengesahan */}
                <Accordion.Item value="pengesahan">
                  <Accordion.Control icon={<IconBuildingBank size={16} />}>
                    Pengesahan
                  </Accordion.Control>
                  <Accordion.Panel>
                    <Grid>
                      <Grid.Col span={6}>
                        <TextInput
                          label="Petugas Registrasi"
                          {...form.getInputProps("petugasRegistrasi")}
                        />
                      </Grid.Col>
                      <Grid.Col span={6}>
                        <TextInput
                          label="Kepala Dinas"
                          {...form.getInputProps("kepalaDinas")}
                        />
                      </Grid.Col>
                    </Grid>
                  </Accordion.Panel>
                </Accordion.Item>
              </Accordion>

              {/* Action Buttons */}
              <Divider />

              <Group justify="right" gap="sm">
                <Button
                  variant="default"
                  onClick={() => form.reset()}
                  leftSection={<IconX size={16} />}
                >
                  Reset
                </Button>
                <Button type="submit" leftSection={<IconCheck size={16} />}>
                  Submit
                </Button>
              </Group>

              <Text size="xs" c="dimmed">
                Tip: Semua input penting memiliki validasi inline. NIK harus 16
                digit.
              </Text>
            </Stack>
          </form>
        </Stack>
      </Card>
    </Container>
  );
}
