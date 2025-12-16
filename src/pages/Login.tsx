import clientRoutes from "@/clientRoutes";
import {
  Button,
  Container,
  Group,
  PasswordInput,
  Stack,
  Text,
  TextInput,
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
    <Container>
      <Stack>
        <Text>Login</Text>
        <TextInput
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <PasswordInput
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Group justify="right">
          <Button onClick={handleSubmit} disabled={loading}>
            Login
          </Button>
        </Group>
      </Stack>
    </Container>
  );
}
