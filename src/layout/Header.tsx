import { AppBar, Box, Button, Link, Toolbar } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { ROUTES } from "@/routes/routeConfig";
import { APP_NAME } from "@/utils/constants";

export function Header() {
  return (
    <AppBar position="static" color="default" elevation={1}>
      <Toolbar className="flex flex-wrap gap-2 justify-between">
        <Link
          component={RouterLink}
          to={ROUTES.HOME}
          underline="hover"
          color="inherit"
          variant="h6"
          className="shrink-0"
        >
          {APP_NAME}
        </Link>
        <Box className="flex flex-wrap gap-1 items-center">
          <Button component={RouterLink} to={ROUTES.HOME} color="inherit">
            Home
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
