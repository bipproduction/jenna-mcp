/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from "react";
import {
  Card,
  Stack,
  Group,
  Text,
  TextInput,
  Textarea,
  Select,
  MultiSelect,
  NumberInput,
  Switch,
  Button,
  FileButton,
  Divider,
  Accordion,
  Grid,
  ActionIcon,
  Container,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import {
  IconMapPin,
  IconUpload,
  IconUser,
  IconPhoto,
  IconVideo,
  IconFileText,
  IconTrash,
  IconPlus,
} from "@tabler/icons-react";

// ---------------------------
// Types generated from provided schema
// ---------------------------

type ReportType =
  | "Sampah Liar"
  | "Sampah Terbakar"
  | "Penimbunan Ilegal"
  | "Lainnya";
type StatusType =
  | "Pending"
  | "Terverifikasi"
  | "Dalam Penanganan"
  | "Selesai"
  | "Ditolak";
type PriorityType = "Rendah" | "Sedang" | "Tinggi" | "Darurat";

type Reporter = {
  isAnonymous: boolean;
  name?: string | null;
  phone?: string | null;
  email?: string | null;
  userId?: string | null;
};

type Location = {
  address?: string | null;
  village?: string | null;
  subDistrict?: string | null;
  city?: string | null;
  province?: string | null;
  postalCode?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  placeType?: string | null;
};

type WasteDetails = {
  wasteTypes: string[];
  estimatedVolume?: string | null;
  hazardous?: boolean;
  detailB3?: string | null;
};

type Evidence = {
  photos: string[]; // urls or base64
  videos: string[]; // urls or base64
  attachments: string[]; // other files
};

type ReportFormValues = {
  reportId?: string | null;
  reportType?: ReportType | null;
  status?: StatusType | null;
  priority?: PriorityType | null;
  reporter: Reporter;
  location: Location;
  wasteDetails: WasteDetails;
  evidence: Evidence;
  notes?: string | null;
};

// ---------------------------
// Helper: file -> base64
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
// Main component
// ---------------------------

export default function FormLaporanSampah() {
  const form = useForm<ReportFormValues>({
    initialValues: {
      reportId: "",
      reportType: null,
      status: "Pending",
      priority: "Sedang",
      reporter: {
        isAnonymous: false,
        name: "",
        phone: "",
        email: "",
        userId: "",
      },
      location: {
        address: "",
        village: "",
        subDistrict: "",
        city: "",
        province: "",
        postalCode: "",
        latitude: null,
        longitude: null,
        placeType: "",
      },
      wasteDetails: {
        wasteTypes: [],
        estimatedVolume: "",
        hazardous: false,
        detailB3: "",
      },
      evidence: {
        photos: [],
        videos: [],
        attachments: [],
      },
      notes: "",
    },

    validate: {
      // basic validations
      reportType: (v) => (!v ? "Pilih tipe laporan" : null),
      status: (v) => (!v ? "Status diperlukan" : null),
      // location requires at least address OR lat/lng
      // We'll validate in onSubmit for combined rules
    },
  });

  // small UI helpers
  const [photoUploadName, setPhotoUploadName] = useState<string | null>(null);
  const [videoUploadName, setVideoUploadName] = useState<string | null>(null);
  const [attachmentName, setAttachmentName] = useState<string | null>(null);

  // add photo/video/attachment entry from URL or uploaded file
  const addPhotoUrl = (url: string) => {
    if (!url) return;
    const arr = [...form.values.evidence.photos, url];
    form.setFieldValue("evidence", { ...form.values.evidence, photos: arr });
  };
  const addVideoUrl = (url: string) => {
    if (!url) return;
    const arr = [...form.values.evidence.videos, url];
    form.setFieldValue("evidence", { ...form.values.evidence, videos: arr });
  };
  const addAttachmentUrl = (url: string) => {
    if (!url) return;
    const arr = [...form.values.evidence.attachments, url];
    form.setFieldValue("evidence", {
      ...form.values.evidence,
      attachments: arr,
    });
  };

  // submit handler
  const handleSubmit = async (values: ReportFormValues) => {
    // composite validations
    const hasAddress = Boolean(
      values.location.address && values.location.address.trim(),
    );
    const hasCoords =
      typeof values.location.latitude === "number" &&
      typeof values.location.longitude === "number";
    if (!hasAddress && !hasCoords) {
      alert("Mohon isi alamat atau koordinat (latitude & longitude).");
      return;
    }

    // if hazardous true, ensure detailB3 exists
    if (values.wasteDetails.hazardous && !values.wasteDetails.detailB3) {
      alert("Jika terdapat sampah berbahaya, mohon isi rincian B3.");
      return;
    }

    // if reporter anonymous, clear personal fields
    const payload = { ...values };
    if (payload.reporter.isAnonymous) {
      payload.reporter = { isAnonymous: true } as Reporter;
    }

    // TODO: send to API — for now console
    console.log("Submitting report:", payload);
    alert("Laporan berhasil disubmit (demo). Cek console untuk payload.");
    form.reset();
  };

  return (
    <Container size="md" w="100%">
      <Card shadow="sm" radius="md" p="xl">
        <Stack gap="md">
          <Group justify="apart">
            <div>
              <Text fw={700} size="lg">
                Form Laporan Sampah & Lingkungan
              </Text>
              <Text size="sm" c="dimmed">
                Gunakan formulir ini untuk melaporkan masalah sampah/lingkungan.
                Sertakan bukti foto/video bila memungkinkan.
              </Text>
            </div>
          </Group>

          <form
            onSubmit={form.onSubmit((values) => {
              handleSubmit(values);
            })}
          >
            <Stack gap="lg">
              <Grid>
                <Grid.Col span={4}>
                  <Select
                    label="Tipe Laporan"
                    placeholder="Pilih tipe"
                    data={[
                      "Sampah Liar",
                      "Sampah Terbakar",
                      "Penimbunan Ilegal",
                      "Lainnya",
                    ]}
                    {...form.getInputProps("reportType")}
                  />
                </Grid.Col>

                <Grid.Col span={4}>
                  <Select
                    label="Status"
                    data={[
                      "Pending",
                      "Terverifikasi",
                      "Dalam Penanganan",
                      "Selesai",
                      "Ditolak",
                    ]}
                    {...form.getInputProps("status")}
                  />
                </Grid.Col>

                <Grid.Col span={4}>
                  <Select
                    label="Prioritas"
                    data={["Rendah", "Sedang", "Tinggi", "Darurat"]}
                    {...form.getInputProps("priority")}
                  />
                </Grid.Col>
              </Grid>

              <Accordion variant="separated" defaultValue="reporter">
                <Accordion.Item value="reporter">
                  <Accordion.Control icon={<IconUser size={16} />}>
                    Informasi Pelapor
                  </Accordion.Control>
                  <Accordion.Panel>
                    <Group gap="md" align="center">
                      <Switch
                        label="Laporkan sebagai anonim"
                        {...form.getInputProps("reporter.isAnonymous", {
                          type: "checkbox",
                        })}
                      />
                    </Group>

                    {!form.values.reporter.isAnonymous && (
                      <Grid mt="sm">
                        <Grid.Col span={6}>
                          <TextInput
                            label="Nama"
                            placeholder="Nama pelapor"
                            {...form.getInputProps("reporter.name")}
                          ></TextInput>
                        </Grid.Col>
                        <Grid.Col span={6}>
                          <TextInput
                            label="Telepon"
                            placeholder="08xx..."
                            {...form.getInputProps("reporter.phone")}
                          ></TextInput>
                        </Grid.Col>
                        <Grid.Col span={6}>
                          <TextInput
                            label="Email"
                            placeholder="email@contoh.com"
                            {...form.getInputProps("reporter.email")}
                          ></TextInput>
                        </Grid.Col>
                        <Grid.Col span={6}>
                          <TextInput
                            label="User ID (jika terdaftar)"
                            placeholder="user-uuid"
                            {...form.getInputProps("reporter.userId")}
                          ></TextInput>
                        </Grid.Col>
                      </Grid>
                    )}
                  </Accordion.Panel>
                </Accordion.Item>

                <Accordion.Item value="location">
                  <Accordion.Control icon={<IconMapPin size={16} />}>
                    Lokasi Kejadian
                  </Accordion.Control>
                  <Accordion.Panel>
                    <Grid>
                      <Grid.Col span={12}>
                        <Textarea
                          label="Alamat deskriptif"
                          placeholder="Jalan, RT/RW, desa/kelurahan"
                          {...form.getInputProps("location.address")}
                        />
                      </Grid.Col>

                      <Grid.Col span={4}>
                        <TextInput
                          label="Kelurahan/Desa"
                          {...form.getInputProps("location.village")}
                        />
                      </Grid.Col>
                      <Grid.Col span={4}>
                        <TextInput
                          label="Kecamatan"
                          {...form.getInputProps("location.subDistrict")}
                        />
                      </Grid.Col>
                      <Grid.Col span={4}>
                        <TextInput
                          label="Kabupaten/Kota"
                          {...form.getInputProps("location.city")}
                        />
                      </Grid.Col>

                      <Grid.Col span={4}>
                        <TextInput
                          label="Provinsi"
                          {...form.getInputProps("location.province")}
                        />
                      </Grid.Col>
                      <Grid.Col span={4}>
                        <TextInput
                          label="Kode Pos"
                          {...form.getInputProps("location.postalCode")}
                        />
                      </Grid.Col>
                      <Grid.Col span={4}>
                        <Select
                          label="Jenis Lokasi"
                          data={[
                            "Pinggir Jalan",
                            "Sungai/Drainase",
                            "Lapangan",
                            "Hutan",
                            "Permukiman",
                            "Lainnya",
                          ]}
                          {...form.getInputProps("location.placeType")}
                        />
                      </Grid.Col>

                      <Grid.Col span={6}>
                        <NumberInput
                          label="Latitude"
                          placeholder="-6.200000"
                          style={{
                            precision: 6,
                          }}
                          {...form.getInputProps("location.latitude")}
                        />
                      </Grid.Col>
                      <Grid.Col span={6}>
                        <NumberInput
                          label="Longitude"
                          placeholder="106.816666"
                          style={{
                            precision: 6,
                          }}
                          {...form.getInputProps("location.longitude")}
                        />
                      </Grid.Col>
                    </Grid>
                  </Accordion.Panel>
                </Accordion.Item>

                <Accordion.Item value="wasteDetails">
                  <Accordion.Control icon={<IconFileText size={16} />}>
                    Rincian Sampah
                  </Accordion.Control>
                  <Accordion.Panel>
                    <Grid>
                      <Grid.Col span={12}>
                        <MultiSelect
                          label="Jenis Sampah"
                          placeholder="Pilih atau ketik jenis sampah"
                          data={[
                            "Plastik",
                            "Organik",
                            "Elektronik",
                            "Konstruksi",
                            "Ban",
                            "Kertas",
                            "Kaca",
                            "Lainnya",
                          ]}
                          searchable
                          {...form.getInputProps("wasteDetails.wasteTypes")}
                        />
                      </Grid.Col>

                      <Grid.Col span={6}>
                        <TextInput
                          label="Estimasi Volume"
                          placeholder="Mis. '2 karung', '3 m3'"
                          {...form.getInputProps(
                            "wasteDetails.estimatedVolume",
                          )}
                        />
                      </Grid.Col>

                      <Grid.Col span={6}>
                        <Group justify="left" gap="sm" align="center">
                          <Switch
                            label="Mengandung B3 (Berbahaya)"
                            {...form.getInputProps("wasteDetails.hazardous", {
                              type: "checkbox",
                            })}
                          />
                        </Group>
                      </Grid.Col>

                      {form.values.wasteDetails.hazardous && (
                        <Grid.Col span={12}>
                          <Textarea
                            label="Rincian B3"
                            placeholder="Jelaskan bahan berbahaya"
                            {...form.getInputProps("wasteDetails.detailB3")}
                          />
                        </Grid.Col>
                      )}
                    </Grid>
                  </Accordion.Panel>
                </Accordion.Item>

                <Accordion.Item value="evidence">
                  <Accordion.Control icon={<IconPhoto size={16} />}>
                    Bukti & Lampiran
                  </Accordion.Control>
                  <Accordion.Panel>
                    <Stack gap="sm">
                      <Text size="sm" c="dimmed">
                        Unggah foto, video, atau lampiran lain. Anda bisa
                        mengunggah file (disimpan sebagai base64) atau
                        menempelkan URL.
                      </Text>

                      <Grid>
                        <Grid.Col span={6}>
                          <Group>
                            <FileButton
                              onChange={async (file) => {
                                if (!file) return;
                                const base64 = await fileToBase64(file);
                                if (!base64) return;
                                addPhotoUrl(base64);
                                setPhotoUploadName(file.name);
                              }}
                              accept="image/*"
                            >
                              {(props) => (
                                <Button
                                  leftSection={<IconUpload size={16} />}
                                  {...props}
                                >
                                  Upload Foto
                                </Button>
                              )}
                            </FileButton>

                            <ActionIcon
                              onClick={() => {
                                // quick add placeholder example photo (smart default)
                                addPhotoUrl(
                                  "https://via.placeholder.com/800x600.png?text=Foto+contoh",
                                );
                              }}
                            >
                              <IconPlus />
                            </ActionIcon>
                          </Group>

                          <Stack mt="sm">
                            {form.values.evidence.photos.map((p, idx) => (
                              <Group key={idx} justify="apart">
                                <Text
                                  size="sm"
                                  style={{ wordBreak: "break-all" }}
                                >
                                  {p.length > 60 ? p.slice(0, 60) + "..." : p}
                                </Text>
                                <ActionIcon
                                  color="red"
                                  onClick={() => {
                                    const arr =
                                      form.values.evidence.photos.filter(
                                        (_, i) => i !== idx,
                                      );
                                    form.setFieldValue("evidence", {
                                      ...form.values.evidence,
                                      photos: arr,
                                    });
                                  }}
                                >
                                  <IconTrash size={16} />
                                </ActionIcon>
                              </Group>
                            ))}
                          </Stack>
                        </Grid.Col>

                        <Grid.Col span={6}>
                          <Group>
                            <FileButton
                              onChange={async (file) => {
                                if (!file) return;
                                const base64 = await fileToBase64(file);
                                if (!base64) return;
                                addAttachmentUrl(base64);
                                setAttachmentName(file.name);
                              }}
                              accept="*/*"
                            >
                              {(props) => (
                                <Button
                                  leftSection={<IconUpload size={16} />}
                                  {...props}
                                >
                                  Upload Lampiran
                                </Button>
                              )}
                            </FileButton>

                            <FileButton
                              onChange={async (file) => {
                                if (!file) return;
                                const base64 = await fileToBase64(file);
                                if (!base64) return;
                                addVideoUrl(base64);
                                setVideoUploadName(file.name);
                              }}
                              accept="video/*"
                            >
                              {(props) => (
                                <Button
                                  leftSection={<IconUpload size={16} />}
                                  {...props}
                                >
                                  Upload Video
                                </Button>
                              )}
                            </FileButton>
                          </Group>

                          <Stack mt="sm">
                            {form.values.evidence.videos.map((v, idx) => (
                              <Group key={idx} justify="apart">
                                <Text
                                  size="sm"
                                  style={{ wordBreak: "break-all" }}
                                >
                                  {v.length > 60 ? v.slice(0, 60) + "..." : v}
                                </Text>
                                <ActionIcon
                                  color="red"
                                  onClick={() => {
                                    const arr =
                                      form.values.evidence.videos.filter(
                                        (_, i) => i !== idx,
                                      );
                                    form.setFieldValue("evidence", {
                                      ...form.values.evidence,
                                      videos: arr,
                                    });
                                  }}
                                >
                                  <IconTrash size={16} />
                                </ActionIcon>
                              </Group>
                            ))}
                          </Stack>
                        </Grid.Col>
                      </Grid>
                    </Stack>
                  </Accordion.Panel>
                </Accordion.Item>
              </Accordion>

              <Divider />

              <Textarea
                label="Catatan Tambahan"
                placeholder="Informasi lain yang relevan"
                {...form.getInputProps("notes")}
              />

              <Group justify="right" gap="sm">
                <Button variant="default" onClick={() => form.reset()}>
                  Reset
                </Button>
                <Button type="submit">Kirim Laporan</Button>
              </Group>

              <Text size="xs" c="dimmed">
                Tip: Sertakan minimal 1 foto jika memungkinkan untuk mempercepat
                verifikasi.
              </Text>
            </Stack>
          </form>
        </Stack>
      </Card>
    </Container>
  );
}
