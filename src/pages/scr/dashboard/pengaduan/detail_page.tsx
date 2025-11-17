import apiFetch from "@/lib/apiFetch";
import {
  Anchor,
  Badge,
  Button,
  Card,
  Container,
  Divider,
  Flex,
  Grid,
  Group,
  Image,
  Modal,
  Stack,
  Table,
  Text,
  Textarea,
  Title,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  IconAlignJustified,
  IconCategory,
  IconFileCertificate,
  IconInfoTriangle,
  IconMapPin,
  IconMessageReport,
  IconPhotoScan,
  IconUser,
} from "@tabler/icons-react";
import _ from "lodash";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import useSwr from "swr";
import { useShallowEffect } from "@mantine/hooks";

export default function DetailPengaduanPage() {
  const { search } = useLocation();
  const query = new URLSearchParams(search);
  const id = query.get("id");
  const { data, mutate, isLoading } = useSwr("/", () =>
    apiFetch.api.pengaduan.detail.get({
      query: {
        id: id!,
      },
    }),
  );

  useShallowEffect(() => {
    mutate();
  }, []);

  return (
    <Container size="xl" py="xl" w={"100%"}>
      <Grid>
        <Grid.Col span={8}>
          <Stack gap={"xl"}>
            <DetailDataPengaduan data={data?.data?.pengaduan} />
            <DetailDataHistori data={data?.data?.history} />
          </Stack>
        </Grid.Col>
        <Grid.Col span={4}>
          <DetailUserPengaduan data={data?.data?.warga} />
        </Grid.Col>
      </Grid>
    </Container>
  );
}

function DetailDataPengaduan({ data }: { data: any }) {
  const [opened, { open, close }] = useDisclosure(false);
  const [catModal, setCatModal] = useState<"tolak" | "terima">("tolak");
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [openedModalImage, { open: openModalImage, close: closeModalImage }] =
    useDisclosure(false);

  // async function handleLihatGambar() {
  //   const res = await apiFetch.api.pengaduan.image.get({
  //     query: {
  //       fileName: "57d5ce89-7d18-4244-9f4c-ca21b70adb7e",
  //     },
  //   });
  //   console.error("client", res);
  //   // const blob = await res.data?.blob();
  //   // setImageSrc(URL.createObjectURL(blob!));
  //   // openModalImage();
  // }

  return (
    <>

      {/* MODAL KONFIRMASI */}
      <Modal
        opened={opened}
        onClose={close}
        title={"Konfirmasi"}
        centered
        overlayProps={{ backgroundOpacity: 0.55, blur: 3 }}
      >
        <Stack gap="sm">
          {catModal === "tolak" ? (
            <>
              <Text>
                Anda yakin ingin menolak pengaduan ini? Berikan alasan penolakan
              </Text>

              <Textarea size="md" minRows={5} />
              <Group justify="center" grow>
                <Button variant="light" onClick={close}>
                  Batal
                </Button>
                <Button variant="filled" color="red" onClick={close}>
                  Tolak
                </Button>
              </Group>
            </>
          ) : (
            <>
              <Text>Anda yakin ingin menerima pengaduan ini?</Text>
              <Group justify="center" grow>
                <Button variant="light" onClick={close}>
                  Batal
                </Button>
                <Button variant="filled" color="green" onClick={close}>
                  Terima
                </Button>
              </Group>
            </>
          )}
        </Stack>
      </Modal>


      {/* MODAL GAMBAR */}
      <Modal
        opened={openedModalImage}
        onClose={closeModalImage}
        title="Gambar Pengaduan"
        centered
        overlayProps={{ backgroundOpacity: 0.55, blur: 3 }}
      >
        <Image src={imageSrc!} />
      </Modal>

      <Card
        radius="md"
        p="lg"
        withBorder
        style={{
          background:
            "linear-gradient(145deg, rgba(25,25,25,0.95), rgba(45,45,45,0.85))",
          borderColor: "rgba(100,100,100,0.2)",
          boxShadow: "0 0 20px rgba(0,255,200,0.08)",
        }}
      >
        <Stack gap={"md"}>
          <Flex align="center" justify="space-between">
            <Group gap="xs">
              <Title order={4} c="gray.2">
                Pengaduan
              </Title>
              <Title order={4} c="dimmed">
                #{data?.noPengaduan}
              </Title>
            </Group>
            <Badge
              size="xl"
              variant="light"
              radius="sm"
              color={
                data?.status === "diterima"
                  ? "green"
                  : data?.status === "ditolak"
                    ? "red"
                    : data?.status === "selesai"
                      ? "blue"
                      : data?.status === "dikerjakan"
                        ? "purple"
                        : "yellow"
              }
              style={{ textTransform: "none" }}
            >
              {data?.status}
            </Badge>
          </Flex>
          <Divider my={0} />
          <Grid>
            <Grid.Col span={6}>
              <Stack gap="md">
                <Flex direction={"column"} justify="flex-start">
                  <Group gap="xs">
                    <IconAlignJustified size={20} />
                    <Text size="md">Judul</Text>
                  </Group>
                  <Text size="md" c={"white"}>
                    {_.upperFirst(data?.title)}
                  </Text>
                </Flex>
                <Flex direction={"column"} justify="flex-start">
                  <Group gap="xs">
                    <IconMapPin size={20} />
                    <Text size="md">Lokasi</Text>
                  </Group>
                  <Text size="md" c="white">
                    {_.upperFirst(data?.location)}
                  </Text>
                </Flex>
              </Stack>
            </Grid.Col>
            <Grid.Col span={6}>
              <Stack gap="md">
                <Flex direction={"column"} justify="flex-start">
                  <Group gap="xs">
                    <IconCategory size={20} />
                    <Text size="md">Kategori</Text>
                  </Group>
                  <Text size="md" c="white">
                    {_.upperFirst(data?.category)}
                  </Text>
                </Flex>
                <Flex direction={"column"} justify="flex-start">
                  <Group gap="xs">
                    <IconPhotoScan size={20} />
                    <Text size="md">Gambar</Text>
                  </Group>
                  <Anchor href="#" onClick={() => { }}>
                    Lihat Gambar
                  </Anchor>
                </Flex>
              </Stack>
            </Grid.Col>
            <Grid.Col span={12}>
              <Stack gap="md">
                <Flex direction={"column"} justify="flex-start">
                  <Group gap="xs">
                    <IconAlignJustified size={20} />
                    <Text size="md">Detail</Text>
                  </Group>
                  <Text size="md" c="white">
                    {_.upperFirst(data?.detail)}
                  </Text>
                </Flex>
                {
                  data?.keterangan && (
                    <Flex direction={"column"} justify="flex-start">
                      <Group gap="xs">
                        <IconInfoTriangle size={20} />
                        <Text size="md">Keterangan</Text>
                      </Group>
                      <Text size="md" c={"white"}>
                        {_.upperFirst(data?.keterangan)}
                      </Text>
                    </Flex>
                  )
                }
              </Stack>
            </Grid.Col>
            <Grid.Col span={12}>
              <Group justify="center" grow>
                <Button
                  variant="light"
                  onClick={() => {
                    setCatModal("tolak");
                    open();
                  }}
                >
                  Tolak
                </Button>
                <Button
                  variant="filled"
                  onClick={() => {
                    setCatModal("terima");
                    open();
                  }}
                >
                  Terima
                </Button>
              </Group>
            </Grid.Col>
          </Grid>
        </Stack>
      </Card>
    </>
  );
}

function DetailDataHistori({ data }: { data: any }) {
  return (
    <Card
      radius="md"
      p="lg"
      withBorder
      style={{
        background:
          "linear-gradient(145deg, rgba(25,25,25,0.95), rgba(45,45,45,0.85))",
        borderColor: "rgba(100,100,100,0.2)",
        boxShadow: "0 0 20px rgba(0,255,200,0.08)",
      }}
    >
      <Stack gap="md">
        <Flex align="center" justify="space-between">
          <Title order={4} c="gray.2">
            Histori Pengaduan
          </Title>
        </Flex>
        <Divider my={0} />
        <Table>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Tanggal</Table.Th>
              <Table.Th>Deskripsi</Table.Th>
              <Table.Th>Status</Table.Th>
              <Table.Th>User</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {
              data?.map((item: any) => (
                <Table.Tr key={item.id}>
                  <Table.Td>{item.createdAt}</Table.Td>
                  <Table.Td>{item.deskripsi}</Table.Td>
                  <Table.Td>{item.status}</Table.Td>
                  <Table.Td>{item.user}</Table.Td>
                </Table.Tr>
              ))
            }
          </Table.Tbody>
        </Table>
      </Stack>
    </Card>
  );
}

function DetailUserPengaduan({ data }: { data: any }) {
  return (
    <Card
      radius="md"
      p="lg"
      withBorder
      style={{
        background:
          "linear-gradient(145deg, rgba(25,25,25,0.95), rgba(45,45,45,0.85))",
        borderColor: "rgba(100,100,100,0.2)",
        boxShadow: "0 0 20px rgba(0,255,200,0.08)",
      }}
    >
      <Stack gap="md">
        <Flex align="center" justify="space-between">
          <Flex direction={"column"}>
            <Title order={4} c="gray.2">
              Warga
            </Title>
          </Flex>
        </Flex>
        <Divider my={0} />
        <Stack gap="md">
          <Group justify="space-between">
            <Group gap="xs">
              <IconUser size={20} />
              <Text size="md">Nama</Text>
            </Group>
            <Text size="md" c={"white"}>
              {data?.name}
            </Text>
          </Group>
          <Group justify="space-between">
            <Group gap="xs">
              <IconMapPin size={20} />
              <Text size="md">Telepon</Text>
            </Group>
            <Text size="md" c="white">
              {data?.phone}
            </Text>
          </Group>
          <Group justify="space-between">
            <Group gap="xs">
              <IconMessageReport size={20} />
              <Text size="md">Jumlah Pengaduan</Text>
            </Group>
            <Text size="md" c="white">
              {data?.pengaduan}
            </Text>
          </Group>
          <Group justify="space-between">
            <Group gap="xs">
              <IconFileCertificate size={20} />
              <Text size="md">Jumlah Pelayanan Surat</Text>
            </Group>
            <Text size="md" c="white">
              {data?.pelayanan}
            </Text>
          </Group>
        </Stack>
      </Stack>
    </Card>
  );
}
