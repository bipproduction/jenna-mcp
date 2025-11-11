import {
  Button,
  Card,
  CloseButton,
  Container,
  Divider,
  Flex,
  Input,
  Stack,
  Table,
  Title,
} from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ListWargaPage() {
  const navigate = useNavigate();
  const [value, setValue] = useState("");
  const elements = [
    { position: 6, mass: 12.011, symbol: "C", name: "Carbon" },
    { position: 7, mass: 14.007, symbol: "N", name: "Nitrogen" },
    { position: 39, mass: 88.906, symbol: "Y", name: "Yttrium" },
    { position: 56, mass: 137.33, symbol: "Ba", name: "Barium" },
    { position: 58, mass: 140.12, symbol: "Ce", name: "Cerium" },
  ];

  const rows = elements.map((element) => (
    <Table.Tr key={element.name}>
      <Table.Td>{element.position}</Table.Td>
      <Table.Td>{element.name}</Table.Td>
      <Table.Td>{element.symbol}</Table.Td>
      <Table.Td>{element.mass}</Table.Td>
      <Table.Td>
        <Button
          variant="outline"
          onClick={() => {
            navigate(
              `/scr/dashboard/warga/detail-warga?id=${element.position}`,
            );
          }}
        >
          Detail
        </Button>
      </Table.Td>
    </Table.Tr>
  ));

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
          <Flex align="center" justify="space-between">
            <Title order={3} c="gray.2">
              List Data Warga
            </Title>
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
          </Flex>
          <Divider my={0} />
          <Table>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Tanggal</Table.Th>
                <Table.Th>Deskripsi</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>User</Table.Th>
                <Table.Th>Aksi</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>{rows}</Table.Tbody>
          </Table>
        </Stack>
      </Card>
    </Container>
  );
}
