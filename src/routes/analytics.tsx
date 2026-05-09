import { createFileRoute } from "@tanstack/react-router";
import {
  Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { TrendingUp, TrendingDown, DollarSign, Users } from "lucide-react";
import { AdminLayout, PageHeader } from "@/components/admin/admin-layout";
import { revenueByMonth, trafficSources, weeklyVisitors } from "@/lib/dummy-data";

export const Route = createFileRoute("/analytics")({
  component: Analytics,
  head: () => ({ meta: [{ title: "Analytics — Nova Admin" }] }),
});

const chartColors = ["var(--color-chart-1)", "var(--color-chart-2)", "var(--color-chart-3)", "var(--color-chart-4)", "var(--color-chart-5)"];

function Analytics() {
  const totalRevenue = revenueByMonth.reduce((a, m) => a + m.revenue, 0);
  const totalOrders = revenueByMonth.reduce((a, m) => a + m.orders, 0);

  return (
    <AdminLayout>
      <PageHeader title="Analytics & reports" subtitle="A high-level look at your store's performance." />

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Revenue YTD", val: `$${(totalRevenue / 1000).toFixed(1)}k`, delta: "+18.6%", up: true, icon: DollarSign },
          { label: "Orders YTD", val: totalOrders.toLocaleString(), delta: "+12.4%", up: true, icon: TrendingUp },
          { label: "Avg. order value", val: `$${Math.round(totalRevenue / totalOrders)}`, delta: "+4.2%", up: true, icon: DollarSign },
          { label: "Bounce rate", val: "32.1%", delta: "-1.8%", up: false, icon: Users },
        ].map((s) => (
          <article key={s.label} className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <p className="mt-2 font-display text-2xl font-bold">{s.val}</p>
              </div>
              <div className="rounded-xl border border-border bg-background/60 p-2.5 text-primary">
                <s.icon className="h-5 w-5" />
              </div>
            </div>
            <p className={`mt-3 inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs font-semibold ${s.up ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive"}`}>
              {s.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />} {s.delta}
            </p>
          </article>
        ))}
      </section>

      <section className="mt-6 grid gap-4 lg:grid-cols-3">
        <article className="rounded-2xl border border-border bg-card p-5 shadow-card lg:col-span-2">
          <h3 className="mb-4 font-display text-lg font-semibold">Revenue vs orders</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueByMonth}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis yAxisId="l" stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                <YAxis yAxisId="r" orientation="right" stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line yAxisId="l" type="monotone" dataKey="revenue" stroke="var(--color-chart-1)" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line yAxisId="r" type="monotone" dataKey="orders" stroke="var(--color-chart-2)" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="rounded-2xl border border-border bg-card p-5 shadow-card">
          <h3 className="mb-4 font-display text-lg font-semibold">Traffic sources</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={trafficSources} dataKey="value" innerRadius={60} outerRadius={100} paddingAngle={3}>
                  {trafficSources.map((_, i) => <Cell key={i} fill={chartColors[i % chartColors.length]} stroke="var(--color-card)" strokeWidth={2} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </article>
      </section>

      <section className="mt-6 grid gap-4 lg:grid-cols-2">
        <article className="rounded-2xl border border-border bg-card p-5 shadow-card">
          <h3 className="mb-4 font-display text-lg font-semibold">Weekly visitors & signups</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyVisitors}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="day" stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 12 }} cursor={{ fill: "var(--color-muted)" }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="visitors" fill="var(--color-chart-1)" radius={[6, 6, 0, 0]} />
                <Bar dataKey="signups" fill="var(--color-chart-2)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="rounded-2xl border border-border bg-card p-5 shadow-card">
          <h3 className="mb-4 font-display text-lg font-semibold">Top categories</h3>
          <ul className="space-y-4">
            {[
              { name: "Audio", val: 86, count: 124 },
              { name: "Wearables", val: 72, count: 98 },
              { name: "Computing", val: 64, count: 81 },
              { name: "Home", val: 48, count: 62 },
              { name: "Studio", val: 31, count: 39 },
            ].map((c, i) => (
              <li key={c.name}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-medium">{c.name}</span>
                  <span className="text-muted-foreground">{c.count} orders</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full transition-all" style={{ width: `${c.val}%`, background: chartColors[i] }} />
                </div>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </AdminLayout>
  );
}
