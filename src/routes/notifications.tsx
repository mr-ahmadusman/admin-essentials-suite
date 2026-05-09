import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AlertTriangle, Bell, CheckCircle2, Info, ShoppingBag, Trash2 } from "lucide-react";
import { AdminLayout, PageHeader } from "@/components/admin/admin-layout";
import { notifications as initial } from "@/lib/dummy-data";
import { toast } from "sonner";

export const Route = createFileRoute("/notifications")({
  component: NotificationsPage,
  head: () => ({ meta: [{ title: "Notifications — Nova Admin" }] }),
});

const iconFor = (type: string) => {
  switch (type) {
    case "warning": return { icon: AlertTriangle, cls: "bg-warning/20 text-warning" };
    case "success": return { icon: CheckCircle2, cls: "bg-success/15 text-success" };
    case "order": return { icon: ShoppingBag, cls: "bg-primary/15 text-primary" };
    default: return { icon: Info, cls: "bg-accent/15 text-accent" };
  }
};

function NotificationsPage() {
  const [items, setItems] = useState(initial);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const filtered = filter === "all" ? items : items.filter((n) => !n.read);

  return (
    <AdminLayout>
      <PageHeader
        title="Notifications"
        subtitle={`${items.filter((n) => !n.read).length} unread alerts`}
        actions={
          <>
            <button onClick={() => { setItems((p) => p.map((n) => ({ ...n, read: true }))); toast.success("All marked as read"); }}
              className="rounded-xl border border-border bg-card px-3.5 py-2 text-sm font-medium hover:bg-muted">
              Mark all as read
            </button>
            <button onClick={() => { setItems([]); toast.success("Notifications cleared"); }}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 text-sm font-medium text-destructive hover:bg-destructive/10">
              <Trash2 className="h-4 w-4" /> Clear all
            </button>
          </>
        }
      />

      <div className="mb-4 inline-flex rounded-xl border border-border bg-card p-1">
        {(["all", "unread"] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`rounded-lg px-4 py-1.5 text-sm font-medium capitalize transition ${filter === f ? "bg-gradient-primary text-white shadow-elegant" : "text-muted-foreground hover:text-foreground"}`}>
            {f}
          </button>
        ))}
      </div>

      <section className="space-y-3">
        {filtered.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border p-12 text-center">
            <Bell className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
            <p className="font-display text-lg font-semibold">You're all caught up</p>
            <p className="text-sm text-muted-foreground">No notifications to show right now.</p>
          </div>
        )}
        {filtered.map((n) => {
          const { icon: Icon, cls } = iconFor(n.type);
          return (
            <article key={n.id} className={`flex items-start gap-4 rounded-2xl border border-border p-4 shadow-card transition hover:-translate-y-0.5 hover:shadow-elegant ${n.read ? "bg-card" : "bg-card ring-1 ring-primary/30"}`}>
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${cls}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-semibold">{n.title}</p>
                  <span className="shrink-0 text-xs text-muted-foreground">{n.time}</span>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">{n.body}</p>
                <div className="mt-2 flex gap-2">
                  {!n.read && (
                    <button onClick={() => setItems((p) => p.map((x) => x.id === n.id ? { ...x, read: true } : x))}
                      className="rounded-lg bg-muted px-2.5 py-1 text-xs font-medium hover:bg-accent hover:text-accent-foreground">
                      Mark as read
                    </button>
                  )}
                  <button onClick={() => { setItems((p) => p.filter((x) => x.id !== n.id)); toast.success("Notification removed"); }}
                    className="rounded-lg px-2.5 py-1 text-xs font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
                    Dismiss
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </AdminLayout>
  );
}
