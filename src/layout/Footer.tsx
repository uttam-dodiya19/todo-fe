import { Box, Container, Typography } from "@mui/material";
import { APP_NAME } from "@/utils/constants";

export function Footer() {
  return (
    <Box
      component="footer"
      className="mt-auto border-t border-gray-200 py-4 bg-gray-50"
    >
      <Container maxWidth="lg">
        <Typography variant="body2" color="text.secondary" align="center">
          {APP_NAME}
        </Typography>
      </Container>
    </Box>
  );
}
