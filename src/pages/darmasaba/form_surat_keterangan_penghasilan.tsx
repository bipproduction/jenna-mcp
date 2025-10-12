/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Accordion,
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
} from "@mantine/core";
import { DatePicker } from "@mantine/dates";
import { useForm } from "@mantine/form";
import {
  IconBuildingStore,
  IconCalendarEvent,
  IconCheck,
  IconCurrencyDollar,
  IconFileText,
  IconInfoCircle,
  IconRefresh,
  IconUser,
} from "@tabler/icons-react";

// -----------------------------
// Types that mirror the JSON schema
// -----------------------------

type Currency = "IDR" | string;

interface IncomeValue {
  value: number;
  currency: Currency;
  description?: string;
}

interface Issuer {
  name: string;
  position: string;
  company: string;
  address: string;
  description?: string;
}

interface Employee {
  fullName: string;
  nik: string;
  placeOfBirth: string;
  dateOfBirth?: Date | null;
  position: string;
  employmentStatus: string;
  description?: string;
}

interface Validity {
  startDate?: Date | null;
  endDate?: Date | null;
  description?: string;
}

interface Signatory {
  name: string;
  position: string;
  signature: string; // could be base64, url, or a typed name
  description?: string;
}

interface CertificateFormSchema {
  documentType: string;
  documentNumber: { value: string; description?: string };
  issuer: Issuer;
  employee: Employee;
  incomeDetails: {
    basicSalary: IncomeValue;
    allowances: IncomeValue;
    deductions: IncomeValue;
    netIncome: IncomeValue;
  };
  validity: Validity;
  purpose: { value: string; description?: string };
  signatory: Signatory;
  issueDate?: Date | null;
}

// -----------------------------
// Reusable small components
// -----------------------------

function SectionTitle({
  title,
  icon: Icon,
  subtitle,
}: {
  title: string;
  icon?: any;
  subtitle?: string;
}) {
  return (
    <Group justify="apart" style={{ width: "100%", marginBottom: 8 }}>
      <Group>
        {Icon && <Icon size={18} />}
        <div>
          <Title order={5} style={{ margin: 0 }}>
            {title}
          </Title>
          {subtitle && (
            <Text size="xs" color="dimmed">
              {subtitle}
            </Text>
          )}
        </div>
      </Group>
    </Group>
  );
}

// Single field renderer that maps JSON-like field meta to Mantine controls
function FormField({
  label,
  description,
  children,
  leftIcon,
}: {
  label: string;
  description?: string;
  children: React.ReactNode;
  leftIcon?: React.ReactNode;
}) {
  return (
    <Stack gap="md" style={{ width: "100%" }}>
      <Group gap="md" align="flex-start">
        {leftIcon}
        <Text fw={600}>{label}</Text>
      </Group>
      <div>{children}</div>
      {description && (
        <Text size="xs" color="dimmed">
          {description}
        </Text>
      )}
    </Stack>
  );
}

// -----------------------------
// Main form component
// -----------------------------

export default function SuratKeteranganPenghasilan() {
  // default values: smart defaults (some example data to guide user)
  const form = useForm<CertificateFormSchema>({
    initialValues: {
      documentType: "Surat Keterangan Penghasilan",
      documentNumber: {
        value: "",
        description:
          "Nomor surat keterangan penghasilan yang dikeluarkan oleh instansi/perusahaan.",
      },
      issuer: {
        name: "",
        position: "",
        company: "",
        address: "",
        description:
          "Data pihak yang mengeluarkan surat keterangan penghasilan, biasanya HRD/atasan langsung/perusahaan.",
      },
      employee: {
        fullName: "",
        nik: "",
        placeOfBirth: "",
        dateOfBirth: null,
        position: "",
        employmentStatus: "Karyawan Tetap",
        description: "Data karyawan/pegawai yang bersangkutan.",
      },
      incomeDetails: {
        basicSalary: {
          value: 0,
          currency: "IDR",
          description: "Gaji pokok per bulan.",
        },
        allowances: {
          value: 0,
          currency: "IDR",
          description:
            "Tunjangan-tunjangan tetap (transport, makan, jabatan, dll).",
        },
        deductions: {
          value: 0,
          currency: "IDR",
          description: "Potongan gaji bulanan (BPJS, pajak, koperasi, dll).",
        },
        netIncome: {
          value: 0,
          currency: "IDR",
          description: "Total penghasilan bersih per bulan setelah potongan.",
        },
      },
      validity: {
        startDate: null,
        endDate: null,
        description: "Masa berlaku surat keterangan penghasilan.",
      },
      purpose: {
        value: "",
        description:
          "Tujuan diterbitkannya surat keterangan penghasilan (contoh: pengajuan KPR, kredit, beasiswa, dll).",
      },
      signatory: {
        name: "",
        position: "",
        signature: "",
        description:
          "Pihak yang menandatangani surat resmi, biasanya pimpinan perusahaan atau pejabat berwenang.",
      },
      issueDate: null,
    },

    // lightweight validation rules
    validate: {
      documentNumber: (val) =>
        val.value.trim().length === 0 ? "Nomor dokumen diperlukan" : null,
      employee: (val) =>
        (val.fullName.trim().length === 0
          ? { fullName: "Nama lengkap diperlukan" }
          : null) as any,
      incomeDetails: (val) => {
        if (val.netIncome.value <= 0)
          return {
            netIncome: { value: "Net income harus lebih dari 0" },
          } as any;
        return null;
      },
    },
  });

  // helper to compute net income automatically when basic/allowances/deductions change
  function recalcNetIncome() {
    const basic = form.values.incomeDetails.basicSalary.value || 0;
    const allowances = form.values.incomeDetails.allowances.value || 0;
    const deductions = form.values.incomeDetails.deductions.value || 0;
    const net = basic + allowances - deductions;
    form.setFieldValue(
      "incomeDetails.netIncome.value",
      Math.max(0, Math.round(net)),
    );
  }

  // Submit handler: production apps would call API here
  function handleSubmit(values: CertificateFormSchema) {
    // simulate transformation: format currency, dates, etc.
    const payload = {
      ...values,
      issueDate: values.issueDate
        ? values.issueDate.toISOString().slice(0, 10)
        : null,
      employee: {
        ...values.employee,
        dateOfBirth: values.employee.dateOfBirth
          ? values.employee.dateOfBirth.toISOString().slice(0, 10)
          : null,
      },
      validity: {
        startDate: values.validity.startDate
          ? values.validity.startDate.toISOString().slice(0, 10)
          : null,
        endDate: values.validity.endDate
          ? values.validity.endDate.toISOString().slice(0, 10)
          : null,
        description: values.validity.description,
      },
    };

    // For demo: log and show a subtle success
    // Replace with real API call (fetch/axios) in production.

    console.log("Submitting Surat Keterangan Penghasilan:", payload);
    alert(
      "Form submitted — cek console untuk payload (demo).\nUntuk produksi, hubungkan endpoint API.",
    );
  }

  return (
    <Container size="md" w={"100%"}>
      <form onSubmit={form.onSubmit((v) => handleSubmit(v))}>
        <Card shadow="sm" radius="md" padding="lg" withBorder>
          <SectionTitle
            title="Surat Keterangan Penghasilan"
            icon={IconFileText}
            subtitle="Isi data sesuai blangko resmi. Gunakan tab untuk berpindah antar field."
          />

          <Grid gutter="md">
            <Grid.Col span={6}>
              <FormField
                label="Tipe Dokumen"
                leftIcon={<IconFileText size={18} />}
              >
                <TextInput
                  {...form.getInputProps("documentType.value" as any)}
                  value={form.values.documentType}
                  onChange={(e) =>
                    form.setFieldValue("documentType", e.target.value as any)
                  }
                  placeholder="Surat Keterangan Penghasilan"
                  aria-label="Tipe dokumen"
                />
                <Text size="xs" color="dimmed">
                  Jenis dokumen (tidak wajib diubah).
                </Text>
              </FormField>
            </Grid.Col>

            <Grid.Col span={6}>
              <FormField
                label="Nomor Dokumen"
                leftIcon={<IconInfoCircle size={18} />}
                description={form.values.documentNumber.description}
              >
                <TextInput
                  placeholder="e.g. SKP-2025-0001"
                  {...form.getInputProps("documentNumber.value" as any)}
                  aria-label="Nomor dokumen"
                />
              </FormField>
            </Grid.Col>

            <Grid.Col span={12}>
              <Accordion variant="separated">
                <Accordion.Item value="issuer">
                  <Accordion.Control>
                    {" "}
                    <Group>
                      {" "}
                      <IconBuildingStore size={16} />{" "}
                      <Text fw={700}>Pihak Penerbit</Text>{" "}
                    </Group>{" "}
                  </Accordion.Control>
                  <Accordion.Panel>
                    <Grid>
                      <Grid.Col span={6}>
                        <TextInput
                          label="Nama Penerbit"
                          placeholder="Contoh: PT. Contoh Perkasa"
                          {...form.getInputProps("issuer.name" as any)}
                        />
                      </Grid.Col>
                      <Grid.Col span={6}>
                        <TextInput
                          label="Jabatan"
                          placeholder="HRD / Manager"
                          {...form.getInputProps("issuer.position" as any)}
                        />
                      </Grid.Col>
                      <Grid.Col span={12}>
                        <Textarea
                          label="Alamat Perusahaan"
                          placeholder="Alamat lengkap penerbit"
                          {...form.getInputProps("issuer.address" as any)}
                          minRows={2}
                        />
                      </Grid.Col>
                    </Grid>
                  </Accordion.Panel>
                </Accordion.Item>

                <Accordion.Item value="employee">
                  <Accordion.Control>
                    {" "}
                    <Group>
                      {" "}
                      <IconUser size={16} />{" "}
                      <Text fw={700}>Data Karyawan</Text>{" "}
                    </Group>{" "}
                  </Accordion.Control>
                  <Accordion.Panel>
                    <Grid>
                      <Grid.Col span={6}>
                        <TextInput
                          label="Nama Lengkap"
                          placeholder="Nama sesuai KTP"
                          {...form.getInputProps("employee.fullName" as any)}
                          required
                        />
                      </Grid.Col>
                      <Grid.Col span={6}>
                        <TextInput
                          label="NIK"
                          placeholder="Nomor Induk KTP"
                          {...form.getInputProps("employee.nik" as any)}
                        />
                      </Grid.Col>

                      <Grid.Col span={6}>
                        <TextInput
                          label="Tempat Lahir"
                          placeholder="Kota kelahiran"
                          {...form.getInputProps(
                            "employee.placeOfBirth" as any,
                          )}
                        />
                      </Grid.Col>
                      <Grid.Col span={6}>
                        <DatePicker
                          {...form.getInputProps("employee.dateOfBirth" as any)}
                        />
                      </Grid.Col>

                      <Grid.Col span={6}>
                        <TextInput
                          label="Jabatan"
                          placeholder="Posisi di perusahaan"
                          {...form.getInputProps("employee.position" as any)}
                        />
                      </Grid.Col>
                      <Grid.Col span={6}>
                        <Select
                          label="Status Kerja"
                          data={[
                            "Karyawan Tetap",
                            "Karyawan Kontrak",
                            "Magang",
                            "Konsultan",
                          ]}
                          {...form.getInputProps(
                            "employee.employmentStatus" as any,
                          )}
                        />
                      </Grid.Col>

                      <Grid.Col span={12}>
                        <Textarea
                          label="Catatan / Deskripsi"
                          placeholder="Opsional"
                          {...form.getInputProps("employee.description" as any)}
                          minRows={2}
                        />
                      </Grid.Col>
                    </Grid>
                  </Accordion.Panel>
                </Accordion.Item>

                <Accordion.Item value="income">
                  <Accordion.Control>
                    {" "}
                    <Group>
                      {" "}
                      <IconCurrencyDollar size={16} />{" "}
                      <Text fw={700}>Rincian Penghasilan</Text>{" "}
                    </Group>{" "}
                  </Accordion.Control>
                  <Accordion.Panel>
                    <Grid>
                      <Grid.Col span={6}>
                        <NumberInput
                          label="Gaji Pokok (per bulan)"
                          pattern="^[0-9]*$"
                          min={0}
                          placeholder="0"
                          {...form.getInputProps(
                            "incomeDetails.basicSalary.value" as any,
                          )}
                          onBlur={recalcNetIncome}
                        />
                      </Grid.Col>
                      <Grid.Col span={6}>
                        <NumberInput
                          label="Tunjangan (per bulan)"
                          pattern="^[0-9]*$"
                          min={0}
                          placeholder="0"
                          {...form.getInputProps(
                            "incomeDetails.allowances.value" as any,
                          )}
                          onBlur={recalcNetIncome}
                        />
                      </Grid.Col>

                      <Grid.Col span={6}>
                        <NumberInput
                          label="Potongan (per bulan)"
                          pattern="^[0-9]*$"
                          min={0}
                          placeholder="0"
                          {...form.getInputProps(
                            "incomeDetails.deductions.value" as any,
                          )}
                          onBlur={recalcNetIncome}
                        />
                      </Grid.Col>

                      <Grid.Col span={6}>
                        <NumberInput
                          label="Penghasilan Bersih (per bulan)"
                          readOnly
                          value={form.values.incomeDetails.netIncome.value}
                          pattern="^[0-9]*$"
                          min={0}
                          placeholder="0"
                        />
                      </Grid.Col>

                      <Grid.Col span={12}>
                        <Text size="xs" color="dimmed">
                          {form.values.incomeDetails.basicSalary.description}
                        </Text>
                      </Grid.Col>
                    </Grid>
                  </Accordion.Panel>
                </Accordion.Item>

                <Accordion.Item value="validity">
                  <Accordion.Control>
                    {" "}
                    <Group>
                      {" "}
                      <IconCalendarEvent size={16} />{" "}
                      <Text fw={700}>Masa Berlaku</Text>{" "}
                    </Group>{" "}
                  </Accordion.Control>
                  <Accordion.Panel>
                    <Grid>
                      <Grid.Col span={6}>
                        <DatePicker
                          {...form.getInputProps("validity.startDate" as any)}
                        />
                      </Grid.Col>
                      <Grid.Col span={6}>
                        <DatePicker
                          {...form.getInputProps("validity.endDate" as any)}
                        />
                      </Grid.Col>
                      <Grid.Col span={12}>
                        <Textarea
                          label="Keterangan Masa Berlaku"
                          placeholder="Contoh: Berlaku 1 tahun sejak diterbitkan"
                          {...form.getInputProps("validity.description" as any)}
                          minRows={2}
                        />
                      </Grid.Col>
                    </Grid>
                  </Accordion.Panel>
                </Accordion.Item>

                <Accordion.Item value="signatory">
                  <Accordion.Control>
                    {" "}
                    <Group>
                      {" "}
                      <IconCheck size={16} />{" "}
                      <Text fw={700}>Penandatangan</Text>{" "}
                    </Group>{" "}
                  </Accordion.Control>
                  <Accordion.Panel>
                    <Grid>
                      <Grid.Col span={6}>
                        <TextInput
                          label="Nama Penandatangan"
                          placeholder="Nama pejabat"
                          {...form.getInputProps("signatory.name" as any)}
                        />
                      </Grid.Col>
                      <Grid.Col span={6}>
                        <TextInput
                          label="Jabatan Penandatangan"
                          placeholder="Direktur / Manager"
                          {...form.getInputProps("signatory.position" as any)}
                        />
                      </Grid.Col>
                      <Grid.Col span={12}>
                        <TextInput
                          label="Tanda Tangan (nama atau link)"
                          placeholder="bila tersedia"
                          {...form.getInputProps("signatory.signature" as any)}
                        />
                      </Grid.Col>
                    </Grid>
                  </Accordion.Panel>
                </Accordion.Item>
              </Accordion>
            </Grid.Col>

            <Grid.Col span={12}>
              <Divider my="sm" />
              <Grid>
                <Grid.Col span={6}>
                  <DatePicker {...form.getInputProps("issueDate" as any)} />
                </Grid.Col>
                <Grid.Col span={6}>
                  <TextInput
                    label="Tujuan Penggunaan"
                    placeholder="Contoh: Pengajuan KPR"
                    {...form.getInputProps("purpose.value" as any)}
                  />
                </Grid.Col>
              </Grid>
            </Grid.Col>

            <Grid.Col span={12}>
              <Group justify="right">
                <Button
                  variant="default"
                  leftSection={<IconRefresh size={16} />}
                  onClick={() => form.reset()}
                >
                  Reset
                </Button>
                <Button type="submit">Simpan & Cetak</Button>
              </Group>
            </Grid.Col>
          </Grid>
        </Card>
      </form>
    </Container>
  );
}
