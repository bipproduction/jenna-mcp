import apiFetch from "@/lib/apiFetch";
import {
  Avatar,
  Box,
  Button,
  Card,
  Container,
  Divider,
  Flex,
  Grid,
  Group,
  LoadingOverlay,
  Stack,
  Table,
  Text,
  Title,
} from "@mantine/core";
import { useShallowEffect } from "@mantine/hooks";
import { IconPhone } from "@tabler/icons-react";
import _ from "lodash";
import { useLocation, useNavigate } from "react-router-dom";
import useSwr from "swr";

export default function DetailWargaPage() {
  const { search } = useLocation();
  const query = new URLSearchParams(search);
  const id = query.get("id");
  const { data, mutate, isLoading } = useSwr("/", () =>
    apiFetch.api.warga.detail.get({
      query: {
        id: id!,
      },
    }),
  );

  useShallowEffect(() => {
    mutate();
  }, []);

  return (
    <>
      <LoadingOverlay
        visible={isLoading}
        zIndex={1000}
        overlayProps={{ radius: "sm", blur: 2 }}
      />
      <Container size="xl" py="xl" w={"100%"}>
        <Grid>
          <Grid.Col span={4}>
            <DetailWarga data={data?.data?.warga} />
          </Grid.Col>
          <Grid.Col span={8}>
            <Stack gap={"xl"}>
              <DetailDataHistori
                data={data?.data?.pengaduan}
                kategori="pengaduan"
              />
              <DetailDataHistori
                data={data?.data?.pelayanan}
                kategori="pelayanan"
              />
            </Stack>
          </Grid.Col>
        </Grid>
      </Container>
    </>
  );
}

function DetailDataHistori({
  data,
  kategori,
}: {
  data: any;
  kategori: "pengaduan" | "pelayanan";
}) {
  const navigate = useNavigate();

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
            Histori {_.upperFirst(kategori)}
          </Title>
        </Flex>
        <Divider my={0} />
        <Table>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>No {_.upperFirst(kategori)}</Table.Th>
              <Table.Th>
                {kategori == "pengaduan" ? "Judul" : "Kategori"}
              </Table.Th>
              <Table.Th>Status</Table.Th>
              <Table.Th></Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {data?.length > 0 ? (
              data?.map((item: any, index: number) => (
                <Table.Tr key={index}>
                  <Table.Td>{item.noPengaduan}</Table.Td>
                  <Table.Td>
                    {kategori == "pengaduan" ? item.title : item.category}
                  </Table.Td>
                  <Table.Td>{item.status}</Table.Td>
                  <Table.Td>
                    <Button
                      variant="outline"
                      onClick={() => {
                        kategori == "pengaduan"
                          ? navigate(
                              `/scr/dashboard/pengaduan/detail?id=${item.id}`,
                            )
                          : navigate(
                              `/scr/dashboard/pelayanan-surat/detail-pelayanan?id=${item.id}`,
                            );
                      }}
                    >
                      Detail
                    </Button>
                  </Table.Td>
                </Table.Tr>
              ))
            ) : (
              <Table.Tr>
                <Table.Td colSpan={4} align="center">
                  Tidak ada data
                </Table.Td>
              </Table.Tr>
            )}
          </Table.Tbody>
        </Table>
      </Stack>
    </Card>
  );
}

function DetailWarga({ data }: { data: any }) {
  return (
    <Card
      radius="md"
      p="lg"
      withBorder
      style={{
        background:
          "linear-gradient(145deg, rgba(25,25,25,0.95), rgba(45,45,45,0.85))",
        borderColor: "rgba(100,100,100,0.2)",
        boxShadow: "0 0 20px #00ffc814",
      }}
    >
      <Box
        style={{
          background:
            "linear-gradient(to left top, #23633a, #00685b, #006984, #0065a5, #0059b1, #114ca3, #193f94, #1d3285, #202864, #1d1f45, #171628, #0b0b0b)",
          height: 100,
          borderRadius: "12px",
          position: "relative",
        }}
      />
      <Group>
        <Avatar
          radius={100}
          size={90}
          style={{
            position: "absolute",
            top: 80,
            left: 30,
            border: "3x solid white",
            backgroundColor: "#099268",
          }}
        >
          A
        </Avatar>

        {/* Main content */}
        <Stack ml={115} gap={4}>
          <Text fw={700} fz="lg">
            {data?.name}
          </Text>
          <Text fz="sm" c="dimmed">
            Warga Desa
          </Text>
        </Stack>
      </Group>

      {/* Contact info */}
      <Card radius="md" mt="md" p="md" withBorder={false}>
        <Stack gap="xs">
          <Group gap="xs">
            <IconPhone size={18} />
            <Text size="sm">{data?.phone}</Text>
          </Group>
        </Stack>
      </Card>
    </Card>
  );
}
