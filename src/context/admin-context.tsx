import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  initialOrders,
  initialProducts,
  initialUsers,
  type Order,
  type Product,
  type User,
} from "@/lib/dummy-data";

type AdminContextValue = {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  theme: "light" | "dark";
  toggleTheme: () => void;
  isAuthed: boolean;
  login: () => void;
  logout: () => void;
};

const AdminContext = createContext<AdminContextValue | null>(null);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = localStorage.getItem("nova-theme") as "light" | "dark" | null;
    if (saved) setTheme(saved);
    setIsAuthed(localStorage.getItem("nova-auth") === "1");
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("nova-theme", theme);
  }, [theme]);

  const value: AdminContextValue = {
    products, setProducts,
    users, setUsers,
    orders, setOrders,
    theme,
    toggleTheme: () => setTheme((t) => (t === "dark" ? "light" : "dark")),
    isAuthed,
    login: () => { localStorage.setItem("nova-auth", "1"); setIsAuthed(true); },
    logout: () => { localStorage.removeItem("nova-auth"); setIsAuthed(false); },
  };

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within AdminProvider");
  return ctx;
}
