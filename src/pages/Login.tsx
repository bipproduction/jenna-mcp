import clientRoutes from "@/clientRoutes";
import {
  Button,
  Center,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput
} from "@mantine/core";
import { useState } from "react";
import apiFetch from "../lib/apiFetch";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  function navigateToRoute(akses: string) {
    switch (akses) {
      case "dashboard":
        window.location.href = clientRoutes["/scr/dashboard/dashboard-home"];
        break;
      case "pengaduan":
        window.location.href = clientRoutes["/scr/dashboard/pengaduan/list"];
        break;
      case "warga":
        window.location.href = clientRoutes["/scr/dashboard/warga/list-warga"];
        break;
      case "credential":
        window.location.href =
          clientRoutes["/scr/dashboard/credential/credential"];
        break;
      case "setting":
        window.location.href =
          clientRoutes["/scr/dashboard/setting/detail-setting"];
        break;
      case "api_key":
        window.location.href = clientRoutes["/scr/dashboard/apikey/apikey"];
        break;
      case "pelayanan":
        window.location.href =
          clientRoutes["/scr/dashboard/pelayanan-surat/list-pelayanan"];
        break;
      default:
        window.location.href = clientRoutes["/scr/dashboard"];
        break;
    }
  }

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await apiFetch.auth.login.post({
        email,
        password,
      });

      if (response.data?.token) {
        localStorage.setItem("token", response.data.token);
        navigateToRoute(response.data.akses || "dashboard");
        return;
      }

      if (response.error) {
        alert(JSON.stringify(response.error));
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Center
      h="100vh"
      style={{
        background:
          "radial-gradient(circle at top, #1f2d2b 0%, #0b0f0e 60%)",
      }}
    >
      <Paper
        radius="lg"
        p="xl"
        w={420}
        style={{
          background: "rgba(20, 20, 20, 0.75)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
        }}
      >
        <Stack>
          <Text
            size="xl"
            fw={700}
            ta="center"
            c="white"
          >
            Welcome Back
          </Text>

          <Text
            size="sm"
            ta="center"
            c="dimmed"
          >
            Sign in to continue to your dashboard
          </Text>

          <TextInput
            label="Email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <PasswordInput
            label="Password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            fullWidth
            mt="md"
            radius="md"
            size="md"
            variant="gradient"
            gradient={{ from: "teal", to: "cyan", deg: 45 }}
            style={{
              transition: "all 0.2s ease",
            }}
            onClick={handleSubmit}
            disabled={loading}
          >
            Login
          </Button>
        </Stack>
      </Paper>
    </Center>
  );
}
