import { useEffect, useState, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { AdminSidebar } from "./sidebar";
import { AdminTopbar } from "./topbar";
import { useAdmin } from "@/context/admin-context";
import { Toaster } from "@/components/ui/sonner";

export function AdminLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { isAuthed } = useAdmin();
  const navigate = useNavigate();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!isAuthed && localStorage.getItem("nova-auth") !== "1") {
      navigate({ to: "/" });
    }
  }, [isAuthed, navigate]);

  return (
    <div className="min-h-screen bg-background">
      <AdminSidebar open={open} onClose={() => setOpen(false)} />
      <div className="lg:pl-72">
        <AdminTopbar onMenu={() => setOpen(true)} />
        <main className="px-4 py-6 lg:px-8 lg:py-8 animate-fade-up">
          {children}
        </main>
      </div>
      <Toaster richColors position="top-right" />
    </div>
  );
}

export function PageHeader({
  title, subtitle, actions,
}: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}
