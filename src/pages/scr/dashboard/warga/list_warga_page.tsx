import apiFetch from "@/lib/apiFetch";
import {
  Button,
  Card,
  CloseButton,
  Container,
  Divider,
  Flex,
  Group,
  Input,
  Pagination,
  Stack,
  Table,
  Text,
  Title,
} from "@mantine/core";
import { useShallowEffect } from "@mantine/hooks";
import { IconSearch } from "@tabler/icons-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useSWR from "swr";

export default function ListWargaPage() {
  const navigate = useNavigate();
  const [pages, setPages] = useState(1);
  const [value, setValue] = useState("");
  const { data, mutate } = useSWR("/", () =>
    apiFetch.api.warga.list.get({
      query: {
        search: value,
        page: pages,
      },
    }),
  );

  const list = data?.data?.data || [];
  const total = data?.data?.total || 0;
  const totalPage = data?.data?.totalPages || 1;
  const pageSize = data?.data?.pageSize || 10;
  const pageNow = data?.data?.page || 1;

  useShallowEffect(() => {
    setPages(1);
    mutate();
  }, [value]);

  useShallowEffect(() => {
    mutate();
  }, [pages]);

  return (
    <Container size="xl" py="xl" w={"100%"}>
      <Card
        radius="lg"
        p="xl"
        withBorder
        style={{
          background:
            "linear-gradient(145deg, rgba(25,25,25,0.95), rgba(45,45,45,0.85))",
        }}
      >
        <Stack gap="md">
          <Title order={3} c="gray.2">
            List Data Warga
          </Title>
          <Flex align="center" justify="space-between">
            <Input
              value={value}
              placeholder="Cari warga..."
              onChange={(event) => setValue(event.currentTarget.value)}
              leftSection={<IconSearch size={16} />}
              rightSectionPointerEvents="all"
              rightSection={
                <CloseButton
                  aria-label="Clear input"
                  onClick={() => setValue("")}
                  style={{ display: value ? undefined : "none" }}
                />
              }
            />
            <Group>
              <Text size="sm">{`${pageSize * (pages - 1) + 1} – ${Math.min(total, pageSize * pages)} of ${total}`}</Text>
              <Pagination
                total={totalPage}
                value={pages}
                onChange={setPages}
                withPages={false}
              />
            </Group>
          </Flex>
          <Divider my={0} />
          <Table>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Nama</Table.Th>
                <Table.Th>No Telepon</Table.Th>
                <Table.Th>Aksi</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {Array.isArray(list) && list?.length === 0 ? (
                <Table.Tr>
                  <Table.Td colSpan={3} align="center">
                    Tidak ada data
                  </Table.Td>
                </Table.Tr>
              ) : (
                Array.isArray(list) &&
                list?.map((item, i) => (
                  <Table.Tr key={i}>
                    <Table.Td>{item.name}</Table.Td>
                    <Table.Td w={250}>{item.phone}</Table.Td>
                    <Table.Td w={150}>
                      <Button
                        variant="outline"
                        onClick={() => {
                          navigate(
                            `/scr/dashboard/warga/detail-warga?id=${item.id}`,
                          );
                        }}
                      >
                        Detail
                      </Button>
                    </Table.Td>
                  </Table.Tr>
                ))
              )}
            </Table.Tbody>
          </Table>
        </Stack>
      </Card>
    </Container>
  );
}
