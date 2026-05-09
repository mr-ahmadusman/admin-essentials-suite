import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Eye, EyeOff, Loader2, Lock, Mail, Sparkles } from "lucide-react";
import { useAdmin } from "@/context/admin-context";
import { toast } from "sonner";

export const Route = createFileRoute("/")({
  component: LoginPage,
  head: () => ({
    meta: [
      { title: "Sign in — Nova Admin" },
      { name: "description", content: "Securely sign in to your Nova Admin workspace." },
    ],
  }),
});

function LoginPage() {
  const { login, isAuthed } = useAdmin();
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@nova.io");
  const [password, setPassword] = useState("nova1234");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  useEffect(() => {
    if (isAuthed) navigate({ to: "/dashboard" });
  }, [isAuthed, navigate]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter a valid email address.";
    if (password.length < 6) next.password = "Password must be at least 6 characters.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      login();
      toast.success("Welcome back, Alex 👋");
      navigate({ to: "/dashboard" });
    }, 900);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-background bg-mesh">
      <div className="absolute inset-0 -z-10 opacity-60">
        <div className="absolute -top-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-primary/30 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-[32rem] w-[32rem] rounded-full bg-accent/30 blur-3xl" />
      </div>

      <div className="grid min-h-screen lg:grid-cols-2">
        <aside className="relative hidden flex-col justify-between p-12 lg:flex">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-primary shadow-glow">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="font-display text-xl font-bold">Nova Admin</p>
              <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Suite v4.2</p>
            </div>
          </div>

          <div className="max-w-md space-y-6">
            <h2 className="font-display text-4xl font-bold leading-tight">
              The control room for your <span className="text-gradient">modern business</span>.
            </h2>
            <p className="text-muted-foreground">
              Manage products, customers, orders and analytics from a single beautiful workspace built for speed.
            </p>
            <div className="grid grid-cols-3 gap-3 pt-4">
              {[
                ["Uptime", "99.99%"],
                ["Teams", "2,400+"],
                ["Rating", "4.9/5"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl border border-border bg-card/60 p-3 backdrop-blur">
                  <p className="text-xs text-muted-foreground">{k}</p>
                  <p className="font-display text-lg font-semibold">{v}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs text-muted-foreground">© 2025 Nova Labs · Built for university web dev assignment</p>
        </aside>

        <section className="flex items-center justify-center p-6 sm:p-12">
          <div className="w-full max-w-md animate-fade-up">
            <div className="rounded-3xl border border-border bg-card/80 p-8 shadow-elegant backdrop-blur-xl sm:p-10">
              <div className="mb-7">
                <h1 className="font-display text-2xl font-bold">Welcome back</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Sign in to access your Nova workspace.
                </p>
              </div>

              <form onSubmit={onSubmit} className="space-y-4" noValidate>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium">Email</label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-input bg-background py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/30"
                      placeholder="you@company.com"
                    />
                  </div>
                  {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="pwd" className="mb-1.5 block text-sm font-medium">Password</label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      id="pwd"
                      type={show ? "text" : "password"}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-xl border border-input bg-background py-2.5 pl-10 pr-10 text-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/30"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShow((s) => !s)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-muted-foreground hover:bg-muted"
                      aria-label={show ? "Hide password" : "Show password"}
                    >
                      {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {errors.password && <p className="mt-1 text-xs text-destructive">{errors.password}</p>}
                </div>

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 select-none">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="h-4 w-4 rounded border-input accent-primary"
                    />
                    <span className="text-muted-foreground">Remember me</span>
                  </label>
                  <a href="#" className="font-medium text-primary hover:underline">Forgot password?</a>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-primary px-4 py-2.5 text-sm font-semibold text-white shadow-elegant transition hover:opacity-95 disabled:opacity-70"
                >
                  {loading ? (<><Loader2 className="h-4 w-4 animate-spin" /> Signing in…</>) : "Sign in to dashboard"}
                </button>
              </form>

              <p className="mt-6 text-center text-xs text-muted-foreground">
                Demo credentials prefilled · Any email/password works
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
