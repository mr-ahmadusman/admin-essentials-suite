import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from "recharts";
import {
  DollarSign, ShoppingCart, Star, Users, ArrowUpRight, Plus,
  Download, MessageSquare, Package, Bell,
} from "lucide-react";
import { AdminLayout, PageHeader } from "@/components/admin/admin-layout";
import { StatCard } from "@/components/admin/stat-card";
import { StatusBadge } from "@/components/admin/status-badge";
import { recentActivity, revenueByMonth, weeklyVisitors } from "@/lib/dummy-data";
import { useAdmin } from "@/context/admin-context";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
  head: () => ({ meta: [{ title: "Dashboard — Nova Admin" }] }),
});

function Dashboard() {
  const { orders, products, users } = useAdmin();
  const revenue = orders.reduce((a, o) => a + o.total, 0) + 56240;

  return (
    <AdminLayout>
      <PageHeader
        title="Welcome back, Alex 👋"
        subtitle="Here's what's happening with your store today."
        actions={
          <>
            <button className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 text-sm font-medium hover:bg-muted">
              <Download className="h-4 w-4" /> Export
            </button>
            <Link to="/products" className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-3.5 py-2 text-sm font-semibold text-white shadow-elegant hover:opacity-95">
              <Plus className="h-4 w-4" /> Add product
            </Link>
          </>
        }
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total revenue" value={revenue} prefix="$" delta={12.4} icon={DollarSign} accent="primary" />
        <StatCard label="Total users" value={users.length * 412} delta={8.1} icon={Users} accent="accent" />
        <StatCard label="Total orders" value={orders.length * 58} delta={-3.2} icon={ShoppingCart} accent="warning" />
        <StatCard label="Avg. rating" value={49} suffix="/50" delta={2.6} icon={Star} accent="success" />
      </section>

      <section className="mt-6 grid gap-4 lg:grid-cols-3">
        <article className="rounded-2xl border border-border bg-card p-5 shadow-card lg:col-span-2">
          <header className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold">Revenue overview</h3>
              <p className="text-sm text-muted-foreground">Monthly performance for 2025</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-md bg-success/15 px-2 py-0.5 text-xs font-semibold text-success">
              <ArrowUpRight className="h-3 w-3" /> 18.6%
            </span>
          </header>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueByMonth}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-popover)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 12,
                    color: "var(--color-popover-foreground)",
                  }}
                />
                <Area type="monotone" dataKey="revenue" stroke="var(--color-primary)" strokeWidth={2.5} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="rounded-2xl border border-border bg-card p-5 shadow-card">
          <header className="mb-4">
            <h3 className="font-display text-lg font-semibold">Weekly visitors</h3>
            <p className="text-sm text-muted-foreground">Last 7 days</p>
          </header>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyVisitors}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="day" stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-popover)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 12,
                  }}
                  cursor={{ fill: "var(--color-muted)" }}
                />
                <Bar dataKey="visitors" fill="var(--color-accent)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
      </section>

      <section className="mt-6 grid gap-4 lg:grid-cols-3">
        <article className="rounded-2xl border border-border bg-card p-5 shadow-card lg:col-span-2">
          <header className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold">Recent orders</h3>
            <Link to="/orders" className="text-sm font-medium text-primary hover:underline">View all</Link>
          </header>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="pb-3 font-medium">Order</th>
                  <th className="pb-3 font-medium">Customer</th>
                  <th className="pb-3 font-medium">Total</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map((o) => (
                  <tr key={o.id} className="border-b border-border/60 last:border-0">
                    <td className="py-3 font-medium">{o.id}</td>
                    <td className="py-3">{o.customer}</td>
                    <td className="py-3 font-semibold">${o.total}</td>
                    <td className="py-3"><StatusBadge status={o.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className="rounded-2xl border border-border bg-card p-5 shadow-card">
          <h3 className="mb-4 font-display text-lg font-semibold">Goals</h3>
          <ul className="space-y-4">
            {[
              { label: "Monthly revenue", val: 78, color: "bg-primary" },
              { label: "New customers", val: 62, color: "bg-accent" },
              { label: "Retention rate", val: 91, color: "bg-success" },
              { label: "Support SLA", val: 47, color: "bg-warning" },
            ].map((g) => (
              <li key={g.label}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{g.label}</span>
                  <span className="font-semibold">{g.val}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div className={`h-full rounded-full ${g.color} transition-all`} style={{ width: `${g.val}%` }} />
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <Link to="/products" className="rounded-xl border border-border p-3 text-center text-sm font-medium hover:bg-muted">
              <Package className="mx-auto mb-1 h-4 w-4" /> {products.length} items
            </Link>
            <Link to="/notifications" className="rounded-xl border border-border p-3 text-center text-sm font-medium hover:bg-muted">
              <Bell className="mx-auto mb-1 h-4 w-4" /> Alerts
            </Link>
          </div>
        </article>
      </section>

      <section className="mt-6 rounded-2xl border border-border bg-card p-5 shadow-card">
        <h3 className="mb-4 font-display text-lg font-semibold">Recent activity</h3>
        <ul className="divide-y divide-border">
          {recentActivity.map((a) => (
            <li key={a.id} className="flex items-center gap-4 py-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                <MessageSquare className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <p className="text-sm">
                  <span className="font-semibold">{a.who}</span>{" "}
                  <span className="text-muted-foreground">{a.action}</span>{" "}
                  <span className="font-medium">{a.target}</span>
                </p>
                <p className="text-xs text-muted-foreground">{a.time}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </AdminLayout>
  );
}
