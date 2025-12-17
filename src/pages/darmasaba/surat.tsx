import notification from "@/components/notificationGlobal";
import apiFetch from "@/lib/apiFetch";
import { capitalizeWords, fromSlug, toSlug } from "@/server/lib/slug_converter";
import {
   ActionIcon,
   Badge,
   Box,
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
   TextInput,
   Tooltip
} from "@mantine/core";
import { useShallowEffect } from "@mantine/hooks";
import {
   IconBuildingCommunity,
   IconInfoCircle,
   IconUpload,
   IconUser
} from "@tabler/icons-react";
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import useSWR from "swr";

type DataItem = {
   jenis: string;
   value: string;
};

type FormSurat = {
   kategoryId: string;
   nama: string;
   phone: string;
   dataText: DataItem[];
   syaratDokumen: DataItem[];
};


export default function FormSurat() {
   const navigate = useNavigate();
   const { search } = useLocation();
   const query = new URLSearchParams(search);
   const jenisSurat = query.get("jenis");
   const { data, mutate, isLoading } = useSWR("category-pelayanan-list", () =>
      apiFetch.api.pelayanan.category.get(),
   );
   const [jenisSuratFix, setJenisSuratFix] = useState({ name: "", id: "" });
   const [dataSurat, setDataSurat] = useState<any>({})
   const [formSurat, setFormSurat] = useState<FormSurat>({
      nama: "",
      phone: "",
      kategoryId: "",
      dataText: [],
      syaratDokumen: [],
   })

   const listCategory = data?.data || [];

   function onGetJenisSurat() {
      try {
         if (!jenisSurat || jenisSurat == "null") {
            setJenisSuratFix({ name: "", id: "" });
         } else {
            const namaJenis = fromSlug(jenisSurat);
            const data = listCategory.find((item: any) => item.name == namaJenis);
            if (!data) return;
            setJenisSuratFix(data);
         }

      } catch (error) {
         console.error(error);
      }
   }

   async function getDetailJenisSurat() {
      try {
         const get: any = await apiFetch.api.pelayanan.category.detail.get({
            query: {
               id: jenisSuratFix.id,
            },
         })
         setDataSurat(get.data)
         setFormSurat({
            kategoryId: jenisSuratFix.id,
            nama: "",
            phone: "",
            dataText: (get.data?.dataText || []).map((item: string) => ({
               jenis: item,
               value: "",
            })),
            syaratDokumen: (get.data?.syaratDokumen || []).map(
               (item: { name: string }) => ({
                  jenis: item.name,
                  value: "",
               })
            ),
         });
      } catch (error) {
         console.error(error);
      }
   }


   useShallowEffect(() => {
      mutate();
   }, []);


   useShallowEffect(() => {
      if (listCategory.length > 0) {
         onGetJenisSurat();
      }
   }, [jenisSurat, listCategory]);


   useShallowEffect(() => {
      if (jenisSuratFix.id != "") {
         getDetailJenisSurat();
      }
   }, [jenisSuratFix.id]);

   function onSubmit() {
      const isFormKosong = Object.values(formSurat).some((value) => {
         if (Array.isArray(value)) {
            return (
               value.length === 0 ||
               value.some((item) => !item.value?.trim())
            );
         }

         if (typeof value === "string") {
            return value.trim() === "";
         }

         return false;
      });

      if (isFormKosong) {
         return notification({
            title: "Gagal",
            message: "Silahkan lengkapi form surat",
            type: "error",
         });
      }

      console.log("READY SUBMIT", formSurat);
   }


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
                                 value: item.name,
                                 label: item.name,
                              }))}
                              value={jenisSuratFix.name}
                              onChange={(value) => {
                                 const slug = toSlug(String(value))
                                 navigate("/darmasaba/surat?jenis=" + slug)
                              }}
                           />
                        </Grid.Col>
                     </Grid>
                  </FormSection>

                  {
                     jenisSuratFix.id != "" && dataSurat && dataSurat.dataText &&
                     <>
                        <FormSection
                           title="Data Pelengkap"
                           description="Data pelengkap yang diperlukan"
                        >
                           <Grid>
                              {
                                 dataSurat.dataText.map((item: any, index: number) => (
                                    <Grid.Col span={6} key={index}>
                                       <TextInput
                                          label={
                                             <FieldLabel
                                                label={dataSurat.dataText[index] == "nik" ? "NIK" : capitalizeWords(dataSurat.dataText[index])}
                                             />
                                          }
                                          placeholder={dataSurat.dataText[index] == "nik" ? "NIK" : capitalizeWords(dataSurat.dataText[index])}
                                       />
                                    </Grid.Col>
                                 ))
                              }
                           </Grid>
                        </FormSection>

                        <FormSection
                           title="Syarat Dokumen"
                           description="Syarat dokumen yang diperlukan"
                        >
                           <Grid>
                              {
                                 dataSurat.syaratDokumen.map((item: any, index: number) => (
                                    <Grid.Col span={6} key={index}>
                                       <FieldLabelUpload
                                          label={item.desc}
                                       />
                                       <FileButton
                                          onChange={async (file) => {
                                             if (!file) return;
                                             // const base64 = await fileToBase64(file);
                                             // form.setFieldValue("foto", base64);
                                             // setFotoName(file.name);
                                          }}
                                          accept="image/*"
                                       >
                                          {(props) => (
                                             <Button
                                                leftSection={<IconUpload size={16} />}
                                                {...props}
                                                mt="sm"
                                             >
                                                Upload File
                                             </Button>
                                          )}
                                       </FileButton>
                                    </Grid.Col>
                                 ))
                              }
                           </Grid>
                        </FormSection>

                        {/* Actions */}
                        <Group justify="right" mt="md">
                           <Button variant="default" onClick={() => { }}>
                              Reset
                           </Button>
                           <Button onClick={onSubmit}>Kirim</Button>
                        </Group>
                     </>

                  }
               </Stack>
            </Stack>
         </Box>
      </Container>
   );
}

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

function FieldLabelUpload({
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
