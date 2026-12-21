import { Button } from "@mui/material";
import { LogOut } from "lucide-react";
import { Link } from "react-router-dom";
import Mark from "@/components/Mark";
import { useAuth } from "@/hooks/useAuth";
import { ROUTES } from "@/utils/constants";

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="border-b border-rule bg-white">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to={ROUTES.TODOS} className="flex items-center gap-2 font-semibold">
          <Mark checked />
          TaskFlow
        </Link>
        <div className="flex min-w-0 items-center gap-2">
          <span className="truncate text-sm text-muted">{user?.name}</span>
          <Button
            color="inherit"
            onClick={logout}
            startIcon={<LogOut size={16} strokeWidth={1.5} />}
            className="shrink-0"
          >
            Log out
          </Button>
        </div>
      </div>
    </header>
  );
}
