import type { ComponentProps, ReactNode } from "react";
import { Button } from "@mui/material";
import { PenLine } from "lucide-react";
import Mark from "@/components/Mark";

type AuthLayoutProps = {
  title: string;
  submitLabel: string;
  loading: boolean;
  onSubmit: ComponentProps<"form">["onSubmit"];
  footer: ReactNode;
  children: ReactNode;
};

// A picture of the list for signed-out visitors, not anyone's data.
const sample = [
  { title: "Renew passport before the trip", priority: "High", done: false },
  { title: "Review the search pull request", priority: "Medium", done: false },
  { title: "Book a dentist appointment", priority: "Low", done: false },
  { title: "Send the November invoice", priority: "High", done: true },
  { title: "Water the balcony plants", priority: "Low", done: true },
];

export default function AuthLayout({
  title,
  submitLabel,
  loading,
  onSubmit,
  footer,
  children,
}: AuthLayoutProps) {
  return (
    <main className="flex min-h-dvh flex-col lg:grid lg:grid-cols-2">
      {/* Phones get a short blue header; the list preview is for wider screens. */}
      <header className="bg-pen px-6 pt-8 pb-14 text-white sm:hidden">
        <p className="flex items-center gap-2 font-semibold">
          <Mark checked inverse />
          TaskFlow
        </p>
        <p className="mt-8 text-3xl font-medium tracking-tight text-balance">
          Write it down, then tick it off
        </p>
      </header>

      <div className="flex flex-col bg-white px-6 py-6 max-sm:-mt-6 max-sm:flex-1 max-sm:rounded-t-2xl sm:px-10">
        <p className="flex items-center gap-2 font-semibold max-sm:hidden">
          <Mark checked />
          TaskFlow
        </p>
        <form
          onSubmit={onSubmit}
          noValidate
          className="m-auto flex w-full max-w-sm flex-col gap-4 py-10 max-sm:mt-0 max-sm:py-2"
        >
          <h1 className="text-3xl font-medium tracking-tight">{title}</h1>
          {children}
          <Button type="submit" variant="contained" loading={loading}>
            {submitLabel}
          </Button>
          <p className="text-sm text-muted">{footer}</p>
        </form>
      </div>

      <div className="flex flex-1 items-center bg-pen px-12 py-10 text-white max-sm:hidden lg:py-12">
        <div className="mx-auto w-full max-w-md">
          <h2 className="text-4xl font-medium tracking-tight text-balance">
            Write it down, then tick it off
          </h2>
          <p className="mt-3 text-white/80">
            High priority tasks stay highlighted until they're done
          </p>
          <div aria-hidden="true" className="sheet mt-8 overflow-hidden text-ink">
            <div className="ruled">
              <div className="gutter items-center text-pen">
                <PenLine size={18} strokeWidth={1.5} />
              </div>
              <p className="flex-1 px-4 py-3 text-muted">Add a task</p>
            </div>
            {sample.map((task) => (
              <div key={task.title} className="ruled">
                <div className="gutter items-center">
                  <Mark checked={task.done} />
                </div>
                <div className="flex flex-1 items-center justify-between gap-3 px-4 py-3">
                  <p>
                    <span
                      className={
                        task.priority === "High" && !task.done ? "highlight" : ""
                      }
                    >
                      <span className="strike" data-done={task.done}>
                        {task.title}
                      </span>
                    </span>
                  </p>
                  <span className="text-sm text-muted">{task.priority}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
