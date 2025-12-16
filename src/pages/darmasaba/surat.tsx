import apiFetch from "@/lib/apiFetch";
import {
   ActionIcon,
   Badge,
   Box,
   Button,
   Card,
   Container,
   Divider,
   Grid,
   Group,
   Select,
   Stack,
   Text,
   TextInput,
   Textarea,
   Tooltip
} from "@mantine/core";
import { useShallowEffect } from "@mantine/hooks";
import {
   IconBuildingCommunity,
   IconInfoCircle,
   IconMapPin,
   IconUser
} from "@tabler/icons-react";
import React from "react";
import useSWR from "swr";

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
// Main form component
// =========================

export default function FormSurat() {
   const { data, mutate, isLoading } = useSWR("category-pelayanan-list", () =>
      apiFetch.api.pelayanan.category.get(),
   );

   const listCategory = data?.data || [];


   useShallowEffect(() => {
      mutate();
   }, []);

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
                     <Badge radius="sm">Form Length: 3 Sections</Badge>
                  </Group>
               </Group>

               <form>
                  <Stack gap="lg">
                     {/* Header Section */}
                     <FormSection
                        title="Pemohon"
                        icon={<IconUser size={16} />}
                        description="Informasi identitas pemohon"
                     >
                        <Grid>
                           <Grid.Col span={6}>
                              <TextInput
                                 label={
                                    <FieldLabel
                                       label="Nama Lengkap"
                                       hint="Nama lengkap pemohon"
                                    />
                                 }
                                 placeholder="Budi Setiawan"
                              />
                           </Grid.Col>

                           <Grid.Col span={6}>
                              <TextInput
                                 label={
                                    <FieldLabel
                                       label="Nomor Telephone"
                                       hint="Nomor telephone yang dapat dihubungi / terhubung dengan whatsapp"
                                    />
                                 }
                                 placeholder="08123456789"
                              />
                           </Grid.Col>

                           <Grid.Col span={12}>
                              <Select
                                 label={<FieldLabel label="Jenis Surat" hint="Jenis surat yang ingin diajukan" />}
                                 placeholder="Pilih jenis surat"
                                 data={listCategory.map((item: any) => ({
                                    value: item.id,
                                    label: item.name,
                                 }))}
                              />
                           </Grid.Col>
                        </Grid>
                     </FormSection>

                     <FormSection
                        title="Syarat Dokumen"
                        description="Syarat dokumen yang diperlukan"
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
                              />
                           </Grid.Col>

                           <Grid.Col span={6}>
                              <Select
                                 label={<FieldLabel label="Jenis Kelamin" />}
                                 placeholder="Pilih jenis kelamin"
                                 data={["Laki-laki", "Perempuan"]}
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
                              />
                           </Grid.Col>

                           <Grid.Col span={6}>
                              <TextInput
                                 label={<FieldLabel label="Pekerjaan" />}
                                 placeholder="Pekerjaan"
                              />
                           </Grid.Col>

                           <Grid.Col span={12}>
                              <Textarea
                                 label={<FieldLabel label="Alamat Lengkap" />}
                                 placeholder="Alamat domisili"
                                 minRows={2}
                              />
                           </Grid.Col>

                           <Grid.Col span={2}>
                              <TextInput
                                 label={<FieldLabel label="RT" />}
                                 placeholder="001"
                              />
                           </Grid.Col>

                           <Grid.Col span={2}>
                              <TextInput
                                 label={<FieldLabel label="RW" />}
                                 placeholder="002"
                              />
                           </Grid.Col>

                           <Grid.Col span={4}>
                              <TextInput
                                 label={<FieldLabel label="Desa / Kelurahan" />}
                                 placeholder="Desa"
                              />
                           </Grid.Col>

                           <Grid.Col span={4}>
                              <TextInput
                                 label={<FieldLabel label="Kecamatan" />}
                                 placeholder="Kecamatan"
                              />
                           </Grid.Col>

                           <Grid.Col span={4}>
                              <TextInput
                                 label={<FieldLabel label="Kabupaten / Kota" />}
                                 placeholder="Kabupaten / Kota"
                              />
                           </Grid.Col>
                        </Grid>
                     </FormSection>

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
                        />

                        <TextInput
                           label={
                              <FieldLabel
                                 label="Keperluan"
                                 hint="Contoh: Beasiswa pendidikan / Perawatan kesehatan"
                              />
                           }
                           placeholder="Keperluan surat"
                        />
                     </FormSection>

                     {/* Actions */}
                     <Group justify="right" mt="md">
                        <Button variant="default" onClick={() => { }}>
                           Reset
                        </Button>
                        <Button type="submit">Kirim / Simpan</Button>
                     </Group>
                  </Stack>
               </form>
            </Stack>
         </Box>
      </Container>
   );
}
