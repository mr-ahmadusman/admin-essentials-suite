import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Edit2, Mail, Plus, Search, Trash2, UserPlus } from "lucide-react";
import { AdminLayout, PageHeader } from "@/components/admin/admin-layout";
import { StatusBadge } from "@/components/admin/status-badge";
import { useAdmin } from "@/context/admin-context";
import type { User } from "@/lib/dummy-data";
import { toast } from "sonner";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export const Route = createFileRoute("/users")({
  component: UsersPage,
  head: () => ({ meta: [{ title: "Users — Nova Admin" }] }),
});

function UsersPage() {
  const { users, setUsers } = useAdmin();
  const [q, setQ] = useState("");
  const [role, setRole] = useState<"all" | User["role"]>("all");
  const [editing, setEditing] = useState<User | null>(null);
  const [deleting, setDeleting] = useState<User | null>(null);
  const [open, setOpen] = useState(false);

  const filtered = useMemo(
    () => users.filter((u) => {
      const matchQ = u.name.toLowerCase().includes(q.toLowerCase()) || u.email.toLowerCase().includes(q.toLowerCase());
      const matchR = role === "all" || u.role === role;
      return matchQ && matchR;
    }),
    [users, q, role],
  );

  const openAdd = () => {
    setEditing({
      id: `U-${String(users.length + 1).padStart(2, "0")}`,
      name: "", email: "", role: "Customer", status: "active",
      joined: new Date().toISOString().slice(0, 10),
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=new${Date.now()}&backgroundColor=10b981`,
    });
    setOpen(true);
  };

  const save = () => {
    if (!editing) return;
    if (!editing.name.trim() || !/^\S+@\S+\.\S+$/.test(editing.email)) {
      toast.error("Provide a valid name and email"); return;
    }
    setUsers((prev) => {
      if (prev.some((u) => u.id === editing.id)) {
        toast.success("User updated");
        return prev.map((u) => (u.id === editing.id ? editing : u));
      }
      toast.success("User added");
      return [editing, ...prev];
    });
    setOpen(false);
  };

  const confirmDelete = () => {
    if (!deleting) return;
    setUsers((prev) => prev.filter((u) => u.id !== deleting.id));
    toast.success(`Removed ${deleting.name}`);
    setDeleting(null);
  };

  return (
    <AdminLayout>
      <PageHeader
        title="Customers & users"
        subtitle="Manage workspace members and customer accounts."
        actions={
          <button onClick={openAdd} className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-3.5 py-2 text-sm font-semibold text-white shadow-elegant hover:opacity-95">
            <UserPlus className="h-4 w-4" /> Add user
          </button>
        }
      />

      <section className="mb-5 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total users", val: users.length },
          { label: "Active", val: users.filter((u) => u.status === "active").length },
          { label: "Admins & managers", val: users.filter((u) => u.role !== "Customer").length },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-4 shadow-card">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="mt-1 font-display text-2xl font-bold">{s.val}</p>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-border bg-card shadow-card">
        <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search users…"
              className="w-full rounded-xl border border-input bg-background py-2 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring/30" />
          </div>
          <select value={role} onChange={(e) => setRole(e.target.value as typeof role)}
            className="rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring/30">
            <option value="all">All roles</option>
            <option value="Admin">Admin</option>
            <option value="Manager">Manager</option>
            <option value="Customer">Customer</option>
          </select>
        </div>

        <div className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.length === 0 && (
            <div className="col-span-full py-12 text-center text-muted-foreground">No users found.</div>
          )}
          {filtered.map((u) => (
            <article key={u.id} className="group rounded-2xl border border-border bg-background/40 p-4 transition hover:-translate-y-0.5 hover:shadow-elegant">
              <div className="flex items-start gap-3">
                <img src={u.avatar} alt="" className="h-12 w-12 rounded-xl border border-border bg-muted" />
                <div className="flex-1 min-w-0">
                  <p className="truncate font-semibold">{u.name}</p>
                  <p className="flex items-center gap-1 truncate text-xs text-muted-foreground">
                    <Mail className="h-3 w-3" /> {u.email}
                  </p>
                </div>
                <StatusBadge status={u.status} />
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg bg-muted/60 px-2.5 py-1.5">
                  <dt className="text-muted-foreground">Role</dt>
                  <dd className="font-medium">{u.role}</dd>
                </div>
                <div className="rounded-lg bg-muted/60 px-2.5 py-1.5">
                  <dt className="text-muted-foreground">Joined</dt>
                  <dd className="font-medium">{u.joined}</dd>
                </div>
              </dl>
              <div className="mt-3 flex gap-2">
                <button onClick={() => { setEditing({ ...u }); setOpen(true); }} className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted">
                  <Edit2 className="h-3.5 w-3.5" /> Edit
                </button>
                <button onClick={() => setDeleting(u)} className="rounded-lg border border-border p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive" aria-label="Delete">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing && users.some((u) => u.id === editing.id) ? "Edit user" : "Add user"}</DialogTitle>
            <DialogDescription>Update the user details and assign a role.</DialogDescription>
          </DialogHeader>
          {editing && (
            <div className="grid gap-3 py-2">
              <label className="text-sm">
                <span className="mb-1.5 block font-medium">Name</span>
                <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  className="w-full rounded-xl border border-input bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring/30" />
              </label>
              <label className="text-sm">
                <span className="mb-1.5 block font-medium">Email</span>
                <input type="email" value={editing.email} onChange={(e) => setEditing({ ...editing, email: e.target.value })}
                  className="w-full rounded-xl border border-input bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring/30" />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="text-sm">
                  <span className="mb-1.5 block font-medium">Role</span>
                  <select value={editing.role} onChange={(e) => setEditing({ ...editing, role: e.target.value as User["role"] })}
                    className="w-full rounded-xl border border-input bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring/30">
                    <option>Admin</option><option>Manager</option><option>Customer</option>
                  </select>
                </label>
                <label className="text-sm">
                  <span className="mb-1.5 block font-medium">Status</span>
                  <select value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value as User["status"] })}
                    className="w-full rounded-xl border border-input bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring/30">
                    <option value="active">Active</option><option value="inactive">Inactive</option>
                  </select>
                </label>
              </div>
            </div>
          )}
          <DialogFooter>
            <button onClick={() => setOpen(false)} className="rounded-xl border border-border px-4 py-2 text-sm hover:bg-muted">Cancel</button>
            <button onClick={save} className="rounded-xl bg-gradient-primary px-4 py-2 text-sm font-semibold text-white shadow-elegant hover:opacity-95">
              <Plus className="mr-1 inline h-4 w-4" /> Save
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deleting} onOpenChange={(v) => !v && setDeleting(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove this user?</AlertDialogTitle>
            <AlertDialogDescription>{deleting?.name} will lose access to the workspace.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Remove</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AdminLayout>
  );
}
