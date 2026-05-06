import { Box, Typography } from "@mui/material";
import { formatDate } from "@/utils/formatDate";

export function HomePage() {
  return (
    <Box className="flex flex-col gap-4">
      <Typography variant="h4" component="h1">
        Welcome
      </Typography>
      <Typography color="text.secondary">
        Frontend scaffold: React, Vite, TypeScript, MUI, Tailwind, and axios.
        Today is {formatDate(new Date())}.
      </Typography>
    </Box>
  );
}
