import { CssBaseline, ThemeProvider } from "@mui/material";
import AppRoutes from "@/routes/AppRoutes";
import { appTheme } from "@/theme";

function App() {
  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline />
      <AppRoutes />
    </ThemeProvider>
  );
}

export default App;
