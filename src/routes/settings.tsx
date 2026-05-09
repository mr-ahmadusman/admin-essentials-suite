import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Camera, Lock, Moon, Sun, User } from "lucide-react";
import { AdminLayout, PageHeader } from "@/components/admin/admin-layout";
import { useAdmin } from "@/context/admin-context";
import {
  Tabs, TabsContent, TabsList, TabsTrigger,
} from "@/components/ui/tabs";
import { toast } from "sonner";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
  head: () => ({ meta: [{ title: "Settings — Nova Admin" }] }),
});

function SettingsPage() {
  const { theme, toggleTheme } = useAdmin();
  const [profile, setProfile] = useState({
    name: "Alex Morgan", email: "alex@nova.io",
    role: "Super Admin", bio: "Building delightful admin experiences.",
  });
  const [pwd, setPwd] = useState({ current: "", next: "", confirm: "" });
  const [prefs, setPrefs] = useState({
    emailUpdates: true, productNews: false, weeklyReport: true, twoFA: true,
  });

  const Toggle = ({ on, onChange, label }: { on: boolean; onChange: () => void; label: string }) => (
    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-border bg-background/50 px-4 py-3 transition hover:bg-muted/50">
      <span className="text-sm font-medium">{label}</span>
      <button type="button" onClick={onChange}
        className={`relative h-6 w-11 rounded-full transition ${on ? "bg-gradient-primary" : "bg-muted"}`} aria-pressed={on}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? "left-[22px]" : "left-0.5"}`} />
      </button>
    </label>
  );

  return (
    <AdminLayout>
      <PageHeader title="Settings" subtitle="Manage your profile, security, theme and preferences." />

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="mb-4 inline-flex h-auto bg-card p-1 rounded-xl border border-border">
          <TabsTrigger value="profile" className="rounded-lg px-4 py-2 data-[state=active]:bg-gradient-primary data-[state=active]:text-white">
            <User className="mr-2 h-4 w-4 inline" /> Profile
          </TabsTrigger>
          <TabsTrigger value="security" className="rounded-lg px-4 py-2 data-[state=active]:bg-gradient-primary data-[state=active]:text-white">
            <Lock className="mr-2 h-4 w-4 inline" /> Security
          </TabsTrigger>
          <TabsTrigger value="appearance" className="rounded-lg px-4 py-2 data-[state=active]:bg-gradient-primary data-[state=active]:text-white">
            {theme === "dark" ? <Moon className="mr-2 h-4 w-4 inline" /> : <Sun className="mr-2 h-4 w-4 inline" />} Appearance
          </TabsTrigger>
          <TabsTrigger value="notifications" className="rounded-lg px-4 py-2 data-[state=active]:bg-gradient-primary data-[state=active]:text-white">
            Notifications
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <div className="grid gap-4 lg:grid-cols-3">
            <article className="rounded-2xl border border-border bg-card p-5 shadow-card lg:col-span-2">
              <h3 className="mb-4 font-display text-lg font-semibold">Personal info</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm">
                  <span className="mb-1.5 block font-medium">Full name</span>
                  <input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="w-full rounded-xl border border-input bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring/30" />
                </label>
                <label className="text-sm">
                  <span className="mb-1.5 block font-medium">Email</span>
                  <input type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="w-full rounded-xl border border-input bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring/30" />
                </label>
                <label className="text-sm">
                  <span className="mb-1.5 block font-medium">Role</span>
                  <input value={profile.role} disabled
                    className="w-full rounded-xl border border-input bg-muted/50 px-3 py-2 text-muted-foreground" />
                </label>
                <label className="text-sm sm:col-span-2">
                  <span className="mb-1.5 block font-medium">Bio</span>
                  <textarea rows={3} value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                    className="w-full rounded-xl border border-input bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring/30" />
                </label>
              </div>
              <div className="mt-5 flex justify-end gap-2">
                <button className="rounded-xl border border-border px-4 py-2 text-sm hover:bg-muted">Cancel</button>
                <button onClick={() => toast.success("Profile saved successfully")}
                  className="rounded-xl bg-gradient-primary px-4 py-2 text-sm font-semibold text-white shadow-elegant hover:opacity-95">Save changes</button>
              </div>
            </article>

            <article className="rounded-2xl border border-border bg-card p-5 shadow-card">
              <h3 className="mb-4 font-display text-lg font-semibold">Profile photo</h3>
              <div className="flex flex-col items-center gap-4 text-center">
                <div className="relative">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin&backgroundColor=6366f1" alt=""
                    className="h-28 w-28 rounded-2xl border border-border bg-muted shadow-elegant" />
                  <button className="absolute -bottom-2 -right-2 rounded-xl bg-gradient-primary p-2 text-white shadow-elegant">
                    <Camera className="h-4 w-4" />
                  </button>
                </div>
                <div>
                  <p className="font-semibold">{profile.name}</p>
                  <p className="text-xs text-muted-foreground">{profile.email}</p>
                </div>
                <button className="w-full rounded-xl border border-border px-3 py-2 text-sm font-medium hover:bg-muted">
                  Upload new photo
                </button>
              </div>
            </article>
          </div>
        </TabsContent>

        <TabsContent value="security">
          <div className="grid gap-4 lg:grid-cols-2">
            <article className="rounded-2xl border border-border bg-card p-5 shadow-card">
              <h3 className="mb-4 font-display text-lg font-semibold">Change password</h3>
              <div className="space-y-3">
                {([
                  ["current", "Current password"],
                  ["next", "New password"],
                  ["confirm", "Confirm new password"],
                ] as const).map(([k, label]) => (
                  <label key={k} className="block text-sm">
                    <span className="mb-1.5 block font-medium">{label}</span>
                    <input type="password" value={pwd[k]} onChange={(e) => setPwd({ ...pwd, [k]: e.target.value })}
                      className="w-full rounded-xl border border-input bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-ring/30" />
                  </label>
                ))}
              </div>
              <button onClick={() => {
                if (pwd.next !== pwd.confirm) { toast.error("Passwords don't match"); return; }
                toast.success("Password updated");
                setPwd({ current: "", next: "", confirm: "" });
              }} className="mt-4 w-full rounded-xl bg-gradient-primary px-4 py-2 text-sm font-semibold text-white shadow-elegant hover:opacity-95">
                Update password
              </button>
            </article>

            <article className="rounded-2xl border border-border bg-card p-5 shadow-card">
              <h3 className="mb-4 font-display text-lg font-semibold">Security</h3>
              <div className="space-y-2.5">
                <Toggle label="Two-factor authentication" on={prefs.twoFA} onChange={() => setPrefs((p) => ({ ...p, twoFA: !p.twoFA }))} />
                <div className="rounded-xl border border-border bg-background/50 px-4 py-3">
                  <p className="text-sm font-medium">Active sessions</p>
                  <p className="mt-1 text-xs text-muted-foreground">2 devices · MacBook Pro, iPhone 15</p>
                  <button className="mt-2 text-xs font-semibold text-primary hover:underline">Sign out other sessions</button>
                </div>
              </div>
            </article>
          </div>
        </TabsContent>

        <TabsContent value="appearance">
          <article className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <h3 className="mb-4 font-display text-lg font-semibold">Theme</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {(["light", "dark"] as const).map((t) => (
                <button key={t} onClick={() => { if (theme !== t) toggleTheme(); }}
                  className={`group rounded-2xl border p-4 text-left transition ${theme === t ? "border-primary bg-primary/5 shadow-elegant" : "border-border hover:bg-muted/50"}`}>
                  <div className="mb-3 flex items-center gap-2">
                    {t === "light" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                    <span className="font-semibold capitalize">{t} mode</span>
                    {theme === t && <span className="ml-auto rounded-md bg-gradient-primary px-2 py-0.5 text-[10px] font-bold text-white">Active</span>}
                  </div>
                  <div className={`h-24 rounded-xl border border-border ${t === "light" ? "bg-white" : "bg-[oklch(0.13_0.025_265)]"}`}>
                    <div className="m-3 h-3 w-1/2 rounded-full bg-gradient-primary" />
                    <div className="mx-3 mt-2 h-2 w-3/4 rounded bg-muted-foreground/30" />
                    <div className="mx-3 mt-1.5 h-2 w-2/3 rounded bg-muted-foreground/20" />
                  </div>
                </button>
              ))}
            </div>
          </article>
        </TabsContent>

        <TabsContent value="notifications">
          <article className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <h3 className="mb-4 font-display text-lg font-semibold">Notification preferences</h3>
            <div className="space-y-2.5">
              <Toggle label="Email updates" on={prefs.emailUpdates} onChange={() => setPrefs((p) => ({ ...p, emailUpdates: !p.emailUpdates }))} />
              <Toggle label="Product news & announcements" on={prefs.productNews} onChange={() => setPrefs((p) => ({ ...p, productNews: !p.productNews }))} />
              <Toggle label="Weekly performance report" on={prefs.weeklyReport} onChange={() => setPrefs((p) => ({ ...p, weeklyReport: !p.weeklyReport }))} />
            </div>
            <button onClick={() => toast.success("Preferences saved")}
              className="mt-5 rounded-xl bg-gradient-primary px-4 py-2 text-sm font-semibold text-white shadow-elegant hover:opacity-95">
              Save preferences
            </button>
          </article>
        </TabsContent>
      </Tabs>
    </AdminLayout>
  );
}
