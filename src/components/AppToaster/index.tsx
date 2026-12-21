import { CircleAlert, Info } from "lucide-react";
import { Slide, ToastContainer, type IconProps } from "react-toastify";
import Mark from "@/components/Mark";

// The icon sits in the toast's margin column, like the tick box on a task row.
function toastIcon({ type }: IconProps) {
  if (type === "success") return <Mark checked />;
  if (type === "error") return <CircleAlert size={20} strokeWidth={1.5} />;
  return <Info size={20} strokeWidth={1.5} />;
}

// Styles are in index.css.
export default function AppToaster() {
  return (
    <ToastContainer
      position="top-right"
      autoClose={3000}
      transition={Slide}
      icon={toastIcon}
    />
  );
}
