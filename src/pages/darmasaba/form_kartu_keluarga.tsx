/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Accordion,
  ActionIcon,
  Avatar,
  Badge,
  Button,
  Card,
  Container,
  Divider,
  Grid,
  Group,
  Modal,
  Paper,
  ScrollArea,
  Select,
  Stack,
  Text,
  Textarea,
  TextInput,
  Title,
  Tooltip,
} from "@mantine/core";
import { DatePicker } from "@mantine/dates";
import { useForm } from "@mantine/form";
import {
  IconCheck,
  IconInfoCircle,
  IconPlus,
  IconTrash,
  IconX,
} from "@tabler/icons-react";
import { useState } from "react";

// -----------------------------
// Types derived from provided JSON schema
// -----------------------------

type JenisPermohonan =
  | "Baru"
  | "Tambah Anggota Keluarga"
  | "Pengurangan Anggota Keluarga"
  | "Perubahan Data";

type JenisKelamin = "Laki-laki" | "Perempuan";

type Agama =
  | "Islam"
  | "Kristen"
  | "Katolik"
  | "Hindu"
  | "Buddha"
  | "Konghucu"
  | "Lainnya";

type StatusHubungan =
  | "Kepala Keluarga"
  | "Istri"
  | "Anak"
  | "Orang Tua"
  | "Famili Lain"
  | "Lainnya";

type StatusPerkawinan = "Belum Kawin" | "Kawin" | "Cerai Hidup" | "Cerai Mati";

type Kewarganegaraan = "WNI" | "WNA";

interface AnggotaKeluargaItem {
  no: number;
  namaLengkap: string;
  nik: string;
  jenisKelamin: JenisKelamin | "";
  tempatTanggalLahir: string;
  agama: Agama | "";
  pendidikan: string;
  pekerjaan: string;
  statusHubungan: StatusHubungan | "";
  statusPerkawinan: StatusPerkawinan | "";
  kewarganegaraan: Kewarganegaraan | "";
  noPasporKitas?: string;
  namaAyah?: string;
  namaIbu?: string;
}

interface KepalaKeluarga {
  namaLengkap: string;
  nik: string;
  tempatTanggalLahir: string;
  alamat: string;
  rt: string;
  rw: string;
  desaKelurahan: string;
  kecamatan: string;
  kabupatenKota: string;
  kodePos: string;
  telepon: string;
}

interface Pemohon {
  nama: string;
  tandaTangan: string;
}

interface Pengesahan {
  kepalaDesaLurah: string;
  camat: string;
  petugasRegistrasi: string;
}

interface KKFormValues {
  jenisPermohonan: JenisPermohonan | "";
  kepalaKeluarga: KepalaKeluarga;
  anggotaKeluarga: AnggotaKeluargaItem[];
  pernyataanPemohon: string;
  tanggalPengajuan: Date | null;
  pemohon: Pemohon;
  pengesahan: Pengesahan;
}

// -----------------------------
// Reusable small components
// -----------------------------

function FieldLabel({
  label,
  description,
}: {
  label: React.ReactNode;
  description?: string;
}) {
  return (
    <Group justify="apart" style={{ width: "100%" }}>
      <Group gap={6}>
        <Text size="sm" fw={600}>
          {label}
        </Text>
        {description && (
          <Tooltip label={description} withArrow>
            <ActionIcon size="xs" variant="transparent">
              <IconInfoCircle size={16} />
            </ActionIcon>
          </Tooltip>
        )}
      </Group>
    </Group>
  );
}

// Render a form field based on a simple schema mapping. This keeps the main component tidy.
function FormField(props: {
  children?: React.ReactNode;
  label: string;
  description?: string;
  error?: string | null;
}) {
  const { children, label, description, error } = props;
  return (
    <Stack gap={6} style={{ width: "100%" }}>
      <FieldLabel label={label} description={description} />
      {children}
      {error ? (
        <Text size="xs" color="red" aria-live="polite">
          {error}
        </Text>
      ) : null}
    </Stack>
  );
}

// -----------------------------
// Main Dynamic KK Form component
// -----------------------------

export default function DynamicKKForm() {
  // Form initialization with sensible defaults — helps user with example values and keyboard navigation.
  const form = useForm<KKFormValues>({
    initialValues: {
      jenisPermohonan: "",
      kepalaKeluarga: {
        namaLengkap: "",
        nik: "",
        tempatTanggalLahir: "",
        alamat: "",
        rt: "",
        rw: "",
        desaKelurahan: "",
        kecamatan: "",
        kabupatenKota: "",
        kodePos: "",
        telepon: "",
      },
      anggotaKeluarga: [
        {
          no: 1,
          namaLengkap: "",
          nik: "",
          jenisKelamin: "",
          tempatTanggalLahir: "",
          agama: "",
          pendidikan: "",
          pekerjaan: "",
          statusHubungan: "",
          statusPerkawinan: "",
          kewarganegaraan: "",
          noPasporKitas: "",
          namaAyah: "",
          namaIbu: "",
        },
      ],
      pernyataanPemohon: "",
      tanggalPengajuan: new Date(),
      pemohon: { nama: "", tandaTangan: "" },
      pengesahan: { kepalaDesaLurah: "", camat: "", petugasRegistrasi: "" },
    },

    validate: {
      // Simple validation rules matching schema descriptions.
      jenisPermohonan: (value) => (value ? null : "Pilih jenis permohonan"),
      kepalaKeluarga: {
        namaLengkap: (v) =>
          v && v.length > 1 ? null : "Nama lengkap wajib diisi",
        nik: (v) => (/^\d{16}$/.test(v) ? null : "NIK harus 16 digit angka"),
        telepon: (v) =>
          v && v.length >= 7 ? null : "Masukkan nomor telepon/HP yang valid",
      },
      pemohon: {
        nama: (v) => (v ? null : "Nama pemohon harus diisi"),
      },
    },
  });

  // Helper: add a new anggota with next sequential no
  function addAnggota() {
    const nextNo = form.values.anggotaKeluarga.length + 1;
    form.setFieldValue("anggotaKeluarga", [
      ...form.values.anggotaKeluarga,
      {
        no: nextNo,
        namaLengkap: "",
        nik: "",
        jenisKelamin: "",
        tempatTanggalLahir: "",
        agama: "",
        pendidikan: "",
        pekerjaan: "",
        statusHubungan: "",
        statusPerkawinan: "",
        kewarganegaraan: "",
        noPasporKitas: "",
        namaAyah: "",
        namaIbu: "",
      },
    ]);
  }

  // Remove anggota by index
  function removeAnggota(index: number) {
    const list = [...form.values.anggotaKeluarga];
    list.splice(index, 1);
    // re-number
    const renumbered = list.map((a, i) => ({ ...a, no: i + 1 }));
    form.setFieldValue("anggotaKeluarga", renumbered);
  }

  // Submit handler — in production you'd call an API. Here we show console and a modal.
  const [submitted, setSubmitted] = useState<any>(null);
  const [opened, setOpened] = useState(false);

  function handleSubmit(values: KKFormValues) {
    // sanitize & prepare payload
    const payload = {
      ...values,
      tanggalPengajuan:
        values.tanggalPengajuan?.toISOString().slice(0, 10) ?? null,
    };

    console.log("KK form submitted:", payload);
    setSubmitted(payload);
    setOpened(true);
  }

  return (
    <Container size="md" w="100%">
      <Card shadow="md" radius="md" p="lg">
        <Group justify="apart" align="flex-start">
          <Group>
            <Avatar color="blue" radius="xl">
              KK
            </Avatar>
            <div>
              <Title order={3}>Formulir Permohonan Kartu Keluarga (KK)</Title>
              <Text size="sm" color="dimmed">
                Blangko resmi untuk pengajuan Kartu Keluarga — pembuatan,
                perubahan, atau penambahan/ pengurangan anggota keluarga.
              </Text>
            </div>
          </Group>
        </Group>

        <Divider my="sm" />

        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack gap="lg">
            {/* Jenis Permohonan */}
            <FormField
              label="Jenis Permohonan"
              description="Jenis permohonan pembuatan atau perubahan KK."
              error={form.errors.jenisPermohonan as any}
            >
              <Select
                data={[
                  "Baru",
                  "Tambah Anggota Keluarga",
                  "Pengurangan Anggota Keluarga",
                  "Perubahan Data",
                ]}
                placeholder="Pilih jenis permohonan"
                {...form.getInputProps("jenisPermohonan")}
              />
            </FormField>

            {/* Kepala Keluarga Section */}
            <Accordion
              variant="separated"
              defaultValue="kepala"
              chevronPosition="left"
            >
              <Accordion.Item value="kepala">
                <Accordion.Control>
                  <Group justify="apart" style={{ width: "100%" }}>
                    <Group>
                      <Text fw={700}>Kepala Keluarga</Text>
                      <Text size="xs" c="dimmed">
                        Data kepala keluarga sesuai KTP
                      </Text>
                    </Group>
                  </Group>
                </Accordion.Control>

                <Accordion.Panel>
                  <Grid>
                    <Grid.Col span={6}>
                      <FormField
                        label="Nama Lengkap"
                        description="Nama lengkap kepala keluarga sesuai KTP."
                        error={
                          (form.errors.kepalaKeluarga as any)
                            ?.namaLengkap as any
                        }
                      >
                        <TextInput
                          placeholder="Contoh: Budi Santoso"
                          {...form.getInputProps("kepalaKeluarga.namaLengkap")}
                        />
                      </FormField>
                    </Grid.Col>

                    <Grid.Col span={6}>
                      <FormField
                        label="NIK"
                        description="Nomor Induk Kependudukan (16 digit)."
                        error={(form.errors.kepalaKeluarga as any)?.nik as any}
                      >
                        <TextInput
                          placeholder="16 digit NIK"
                          {...form.getInputProps("kepalaKeluarga.nik")}
                          inputMode="numeric"
                        />
                      </FormField>
                    </Grid.Col>

                    <Grid.Col span={6}>
                      <FormField
                        label="Tempat & Tanggal Lahir"
                        description="Contoh: Denpasar, 1990-01-01"
                      >
                        <TextInput
                          placeholder="Tempat, yyyy-mm-dd"
                          {...form.getInputProps(
                            "kepalaKeluarga.tempatTanggalLahir",
                          )}
                        />
                      </FormField>
                    </Grid.Col>

                    <Grid.Col span={6}>
                      <FormField
                        label="Telepon"
                        description="Nomor HP yang bisa dihubungi"
                        error={
                          (form.errors.kepalaKeluarga as any)?.telepon as any
                        }
                      >
                        <TextInput
                          placeholder="08xx-xxxx-xxxx"
                          {...form.getInputProps("kepalaKeluarga.telepon")}
                        />
                      </FormField>
                    </Grid.Col>

                    <Grid.Col span={12}>
                      <FormField
                        label="Alamat Lengkap"
                        description="Sesuai domisili"
                      >
                        <Textarea
                          placeholder="Alamat lengkap"
                          minRows={2}
                          {...form.getInputProps("kepalaKeluarga.alamat")}
                        />
                      </FormField>
                    </Grid.Col>

                    <Grid.Col span={3}>
                      <FormField label="RT" description="Nomor RT">
                        <TextInput
                          placeholder="001"
                          {...form.getInputProps("kepalaKeluarga.rt")}
                        />
                      </FormField>
                    </Grid.Col>

                    <Grid.Col span={3}>
                      <FormField label="RW" description="Nomor RW">
                        <TextInput
                          placeholder="002"
                          {...form.getInputProps("kepalaKeluarga.rw")}
                        />
                      </FormField>
                    </Grid.Col>

                    <Grid.Col span={3}>
                      <FormField
                        label="Kode Pos"
                        description="Kode pos wilayah"
                      >
                        <TextInput
                          placeholder="80361"
                          {...form.getInputProps("kepalaKeluarga.kodePos")}
                        />
                      </FormField>
                    </Grid.Col>

                    <Grid.Col span={3}>
                      <FormField
                        label="Desa / Kelurahan"
                        description="Nama desa atau kelurahan"
                      >
                        <TextInput
                          placeholder="Contoh: Kuta"
                          {...form.getInputProps(
                            "kepalaKeluarga.desaKelurahan",
                          )}
                        />
                      </FormField>
                    </Grid.Col>

                    <Grid.Col span={6}>
                      <FormField label="Kecamatan" description="Nama kecamatan">
                        <TextInput
                          placeholder="Contoh: Kuta"
                          {...form.getInputProps("kepalaKeluarga.kecamatan")}
                        />
                      </FormField>
                    </Grid.Col>

                    <Grid.Col span={6}>
                      <FormField
                        label="Kabupaten / Kota"
                        description="Nama kabupaten atau kota"
                      >
                        <TextInput
                          placeholder="Contoh: Badung"
                          {...form.getInputProps(
                            "kepalaKeluarga.kabupatenKota",
                          )}
                        />
                      </FormField>
                    </Grid.Col>
                  </Grid>
                </Accordion.Panel>
              </Accordion.Item>
            </Accordion>

            {/* Anggota Keluarga (array) */}
            <Card withBorder radius="md" p="md">
              <Group justify="apart" mb="sm">
                <Group>
                  <Text fw={700}>Anggota Keluarga</Text>
                  <Text size="xs" c="dimmed">
                    Daftar anggota keluarga dalam KK
                  </Text>
                </Group>

                <Group>
                  <Button
                    size="xs"
                    leftSection={<IconPlus size={14} />}
                    onClick={addAnggota}
                    aria-label="Tambah anggota"
                  >
                    Tambah Anggota
                  </Button>
                </Group>
              </Group>

              <Stack gap="sm">
                {form.values.anggotaKeluarga.map((anggota, idx) => (
                  <Paper key={idx} withBorder radius="md" p="md">
                    <Grid align="center">
                      <Grid.Col span={12}>
                        <Group justify="apart">
                          <Group>
                            <Badge>{`#${anggota.no}`}</Badge>
                            <Text fw={600} size="sm">
                              {anggota.namaLengkap || "(Belum diisi)"}
                            </Text>
                          </Group>

                          <Group>
                            <ActionIcon
                              color="red"
                              onClick={() => removeAnggota(idx)}
                              aria-label={`Hapus anggota ${idx + 1}`}
                            >
                              <IconTrash />
                            </ActionIcon>
                          </Group>
                        </Group>
                      </Grid.Col>

                      <Grid.Col span={4}>
                        <FormField
                          label="Nama Lengkap"
                          description="Nama lengkap anggota keluarga"
                        >
                          <TextInput
                            placeholder="Contoh: Siti"
                            {...form.getInputProps(
                              `anggotaKeluarga.${idx}.namaLengkap`,
                            )}
                          />
                        </FormField>
                      </Grid.Col>

                      <Grid.Col span={4}>
                        <FormField label="NIK" description="16 digit NIK">
                          <TextInput
                            placeholder="NIK"
                            {...form.getInputProps(
                              `anggotaKeluarga.${idx}.nik`,
                            )}
                            inputMode="numeric"
                          />
                        </FormField>
                      </Grid.Col>

                      <Grid.Col span={4}>
                        <FormField label="Jenis Kelamin">
                          <Select
                            data={["Laki-laki", "Perempuan"]}
                            placeholder="Pilih"
                            {...form.getInputProps(
                              `anggotaKeluarga.${idx}.jenisKelamin`,
                            )}
                          />
                        </FormField>
                      </Grid.Col>

                      <Grid.Col span={4}>
                        <FormField label="Tempat & Tanggal Lahir">
                          <TextInput
                            placeholder="Contoh: Denpasar, 1995-03-12"
                            {...form.getInputProps(
                              `anggotaKeluarga.${idx}.tempatTanggalLahir`,
                            )}
                          />
                        </FormField>
                      </Grid.Col>

                      <Grid.Col span={4}>
                        <FormField label="Agama">
                          <Select
                            data={[
                              "Islam",
                              "Kristen",
                              "Katolik",
                              "Hindu",
                              "Buddha",
                              "Konghucu",
                              "Lainnya",
                            ]}
                            placeholder="Pilih"
                            {...form.getInputProps(
                              `anggotaKeluarga.${idx}.agama`,
                            )}
                          />
                        </FormField>
                      </Grid.Col>

                      <Grid.Col span={4}>
                        <FormField label="Pendidikan">
                          <TextInput
                            placeholder="Pendidikan terakhir"
                            {...form.getInputProps(
                              `anggotaKeluarga.${idx}.pendidikan`,
                            )}
                          />
                        </FormField>
                      </Grid.Col>

                      <Grid.Col span={4}>
                        <FormField label="Pekerjaan">
                          <TextInput
                            placeholder="Pekerjaan"
                            {...form.getInputProps(
                              `anggotaKeluarga.${idx}.pekerjaan`,
                            )}
                          />
                        </FormField>
                      </Grid.Col>

                      <Grid.Col span={4}>
                        <FormField label="Status Hubungan">
                          <Select
                            data={[
                              "Kepala Keluarga",
                              "Istri",
                              "Anak",
                              "Orang Tua",
                              "Famili Lain",
                              "Lainnya",
                            ]}
                            placeholder="Pilih"
                            {...form.getInputProps(
                              `anggotaKeluarga.${idx}.statusHubungan`,
                            )}
                          />
                        </FormField>
                      </Grid.Col>

                      <Grid.Col span={4}>
                        <FormField label="Status Perkawinan">
                          <Select
                            data={[
                              "Belum Kawin",
                              "Kawin",
                              "Cerai Hidup",
                              "Cerai Mati",
                            ]}
                            placeholder="Pilih"
                            {...form.getInputProps(
                              `anggotaKeluarga.${idx}.statusPerkawinan`,
                            )}
                          />
                        </FormField>
                      </Grid.Col>

                      <Grid.Col span={4}>
                        <FormField label="Kewarganegaraan">
                          <Select
                            data={["WNI", "WNA"]}
                            placeholder="Pilih"
                            {...form.getInputProps(
                              `anggotaKeluarga.${idx}.kewarganegaraan`,
                            )}
                          />
                        </FormField>
                      </Grid.Col>

                      <Grid.Col span={4}>
                        <FormField label="No Paspor / KITAS">
                          <TextInput
                            placeholder="Jika ada"
                            {...form.getInputProps(
                              `anggotaKeluarga.${idx}.noPasporKitas`,
                            )}
                          />
                        </FormField>
                      </Grid.Col>

                      <Grid.Col span={4}>
                        <FormField label="Nama Ayah">
                          <TextInput
                            placeholder="Nama ayah"
                            {...form.getInputProps(
                              `anggotaKeluarga.${idx}.namaAyah`,
                            )}
                          />
                        </FormField>
                      </Grid.Col>

                      <Grid.Col span={4}>
                        <FormField label="Nama Ibu">
                          <TextInput
                            placeholder="Nama ibu"
                            {...form.getInputProps(
                              `anggotaKeluarga.${idx}.namaIbu`,
                            )}
                          />
                        </FormField>
                      </Grid.Col>
                    </Grid>
                  </Paper>
                ))}
              </Stack>
            </Card>

            {/* Pernyataan Pemohon, Tanggal, Pemohon, Pengesahan */}
            <Grid>
              <Grid.Col span={12}>
                <FormField
                  label="Pernyataan Pemohon"
                  description="Pernyataan kebenaran data oleh pemohon."
                >
                  <Textarea
                    placeholder="Saya menyatakan bahwa data yang saya berikan adalah benar..."
                    minRows={3}
                    {...form.getInputProps("pernyataanPemohon")}
                  />
                </FormField>
              </Grid.Col>

              <Grid.Col span={4}>
                <FormField
                  label="Tanggal Pengajuan"
                  description="Tanggal pengajuan formulir"
                >
                  <DatePicker {...form.getInputProps("tanggalPengajuan")} />
                </FormField>
              </Grid.Col>

              <Grid.Col span={8}>
                <Card withBorder radius="md" p="sm">
                  <Text fw={700} size="sm" mb="xs">
                    Data Pemohon
                  </Text>

                  <Grid>
                    <Grid.Col span={8}>
                      <FormField label="Nama Pemohon">
                        <TextInput
                          placeholder="Nama lengkap"
                          {...form.getInputProps("pemohon.nama")}
                        />
                      </FormField>
                    </Grid.Col>

                    <Grid.Col span={4}>
                      <FormField
                        label="Tanda Tangan (scan)"
                        description="Unggah file scan tanda tangan jika ada"
                      >
                        <TextInput
                          placeholder="Nama file / URL"
                          {...form.getInputProps("pemohon.tandaTangan")}
                        />
                      </FormField>
                    </Grid.Col>
                  </Grid>
                </Card>
              </Grid.Col>

              <Grid.Col span={12}>
                <Card withBorder radius="md" p="sm">
                  <Text fw={700} size="sm" mb="xs">
                    Pengesahan
                  </Text>

                  <Grid>
                    <Grid.Col span={4}>
                      <FormField label="Kepala Desa / Lurah">
                        <TextInput
                          placeholder="Nama"
                          {...form.getInputProps("pengesahan.kepalaDesaLurah")}
                        />
                      </FormField>
                    </Grid.Col>

                    <Grid.Col span={4}>
                      <FormField label="Camat">
                        <TextInput
                          placeholder="Nama"
                          {...form.getInputProps("pengesahan.camat")}
                        />
                      </FormField>
                    </Grid.Col>

                    <Grid.Col span={4}>
                      <FormField label="Petugas Registrasi">
                        <TextInput
                          placeholder="Nama"
                          {...form.getInputProps(
                            "pengesahan.petugasRegistrasi",
                          )}
                        />
                      </FormField>
                    </Grid.Col>
                  </Grid>
                </Card>
              </Grid.Col>
            </Grid>

            {/* Submit / Reset actions */}
            <Group justify="flex-end" mt="sm">
              <Button
                variant="default"
                onClick={() => form.reset()}
                leftSection={<IconX />}
              >
                Reset
              </Button>
              <Button type="submit" leftSection={<IconCheck />}>
                Kirim Permohonan
              </Button>
            </Group>
          </Stack>
        </form>
      </Card>

      <Modal
        opened={opened}
        onClose={() => setOpened(false)}
        title="Preview Payload"
        size="lg"
      >
        <ScrollArea style={{ height: 400 }}>
          <pre style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
            {JSON.stringify(submitted, null, 2)}
          </pre>
        </ScrollArea>
      </Modal>
    </Container>
  );
}
