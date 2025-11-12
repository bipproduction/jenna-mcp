import "@mantine/core/styles.css";
import "@mantine/dates/styles.css";
import { Notifications } from "@mantine/notifications";
import "@mantine/notifications/styles.css";

import { MantineProvider } from "@mantine/core";
import AppRoutes from "./AppRoutes";

export function App() {
  return (
    <MantineProvider defaultColorScheme="dark">
      <Notifications />
      <AppRoutes />
    </MantineProvider>
  );
}
