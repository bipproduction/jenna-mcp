import apiFetch from "@/lib/apiFetch";
import {
  ActionIcon,
  Button,
  Card,
  Container,
  Divider,
  Flex,
  Group,
  Stack,
  Text,
  TextInput,
  Title,
  Tooltip,
  LoadingOverlay,
  Badge,
} from "@mantine/core";
import { useShallowEffect } from "@mantine/hooks";
import { showNotification } from "@mantine/notifications";
import {
  IconKey,
  IconTrash,
  IconPlus,
  IconRefresh,
  IconShieldLock,
} from "@tabler/icons-react";
import { useState } from "react";
import useSwr from "swr";
import { proxy, subscribe } from "valtio";

const state = proxy({ reload: "" });
function reloadState() {
  state.reload = Math.random().toString();
}

export default function CredentialPage() {
  return (
    <Container size="md" w="100%">
      <Stack gap="xl" mt="xl">
        <CredentialCreate />
        <CredentialList />
      </Stack>
    </Container>
  );
}

function CredentialCreate() {
  const [name, setName] = useState("");
  const [apikey, setApikey] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    if (!name || !apikey) {
      showNotification({
        color: "red",
        title: "Missing Information",
        message: "Please fill in all required fields before saving.",
      });
      return;
    }
    setLoading(true);
    try {
      const { data } = await apiFetch.api.credential.create.post({
        name,
        value: apikey,
      });
      setName("");
      setApikey("");
      showNotification({
        color: "teal",
        title: "Credential Saved",
        message: data?.message || "Your credential has been successfully added.",
      });
      reloadState();
    } catch {
      showNotification({
        color: "red",
        title: "Error",
        message: "Failed to create credential. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card
      radius="lg"
      p="xl"
      withBorder
      style={{
        background:
          "linear-gradient(145deg, rgba(25,25,25,0.95), rgba(45,45,45,0.85))",
        borderColor: "rgba(100,100,100,0.2)",
        boxShadow: "0 0 20px rgba(0,255,200,0.08)",
      }}
    >
      <LoadingOverlay visible={loading} />
      <Stack gap="md">
        <Flex align="center" justify="space-between">
          <Title order={3} c="gray.0">
            Create New Credential
          </Title>
          <Tooltip label="Reload saved credentials">
            <ActionIcon
              variant="light"
              size="lg"
              radius="md"
              onClick={reloadState}
              style={{ boxShadow: "0 0 8px rgba(0,255,200,0.2)" }}
            >
              <IconRefresh size={20} />
            </ActionIcon>
          </Tooltip>
        </Flex>
        <Divider my="sm" />
        <TextInput
          placeholder="Enter a friendly name for this credential"
          label="Credential Name"
          radius="md"
          value={name}
          onChange={(e) => setName(e.currentTarget.value)}
          styles={{
            input: {
              backgroundColor: "rgba(255,255,255,0.05)",
              borderColor: "rgba(255,255,255,0.1)",
            },
          }}
        />
        <TextInput
          placeholder="Paste your API key or token here"
          label="API Key"
          radius="md"
          value={apikey}
          onChange={(e) => setApikey(e.currentTarget.value)}
          leftSection={<IconKey size={18} />}
          styles={{
            input: {
              backgroundColor: "rgba(255,255,255,0.05)",
              borderColor: "rgba(255,255,255,0.1)",
            },
          }}
        />
        <Group justify="flex-end" mt="md">
          <Button
            leftSection={<IconPlus size={18} />}
            radius="md"
            size="md"
            variant="gradient"
            gradient={{ from: "teal", to: "cyan", deg: 45 }}
            onClick={handleSubmit}
            style={{
              boxShadow: "0 0 12px rgba(0,255,200,0.3)",
              transition: "all 0.2s ease",
            }}
          >
            Save Credential
          </Button>
        </Group>
      </Stack>
    </Card>
  );
}

function CredentialList() {
  const { data, mutate, isLoading } = useSwr("/", () =>
    apiFetch.api.credential.list.get()
  );

  useShallowEffect(() => {
    const unsubscribe = subscribe(state, () => mutate());
    return () => unsubscribe();
  }, []);

  async function handleRemove(id: string) {
    try {
      await apiFetch.api.credential.rm.delete({ id });
      showNotification({
        color: "teal",
        title: "Credential Deleted",
        message: "The credential was successfully removed.",
      });
      reloadState();
    } catch {
      showNotification({
        color: "red",
        title: "Error",
        message: "Failed to delete credential. Please try again.",
      });
    }
  }

  if (isLoading)
    return (
      <Card
        radius="lg"
        p="xl"
        withBorder
        style={{
          background:
            "linear-gradient(145deg, rgba(25,25,25,0.95), rgba(45,45,45,0.85))",
        }}
      >
        <Text size="sm" c="dimmed">
          Loading credentials...
        </Text>
      </Card>
    );

  const list = data?.data?.list || [];

  return (
    <Card
      radius="lg"
      p="xl"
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
          <Title order={3} c="gray.0">
            Saved Credentials
          </Title>
          <Badge
            size="lg"
            variant="light"
            radius="sm"
            color="teal"
            style={{ textTransform: "none" }}
          >
            {list.length} Active
          </Badge>
        </Flex>
        <Divider my="sm" />
        {list.length === 0 ? (
          <Flex justify="center" align="center" h={120}>
            <Stack gap={4} align="center">
              <IconShieldLock size={32} color="gray" />
              <Text c="dimmed" size="sm">
                No credentials have been added yet.
              </Text>
            </Stack>
          </Flex>
        ) : (
          list.map((v: any) => (
            <Card
              key={v.id}
              radius="md"
              p="md"
              withBorder
              style={{
                background:
                  "linear-gradient(135deg, rgba(35,35,35,0.9), rgba(55,55,55,0.9))",
                borderColor: "rgba(100,100,100,0.2)",
                transition: "transform 0.15s ease, box-shadow 0.15s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.boxShadow =
                  "0 0 10px rgba(0,255,200,0.2)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.boxShadow = "none")
              }
            >
              <Flex align="center" justify="space-between">
                <Stack gap={2}>
                  <Text fw={600} c="gray.0">
                    {v.name}
                  </Text>
                  <Text size="xs" c="dimmed">
                    ID: {v.id}
                  </Text>
                </Stack>
                <Tooltip label="Delete credential permanently">
                  <ActionIcon
                    variant="light"
                    color="red"
                    radius="md"
                    onClick={() => handleRemove(v.id)}
                  >
                    <IconTrash size={18} />
                  </ActionIcon>
                </Tooltip>
              </Flex>
            </Card>
          ))
        )}
      </Stack>
    </Card>
  );
}
