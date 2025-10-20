import clientRoutes from "@/clientRoutes";
import { Button, Container, SimpleGrid, Stack, Text } from "@mantine/core";
import { useNavigate } from "react-router-dom";

export default function DarmasabaPage() {
  const navigate = useNavigate();
  return (
    <Container size={"md"} w={"100%"}>
      <Stack>
        <Text>Form Darmasaba</Text>
        <SimpleGrid
          cols={{
            base: 1,
            sm: 2,
            md: 3,
          }}
        >
          <Button
            variant="outline"
            onClick={() => navigate(clientRoutes["/darmasaba/kartu-keluarga"])}
          >
            Form KK
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              navigate(clientRoutes["/darmasaba/kartu-tanda-penduduk"])
            }
          >
            Form KTP
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate(clientRoutes["/darmasaba/laporan-sampah"])}
          >
            Form Laporan Sampah
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              navigate(
                clientRoutes["/darmasaba/surat-keterangan-domisili-organisasi"],
              )
            }
          >
            Form SKDO
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              navigate(clientRoutes["/darmasaba/surat-keterangan-penghasilan"])
            }
          >
            Form SKP
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              navigate(clientRoutes["/darmasaba/surat-keterangan-tidak-mampu"])
            }
          >
            Form SKTM
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              navigate(
                clientRoutes["/darmasaba/surat-keterangan-kelakuan-baik"],
              )
            }
          >
            Form SKK
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              navigate(clientRoutes["/darmasaba/surat-keterangan-usaha"])
            }
          >
            Form SKU
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              navigate(clientRoutes["/darmasaba/surat-keterangan-tempat-usaha"])
            }
          >
            Form SKTU
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              navigate(clientRoutes["/darmasaba/surat-keterangan-belum-kawin"])
            }
          >
            Form Belum Kawin
          </Button>
        </SimpleGrid>
      </Stack>
    </Container>
  );
}
