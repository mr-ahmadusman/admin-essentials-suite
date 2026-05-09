export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: "active" | "draft" | "out";
  image: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Manager" | "Customer";
  status: "active" | "inactive";
  joined: string;
  avatar: string;
};

export type Order = {
  id: string;
  customer: string;
  total: number;
  status: "pending" | "confirmed" | "cancelled";
  date: string;
  items: number;
};

const palette = ["6366f1", "06b6d4", "10b981", "f59e0b", "ec4899", "8b5cf6"];
const avatar = (seed: string) =>
  `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(seed)}&backgroundColor=${palette[seed.length % palette.length]}`;
const productImg = (seed: string) =>
  `https://api.dicebear.com/7.x/shapes/svg?seed=${encodeURIComponent(seed)}&backgroundColor=${palette[seed.length % palette.length]}`;

export const initialProducts: Product[] = [
  { id: "P-1001", name: "Aurora Wireless Headphones", category: "Audio", price: 189, stock: 124, status: "active", image: productImg("aurora") },
  { id: "P-1002", name: "Nova Smart Watch", category: "Wearables", price: 249, stock: 58, status: "active", image: productImg("nova") },
  { id: "P-1003", name: "Pulse Fitness Band", category: "Wearables", price: 79, stock: 0, status: "out", image: productImg("pulse") },
  { id: "P-1004", name: "Lumen Desk Lamp", category: "Home", price: 59, stock: 210, status: "active", image: productImg("lumen") },
  { id: "P-1005", name: "Echo Bluetooth Speaker", category: "Audio", price: 129, stock: 32, status: "active", image: productImg("echo") },
  { id: "P-1006", name: "Vertex Gaming Mouse", category: "Computing", price: 69, stock: 88, status: "draft", image: productImg("vertex") },
  { id: "P-1007", name: "Halo Ring Light", category: "Studio", price: 99, stock: 14, status: "active", image: productImg("halo") },
  { id: "P-1008", name: "Quartz Mechanical Keyboard", category: "Computing", price: 159, stock: 47, status: "active", image: productImg("quartz") },
];

export const initialUsers: User[] = [
  { id: "U-01", name: "Amelia Carter", email: "amelia@nova.io", role: "Admin", status: "active", joined: "2024-01-12", avatar: avatar("Amelia") },
  { id: "U-02", name: "Lucas Bennett", email: "lucas@nova.io", role: "Manager", status: "active", joined: "2024-02-04", avatar: avatar("Lucas") },
  { id: "U-03", name: "Priya Shah", email: "priya@nova.io", role: "Customer", status: "active", joined: "2024-03-19", avatar: avatar("Priya") },
  { id: "U-04", name: "Mateo Rossi", email: "mateo@nova.io", role: "Customer", status: "inactive", joined: "2024-04-02", avatar: avatar("Mateo") },
  { id: "U-05", name: "Hana Kim", email: "hana@nova.io", role: "Manager", status: "active", joined: "2024-04-25", avatar: avatar("Hana") },
  { id: "U-06", name: "Ethan Walker", email: "ethan@nova.io", role: "Customer", status: "active", joined: "2024-05-13", avatar: avatar("Ethan") },
  { id: "U-07", name: "Sofia Martinez", email: "sofia@nova.io", role: "Customer", status: "active", joined: "2024-06-01", avatar: avatar("Sofia") },
  { id: "U-08", name: "Noah Patel", email: "noah@nova.io", role: "Customer", status: "inactive", joined: "2024-06-22", avatar: avatar("Noah") },
];

export const initialOrders: Order[] = [
  { id: "ORD-9001", customer: "Amelia Carter", total: 318, status: "confirmed", date: "2025-05-02", items: 2 },
  { id: "ORD-9002", customer: "Lucas Bennett", total: 79, status: "pending", date: "2025-05-04", items: 1 },
  { id: "ORD-9003", customer: "Priya Shah", total: 488, status: "confirmed", date: "2025-05-04", items: 3 },
  { id: "ORD-9004", customer: "Mateo Rossi", total: 129, status: "cancelled", date: "2025-05-05", items: 1 },
  { id: "ORD-9005", customer: "Hana Kim", total: 218, status: "pending", date: "2025-05-06", items: 2 },
  { id: "ORD-9006", customer: "Ethan Walker", total: 99, status: "confirmed", date: "2025-05-07", items: 1 },
  { id: "ORD-9007", customer: "Sofia Martinez", total: 408, status: "confirmed", date: "2025-05-08", items: 4 },
  { id: "ORD-9008", customer: "Noah Patel", total: 159, status: "pending", date: "2025-05-09", items: 1 },
];

export const revenueByMonth = [
  { month: "Jan", revenue: 28400, orders: 240 },
  { month: "Feb", revenue: 31200, orders: 268 },
  { month: "Mar", revenue: 36800, orders: 312 },
  { month: "Apr", revenue: 42100, orders: 358 },
  { month: "May", revenue: 47600, orders: 402 },
  { month: "Jun", revenue: 51800, orders: 441 },
  { month: "Jul", revenue: 55400, orders: 478 },
  { month: "Aug", revenue: 62100, orders: 512 },
  { month: "Sep", revenue: 58700, orders: 489 },
  { month: "Oct", revenue: 67200, orders: 553 },
  { month: "Nov", revenue: 72800, orders: 601 },
  { month: "Dec", revenue: 81400, orders: 672 },
];

export const trafficSources = [
  { name: "Organic", value: 4200 },
  { name: "Direct", value: 3100 },
  { name: "Social", value: 2400 },
  { name: "Referral", value: 1800 },
  { name: "Email", value: 1200 },
];

export const weeklyVisitors = [
  { day: "Mon", visitors: 1240, signups: 92 },
  { day: "Tue", visitors: 1380, signups: 108 },
  { day: "Wed", visitors: 1610, signups: 134 },
  { day: "Thu", visitors: 1490, signups: 121 },
  { day: "Fri", visitors: 1820, signups: 156 },
  { day: "Sat", visitors: 2050, signups: 189 },
  { day: "Sun", visitors: 1720, signups: 142 },
];

export const recentActivity = [
  { id: 1, who: "Amelia Carter", action: "placed an order", target: "ORD-9001", time: "2m ago", type: "order" },
  { id: 2, who: "Lucas Bennett", action: "updated product", target: "Nova Smart Watch", time: "18m ago", type: "product" },
  { id: 3, who: "Priya Shah", action: "left a 5★ review", target: "Aurora Headphones", time: "1h ago", type: "review" },
  { id: 4, who: "System", action: "generated invoice", target: "INV-2208", time: "3h ago", type: "system" },
  { id: 5, who: "Hana Kim", action: "added new user", target: "Sofia Martinez", time: "5h ago", type: "user" },
  { id: 6, who: "Ethan Walker", action: "cancelled order", target: "ORD-9004", time: "7h ago", type: "order" },
];

export const notifications = [
  { id: 1, title: "New order received", body: "ORD-9012 from Amelia Carter — $318", time: "Just now", read: false, type: "order" },
  { id: 2, title: "Low stock warning", body: "Halo Ring Light has only 14 units left", time: "12m ago", read: false, type: "warning" },
  { id: 3, title: "Weekly report ready", body: "Your analytics summary for this week is available", time: "2h ago", read: false, type: "info" },
  { id: 4, title: "Payment confirmed", body: "Stripe payout of $4,820 was deposited", time: "1d ago", read: true, type: "success" },
  { id: 5, title: "New 5-star review", body: "Priya Shah reviewed Aurora Headphones", time: "2d ago", read: true, type: "info" },
];
