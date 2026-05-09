import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Edit2, Plus, Search, Trash2 } from "lucide-react";
import { AdminLayout, PageHeader } from "@/components/admin/admin-layout";
import { StatusBadge } from "@/components/admin/status-badge";
import { useAdmin } from "@/context/admin-context";
import type { Product } from "@/lib/dummy-data";
import { toast } from "sonner";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export const Route = createFileRoute("/products")({
  component: ProductsPage,
  head: () => ({ meta: [{ title: "Products — Nova Admin" }] }),
});

const empty: Product = {
  id: "", name: "", category: "Audio", price: 0, stock: 0, status: "active",
  image: "https://api.dicebear.com/7.x/shapes/svg?seed=new&backgroundColor=6366f1",
};

function ProductsPage() {
  const { products, setProducts } = useAdmin();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "draft" | "out">("all");
  const [page, setPage] = useState(1);
  const perPage = 5;

  const [editing, setEditing] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState<Product | null>(null);
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchQ = p.name.toLowerCase().includes(q.toLowerCase()) || p.category.toLowerCase().includes(q.toLowerCase());
      const matchF = filter === "all" || p.status === filter;
      return matchQ && matchF;
    });
  }, [products, q, filter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  const openAdd = () => { setEditing({ ...empty, id: `P-${1000 + products.length + 1}` }); setOpen(true); };
  const openEdit = (p: Product) => { setEditing({ ...p }); setOpen(true); };

  const save = () => {
    if (!editing) return;
    if (!editing.name.trim()) { toast.error("Product name is required"); return; }
    setProducts((prev) => {
      const exists = prev.some((p) => p.id === editing.id);
      if (exists) {
        toast.success("Product updated");
        return prev.map((p) => (p.id === editing.id ? editing : p));
      }
      toast.success("Product added");
      return [editing, ...prev];
    });
    setOpen(false);
  };

  const confirmDelete = () => {
    if (!deleting) return;
    setProducts((prev) => prev.filter((p) => p.id !== deleting.id));
    toast.success(`Deleted ${deleting.name}`);
    setDeleting(null);
  };

  return (
    <AdminLayout>
      <PageHeader
        title="Products"
        subtitle={`${products.length} items in your catalog`}
        actions={
          <button onClick={openAdd} className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-3.5 py-2 text-sm font-semibold text-white shadow-elegant hover:opacity-95">
            <Plus className="h-4 w-4" /> Add product
          </button>
        }
      />

      <section className="rounded-2xl border border-border bg-card shadow-card">
        <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => { setQ(e.target.value); setPage(1); }}
              placeholder="Search products…"
              className="w-full rounded-xl border border-input bg-background py-2 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring/30"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => { setFilter(e.target.value as typeof filter); setPage(1); }}
            className="rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring/30"
          >
            <option value="all">All status</option>
            <option value="active">Active</option>
            <option value="draft">Draft</option>
            <option value="out">Out of stock</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
                <th className="px-4 py-3 font-medium">Product</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Price</th>
                <th className="px-4 py-3 font-medium">Stock</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paged.length === 0 && (
                <tr><td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">No products match your filters.</td></tr>
              )}
              {paged.map((p) => (
                <tr key={p.id} className="border-b border-border/60 last:border-0 transition hover:bg-muted/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt={p.name} className="h-10 w-10 rounded-lg border border-border bg-muted" />
                      <div>
                        <p className="font-medium">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{p.category}</td>
                  <td className="px-4 py-3 font-semibold">${p.price}</td>
                  <td className="px-4 py-3">{p.stock}</td>
                  <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <button onClick={() => openEdit(p)} className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground" aria-label="Edit">
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button onClick={() => setDeleting(p)} className="rounded-lg p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive" aria-label="Delete">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border p-4 text-sm">
          <p className="text-muted-foreground">Showing {paged.length} of {filtered.length}</p>
          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`h-8 w-8 rounded-lg text-sm font-medium transition ${page === i + 1 ? "bg-gradient-primary text-white" : "hover:bg-muted"}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing && products.some((p) => p.id === editing.id) ? "Edit product" : "Add product"}</DialogTitle>
            <DialogDescription>Fill in the details and save to update your catalog.</DialogDescription>
          </DialogHeader>
          {editing && (
            <div className="grid gap-4 py-2">
              <div className="flex items-center gap-3">
                <img src={editing.image} alt="" className="h-14 w-14 rounded-xl border border-border" />
                <div className="text-xs text-muted-foreground">Auto-generated preview image</div>
              </div>
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium">Name</span>
                <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  className="w-full rounded-xl border border-input bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring/30" />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium">Category</span>
                  <select value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                    className="w-full rounded-xl border border-input bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring/30">
                    {["Audio", "Wearables", "Home", "Computing", "Studio"].map((c) => <option key={c}>{c}</option>)}
                  </select>
                </label>
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium">Status</span>
                  <select value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value as Product["status"] })}
                    className="w-full rounded-xl border border-input bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring/30">
                    <option value="active">Active</option>
                    <option value="draft">Draft</option>
                    <option value="out">Out of stock</option>
                  </select>
                </label>
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium">Price ($)</span>
                  <input type="number" value={editing.price} onChange={(e) => setEditing({ ...editing, price: +e.target.value })}
                    className="w-full rounded-xl border border-input bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring/30" />
                </label>
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium">Stock</span>
                  <input type="number" value={editing.stock} onChange={(e) => setEditing({ ...editing, stock: +e.target.value })}
                    className="w-full rounded-xl border border-input bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring/30" />
                </label>
              </div>
            </div>
          )}
          <DialogFooter>
            <button onClick={() => setOpen(false)} className="rounded-xl border border-border px-4 py-2 text-sm hover:bg-muted">Cancel</button>
            <button onClick={save} className="rounded-xl bg-gradient-primary px-4 py-2 text-sm font-semibold text-white shadow-elegant hover:opacity-95">Save</button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deleting} onOpenChange={(v) => !v && setDeleting(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this product?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently remove <span className="font-semibold">{deleting?.name}</span> from your catalog.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AdminLayout>
  );
}
