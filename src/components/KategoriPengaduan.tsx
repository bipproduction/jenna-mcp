import apiFetch from "@/lib/apiFetch";
import {
  ActionIcon,
  Button,
  Divider,
  Flex,
  Group,
  Input,
  Modal,
  Stack,
  Table,
  Text,
  Title,
  Tooltip,
} from "@mantine/core";
import { useDisclosure, useShallowEffect } from "@mantine/hooks";
import { IconEdit, IconPlus, IconTrash } from "@tabler/icons-react";
import type { JsonValue } from "generated/prisma/runtime/library";
import { useState } from "react";
import useSWR from "swr";
import notification from "./notificationGlobal";

export default function KategoriPengaduan({
  permissions,
}: {
  permissions: JsonValue[];
}) {
  const [openedDelete, { open: openDelete, close: closeDelete }] =
    useDisclosure(false);
  const [btnDisable, setBtnDisable] = useState(true);
  const [btnLoading, setBtnLoading] = useState(false);
  const [opened, { open, close }] = useDisclosure(false);
  const [openedTambah, { open: openTambah, close: closeTambah }] =
    useDisclosure(false);
  const [dataDelete, setDataDelete] = useState("");
  const { data, mutate, isLoading } = useSWR("/", () =>
    apiFetch.api.pengaduan.category.get(),
  );
  const list = data?.data?.data || [];
  const [dataEdit, setDataEdit] = useState({
    id: "",
    name: "",
  });
  const [dataTambah, setDataTambah] = useState("");

  useShallowEffect(() => {
    mutate();
  }, []);

  async function handleCreate() {
    try {
      setBtnLoading(true);
      const res = await apiFetch.api.pengaduan.category.create.post({
        name: dataTambah,
      });
      if (res.status === 200) {
        mutate();
        closeTambah();
        setDataTambah("");
        notification({
          title: "Success",
          message: "Your category have been saved",
          type: "success",
        });
      } else {
        notification({
          title: "Error",
          message: "Failed to create category",
          type: "error",
        });
      }
    } catch (error) {
      console.error(error);
      notification({
        title: "Error",
        message: "Failed to create category",
        type: "error",
      });
    } finally {
      setBtnLoading(false);
    }
  }

  async function handleEdit() {
    try {
      setBtnLoading(true);
      const res = await apiFetch.api.pengaduan.category.update.post(dataEdit);
      if (res.status === 200) {
        mutate();
        close();
        notification({
          title: "Success",
          message: "Your category have been saved",
          type: "success",
        });
      } else {
        notification({
          title: "Error",
          message: "Failed to edit category",
          type: "error",
        });
      }
    } catch (error) {
      console.error(error);
      notification({
        title: "Error",
        message: "Failed to edit category",
        type: "error",
      });
    } finally {
      setBtnLoading(false);
    }
  }

  function chooseEdit({
    data,
  }: {
    data: { id: string; value: string; name: string };
  }) {
    setDataEdit(data);
    open();
  }

  function onValidation({
    kat,
    value,
    aksi,
  }: {
    kat: "name";
    value: string;
    aksi: "edit" | "tambah";
  }) {
    if (value.length < 1) {
      setBtnDisable(true);
    } else {
      setBtnDisable(false);
    }

    if (kat === "name") {
      if (aksi === "edit") {
        setDataEdit({ ...dataEdit, name: value });
      } else {
        setDataTambah(value);
      }
    }
  }

  async function handleDelete() {
    try {
      setBtnLoading(true);
      const res = await apiFetch.api.pengaduan.category.delete.post({
        id: dataDelete,
      });
      if (res.status === 200) {
        mutate();
        closeDelete();
        notification({
          title: "Success",
          message: "Your category have been deleted",
          type: "success",
        });
      } else {
        notification({
          title: "Error",
          message: "Failed to delete category",
          type: "error",
        });
      }
    } catch (error) {
      console.error(error);
      notification({
        title: "Error",
        message: "Failed to delete category",
        type: "error",
      });
    } finally {
      setBtnLoading(false);
    }
  }

  useShallowEffect(() => {
    if (dataEdit.name.length > 0) {
      setBtnDisable(false);
    }
  }, [dataEdit.id]);

  useShallowEffect(() => {
    if (dataTambah.length > 0) {
      setBtnDisable(false);
    }
  }, [dataTambah]);

  return (
    <>
      {/* Modal Edit */}
      <Modal
        opened={opened}
        onClose={close}
        title={"Edit"}
        centered
        overlayProps={{ backgroundOpacity: 0.55, blur: 3 }}
      >
        <Stack gap="ld">
          <Input.Wrapper label="Edit Kategori">
            <Input
              value={dataEdit.name}
              onChange={(e) =>
                onValidation({
                  kat: "name",
                  value: e.target.value,
                  aksi: "edit",
                })
              }
            />
          </Input.Wrapper>
          <Group justify="center" grow>
            <Button variant="light" onClick={close}>
              Batal
            </Button>
            <Button
              variant="filled"
              onClick={handleEdit}
              disabled={btnDisable}
              loading={btnLoading}
            >
              Simpan
            </Button>
          </Group>
        </Stack>
      </Modal>

      {/* Modal Tambah */}
      <Modal
        opened={openedTambah}
        onClose={closeTambah}
        title={"Tambah"}
        centered
        overlayProps={{ backgroundOpacity: 0.55, blur: 3 }}
      >
        <Stack gap="ld">
          <Input.Wrapper label="Tambah Kategori">
            <Input
              value={dataTambah}
              onChange={(e) =>
                onValidation({
                  kat: "name",
                  value: e.target.value,
                  aksi: "tambah",
                })
              }
            />
          </Input.Wrapper>
          <Group justify="center" grow>
            <Button variant="light" onClick={closeTambah}>
              Batal
            </Button>
            <Button
              variant="filled"
              onClick={handleCreate}
              disabled={btnDisable}
              loading={btnLoading}
            >
              Simpan
            </Button>
          </Group>
        </Stack>
      </Modal>

      {/* Modal Delete */}
      <Modal
        opened={openedDelete}
        onClose={closeDelete}
        title={"Delete"}
        overlayProps={{ backgroundOpacity: 0.55, blur: 3 }}
      >
        <Stack gap="md">
          <Text size="md" color="gray.6">
            Apakah anda yakin ingin menghapus kategori ini?
          </Text>
          <Group justify="center" grow>
            <Button variant="light" onClick={closeDelete}>
              Batal
            </Button>
            <Button
              variant="filled"
              color="red"
              onClick={handleDelete}
              loading={btnLoading}
            >
              Hapus
            </Button>
          </Group>
        </Stack>
      </Modal>

      <Stack gap={"md"}>
        <Flex align="center" justify="space-between">
          <Title order={4} c="gray.2">
            Kategori Pengaduan
          </Title>
          {permissions.includes("setting.kategori_pengaduan.tambah") && (
            <Tooltip label="Tambah Kategori Pengaduan">
              <Button
                variant="light"
                leftSection={<IconPlus size={20} />}
                onClick={openTambah}
              >
                Tambah
              </Button>
            </Tooltip>
          )}
        </Flex>
        <Divider my={0} />
        <Stack gap={"md"}>
          <Table highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Kategori</Table.Th>
                <Table.Th>Aksi</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {list?.map((v: any) => (
                <Table.Tr key={v.id}>
                  <Table.Td>{v.name}</Table.Td>
                  <Table.Td>
                    <Group>
                      <Tooltip
                        label={
                          permissions.includes(
                            "setting.kategori_pengaduan.edit",
                          )
                            ? "Edit Kategori"
                            : "Edit Kategori - Anda tidak memiliki akses"
                        }
                      >
                        <ActionIcon
                          variant="light"
                          size="sm"
                          style={{ boxShadow: "0 0 8px rgba(0,255,200,0.2)" }}
                          onClick={() => chooseEdit({ data: v })}
                          disabled={
                            !permissions.includes(
                              "setting.kategori_pengaduan.edit",
                            ) || v.id == "lainnya"
                          }
                        >
                          <IconEdit size={20} />
                        </ActionIcon>
                      </Tooltip>
                      <Tooltip
                        label={
                          permissions.includes(
                            "setting.kategori_pengaduan.delete",
                          )
                            ? "Hapus Kategori"
                            : "Hapus Kategori - Anda tidak memiliki akses"
                        }
                      >
                        <ActionIcon
                          variant="light"
                          size="sm"
                          color="red"
                          style={{ boxShadow: "0 0 8px rgba(0,255,200,0.2)" }}
                          onClick={() => {
                            setDataDelete(v.id);
                            openDelete();
                          }}
                          disabled={
                            !permissions.includes(
                              "setting.kategori_pengaduan.delete",
                            ) || v.id == "lainnya"
                          }
                        >
                          <IconTrash size={20} />
                        </ActionIcon>
                      </Tooltip>
                    </Group>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Stack>
      </Stack>
    </>
  );
}
