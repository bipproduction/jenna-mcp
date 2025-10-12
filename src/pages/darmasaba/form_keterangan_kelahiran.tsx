import {
  Accordion,
  ActionIcon,
  Badge,
  Box,
  Button,
  Card,
  Container,
  Divider,
  Grid,
  Group,
  NumberInput,
  Select,
  Stack,
  Text,
  TextInput,
  Textarea,
  Title,
  Tooltip,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import {
  IconCheck,
  IconInfoCircle,
  IconPlus,
  IconTrash,
  IconUser,
  IconX,
} from "@tabler/icons-react";
import React from "react";
// Date/Time pickers live in @mantine/dates
import { DatePicker, TimeInput } from "@mantine/dates";

/* ----------------------------- Types ----------------------------- */

/**
 * Strongly-typed form shape inferred from provided JSON schema.
 * Keep aligned with the JSON schema structure.
 */
type SaksiItem = {
  namaLengkap: string;
  nik: string;
  alamat: string;
};

type Pengesahan = {
  kepalaDesaLurah?: string;
  camat?: string;
  petugasRegistrasi?: string;
};

export type BirthFormValues = {
  // dataBayi
  dataBayi: {
    namaLengkap?: string;
    jenisKelamin?: string;
    tempatLahir?: string;
    tanggalLahir?: Date | null;
    jamLahir?: Date | null;
    beratBadan?: number | null;
    panjangBadan?: number | null;
  };
  // dataIbu
  dataIbu: {
    namaLengkap?: string;
    nik?: string;
    tempatTanggalLahir?: string;
    pekerjaan?: string;
    alamat?: string;
  };
  // dataAyah
  dataAyah: {
    namaLengkap?: string;
    nik?: string;
    tempatTanggalLahir?: string;
    pekerjaan?: string;
    alamat?: string;
  };
  // dataPelapor
  dataPelapor: {
    namaLengkap?: string;
    nik?: string;
    hubunganDenganBayi?: string;
    alamat?: string;
  };
  // saksi: array
  saksi: SaksiItem[];
  // other
  keteranganTambahan?: string;
  tanggalPelaporan?: Date | null;
  pengesahan: Pengesahan;
};

/* ------------------------- Reusable Components ------------------------- */

/**
 * FormField: wraps label, description (helper), input control and error UI.
 * Keeps consistent spacing/typography and supports left-side icon tooltips when needed.
 */
function FormField({
  label,
  description,
  children,
  required = false,
  id,
}: {
  label: string;
  description?: string;
  children: React.ReactNode;
  required?: boolean;
  id?: string;
}) {
  return (
    <Stack gap="xs" style={{ width: "100%" }}>
      <Group justify="apart" gap="xs" align="center" style={{ width: "100%" }}>
        <Group gap="xs" align="center">
          <Text fw={600} size="sm" component="label" htmlFor={id}>
            {label}
          </Text>
          {description ? (
            <Tooltip label={description} withArrow>
              <ActionIcon size="sm" aria-label={`${label} info`}>
                <IconInfoCircle size={16} />
              </ActionIcon>
            </Tooltip>
          ) : null}
        </Group>
        {required ? <Badge c="red">Wajib</Badge> : null}
      </Group>

      <Box>{children}</Box>

      {description ? (
        <Text size="xs" color="dimmed" mt="xs">
          {description}
        </Text>
      ) : null}
    </Stack>
  );
}

/**
 * FormSection: card with optional accordion/collapse for nested object grouping.
 */
function FormSection({
  title,
  subtitle,
  icon,
  children,
}: {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Card shadow="sm" radius="md" p="md" withBorder>
      <Accordion variant="separated">
        <Accordion.Item value="open">
          <Accordion.Control>
            <Group justify="apart" align="center" gap="md">
              <Group gap="sm" align="center">
                {icon}
                <div>
                  <Text fw={700}>{title}</Text>
                  {subtitle ? (
                    <Text size="xs" color="dimmed">
                      {subtitle}
                    </Text>
                  ) : null}
                </div>
              </Group>
            </Group>
          </Accordion.Control>

          <Accordion.Panel>
            <Stack gap="md">{children}</Stack>
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion>
    </Card>
  );
}

/* --------------------------- Main Component --------------------------- */

export default function FormKeteranganKelahiran() {
  // Setup form with sensible defaults (smart defaults: empty strings, null dates)
  const form = useForm<BirthFormValues>({
    initialValues: {
      dataBayi: {
        namaLengkap: "",
        jenisKelamin: undefined,
        tempatLahir: "",
        tanggalLahir: null,
        jamLahir: null,
        beratBadan: null,
        panjangBadan: null,
      },
      dataIbu: {
        namaLengkap: "",
        nik: "",
        tempatTanggalLahir: "",
        pekerjaan: "",
        alamat: "",
      },
      dataAyah: {
        namaLengkap: "",
        nik: "",
        tempatTanggalLahir: "",
        pekerjaan: "",
        alamat: "",
      },
      dataPelapor: {
        namaLengkap: "",
        nik: "",
        hubunganDenganBayi: "",
        alamat: "",
      },
      saksi: [
        // start with one empty witness to guide user
        { namaLengkap: "", nik: "", alamat: "" },
      ],
      keteranganTambahan: "",
      tanggalPelaporan: null,
      pengesahan: {
        kepalaDesaLurah: "",
        camat: "",
        petugasRegistrasi: "",
      },
    },

    // Validation rules derived from schema and best practices
    validate: {
      dataBayi: {
        namaLengkap: (val) =>
          val && val.trim().length > 0 ? null : "Nama bayi diperlukan.",
        jenisKelamin: (val) => (val ? null : "Pilih jenis kelamin."),
        tanggalLahir: (val) => (val ? null : "Tanggal lahir diperlukan."),
        beratBadan: (val) =>
          val == null || val > 0 ? null : "Berat harus lebih dari 0.",
        panjangBadan: (val) =>
          val == null || val > 0 ? null : "Panjang harus lebih dari 0.",
      },
      dataIbu: {
        namaLengkap: (val) =>
          val && val.trim().length > 0 ? null : "Nama ibu diperlukan.",
        nik: (val) =>
          val && /^[0-9]{16}$/.test(val.trim()) ? null : "NIK harus 16 digit.",
      },
      dataAyah: {
        // if father provided, validate NIK format when non-empty
        nik: (val) =>
          val === "" || /^[0-9]{16}$/.test(val?.trim() || "")
            ? null
            : "NIK harus 16 digit.",
      },
      dataPelapor: {
        namaLengkap: (val) =>
          val && val.trim().length > 0 ? null : "Nama pelapor diperlukan.",
        nik: (val) =>
          val && /^[0-9]{16}$/.test(val.trim()) ? null : "NIK harus 16 digit.",
      },
      saksi: {
        // top-level validation for array minimal length handled in submit
      } as any,
      tanggalPelaporan: (val) => (val ? null : "Tanggal pelaporan diperlukan."),
    },
  });

  /* ------------------- Dynamic saksi (witness) helpers ------------------- */

  const addSaksi = () => {
    form.setFieldValue("saksi", [
      ...form.values.saksi,
      { namaLengkap: "", nik: "", alamat: "" },
    ]);
  };

  const removeSaksi = (index: number) => {
    const arr = [...form.values.saksi];
    arr.splice(index, 1);
    form.setFieldValue("saksi", arr);
  };

  /* ---------------------- Submit / Reset handlers ---------------------- */

  const handleSubmit = (values: BirthFormValues) => {
    // Extra validation: ensure at least one saksi is filled meaningfully
    const hasValidSaksi =
      values.saksi.length > 0 &&
      values.saksi.some((s) => (s.namaLengkap || "").trim().length > 0);

    if (!hasValidSaksi) {
      form.setFieldError("saksi", "Minimal satu saksi harus diisi.");
      return;
    }

    // Final normalized payload (dates converted to ISO)
    const payload = {
      ...values,
      dataBayi: {
        ...values.dataBayi,
        tanggalLahir: values.dataBayi.tanggalLahir
          ? values.dataBayi.tanggalLahir.toISOString().split("T")[0]
          : null,
        jamLahir: values.dataBayi.jamLahir
          ? values.dataBayi.jamLahir.toISOString().split("T")[1]?.slice(0, 8)
          : null,
      },
      tanggalPelaporan: values.tanggalPelaporan
        ? values.tanggalPelaporan.toISOString().split("T")[0]
        : null,
    };

    // For demo: print to console. Integrate with API in real app.
    // Accessibility: focus the first invalid field if any (not shown here).
    console.log("Submitted Birth Certificate Payload:", payload);

    // Visual confirmation: we'll set a small success field (in production, use notification)
    // Reset form or keep values based on UX decision. We'll keep values and indicate success.
    // For example, you can call form.reset() to clear.
    // form.reset();
    alert("Form berhasil disubmit. Lihat console untuk payload.");
  };

  const handleReset = () => {
    form.reset();
  };

  /* ------------------------------ Render ------------------------------ */

  return (
    <Container size={"md"} w={"100%"}>
      <Box>
        <Stack gap="lg" style={{ maxWidth: 980, margin: "0 auto" }}>
          <Group justify="apart">
            <Title order={3}>Formulir Surat Keterangan Kelahiran</Title>

            <Group>
              <Badge variant="light" c="gray">
                Blangko resmi
              </Badge>
              <Text size="sm" color="dimmed">
                Blangko untuk pelaporan kelahiran & dasar penerbitan Akta
                Kelahiran
              </Text>
            </Group>
          </Group>

          <form
            onSubmit={form.onSubmit((values) => {
              handleSubmit(values);
            })}
          >
            <Stack gap="md">
              {/* Section: Data Bayi */}
              <FormSection
                title="Data Bayi"
                subtitle="Informasi lengkap tentang bayi yang lahir"
                icon={<IconUser size={20} />}
              >
                <Grid>
                  <Grid.Col span={6}>
                    <FormField
                      id="bayi-namaLengkap"
                      label="Nama Lengkap"
                      description="Nama lengkap bayi yang baru lahir (jika sudah ditentukan)."
                      required
                    >
                      <TextInput
                        id="bayi-namaLengkap"
                        placeholder="Contoh: Putu Gede"
                        {...form.getInputProps("dataBayi.namaLengkap")}
                      />
                    </FormField>
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <FormField
                      id="bayi-jenisKelamin"
                      label="Jenis Kelamin"
                      description="Pilih jenis kelamin bayi."
                      required
                    >
                      <Select
                        id="bayi-jenisKelamin"
                        placeholder="Pilih"
                        data={["Laki-laki", "Perempuan"]}
                        {...form.getInputProps("dataBayi.jenisKelamin")}
                      />
                    </FormField>
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <FormField
                      label="Tempat Lahir"
                      id="bayi-tempatLahir"
                      description="Nama desa/kelurahan/kecamatan/kabupaten/kota."
                    >
                      <TextInput
                        id="bayi-tempatLahir"
                        placeholder="Contoh: RS X, Kecamatan Y"
                        {...form.getInputProps("dataBayi.tempatLahir")}
                      />
                    </FormField>
                  </Grid.Col>

                  <Grid.Col span={3}>
                    <FormField
                      id="bayi-tanggalLahir"
                      label="Tanggal Lahir"
                      description="Tanggal lahir bayi."
                      required
                    >
                      <DatePicker
                        id="bayi-tanggalLahir"
                        value={form.values.dataBayi.tanggalLahir}
                        onChange={(d) =>
                          form.setFieldValue("dataBayi.tanggalLahir", d as any)
                        }
                      />
                    </FormField>
                  </Grid.Col>

                  <Grid.Col span={3}>
                    <FormField
                      id="bayi-jamLahir"
                      label="Jam Lahir"
                      description="Jam lahir bayi."
                    >
                      <TimeInput
                        id="bayi-jamLahir"
                        placeholder="HH:MM"
                        value={form.values.dataBayi.jamLahir as any}
                        onChange={(d) =>
                          form.setFieldValue("dataBayi.jamLahir", d as any)
                        }
                      />
                    </FormField>
                  </Grid.Col>

                  <Grid.Col span={3}>
                    <FormField
                      id="bayi-beratBadan"
                      label="Berat Badan (kg)"
                      description="Berat dalam kilogram."
                    >
                      <NumberInput
                        id="bayi-beratBadan"
                        placeholder="3.2"
                        step={0.01}
                        min={0}
                        {...form.getInputProps("dataBayi.beratBadan")}
                      />
                    </FormField>
                  </Grid.Col>

                  <Grid.Col span={3}>
                    <FormField
                      id="bayi-panjangBadan"
                      label="Panjang Badan (cm)"
                      description="Panjang dalam sentimeter."
                    >
                      <NumberInput
                        id="bayi-panjangBadan"
                        placeholder="50"
                        step={0.5}
                        min={0}
                        {...form.getInputProps("dataBayi.panjangBadan")}
                      />
                    </FormField>
                  </Grid.Col>
                </Grid>
              </FormSection>

              {/* Section: Data Ibu */}
              <FormSection
                title="Data Ibu"
                subtitle="Data identitas ibu kandung"
                icon={<IconUser size={20} />}
              >
                <Grid>
                  <Grid.Col span={6}>
                    <FormField
                      id="ibu-nama"
                      label="Nama Lengkap Ibu"
                      required
                      description="Nama lengkap ibu kandung bayi."
                    >
                      <TextInput
                        id="ibu-nama"
                        placeholder="Nama lengkap"
                        {...form.getInputProps("dataIbu.namaLengkap")}
                      />
                    </FormField>
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <FormField
                      id="ibu-nik"
                      label="NIK Ibu"
                      required
                      description="Nomor Induk Kependudukan 16 digit."
                    >
                      <TextInput
                        id="ibu-nik"
                        placeholder="16 digit NIK"
                        {...form.getInputProps("dataIbu.nik")}
                        inputMode="numeric"
                        aria-label="NIK Ibu"
                      />
                    </FormField>
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <FormField
                      id="ibu-ttl"
                      label="Tempat & Tanggal Lahir Ibu"
                      description="Format: Kota, DD/MM/YYYY (bebas text)."
                    >
                      <TextInput
                        id="ibu-ttl"
                        placeholder="Contoh: Denpasar, 01/01/1990"
                        {...form.getInputProps("dataIbu.tempatTanggalLahir")}
                      />
                    </FormField>
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <FormField
                      id="ibu-pekerjaan"
                      label="Pekerjaan Ibu"
                      description="Pekerjaan ibu."
                    >
                      <TextInput
                        id="ibu-pekerjaan"
                        placeholder="Contoh: Ibu Rumah Tangga"
                        {...form.getInputProps("dataIbu.pekerjaan")}
                      />
                    </FormField>
                  </Grid.Col>

                  <Grid.Col span={12}>
                    <FormField
                      id="ibu-alamat"
                      label="Alamat Ibu"
                      description="Alamat lengkap sesuai KTP."
                    >
                      <Textarea
                        id="ibu-alamat"
                        placeholder="Alamat lengkap"
                        autosize
                        minRows={2}
                        {...form.getInputProps("dataIbu.alamat")}
                      />
                    </FormField>
                  </Grid.Col>
                </Grid>
              </FormSection>

              {/* Section: Data Ayah */}
              <FormSection
                title="Data Ayah"
                subtitle="Data identitas ayah kandung (jika tersedia)"
                icon={<IconUser size={20} />}
              >
                <Grid>
                  <Grid.Col span={6}>
                    <FormField
                      id="ayah-nama"
                      label="Nama Lengkap Ayah"
                      description="Nama lengkap ayah kandung bayi."
                    >
                      <TextInput
                        id="ayah-nama"
                        placeholder="Nama lengkap"
                        {...form.getInputProps("dataAyah.namaLengkap")}
                      />
                    </FormField>
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <FormField
                      id="ayah-nik"
                      label="NIK Ayah"
                      description="Nomor Induk Kependudukan (16 digit)."
                    >
                      <TextInput
                        id="ayah-nik"
                        placeholder="16 digit NIK"
                        {...form.getInputProps("dataAyah.nik")}
                        inputMode="numeric"
                      />
                    </FormField>
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <FormField
                      id="ayah-ttl"
                      label="Tempat & Tanggal Lahir Ayah"
                      description="Format: Kota, DD/MM/YYYY (bebas text)."
                    >
                      <TextInput
                        id="ayah-ttl"
                        placeholder="Contoh: Badung, 15/05/1988"
                        {...form.getInputProps("dataAyah.tempatTanggalLahir")}
                      />
                    </FormField>
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <FormField
                      id="ayah-pekerjaan"
                      label="Pekerjaan Ayah"
                      description="Pekerjaan ayah."
                    >
                      <TextInput
                        id="ayah-pekerjaan"
                        placeholder="Contoh: Petani"
                        {...form.getInputProps("dataAyah.pekerjaan")}
                      />
                    </FormField>
                  </Grid.Col>

                  <Grid.Col span={12}>
                    <FormField
                      id="ayah-alamat"
                      label="Alamat Ayah"
                      description="Alamat lengkap ayah."
                    >
                      <Textarea
                        id="ayah-alamat"
                        placeholder="Alamat lengkap"
                        autosize
                        minRows={2}
                        {...form.getInputProps("dataAyah.alamat")}
                      />
                    </FormField>
                  </Grid.Col>
                </Grid>
              </FormSection>

              {/* Section: Data Pelapor */}
              <FormSection
                title="Data Pelapor"
                subtitle="Orang yang melaporkan kelahiran"
                icon={<IconUser size={20} />}
              >
                <Grid>
                  <Grid.Col span={6}>
                    <FormField
                      id="pelapor-nama"
                      label="Nama Pelapor"
                      required
                      description="Bisa ayah/ibu/kerabat."
                    >
                      <TextInput
                        id="pelapor-nama"
                        placeholder="Nama pelapor"
                        {...form.getInputProps("dataPelapor.namaLengkap")}
                      />
                    </FormField>
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <FormField
                      id="pelapor-nik"
                      label="NIK Pelapor"
                      required
                      description="NIK 16 digit."
                    >
                      <TextInput
                        id="pelapor-nik"
                        placeholder="16 digit NIK"
                        {...form.getInputProps("dataPelapor.nik")}
                        inputMode="numeric"
                      />
                    </FormField>
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <FormField
                      id="pelapor-hubungan"
                      label="Hubungan dengan Bayi"
                      description="Contoh: Ayah, Ibu, Kakek, Nenek, dll."
                    >
                      <TextInput
                        id="pelapor-hubungan"
                        placeholder="Contoh: Ayah"
                        {...form.getInputProps(
                          "dataPelapor.hubunganDenganBayi",
                        )}
                      />
                    </FormField>
                  </Grid.Col>

                  <Grid.Col span={6}>
                    <FormField
                      id="pelapor-alamat"
                      label="Alamat Pelapor"
                      description="Alamat lengkap pelapor."
                    >
                      <Textarea
                        id="pelapor-alamat"
                        autosize
                        minRows={2}
                        {...form.getInputProps("dataPelapor.alamat")}
                      />
                    </FormField>
                  </Grid.Col>
                </Grid>
              </FormSection>

              {/* Section: Saksi (array) */}
              <FormSection
                title="Saksi"
                subtitle="Daftar saksi yang menyaksikan proses kelahiran"
                icon={<IconUser size={20} />}
              >
                <Stack gap="sm">
                  {form.values.saksi.map((s, idx) => (
                    <Card key={idx} radius="md" p="sm" withBorder>
                      <Grid align="center">
                        <Grid.Col span={10}>
                          <Grid>
                            <Grid.Col span={6}>
                              <FormField
                                id={`saksi-${idx}-nama`}
                                label={`Saksi ${idx + 1} - Nama Lengkap`}
                                description="Nama lengkap saksi."
                              >
                                <TextInput
                                  id={`saksi-${idx}-nama`}
                                  placeholder="Nama lengkap"
                                  value={form.values.saksi[idx]?.namaLengkap}
                                  onChange={(e) => {
                                    const arr = [...form.values.saksi] as any;
                                    arr[idx] = {
                                      ...arr[idx],
                                      namaLengkap: e.target.value,
                                    };
                                    form.setFieldValue("saksi", arr);
                                  }}
                                />
                              </FormField>
                            </Grid.Col>

                            <Grid.Col span={6}>
                              <FormField
                                id={`saksi-${idx}-nik`}
                                label="NIK"
                                description="NIK 16 digit (opsional jika tidak punya)."
                              >
                                <TextInput
                                  id={`saksi-${idx}-nik`}
                                  placeholder="16 digit NIK"
                                  value={form.values.saksi[idx]?.nik}
                                  onChange={(e) => {
                                    const arr = [...form.values.saksi] as any;
                                    arr[idx] = {
                                      ...arr[idx],
                                      nik: e.target.value,
                                    };
                                    form.setFieldValue("saksi", arr);
                                  }}
                                />
                              </FormField>
                            </Grid.Col>

                            <Grid.Col span={12}>
                              <FormField
                                id={`saksi-${idx}-alamat`}
                                label="Alamat Saksi"
                                description="Alamat lengkap saksi."
                              >
                                <Textarea
                                  id={`saksi-${idx}-alamat`}
                                  autosize
                                  minRows={2}
                                  value={form.values.saksi[idx]?.alamat}
                                  onChange={(e) => {
                                    const arr = [...form.values.saksi] as any;
                                    arr[idx] = {
                                      ...arr[idx],
                                      alamat: e.target.value,
                                    };
                                    form.setFieldValue("saksi", arr);
                                  }}
                                />
                              </FormField>
                            </Grid.Col>
                          </Grid>
                        </Grid.Col>

                        <Grid.Col span={2}>
                          <Group justify="right">
                            <ActionIcon
                              color="red"
                              variant="subtle"
                              onClick={() => removeSaksi(idx)}
                              aria-label={`Hapus saksi ${idx + 1}`}
                            >
                              <IconTrash />
                            </ActionIcon>
                          </Group>
                        </Grid.Col>
                      </Grid>
                    </Card>
                  ))}

                  <Group justify="left">
                    <Button
                      leftSection={<IconPlus />}
                      variant="outline"
                      onClick={addSaksi}
                      aria-label="Tambah saksi"
                    >
                      Tambah Saksi
                    </Button>
                  </Group>

                  {/* Display saksi-level error if exists */}
                  {form.errors.saksi ? (
                    <Text color="red" size="sm">
                      {form.errors.saksi as unknown as string}
                    </Text>
                  ) : null}
                </Stack>
              </FormSection>

              {/* Additional notes, pelaporan, pengesahan */}
              <Grid>
                <Grid.Col span={6}>
                  <FormField
                    id="keteranganTambahan"
                    label="Keterangan Tambahan"
                    description="Catatan atau keterangan lain yang perlu dicantumkan."
                  >
                    <Textarea
                      id="keteranganTambahan"
                      autosize
                      minRows={3}
                      {...form.getInputProps("keteranganTambahan")}
                    />
                  </FormField>
                </Grid.Col>

                <Grid.Col span={6}>
                  <FormField
                    id="tanggalPelaporan"
                    label="Tanggal Pelaporan"
                    description="Tanggal saat pelaporan surat keterangan kelahiran."
                    required
                  >
                    <DatePicker
                      id="tanggalPelaporan"
                      value={form.values.tanggalPelaporan}
                      onChange={(d) =>
                        form.setFieldValue("tanggalPelaporan", d as any)
                      }
                    />
                  </FormField>
                </Grid.Col>
              </Grid>

              <FormSection
                title="Pengesahan"
                subtitle="Pihak-pihak yang menandatangani/pengesahan"
                icon={<IconUser size={20} />}
              >
                <Grid>
                  <Grid.Col span={4}>
                    <FormField
                      id="pengesahan-kepala"
                      label="Kepala Desa / Lurah"
                      description="Nama Kepala Desa atau Lurah yang mengesahkan."
                    >
                      <TextInput
                        id="pengesahan-kepala"
                        placeholder="Nama"
                        {...form.getInputProps("pengesahan.kepalaDesaLurah")}
                      />
                    </FormField>
                  </Grid.Col>

                  <Grid.Col span={4}>
                    <FormField
                      id="pengesahan-camat"
                      label="Camat"
                      description="Nama Camat yang mengesahkan."
                    >
                      <TextInput
                        id="pengesahan-camat"
                        placeholder="Nama"
                        {...form.getInputProps("pengesahan.camat")}
                      />
                    </FormField>
                  </Grid.Col>

                  <Grid.Col span={4}>
                    <FormField
                      id="pengesahan-petugas"
                      label="Petugas Registrasi"
                      description="Nama petugas pencatat sipil."
                    >
                      <TextInput
                        id="pengesahan-petugas"
                        placeholder="Nama"
                        {...form.getInputProps("pengesahan.petugasRegistrasi")}
                      />
                    </FormField>
                  </Grid.Col>
                </Grid>
              </FormSection>

              <Divider />

              {/* Submit / Reset */}
              <Group justify="right" gap="sm">
                <Button
                  leftSection={<IconX />}
                  variant="outline"
                  onClick={handleReset}
                  aria-label="Reset form"
                  type="button"
                >
                  Reset
                </Button>

                <Button
                  leftSection={<IconCheck />}
                  type="submit"
                  aria-label="Submit form"
                >
                  Submit
                </Button>
              </Group>
            </Stack>
          </form>
        </Stack>
      </Box>
    </Container>
  );
}
