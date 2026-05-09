import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Calendar, CheckCircle2, Clock, XCircle } from "lucide-react";
import { AdminLayout, PageHeader } from "@/components/admin/admin-layout";
import { StatusBadge } from "@/components/admin/status-badge";
import { useAdmin } from "@/context/admin-context";
import type { Order } from "@/lib/dummy-data";
import { toast } from "sonner";

export const Route = createFileRoute("/orders")({
  component: OrdersPage,
  head: () => ({ meta: [{ title: "Orders — Nova Admin" }] }),
});

const tabs = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "confirmed", label: "Confirmed" },
  { key: "cancelled", label: "Cancelled" },
] as const;

function OrdersPage() {
  const { orders, setOrders } = useAdmin();
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("all");
  const [date, setDate] = useState("");

  const filtered = useMemo(
    () => orders.filter((o) =>
      (tab === "all" || o.status === tab) && (!date || o.date === date),
    ),
    [orders, tab, date],
  );

  const stats = {
    pending: orders.filter((o) => o.status === "pending").length,
    confirmed: orders.filter((o) => o.status === "confirmed").length,
    cancelled: orders.filter((o) => o.status === "cancelled").length,
  };

  const updateStatus = (id: string, status: Order["status"]) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    toast.success(`Order ${id} marked ${status}`);
  };

  return (
    <AdminLayout>
      <PageHeader title="Orders" subtitle="Track, manage and update customer orders." />

      <section className="mb-5 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-4 shadow-card">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-warning/15 p-2.5 text-warning"><Clock className="h-5 w-5" /></div>
            <div>
              <p className="text-sm text-muted-foreground">Pending</p>
              <p className="font-display text-2xl font-bold">{stats.pending}</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4 shadow-card">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-success/15 p-2.5 text-success"><CheckCircle2 className="h-5 w-5" /></div>
            <div>
              <p className="text-sm text-muted-foreground">Confirmed</p>
              <p className="font-display text-2xl font-bold">{stats.confirmed}</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4 shadow-card">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-destructive/15 p-2.5 text-destructive"><XCircle className="h-5 w-5" /></div>
            <div>
              <p className="text-sm text-muted-foreground">Cancelled</p>
              <p className="font-display text-2xl font-bold">{stats.cancelled}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card p-4 shadow-card">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-xl border border-border bg-background p-1">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${tab === t.key ? "bg-gradient-primary text-white shadow-elegant" : "text-muted-foreground hover:text-foreground"}`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="relative">
            <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
              className="rounded-xl border border-input bg-background py-2 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring/30" />
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {filtered.length === 0 && (
            <div className="col-span-full py-12 text-center text-muted-foreground">No orders for this filter.</div>
          )}
          {filtered.map((o) => (
            <article key={o.id} className="rounded-2xl border border-border bg-background/40 p-4 transition hover:-translate-y-0.5 hover:shadow-elegant">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-display text-base font-semibold">{o.id}</p>
                  <p className="text-sm text-muted-foreground">{o.customer}</p>
                </div>
                <StatusBadge status={o.status} />
              </div>
              <dl className="mt-3 grid grid-cols-3 gap-2 text-xs">
                <div className="rounded-lg bg-muted/60 px-2.5 py-1.5">
                  <dt className="text-muted-foreground">Total</dt>
                  <dd className="font-semibold">${o.total}</dd>
                </div>
                <div className="rounded-lg bg-muted/60 px-2.5 py-1.5">
                  <dt className="text-muted-foreground">Items</dt>
                  <dd className="font-semibold">{o.items}</dd>
                </div>
                <div className="rounded-lg bg-muted/60 px-2.5 py-1.5">
                  <dt className="text-muted-foreground">Date</dt>
                  <dd className="font-semibold">{o.date.slice(5)}</dd>
                </div>
              </dl>
              <div className="mt-3 flex gap-2">
                <button onClick={() => updateStatus(o.id, "confirmed")}
                  className="flex-1 rounded-lg bg-success/15 px-3 py-1.5 text-xs font-medium text-success hover:bg-success/25">Confirm</button>
                <button onClick={() => updateStatus(o.id, "pending")}
                  className="flex-1 rounded-lg bg-warning/20 px-3 py-1.5 text-xs font-medium text-warning hover:bg-warning/30">Pending</button>
                <button onClick={() => updateStatus(o.id, "cancelled")}
                  className="flex-1 rounded-lg bg-destructive/15 px-3 py-1.5 text-xs font-medium text-destructive hover:bg-destructive/25">Cancel</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-border bg-card p-5 shadow-card">
        <h3 className="mb-4 font-display text-lg font-semibold">Order timeline</h3>
        <ol className="relative ml-3 space-y-5 border-l border-border pl-6">
          {orders.slice(0, 5).map((o, i) => (
            <li key={o.id} className="relative">
              <span className="absolute -left-[33px] flex h-5 w-5 items-center justify-center rounded-full bg-gradient-primary text-[10px] font-bold text-white shadow-elegant">{i + 1}</span>
              <p className="text-sm font-medium">{o.id} · {o.customer}</p>
              <p className="text-xs text-muted-foreground">{o.date} — ${o.total} · <span className="capitalize">{o.status}</span></p>
            </li>
          ))}
        </ol>
      </section>
    </AdminLayout>
  );
}
