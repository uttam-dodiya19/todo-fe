import { Box, Container } from "@mui/material";
import { Outlet } from "react-router-dom";
import { Footer } from "@/layout/Footer";
import { Header } from "@/layout/Header";

export function MainLayout() {
  return (
    <Box className="min-h-dvh flex flex-col">
      <Header />
      <Container maxWidth="lg" className="flex-1 py-6">
        <Outlet />
      </Container>
      <Footer />
    </Box>
  );
}
