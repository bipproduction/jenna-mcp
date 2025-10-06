
import '@mantine/core/styles.css';

import { MantineProvider } from '@mantine/core';
import AppRoutes from './AppRoutes';

export function App() {
  return <MantineProvider>
    <AppRoutes />
  </MantineProvider>;
}

