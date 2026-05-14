import { CssBaseline, ThemeProvider } from "@mui/material";
import AppRoutes from "@/routes/AppRoutes";
import { appTheme } from "@/theme";
import ErrorBoundary from "./components/ErrorBoundary";

function App() {
  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline />
      <ErrorBoundary>
        <AppRoutes />
      </ErrorBoundary>
    </ThemeProvider>
  );
}

export default App;
