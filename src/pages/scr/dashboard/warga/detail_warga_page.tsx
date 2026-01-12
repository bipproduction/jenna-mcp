import BreadCrumbs from "@/components/BreadCrumbs";
import notification from "@/components/notificationGlobal";
import apiFetch from "@/lib/apiFetch";
import {
  Avatar,
  Box,
  Button,
  Card,
  CloseButton,
  Container,
  Divider,
  Flex,
  Grid,
  Group,
  Input,
  LoadingOverlay,
  Pagination,
  Stack,
  Table,
  Text,
  Title,
} from "@mantine/core";
import { useShallowEffect } from "@mantine/hooks";
import { IconPhone, IconSearch } from "@tabler/icons-react";
import _ from "lodash";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function DetailWargaPage() {
  const dataMenu = [
    { title: "Dashboard", link: "/scr/dashboard/dashboard-home", active: false },
    { title: "Warga", link: "/scr/dashboard/warga/list-warga", active: false },
    { title: "Detail Warga", link: "#", active: true },
  ];
  const { search } = useLocation();
  const query = new URLSearchParams(search);
  const id = query.get("id");
  // const { data, mutate, isLoading } = useSwr("/", () =>
  //   apiFetch.api.warga.detail.get({
  //     query: {
  //       id: id!,
  //     },
  //   }),
  // );

  // useShallowEffect(() => {
  //   mutate();
  // }, []);

  return (
    <>
      <LoadingOverlay
        // visible={isLoading}
        zIndex={1000}
        overlayProps={{ radius: "sm", blur: 2 }}
      />
      <Container size="xl" py="xl" w={"100%"}>
        <Grid>
          <Grid.Col span={12}>
            <BreadCrumbs dataLink={dataMenu} back />
          </Grid.Col>
          <Grid.Col span={4}>
            <DetailWarga id={id!} />
          </Grid.Col>
          <Grid.Col span={8}>
            <Stack gap={"xl"}>
              <DetailDataHistori
                id={id!}
                kategori="pengaduan"
              />
              <DetailDataHistori
                id={id!}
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
  id,
  kategori,
}: {
  id: string;
  kategori: "pengaduan" | "pelayanan";
}) {
  const navigate = useNavigate();
  const [data, setData] = useState<any>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRows, setTotalRows] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  async function getData() {
    try {
      const res = await apiFetch.api.warga.detail.get({
        query: {
          id,
          category: kategori,
          page: String(page),
          search
        }
      }) as { data: { success: boolean; data: any[]; totalPages: number, totalRows: number } };

      if (res?.data?.success) {
        setData(res.data.data)
        setTotalPages(res?.data?.totalPages)
        setTotalRows(res?.data?.totalRows)
      } else {
        setData([])
        setTotalPages(1)
        setTotalRows(0)
        notification({
          title: "Failed",
          message: "Failed to get data",
          type: "error",
        });
      }

    } catch (error) {
      console.error(error);
      notification({
        title: "Failed",
        message: "Failed to get data",
        type: "error",
      });
    }
  }

  useShallowEffect(() => {
    getData()
  }, [page])


  useShallowEffect(() => {
    setPage(1)
    if (page == 1) {
      getData()
    }
  }, [search]);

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
          <Flex
            gap="md"
            justify="flex-start"
            align="center"
            direction="row"
          >
            <Input
              value={search}
              placeholder="Cari data..."
              onChange={(event) => setSearch(event.currentTarget.value)}
              leftSection={<IconSearch size={16} />}
              rightSectionPointerEvents="all"
              rightSection={
                <CloseButton
                  aria-label="Clear input"
                  onClick={() => setSearch("")}
                  style={{ display: search ? undefined : "none" }}
                />
              }
            />
            <Text size="sm" c="gray.5" >
              {`${5 * (page - 1) + 1} – ${Math.min(totalRows, 5 * page)} of ${totalRows}`}
            </Text>
            <Pagination
              total={totalPages}
              value={page}
              onChange={setPage}
              withPages={false}
            />
          </Flex>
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
                  <Table.Td w={"180"}>{item.noPengaduan}</Table.Td>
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

function DetailWarga({ id }: { id: string }) {
  const [data, setData] = useState<any>(null);

  async function getWarga() {
    try {
      const res = await apiFetch.api.warga.detail.get({
        query: {
          id: id,
          category: "warga",
          page: "1",
          search: "",
        },
      });
      setData(res.data);
    } catch (error) {
      console.error(error);
      notification({
        title: "Failed",
        message: "Failed to get data warga",
        type: "error",
      });
    }
  }

  useShallowEffect(() => {
    getWarga();
  }, []);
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
