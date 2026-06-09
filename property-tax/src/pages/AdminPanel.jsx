import { useState, useMemo, useEffect } from "react";
import {
  LayoutDashboard, MapPin, Building2, FileText, Users, Settings,
  LogOut, Bell, Search, ChevronDown, ChevronUp, Edit2, Trash2,
  Plus, X, Check, TrendingUp, TrendingDown, IndianRupee, Home,
  Factory, GraduationCap, Eye, Filter, Download, MoreVertical,
  Shield, Zap, AlertCircle, CheckCircle, Clock, BarChart2,
  RefreshCw, Save, Menu, ChevronRight, Moon, Sun, XCircle, MessageCircle
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

// ── Tokens ────────────────────────────────────────────────────────────────────
const C = {
  bg: "#0f1a15",
  surface: "#162018",
  surfaceHover: "#1c2a20",
  border: "#243328",
  forest: "#1e3a2f",
  forestMid: "#2d5c47",
  gold: "#c8933a",
  goldLight: "#e8b45a",
  sage: "#5a8a72",
  sageLight: "#7ab090",
  ink: "#f0ede8",
  muted: "#8a9e92",
  paper: "#fdfaf6",
  red: "#e05252",
  redDim: "#3a1f1f",
  green: "#4caf7d",
  greenDim: "#1a3326",
  amber: "#e8a020",
  amberDim: "#332510",
  blue: "#4a9fd4",
  blueDim: "#1a2d3a",
};

// ── Seed Data ─────────────────────────────────────────────────────────────────
const INIT_DISTRICTS = [
  { id: "chennai",    label: "Chennai",         body: "Greater Chennai Corporation",          rateMonthly: 1.20, active: true },
  { id: "coimbatore", label: "Coimbatore",       body: "Coimbatore City Municipal Corporation", rateMonthly: 0.70, active: true },
  { id: "madurai",    label: "Madurai",          body: "Madurai City Municipal Corporation",    rateMonthly: 0.65, active: true },
  { id: "trichy",     label: "Tiruchirappalli",  body: "Tiruchirappalli City Municipal Corp",   rateMonthly: 0.60, active: true },
  { id: "salem",      label: "Salem",            body: "Salem City Municipal Corporation",      rateMonthly: 0.55, active: true },
];

const INIT_TYPES = [
  { id: "res_self",      label: "Residential",    sub: "Self-occupied",        multiplier: 1.0, active: true },
  { id: "res_let",       label: "Residential",    sub: "Let-out / Rented",     multiplier: 1.5, active: true },
  { id: "commercial",    label: "Commercial",     sub: "Shop / Office / Mall", multiplier: 2.5, active: true },
  { id: "industrial",    label: "Industrial",     sub: "Factory / Warehouse",  multiplier: 1.8, active: true },
  { id: "institutional", label: "Institutional",  sub: "School / Hospital",    multiplier: 1.2, active: true },
];

const AMENITIES_INIT = [
  { id: "lift",      label: "Lift / Elevator",  rate: 0.05, active: true },
  { id: "pool",      label: "Swimming Pool",     rate: 0.08, active: true },
  { id: "clubhouse", label: "Clubhouse / Gym",   rate: 0.04, active: true },
  { id: "generator", label: "Generator Backup",  rate: 0.02, active: true },
  { id: "solar",     label: "Solar Panels",      rate: -0.02, active: true },
];

const AGE_BANDS_INIT = [
  { label: "Built after 2020 (< 5 yrs)", factor: 1.00 },
  { label: "2015 – 2020 (5–10 yrs)",     factor: 0.95 },
  { label: "2005 – 2015 (10–20 yrs)",    factor: 0.90 },
  { label: "1995 – 2005 (20–30 yrs)",    factor: 0.85 },
  { label: "Before 1995 (30+ yrs)",      factor: 0.80 },
];

function genId() { return Math.random().toString(36).slice(2, 8); }

const USERS_INIT = [
  { id: "u1", name: "Karthik Rajan",   email: "karthik@coimbatore.gov.in", role: "Super Admin", district: "All",        status: "active",   joined: "2024-01-15" },
  { id: "u2", name: "Priya Sundaram",  email: "priya@chennaicorp.gov.in",  role: "District Admin", district: "Chennai",  status: "active",   joined: "2024-03-02" },
  { id: "u3", name: "Arjun Murugan",   email: "arjun@madurai.gov.in",      role: "District Admin", district: "Madurai",  status: "active",   joined: "2024-04-10" },
  { id: "u4", name: "Lakshmi Devi",    email: "lakshmi@trichy.gov.in",     role: "Viewer",      district: "Trichy",     status: "inactive", joined: "2024-06-01" },
  { id: "u5", name: "Senthil Kumar",   email: "senthil@salem.gov.in",      role: "Viewer",      district: "Salem",      status: "active",   joined: "2024-07-22" },
];

const RECORDS_INIT = Array.from({ length: 24 }, (_, i) => {
  const districts = ["Chennai","Coimbatore","Madurai","Tiruchirappalli","Salem"];
  const types     = ["Residential – Self","Residential – Let","Commercial","Industrial","Institutional"];
  const statuses  = ["paid","pending","overdue"];
  const d = districts[i % 5];
  const t = types[i % 5];
  const amt = Math.round((Math.random() * 80000 + 5000) / 100) * 100;
  const mo  = String((i % 12) + 1).padStart(2, "0");
  return {
    id: `TN-${2025}-${String(i + 1001).slice(1)}`,
    owner: ["Vijay S.","Meena R.","Anbu K.","Devi P.","Rajesh N.","Kavitha T.","Suresh M.","Nithya L."][i % 8],
    district: d, type: t,
    area: (Math.floor(Math.random() * 2000) + 500),
    amount: amt,
    status: statuses[i % 3],
    date: `2025-${mo}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, "0")}`,
  };
});

const MONTHLY_DATA = [
  { month: "Jan", revenue: 412000, records: 38 },
  { month: "Feb", revenue: 389000, records: 34 },
  { month: "Mar", revenue: 520000, records: 51 },
  { month: "Apr", revenue: 678000, records: 63 },
  { month: "May", revenue: 445000, records: 42 },
  { month: "Jun", revenue: 593000, records: 55 },
  { month: "Jul", revenue: 712000, records: 68 },
  { month: "Aug", revenue: 634000, records: 59 },
  { month: "Sep", revenue: 480000, records: 45 },
  { month: "Oct", revenue: 825000, records: 78 },
  { month: "Nov", revenue: 740000, records: 71 },
  { month: "Dec", revenue: 610000, records: 57 },
];

const DISTRICT_PIE = [
  { name: "Chennai",        value: 38, color: "#c8933a" },
  { name: "Coimbatore",     value: 22, color: "#5a8a72" },
  { name: "Madurai",        value: 18, color: "#4a9fd4" },
  { name: "Tiruchirappalli",value: 13, color: "#e8a020" },
  { name: "Salem",          value: 9,  color: "#e05252" },
];

// ── Reusable UI ───────────────────────────────────────────────────────────────
const Badge = ({ children, color = "green" }) => {
  const map = {
    green:  { bg: C.greenDim,  text: C.green },
    red:    { bg: C.redDim,    text: C.red },
    amber:  { bg: C.amberDim,  text: C.amber },
    blue:   { bg: C.blueDim,   text: C.blue },
    muted:  { bg: "#1e2820",   text: C.muted },
  };
  const s = map[color] || map.green;
  return (
    <span style={{
      display: "inline-block", padding: "0.2rem 0.65rem", borderRadius: 20,
      fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.04em",
      background: s.bg, color: s.text,
    }}>{children}</span>
  );
};

const Stat = ({ label, value, sub, trend, icon: Icon, iconColor }) => (
  <div style={{
    background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16,
    padding: "1.5rem", display: "flex", flexDirection: "column", gap: "0.6rem",
  }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
      <span style={{ fontSize: "0.78rem", color: C.muted, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>{label}</span>
      {Icon && <div style={{ width: 36, height: 36, borderRadius: 10, background: `${iconColor}22`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon size={17} color={iconColor} />
      </div>}
    </div>
    <span style={{ fontSize: "1.9rem", fontWeight: 900, color: C.ink, lineHeight: 1 }}>{value}</span>
    {sub && <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
      {trend === "up"   && <TrendingUp  size={13} color={C.green} />}
      {trend === "down" && <TrendingDown size={13} color={C.red} />}
      <span style={{ fontSize: "0.76rem", color: trend === "up" ? C.green : trend === "down" ? C.red : C.muted }}>{sub}</span>
    </div>}
  </div>
);

const Modal = ({ title, onClose, children, width = 520 }) => (
  <div style={{
    position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 1000,
    display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem",
  }} onClick={onClose}>
    <div style={{
      background: C.surface, border: `1px solid ${C.border}`, borderRadius: 20,
      width: "100%", maxWidth: width, maxHeight: "90vh", overflowY: "auto",
      padding: "2rem", position: "relative",
    }} onClick={e => e.stopPropagation()}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <h3 style={{ color: C.ink, fontWeight: 800, fontSize: "1.1rem", margin: 0 }}>{title}</h3>
        <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: C.muted, padding: 4 }}>
          <X size={18} />
        </button>
      </div>
      {children}
    </div>
  </div>
);

const Field = ({ label, children }) => (
  <div style={{ marginBottom: "1rem" }}>
    <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, color: C.muted, marginBottom: "0.4rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</label>
    {children}
  </div>
);

const Input = ({ value, onChange, type = "text", step, min, max, placeholder }) => (
  <input
    type={type} value={value} onChange={onChange} step={step} min={min} max={max} placeholder={placeholder}
    style={{
      width: "100%", background: C.forest, border: `1.5px solid ${C.border}`, borderRadius: 10,
      padding: "0.7rem 1rem", color: C.ink, fontSize: "0.9rem", fontFamily: "inherit",
      outline: "none", boxSizing: "border-box",
    }}
    onFocus={e => e.target.style.borderColor = C.gold}
    onBlur={e  => e.target.style.borderColor = C.border}
  />
);

const Select = ({ value, onChange, children }) => (
  <select value={value} onChange={onChange} style={{
    width: "100%", background: C.forest, border: `1.5px solid ${C.border}`, borderRadius: 10,
    padding: "0.7rem 1rem", color: C.ink, fontSize: "0.9rem", fontFamily: "inherit",
    outline: "none", cursor: "pointer",
  }}>
    {children}
  </select>
);

const Btn = ({ children, onClick, variant = "primary", size = "md", icon: Icon, disabled }) => {
  const styles = {
    primary:  { bg: C.gold,    color: "#1a1000", border: "none" },
    danger:   { bg: C.redDim,  color: C.red,     border: `1px solid ${C.red}33` },
    ghost:    { bg: "transparent", color: C.muted, border: `1px solid ${C.border}` },
    success:  { bg: C.greenDim, color: C.green,  border: `1px solid ${C.green}33` },
  };
  const s = styles[variant];
  return (
    <button onClick={onClick} disabled={disabled} style={{
      display: "inline-flex", alignItems: "center", gap: "0.4rem",
      padding: size === "sm" ? "0.4rem 0.9rem" : "0.6rem 1.25rem",
      borderRadius: 10, cursor: disabled ? "not-allowed" : "pointer",
      background: s.bg, color: s.color, border: s.border,
      fontSize: size === "sm" ? "0.78rem" : "0.85rem", fontWeight: 700,
      fontFamily: "inherit", opacity: disabled ? 0.5 : 1,
      transition: "opacity 0.15s",
    }}>
      {Icon && <Icon size={14} />}{children}
    </button>
  );
};

const notify = (setNotifs, msg, type = "success") => {
  const id = genId();
  setNotifs(p => [...p, { id, msg, type }]);
  setTimeout(() => setNotifs(p => p.filter(n => n.id !== id)), 3500);
};

// ── Sidebar ───────────────────────────────────────────────────────────────────
const NAV = [
  { id: "dashboard",   label: "Dashboard",       icon: LayoutDashboard },
  { id: "districts",   label: "Districts",        icon: MapPin },
  { id: "types",       label: "Property Types",   icon: Building2 },
  { id: "amenities",   label: "Amenities & Age",  icon: Zap },
  { id: "records",     label: "Tax Records",      icon: FileText },
  { id: "grievances",  label: "Grievances",       icon: MessageCircle },
  { id: "users",       label: "Users",            icon: Users },
  { id: "settings",    label: "Settings",         icon: Settings },
];

function Sidebar({ page, setPage, collapsed, setCollapsed }) {
  return (
    <div style={{
      width: collapsed ? 68 : 240, minHeight: "100vh", background: C.surface,
      borderRight: `1px solid ${C.border}`, display: "flex", flexDirection: "column",
      transition: "width 0.25s", flexShrink: 0, position: "sticky", top: 0,
    }}>
      {/* Logo */}
      <div style={{ padding: "1.5rem 1rem 1rem", display: "flex", alignItems: "center", gap: "0.75rem", borderBottom: `1px solid ${C.border}` }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg,${C.gold},${C.goldLight})`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Shield size={18} color="#1a1000" />
        </div>
        {!collapsed && <div>
          <p style={{ color: C.ink, fontWeight: 900, fontSize: "0.95rem", margin: 0 }}>TaxAdmin</p>
          <p style={{ color: C.muted, fontSize: "0.68rem", margin: 0 }}>Tamil Nadu ULB</p>
        </div>}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "1rem 0.5rem" }}>
        {NAV.map(n => {
          const Icon = n.icon;
          const active = page === n.id;
          return (
            <button key={n.id} onClick={() => setPage(n.id)} title={collapsed ? n.label : ""} style={{
              width: "100%", display: "flex", alignItems: "center", gap: "0.75rem",
              padding: "0.7rem 0.85rem", borderRadius: 10, border: "none", cursor: "pointer",
              background: active ? `rgba(200,147,58,0.12)` : "transparent",
              color: active ? C.gold : C.muted, marginBottom: "0.15rem",
              transition: "all 0.15s", fontFamily: "inherit",
              justifyContent: collapsed ? "center" : "flex-start",
            }}>
              <Icon size={18} strokeWidth={active ? 2.5 : 2} />
              {!collapsed && <span style={{ fontSize: "0.85rem", fontWeight: active ? 700 : 500 }}>{n.label}</span>}
              {!collapsed && active && <ChevronRight size={13} style={{ marginLeft: "auto" }} />}
            </button>
          );
        })}
      </nav>

      {/* Bottom */}
      <div style={{ padding: "0.75rem 0.5rem", borderTop: `1px solid ${C.border}` }}>
        <button onClick={() => setCollapsed(v => !v)} style={{
          width: "100%", display: "flex", alignItems: "center", gap: "0.75rem",
          padding: "0.6rem 0.85rem", borderRadius: 10, border: "none", cursor: "pointer",
          background: "transparent", color: C.muted, fontFamily: "inherit",
          justifyContent: collapsed ? "center" : "flex-start",
        }}>
          <Menu size={17} />
          {!collapsed && <span style={{ fontSize: "0.82rem" }}>Collapse</span>}
        </button>
      </div>
    </div>
  );
}

// ── Topbar ────────────────────────────────────────────────────────────────────
function Topbar({ page, notifs, setNotifs, userInfo }) {
  const pageLabel = NAV.find(n => n.id === page)?.label || "";
  return (
    <div style={{
      height: 64, background: C.surface, borderBottom: `1px solid ${C.border}`,
      display: "flex", alignItems: "center", padding: "0 1.5rem", gap: "1rem",
      position: "sticky", top: 0, zIndex: 100,
    }}>
      <div>
        <p style={{ color: C.muted, fontSize: "0.72rem", margin: 0 }}>Admin Panel</p>
        <p style={{ color: C.ink, fontWeight: 800, fontSize: "1rem", margin: 0 }}>{pageLabel}</p>
      </div>
      <div style={{ flex: 1 }} />
      {/* Search */}
      <div style={{ position: "relative", width: 220 }}>
        <Search size={14} color={C.muted} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)" }} />
        <input placeholder="Search…" style={{
          width: "100%", background: C.forest, border: `1px solid ${C.border}`, borderRadius: 8,
          padding: "0.45rem 0.75rem 0.45rem 2rem", color: C.ink, fontSize: "0.82rem",
          fontFamily: "inherit", outline: "none", boxSizing: "border-box",
        }} />
      </div>
      {/* Bell */}
      <div style={{ position: "relative" }}>
        <button style={{ background: "none", border: "none", cursor: "pointer", color: C.muted, padding: 6, position: "relative" }}>
          <Bell size={18} />
          <span style={{ position: "absolute", top: 4, right: 4, width: 8, height: 8, borderRadius: "50%", background: C.red, border: `2px solid ${C.surface}` }} />
        </button>
      </div>
      {/* Avatar */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", cursor: "pointer", background: "rgba(255,255,255,0.03)", padding: "0.4rem 0.8rem", borderRadius: 12, border: `1px solid ${C.border}` }}>
        <div style={{ width: 34, height: 34, borderRadius: "50%", background: `linear-gradient(135deg,${C.forestMid},${C.sage})`, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${C.gold}44` }}>
          <span style={{ color: C.goldLight, fontWeight: 800, fontSize: "0.82rem" }}>
            {userInfo?.name?.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase() || "AD"}
          </span>
        </div>
        <div>
          <p style={{ color: C.ink, fontSize: "0.82rem", fontWeight: 700, margin: 0 }}>{userInfo?.name || "Administrator"}</p>
          <p style={{ color: userInfo?.role === 'admin' ? C.gold : C.muted, fontSize: "0.7rem", fontWeight: 600, margin: 0, textTransform: "uppercase", letterSpacing: "0.02em" }}>
            {userInfo?.role === 'admin' ? 'Super Admin' : 'Citizen'}
          </p>
        </div>
      </div>
      {/* Toast notifs */}
      <div style={{ position: "fixed", bottom: 24, right: 24, display: "flex", flexDirection: "column", gap: "0.5rem", zIndex: 9999 }}>
        {notifs.map(n => (
          <div key={n.id} style={{
            background: n.type === "success" ? C.greenDim : n.type === "error" ? C.redDim : C.amberDim,
            border: `1px solid ${n.type === "success" ? C.green : n.type === "error" ? C.red : C.amber}44`,
            borderRadius: 12, padding: "0.75rem 1.1rem", display: "flex", alignItems: "center", gap: "0.6rem",
            color: n.type === "success" ? C.green : n.type === "error" ? C.red : C.amber,
            fontSize: "0.84rem", fontWeight: 600, minWidth: 240,
            boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
          }}>
            {n.type === "success" ? <CheckCircle size={15} /> : <AlertCircle size={15} />}
            {n.msg}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Pages ─────────────────────────────────────────────────────────────────────

// DASHBOARD
function Dashboard({ records, loading }) {
  const stats = useMemo(() => {
    const totalRev = records.filter(r => r.status === "paid").reduce((s, r) => s + r.amount, 0);
    const pendingRev = records.filter(r => r.status === "pending").reduce((s, r) => s + r.amount, 0);
    const paidCount = records.filter(r => r.status === "paid").length;
    
    return [
      { label: "Total Revenue", value: `₹${(totalRev / 100000).toFixed(1)}L`, sub: `${paidCount} successful payments`, trend: "up", icon: IndianRupee, iconColor: C.gold },
      { label: "Tax Records",   value: records.length,    sub: "Total applications",          trend: "up", icon: FileText,    iconColor: C.blue },
      { label: "Pending",       value: records.filter(r => r.status === "pending").length,    sub: `₹${(pendingRev/1000).toFixed(1)}K in dues`,                   icon: Clock,       iconColor: C.amber },
      { label: "Compliance",    value: records.length ? `${((paidCount / records.length) * 100).toFixed(1)}%` : "0%", sub: "Payment efficiency rate",    trend: "up", icon: TrendingUp, iconColor: C.green },
    ];
  }, [records]);

  if (loading) return <div style={{ padding: '2rem', color: C.muted }}>Loading system reports...</div>;

  return (
    <div style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem" }}>
        {stats.map(s => <Stat key={s.label} {...s} />)}
      </div>

      {/* Charts row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "1.25rem" }}>
        {/* Area Chart */}
        <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: "1.5rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
            <div>
              <p style={{ color: C.ink, fontWeight: 800, fontSize: "0.95rem", margin: 0 }}>Monthly Revenue</p>
              <p style={{ color: C.muted, fontSize: "0.75rem", margin: "0.2rem 0 0" }}>FY 2025 — All Districts</p>
            </div>
            <Badge color="green">↑ 12.4%</Badge>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={MONTHLY_DATA}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.gold} stopOpacity={0.25} />
                  <stop offset="95%" stopColor={C.gold} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
              <XAxis dataKey="month" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/100000).toFixed(1)}L`} />
              <Tooltip
                contentStyle={{ background: C.forest, border: `1px solid ${C.border}`, borderRadius: 10, color: C.ink }}
                formatter={v => [`₹${v.toLocaleString("en-IN")}`, "Revenue"]}
              />
              <Area type="monotone" dataKey="revenue" stroke={C.gold} strokeWidth={2.5} fill="url(#rev)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pie */}
        <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: "1.5rem" }}>
          <p style={{ color: C.ink, fontWeight: 800, fontSize: "0.95rem", margin: "0 0 0.25rem" }}>District Share</p>
          <p style={{ color: C.muted, fontSize: "0.75rem", margin: "0 0 1rem" }}>% of total records</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={DISTRICT_PIE} cx="50%" cy="50%" innerRadius={45} outerRadius={72} paddingAngle={3} dataKey="value">
                {DISTRICT_PIE.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: C.forest, border: `1px solid ${C.border}`, borderRadius: 8, color: C.ink }} formatter={v => [`${v}%`, ""]} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", marginTop: "0.75rem" }}>
            {DISTRICT_PIE.map(d => (
              <div key={d.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <div style={{ width: 8, height: 8, borderRadius: 2, background: d.color }} />
                  <span style={{ fontSize: "0.78rem", color: C.muted }}>{d.name}</span>
                </div>
                <span style={{ fontSize: "0.78rem", fontWeight: 700, color: C.ink }}>{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bar chart */}
      <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: "1.5rem" }}>
        <p style={{ color: C.ink, fontWeight: 800, fontSize: "0.95rem", margin: "0 0 1.25rem" }}>Monthly Records Filed</p>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={MONTHLY_DATA} barSize={28}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
            <XAxis dataKey="month" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: C.forest, border: `1px solid ${C.border}`, borderRadius: 10, color: C.ink }} />
            <Bar dataKey="records" fill={C.sage} radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Recent records mini */}
      <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: "1.5rem" }}>
        <p style={{ color: C.ink, fontWeight: 800, fontSize: "0.95rem", margin: "0 0 1rem" }}>Recent Filings</p>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.83rem" }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${C.border}` }}>
              {["Record ID","Owner","District","Type","Amount","Status"].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "0.5rem 0.75rem", color: C.muted, fontWeight: 700, fontSize: "0.74rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(records.length > 0 ? records : RECORDS_INIT).slice(0, 8).map(r => (
              <tr key={r.id} style={{ borderBottom: `1px solid ${C.border}22` }}>
                <td style={{ padding: "0.65rem 0.75rem", color: C.gold, fontWeight: 700, fontFamily: 'monospace' }}>{r.id.slice(-8).toUpperCase()}</td>
                <td style={{ padding: "0.65rem 0.75rem", color: C.ink }}>{r.owner}</td>
                <td style={{ padding: "0.65rem 0.75rem", color: C.muted }}>{r.district}</td>
                <td style={{ padding: "0.65rem 0.75rem", color: C.muted }}>{r.type}</td>
                <td style={{ padding: "0.65rem 0.75rem", color: C.ink, fontWeight: 700 }}>₹{r.amount.toLocaleString("en-IN")}</td>
                <td style={{ padding: "0.65rem 0.75rem" }}>
                  <Badge color={r.status === "paid" ? "green" : r.status === "pending" ? "amber" : "red"}>
                    {r.status.charAt(0).toUpperCase() + r.status.slice(1)}
                  </Badge>
                </td>
              </tr>
            ))}
            {records.length === 0 && (
              <tr><td colSpan="6" style={{ padding: '2rem', textAlign: 'center', color: C.muted }}>No records in database yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// DISTRICTS
function DistrictsPage({ districts, updateDistricts, setNotifs }) {
  const [modal, setModal] = useState(null); // null | {mode:"add"|"edit", data}
  const [form, setForm]   = useState({});

  const openAdd  = () => { setForm({ label: "", body: "", rateMonthly: 0.5, active: true }); setModal({ mode: "add" }); };
  const openEdit = (d) => { setForm({ ...d }); setModal({ mode: "edit", id: d.id }); };
  const save = () => {
    if (!form.label || !form.body || !form.rateMonthly) return;
    if (modal.mode === "add") {
      updateDistricts([...districts, { ...form, id: genId(), rateMonthly: parseFloat(form.rateMonthly) }]);
      notify(setNotifs, "District added successfully");
    } else {
      updateDistricts(districts.map(d => d.id === modal.id ? { ...d, ...form, rateMonthly: parseFloat(form.rateMonthly) } : d));
      notify(setNotifs, "District updated");
    }
    setModal(null);
  };
  const toggle = (id) => {
    updateDistricts(districts.map(d => d.id === id ? { ...d, active: !d.active } : d));
    notify(setNotifs, "Status updated", "amber");
  };
  const remove = (id) => {
    updateDistricts(districts.filter(d => d.id !== id));
    notify(setNotifs, "District removed", "error");
  };

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <div>
          <h2 style={{ color: C.ink, fontWeight: 900, margin: 0 }}>Districts</h2>
          <p style={{ color: C.muted, fontSize: "0.82rem", margin: "0.25rem 0 0" }}>{districts.length} districts configured</p>
        </div>
        <Btn icon={Plus} onClick={openAdd}>Add District</Btn>
      </div>

      <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
          <thead>
            <tr style={{ background: C.bg }}>
              {["District","Corporation Body","Rate (₹/sqft/mo)","Status","Actions"].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "0.9rem 1.25rem", color: C.muted, fontWeight: 700, fontSize: "0.74rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {districts.map(d => (
              <tr key={d.id} style={{ borderTop: `1px solid ${C.border}` }}>
                <td style={{ padding: "1rem 1.25rem" }}>
                  <p style={{ color: C.ink, fontWeight: 700, margin: 0 }}>{d.label}</p>
                </td>
                <td style={{ padding: "1rem 1.25rem", color: C.muted }}>{d.body}</td>
                <td style={{ padding: "1rem 1.25rem" }}>
                  <span style={{ color: C.gold, fontWeight: 800, fontSize: "1rem" }}>₹{d.rateMonthly.toFixed(2)}</span>
                  <span style={{ color: C.muted, fontSize: "0.75rem" }}> /sqft/mo</span>
                </td>
                <td style={{ padding: "1rem 1.25rem" }}>
                  <Badge color={d.active ? "green" : "muted"}>{d.active ? "Active" : "Inactive"}</Badge>
                </td>
                <td style={{ padding: "1rem 1.25rem" }}>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <Btn size="sm" variant="ghost" icon={Edit2}  onClick={() => openEdit(d)}>Edit</Btn>
                    <Btn size="sm" variant={d.active ? "ghost" : "success"} onClick={() => toggle(d.id)}>{d.active ? "Disable" : "Enable"}</Btn>
                    <Btn size="sm" variant="danger" icon={Trash2} onClick={() => remove(d.id)}>Del</Btn>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <Modal title={modal.mode === "add" ? "Add District" : "Edit District"} onClose={() => setModal(null)}>
          <Field label="District Name">
            <Input value={form.label} onChange={e => setForm(p => ({ ...p, label: e.target.value }))} placeholder="e.g. Erode" />
          </Field>
          <Field label="Corporation / Body">
            <Input value={form.body} onChange={e => setForm(p => ({ ...p, body: e.target.value }))} placeholder="e.g. Erode Municipality" />
          </Field>
          <Field label="Monthly Rate (₹ per sq.ft)">
            <Input type="number" step="0.01" min="0.01" value={form.rateMonthly} onChange={e => setForm(p => ({ ...p, rateMonthly: e.target.value }))} />
          </Field>
          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "flex-end", marginTop: "1.5rem" }}>
            <Btn variant="ghost" onClick={() => setModal(null)}>Cancel</Btn>
            <Btn icon={Save} onClick={save}>Save</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// PROPERTY TYPES
function TypesPage({ types, updateTypes, setNotifs }) {
  const [modal, setModal] = useState(null);
  const [form, setForm]   = useState({});

  const typeColors = { res_self: C.sage, res_let: C.sageLight, commercial: C.gold, industrial: "#b45309", institutional: "#4a9fd4" };

  const openEdit = (t) => { setForm({ ...t }); setModal({ mode: "edit", id: t.id }); };
  const save = () => {
    updateTypes(types.map(t => t.id === modal.id ? { ...t, ...form, multiplier: parseFloat(form.multiplier) } : t));
    notify(setNotifs, "Property type updated");
    setModal(null);
  };
  const toggle = (id) => {
    updateTypes(types.map(t => t.id === id ? { ...t, active: !t.active } : t));
    notify(setNotifs, "Status toggled", "amber");
  };

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ color: C.ink, fontWeight: 900, margin: 0 }}>Property Types</h2>
        <p style={{ color: C.muted, fontSize: "0.82rem", margin: "0.25rem 0 0" }}>Manage tax multipliers per property category</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1rem" }}>
        {types.map(t => {
          const col = typeColors[t.id] || C.sage;
          return (
            <div key={t.id} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: "1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                <div style={{ display: "flex", align: "center", gap: "0.75rem" }}>
                  <div style={{ width: 40, height: 40, borderRadius: 12, background: `${col}22`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Building2 size={18} color={col} />
                  </div>
                  <div style={{ marginLeft: "0.5rem" }}>
                    <p style={{ color: C.ink, fontWeight: 800, margin: 0 }}>{t.label}</p>
                    <p style={{ color: C.muted, fontSize: "0.76rem", margin: "0.15rem 0 0" }}>{t.sub}</p>
                  </div>
                </div>
                <Badge color={t.active ? "green" : "muted"}>{t.active ? "On" : "Off"}</Badge>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
                <span style={{ color: C.muted, fontSize: "0.78rem" }}>Tax Multiplier</span>
                <span style={{ color: col, fontWeight: 900, fontSize: "1.6rem" }}>×{t.multiplier.toFixed(1)}</span>
              </div>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <Btn size="sm" variant="ghost" icon={Edit2} onClick={() => openEdit(t)}>Edit</Btn>
                <Btn size="sm" variant={t.active ? "ghost" : "success"} onClick={() => toggle(t.id)}>{t.active ? "Disable" : "Enable"}</Btn>
              </div>
            </div>
          );
        })}
      </div>

      {modal && (
        <Modal title="Edit Property Type" onClose={() => setModal(null)}>
          <Field label="Label"><Input value={form.label} onChange={e => setForm(p => ({ ...p, label: e.target.value }))} /></Field>
          <Field label="Sub-label"><Input value={form.sub} onChange={e => setForm(p => ({ ...p, sub: e.target.value }))} /></Field>
          <Field label="Multiplier">
            <Input type="number" step="0.1" min="0.1" max="10" value={form.multiplier} onChange={e => setForm(p => ({ ...p, multiplier: e.target.value }))} />
          </Field>
          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "flex-end", marginTop: "1.5rem" }}>
            <Btn variant="ghost" onClick={() => setModal(null)}>Cancel</Btn>
            <Btn icon={Save} onClick={save}>Save</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// AMENITIES & AGE BANDS
function AmenitiesPage({ amenities, updateAmenities, ageBands, updateAgeBands, setNotifs }) {
  const [aModal, setAModal] = useState(null);
  const [aForm, setAForm]   = useState({});

  const openEditA = (a) => { setAForm({ ...a }); setAModal({ id: a.id }); };
  const saveA = () => {
    updateAmenities(amenities.map(a => a.id === aModal.id ? { ...a, ...aForm, rate: parseFloat(aForm.rate) } : a));
    notify(setNotifs, "Amenity updated");
    setAModal(null);
  };
  const toggleA = (id) => updateAmenities(amenities.map(a => a.id === id ? { ...a, active: !a.active } : a));

  const [bModal, setBModal] = useState(null);
  const [bForm, setBForm]   = useState({});
  const openEditB = (b, i) => { setBForm({ ...b }); setBModal({ idx: i }); };
  const saveB = () => {
    updateAgeBands(ageBands.map((b, i) => i === bModal.idx ? { ...b, ...bForm, factor: parseFloat(bForm.factor) } : b));
    notify(setNotifs, "Age band updated");
    setBModal(null);
  };

  return (
    <div style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {/* Amenities */}
      <div>
        <h2 style={{ color: C.ink, fontWeight: 900, margin: "0 0 0.25rem" }}>Special Amenities</h2>
        <p style={{ color: C.muted, fontSize: "0.82rem", margin: "0 0 1.25rem" }}>Rate adjustments applied to Annual Rental Value</p>
        <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
            <thead>
              <tr style={{ background: C.bg }}>
                {["Amenity","Rate Adjustment","Status","Actions"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "0.9rem 1.25rem", color: C.muted, fontWeight: 700, fontSize: "0.74rem", textTransform: "uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {amenities.map(a => (
                <tr key={a.id} style={{ borderTop: `1px solid ${C.border}` }}>
                  <td style={{ padding: "0.9rem 1.25rem", color: C.ink, fontWeight: 600 }}>{a.label}</td>
                  <td style={{ padding: "0.9rem 1.25rem" }}>
                    <span style={{ color: a.rate >= 0 ? C.green : C.red, fontWeight: 800, fontSize: "1rem" }}>
                      {a.rate >= 0 ? "+" : ""}{(a.rate * 100).toFixed(0)}%
                    </span>
                  </td>
                  <td style={{ padding: "0.9rem 1.25rem" }}><Badge color={a.active ? "green" : "muted"}>{a.active ? "Active" : "Off"}</Badge></td>
                  <td style={{ padding: "0.9rem 1.25rem" }}>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <Btn size="sm" variant="ghost" icon={Edit2} onClick={() => openEditA(a)}>Edit</Btn>
                      <Btn size="sm" variant={a.active ? "ghost" : "success"} onClick={() => toggleA(a.id)}>{a.active ? "Disable" : "Enable"}</Btn>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Age Bands */}
      <div>
        <h2 style={{ color: C.ink, fontWeight: 900, margin: "0 0 0.25rem" }}>Building Age Bands</h2>
        <p style={{ color: C.muted, fontSize: "0.82rem", margin: "0 0 1.25rem" }}>Depreciation factors for building age</p>
        <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
            <thead>
              <tr style={{ background: C.bg }}>
                {["Age Band","Factor","ARV %","Action"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "0.9rem 1.25rem", color: C.muted, fontWeight: 700, fontSize: "0.74rem", textTransform: "uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ageBands.map((b, i) => (
                <tr key={i} style={{ borderTop: `1px solid ${C.border}` }}>
                  <td style={{ padding: "0.9rem 1.25rem", color: C.ink, fontWeight: 600 }}>{b.label}</td>
                  <td style={{ padding: "0.9rem 1.25rem", color: C.gold, fontWeight: 800 }}>{b.factor.toFixed(2)}</td>
                  <td style={{ padding: "0.9rem 1.25rem" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                      <div style={{ flex: 1, height: 6, background: C.border, borderRadius: 3 }}>
                        <div style={{ width: `${b.factor * 100}%`, height: "100%", background: C.sage, borderRadius: 3 }} />
                      </div>
                      <span style={{ color: C.muted, fontSize: "0.78rem", minWidth: 36 }}>{(b.factor * 100).toFixed(0)}%</span>
                    </div>
                  </td>
                  <td style={{ padding: "0.9rem 1.25rem" }}>
                    <Btn size="sm" variant="ghost" icon={Edit2} onClick={() => openEditB(b, i)}>Edit</Btn>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {aModal && (
        <Modal title="Edit Amenity" onClose={() => setAModal(null)}>
          <Field label="Amenity Label"><Input value={aForm.label} onChange={e => setAForm(p => ({ ...p, label: e.target.value }))} /></Field>
          <Field label="Rate (e.g. 0.05 = +5%, -0.02 = -2%)">
            <Input type="number" step="0.01" value={aForm.rate} onChange={e => setAForm(p => ({ ...p, rate: e.target.value }))} />
          </Field>
          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "flex-end", marginTop: "1.5rem" }}>
            <Btn variant="ghost" onClick={() => setAModal(null)}>Cancel</Btn>
            <Btn icon={Save} onClick={saveA}>Save</Btn>
          </div>
        </Modal>
      )}
      {bModal && (
        <Modal title="Edit Age Band" onClose={() => setBModal(null)}>
          <Field label="Band Label"><Input value={bForm.label} onChange={e => setBForm(p => ({ ...p, label: e.target.value }))} /></Field>
          <Field label="Factor (0.00 – 1.00)">
            <Input type="number" step="0.01" min="0" max="1" value={bForm.factor} onChange={e => setBForm(p => ({ ...p, factor: e.target.value }))} />
          </Field>
          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "flex-end", marginTop: "1.5rem" }}>
            <Btn variant="ghost" onClick={() => setBModal(null)}>Cancel</Btn>
            <Btn icon={Save} onClick={saveB}>Save</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// GRIEVANCES PAGE
function GrievancesPage({ setNotifs }) {
  const [grievances, setGrievances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('gFilter') || 'all';
  });
  const [viewGrievance, setViewGrievance] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    params.set('gFilter', filter);
    window.history.replaceState({}, '', `${window.location.pathname}${window.location.hash}?${params}`);
  }, [filter]);

  const fetchGrievances = async () => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    try {
      const res = await fetch('http://127.0.0.1:5000/api/grievances', {
        headers: { 'Authorization': `Bearer ${userInfo.token}` }
      });
      const data = await res.json();
      if (res.ok) setGrievances(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGrievances();
  }, []);

  const updateStatus = async (id, status) => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    try {
      const res = await fetch(`http://127.0.0.1:5000/api/grievances/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${userInfo.token}`
        },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        setGrievances(prev => prev.map(g => g._id === id ? { ...g, status } : g));
        notify(setNotifs, `Status updated to ${status}`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filtered = grievances.filter(g => filter === "all" || g.status === filter);

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <div>
          <h2 style={{ color: C.ink, fontWeight: 900, margin: 0 }}>Grievances</h2>
          <p style={{ color: C.muted, fontSize: "0.82rem", margin: "0.25rem 0 0" }}>Manage citizen complaints and feedback</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {['all', 'Pending', 'In Progress', 'Resolved', 'Rejected'].map(s => (
            <Btn key={s} size="sm" variant={filter === s ? "primary" : "ghost"} onClick={() => setFilter(s)}>{s}</Btn>
          ))}
        </div>
      </div>

      <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, overflow: "hidden" }}>
        {loading ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: C.muted }}>Loading grievances...</div>
        ) : filtered.length > 0 ? (
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
            <thead>
              <tr style={{ background: C.bg }}>
                {["Grievance ID", "User", "Property ID", "Category", "Status", "Date", "Actions"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "0.9rem 1.25rem", color: C.muted, fontWeight: 700, fontSize: "0.74rem", textTransform: "uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(g => (
                <tr key={g._id} style={{ borderTop: `1px solid ${C.border}` }}>
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <p style={{ color: C.gold, fontWeight: 700, margin: 0, fontFamily: 'monospace' }}>{g.grievanceId}</p>
                    <p style={{ color: C.muted, fontSize: '0.75rem', margin: 0 }}>{g.subject}</p>
                  </td>
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <p style={{ color: C.ink, fontWeight: 600, margin: 0 }}>{g.name}</p>
                    <p style={{ color: C.muted, fontSize: '0.7rem', margin: 0 }}>{g.email}</p>
                  </td>
                  <td style={{ padding: "1rem 1.25rem", color: C.muted }}>{g.propertyId}</td>
                  <td style={{ padding: "1rem 1.25rem", color: C.muted }}>{g.category}</td>
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <Badge color={g.status === 'Resolved' ? 'green' : g.status === 'Pending' ? 'amber' : g.status === 'Rejected' ? 'red' : 'blue'}>
                      {g.status}
                    </Badge>
                  </td>
                  <td style={{ padding: "1rem 1.25rem", color: C.muted }}>
                    {new Date(g.createdAt).toLocaleDateString()}
                  </td>
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <select 
                        value={g.status} 
                        onChange={(e) => updateStatus(g._id, e.target.value)}
                        style={{ 
                          background: C.forest, color: C.ink, border: `1px solid ${C.border}`, 
                          borderRadius: 6, padding: '0.2rem 0.5rem', fontSize: '0.75rem' 
                        }}
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                      <Btn size="sm" variant="ghost" icon={Eye} onClick={() => setViewGrievance(g)} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div style={{ padding: '3rem', textAlign: 'center', color: C.muted }}>No grievances matching filter.</div>
        )}
      </div>

      {viewGrievance && (
        <Modal title="Grievance Details" onClose={() => setViewGrievance(null)}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div>
              <h4 style={{ color: C.gold, fontSize: '0.9rem', marginBottom: '1rem' }}>Citizen Information</h4>
              {[
                ["Reference ID", viewGrievance.grievanceId],
                ["Full Name", viewGrievance.name],
                ["Email", viewGrievance.email],
                ["Mobile", viewGrievance.mobile || "N/A"],
                ["Property ID", viewGrievance.propertyId],
              ].map(([k, v]) => (
                <div key={k} style={{ marginBottom: '0.75rem' }}>
                  <p style={{ color: C.muted, fontSize: '0.7rem', margin: 0, textTransform: 'uppercase', fontWeight: 600 }}>{k}</p>
                  <p style={{ color: C.ink, fontSize: '0.9rem', margin: 0, fontWeight: 700 }}>{v}</p>
                </div>
              ))}
            </div>
            <div>
              <h4 style={{ color: C.gold, fontSize: '0.9rem', marginBottom: '1rem' }}>Issue Details</h4>
              {[
                ["Category", viewGrievance.category],
                ["Subject", viewGrievance.subject],
                ["Description", viewGrievance.description],
                ["Status", viewGrievance.status],
                ["Submitted On", new Date(viewGrievance.createdAt).toLocaleString()],
              ].map(([k, v]) => (
                <div key={k} style={{ marginBottom: '1rem' }}>
                  <p style={{ color: C.muted, fontSize: '0.7rem', margin: 0, textTransform: 'uppercase', fontWeight: 600 }}>{k}</p>
                  <p style={{ 
                    color: C.ink, fontSize: '0.9rem', margin: 0, fontWeight: 500,
                    lineHeight: 1.5, background: k === 'Description' ? C.bg : 'transparent',
                    padding: k === 'Description' ? '0.5rem' : '0', borderRadius: 8
                  }}>{v}</p>
                </div>
              ))}
            </div>
          </div>
          <div style={{ borderTop: `1px solid ${C.border}`, marginTop: '2rem', paddingTop: '1.5rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
             <Btn variant="primary" onClick={() => setViewGrievance(null)}>Close Details</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// TAX RECORDS
function RecordsPage({ records = [], setRecords, loading, setNotifs }) {
  const [search,  setSearch]  = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterDistrict, setFilterDistrict] = useState("all");
  const [viewRec, setViewRec] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [newRec, setNewRec] = useState({
    ownerName: '',
    propertyId: '',
    address: '',
    propertyType: 'Residential',
    area: '',
    totalTax: ''
  });

  const filtered = useMemo(() => {
    if (!Array.isArray(records)) return [];
    return records.filter(r => {
      const matchS = filterStatus === "all" || r.status === filterStatus;
      const matchD = filterDistrict === "all" || r.district === filterDistrict;
      const matchQ = !search || 
        r.id?.toLowerCase().includes(search.toLowerCase()) || 
        r.owner?.toLowerCase().includes(search.toLowerCase());
      return matchS && matchD && matchQ;
    });
  }, [records, search, filterStatus, filterDistrict]);

  const changeStatus = async (id, newStatus) => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    try {
      const response = await fetch(`http://127.0.0.1:5000/api/tax/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${userInfo.token}`
        },
        body: JSON.stringify({ status: newStatus }),
      });
      if (response.ok) {
        setRecords(p => p.map(r => r.id === id ? { ...r, status: newStatus.toLowerCase() } : r));
        notify(setNotifs, `Status updated to ${newStatus}`);
      }
    } catch (err) {
      notify(setNotifs, "Failed to update database", "error");
    }
    setViewRec(null);
  };

  const deleteRecord = async (id) => {
    if (!window.confirm("Are you sure you want to PERMANENTLY delete this record?")) return;
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    try {
      const response = await fetch(`http://127.0.0.1:5000/api/tax/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${userInfo.token}` }
      });
      if (response.ok) {
        setRecords(p => p.filter(r => r.id !== id));
        notify(setNotifs, "Record permanently deleted", "error");
      }
    } catch (err) {
      notify(setNotifs, "Failed to delete record", "error");
    }
    setViewRec(null);
  };

  const handleAdd = async () => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    try {
      const response = await fetch('http://127.0.0.1:5000/api/tax', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${userInfo.token}`
        },
        body: JSON.stringify({
          propertyDetails: {
            ownerName: newRec.ownerName,
            propertyId: newRec.propertyId,
            address: newRec.address,
            propertyType: newRec.propertyType,
            area: Number(newRec.area)
          },
          calculation: {
            totalTax: Number(newRec.totalTax),
            finalAmount: Number(newRec.totalTax)
          },
          status: 'Pending'
        })
      });
      if (response.ok) {
        notify(setNotifs, "New record created successfully");
        setShowAdd(false);
        // Refresh would be better, but for now we locally update
        const data = await response.json();
        setRecords(p => [{
          id: data._id,
          owner: newRec.ownerName,
          district: newRec.address,
          type: newRec.propertyType,
          area: Number(newRec.area),
          amount: Number(newRec.totalTax),
          status: 'pending',
          date: new Date().toISOString().split('T')[0]
        }, ...p]);
      }
    } catch (err) {
      notify(setNotifs, "Failed to create record", "error");
    }
  };

  const handleDownloadPDF = () => {
    if (filtered.length === 0) return;
    Promise.all([
      import('jspdf'),
      import('jspdf-autotable')
    ]).then(([ { default: jsPDF }, { default: autoTable } ]) => {
        const doc = new jsPDF();
        doc.setFontSize(18);
        doc.setTextColor(30, 58, 47);
        doc.text("Admin Portal - Master Tax Records", 14, 20);
        
        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 28);
        doc.text(`Records Found: ${filtered.length}`, 14, 33);
        
        const tableColumn = ["ID", "Owner", "District", "Type", "Area", "Amount", "Status"];
        const tableRows = filtered.map(r => [
          r.id,
          r.owner,
          r.district,
          r.type,
          r.area,
          `Rs. ${r.amount}`,
          r.status.toUpperCase()
        ]);

        const finalAutoTable = doc.autoTable || autoTable;
        finalAutoTable(doc, {
          head: [tableColumn],
          body: tableRows,
          startY: 40,
          theme: 'striped',
          headStyles: { fillColor: [30, 58, 47] },
        });

        doc.save(`admin_tax_records_${Date.now()}.pdf`);
    });
  };

  const districts = [...new Set(records.map(r => r.district))];

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <div>
          <h2 style={{ color: C.ink, fontWeight: 900, margin: 0 }}>Tax Records</h2>
          <p style={{ color: C.muted, fontSize: "0.82rem", margin: "0.25rem 0 0" }}>{filtered.length} of {records.length} records</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Btn variant="ghost" icon={Download} onClick={handleDownloadPDF}>Download PDF</Btn>
          <Btn icon={Plus} onClick={() => setShowAdd(true)}>Add New Record</Btn>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1.25rem", flexWrap: "wrap" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
          <Search size={13} color={C.muted} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)" }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search ID or owner…" style={{
            width: "100%", background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10,
            padding: "0.55rem 0.75rem 0.55rem 2rem", color: C.ink, fontSize: "0.82rem",
            fontFamily: "inherit", outline: "none", boxSizing: "border-box",
          }} />
        </div>
        <Select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
          <option value="all">All Status</option>
          <option value="paid">Paid</option>
          <option value="pending">Pending</option>
          <option value="overdue">Overdue</option>
        </Select>
        <Select value={filterDistrict} onChange={e => setFilterDistrict(e.target.value)}>
          <option value="all">All Districts</option>
          {districts.map(d => <option key={d} value={d}>{d}</option>)}
        </Select>
      </div>

      <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.83rem" }}>
          <thead>
            <tr style={{ background: C.bg }}>
              {["Record ID","Owner","District","Type","Area","Amount","Status","Date","Actions"].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "0.85rem 1rem", color: C.muted, fontWeight: 700, fontSize: "0.72rem", textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(r => (
              <tr key={r.id} style={{ borderTop: `1px solid ${C.border}22` }}>
                <td style={{ padding: "0.75rem 1rem", color: C.gold, fontWeight: 700 }}>{r.id}</td>
                <td style={{ padding: "0.75rem 1rem", color: C.ink }}>{r.owner}</td>
                <td style={{ padding: "0.75rem 1rem", color: C.muted }}>{r.district}</td>
                <td style={{ padding: "0.75rem 1rem", color: C.muted, maxWidth: 120, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.type}</td>
                <td style={{ padding: "0.75rem 1rem", color: C.muted }}>{r.area.toLocaleString("en-IN")}</td>
                <td style={{ padding: "0.75rem 1rem", color: C.ink, fontWeight: 700 }}>₹{r.amount.toLocaleString("en-IN")}</td>
                <td style={{ padding: "0.75rem 1rem" }}>
                  <Badge color={r.status === "paid" ? "green" : r.status === "pending" ? "amber" : "red"}>
                    {r.status.charAt(0).toUpperCase() + r.status.slice(1)}
                  </Badge>
                </td>
                <td style={{ padding: "0.75rem 1rem", color: C.muted }}>{r.date}</td>
                <td style={{ padding: "0.75rem 1rem" }}>
                  <Btn size="sm" variant="ghost" icon={Eye} onClick={() => setViewRec(r)}>View</Btn>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {viewRec && (
        <Modal title={`Record — ${viewRec.id}`} onClose={() => setViewRec(null)}>
          {[
            ["Record ID", viewRec.id],
            ["Owner", viewRec.owner],
            ["District", viewRec.district],
            ["Property Type", viewRec.type],
            ["Built Area", `${viewRec.area.toLocaleString("en-IN")} sq.ft`],
            ["Tax Amount", `₹${viewRec.amount.toLocaleString("en-IN")}`],
            ["Filing Date", viewRec.date],
          ].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "0.6rem 0", borderBottom: `1px solid ${C.border}` }}>
              <span style={{ fontSize: "0.82rem", color: C.muted }}>{k}</span>
              <span style={{ fontSize: "0.85rem", fontWeight: 700, color: C.ink }}>{v}</span>
            </div>
          ))}
          <div style={{ marginTop: "1.25rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <Badge color={viewRec.status === "paid" ? "green" : viewRec.status === "pending" ? "amber" : "red"}>
                {viewRec.status.toUpperCase()}
              </Badge>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
               <Btn variant="danger" size="sm" icon={Trash2} onClick={() => deleteRecord(viewRec.id)}>Delete Record</Btn>
               {viewRec.status === "paid" ? (
                 <Btn variant="ghost" size="sm" icon={XCircle} onClick={() => changeStatus(viewRec.id, 'Pending')}>Reset to Pending</Btn>
               ) : (
                 <Btn variant="success" size="sm" icon={CheckCircle} onClick={() => changeStatus(viewRec.id, 'Paid')}>Mark as Paid</Btn>
               )}
            </div>
          </div>
        </Modal>
      )}

      {showAdd && (
        <Modal title="Create New Tax Record" onClose={() => setShowAdd(false)}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Field label="Owner Name"><Input value={newRec.ownerName} onChange={e => setNewRec({...newRec, ownerName: e.target.value})} placeholder="e.g. Rahul Kumar" /></Field>
            <Field label="Property ID"><Input value={newRec.propertyId} onChange={e => setNewRec({...newRec, propertyId: e.target.value})} /></Field>
            <Field label="Address / District"><Input value={newRec.address} onChange={e => setNewRec({...newRec, address: e.target.value})} placeholder="e.g. Adyar, Chennai" /></Field>
            <Field label="Property Type">
               <Select value={newRec.propertyType} onChange={e => setNewRec({...newRec, propertyType: e.target.value})}>
                 <option value="Residential">Residential</option>
                 <option value="Commercial">Commercial</option>
                 <option value="Industrial">Industrial</option>
                 <option value="Institutional">Institutional</option>
               </Select>
            </Field>
            <Field label="Built Area (sq.ft)"><Input type="number" value={newRec.area} onChange={e => setNewRec({...newRec, area: e.target.value})} /></Field>
            <Field label="Tax Amount (₹)"><Input type="number" value={newRec.totalTax} onChange={e => setNewRec({...newRec, totalTax: e.target.value})} /></Field>
          </div>
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
            <Btn variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Btn>
            <Btn icon={Save} onClick={handleAdd}>Create Record</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// USERS
function UsersPage({ setNotifs }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [form, setForm]   = useState({});

  useEffect(() => {
    const fetchUsers = async () => {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      try {
        const res = await fetch('http://127.0.0.1:5000/api/auth/users', {
          headers: { 'Authorization': `Bearer ${userInfo.token}` }
        });
        const data = await res.json();
        if (res.ok) {
          setUsers(data.map(u => ({
            id: u._id,
            name: u.name,
            email: u.email,
            role: u.role === 'admin' ? 'Super Admin' : (u.role === 'superadmin' ? 'Super Admin' : 'Citizen'),
            status: 'active',
            joined: u.createdAt?.split('T')[0] || '2026-04-10'
          })));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const openAdd  = () => { setForm({ name: "", email: "", role: "Viewer", district: "All", status: "active" }); setModal({ mode: "add" }); };
  const openEdit = (u) => { setForm({ ...u }); setModal({ mode: "edit", id: u.id }); };
  const save = async () => {
    if (!form.name || !form.email) return;
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    try {
      const res = await fetch(`http://127.0.0.1:5000/api/auth/users/${modal.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${userInfo.token}`
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          role: form.role
        })
      });
      if (res.ok) {
        setUsers(p => p.map(u => u.id === modal.id ? { ...u, ...form } : u));
        notify(setNotifs, "User permissions updated");
      }
    } catch (err) {
      notify(setNotifs, "Failed to sync updates", "error");
    }
    setModal(null);
  };

  const remove = async (id) => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    try {
      const res = await fetch(`http://127.0.0.1:5000/api/auth/users/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${userInfo.token}` }
      });
      if (res.ok) {
        setUsers(p => p.filter(u => u.id !== id));
        notify(setNotifs, "User removed from database", "error");
      }
    } catch (err) {
      notify(setNotifs, "Failed to delete", "error");
    }
  };

  const toggle = (id) => { setUsers(p => p.map(u => u.id === id ? { ...u, status: u.status === "active" ? "inactive" : "active" } : u)); };

  const roleColor = { "Super Admin": "red", "District Admin": "amber", "Citizen": "blue", "Viewer": "blue" };

  if (loading) return <div style={{ padding: '2rem', color: 'white' }}>Loading users...</div>;

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <div>
          <h2 style={{ color: C.ink, fontWeight: 900, margin: 0 }}>Users</h2>
          <p style={{ color: C.muted, fontSize: "0.82rem", margin: "0.25rem 0 0" }}>{users.length} registered accounts</p>
        </div>
        <Btn icon={Plus} onClick={openAdd}>Add User</Btn>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1rem" }}>
        {users.map(u => (
          <div key={u.id} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: `linear-gradient(135deg,${C.forestMid},${C.sage})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ color: C.goldLight, fontWeight: 800, fontSize: "0.9rem" }}>
                    {u.name?.split(" ").map(n => n[0]).join("").slice(0, 2) || "U"}
                  </span>
                </div>
                <div>
                  <p style={{ color: C.ink, fontWeight: 800, margin: 0, fontSize: "0.9rem" }}>{u.name}</p>
                  <p style={{ color: C.muted, fontSize: "0.74rem", margin: "0.15rem 0 0" }}>{u.email}</p>
                </div>
              </div>
              <Badge color={u.status === "active" ? "green" : "muted"}>{u.status}</Badge>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
              <div>
                <p style={{ color: C.muted, fontSize: "0.72rem", margin: "0 0 0.2rem" }}>ROLE</p>
                <Badge color={roleColor[u.role] || "blue"}>{u.role}</Badge>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ color: C.muted, fontSize: "0.72rem", margin: "0 0 0.2rem" }}>JOINED</p>
                <span style={{ color: C.ink, fontSize: "0.82rem", fontWeight: 700 }}>{u.joined}</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <Btn size="sm" variant="ghost" icon={Edit2} onClick={() => openEdit(u)}>Edit</Btn>
              <Btn size="sm" variant={u.status === "active" ? "ghost" : "success"} onClick={() => toggle(u.id)}>{u.status === "active" ? "Suspend" : "Restore"}</Btn>
              <Btn size="sm" variant="danger" icon={Trash2} onClick={() => remove(u.id)}>Del</Btn>
            </div>
          </div>
        ))}
      </div>

      {modal && (
        <Modal title={modal.mode === "add" ? "Add User" : "Edit User"} onClose={() => setModal(null)}>
          <Field label="Full Name"><Input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="e.g. Priya Sundaram" /></Field>
          <Field label="Email"><Input value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="email@corp.gov.in" /></Field>
          <Field label="Role">
            <Select value={form.role} onChange={e => setForm(p => ({ ...p, role: e.target.value }))}>
              <option value="Super Admin">Super Admin</option>
              <option value="Citizen">Citizen</option>
            </Select>
          </Field>
          <Field label="District">
            <Select value={form.district} onChange={e => setForm(p => ({ ...p, district: e.target.value }))}>
              <option>All</option>
              <option>Chennai</option>
              <option>Coimbatore</option>
              <option>Madurai</option>
              <option>Tiruchirappalli</option>
              <option>Salem</option>
            </Select>
          </Field>
          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "flex-end", marginTop: "1.5rem" }}>
            <Btn variant="ghost" onClick={() => setModal(null)}>Cancel</Btn>
            <Btn icon={Save} onClick={save}>Save</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// SETTINGS
function SettingsPage({ settings, updateSettings, setNotifs }) {
  const [saved, setSaved] = useState(false);
  const [config, setConfig] = useState(settings);

  // Sync local config if settings change (e.g. after fetch)
  useEffect(() => {
    setConfig(settings);
  }, [settings]);

  const save = () => {
    updateSettings(config);
    setSaved(true);
    notify(setNotifs, "Settings synced to database");
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ padding: "2rem", maxWidth: 720 }}>
      <h2 style={{ color: C.ink, fontWeight: 900, margin: "0 0 0.25rem" }}>Settings</h2>
      <p style={{ color: C.muted, fontSize: "0.82rem", margin: "0 0 2rem" }}>Global portal configuration</p>

      {/* General */}
      <section style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: "1.75rem", marginBottom: "1.25rem" }}>
        <h3 style={{ color: C.gold, fontWeight: 800, fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 1.25rem" }}>General</h3>
        <Field label="Portal Name"><Input value={config.siteName} onChange={e => setConfig(p => ({ ...p, siteName: e.target.value }))} /></Field>
        <Field label="Fiscal Year"><Input value={config.fiscalYear} onChange={e => setConfig(p => ({ ...p, fiscalYear: e.target.value }))} /></Field>
        <Field label="Due Dates"><Input value={config.dueDates} onChange={e => setConfig(p => ({ ...p, dueDates: e.target.value }))} /></Field>
      </section>

      {/* Tax Params */}
      <section style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: "1.75rem", marginBottom: "1.25rem" }}>
        <h3 style={{ color: C.gold, fontWeight: 800, fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 1.25rem" }}>Tax Parameters</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <Field label="Late Fee % per month"><Input type="number" value={config.lateFee} onChange={e => setConfig(p => ({ ...p, lateFee: e.target.value }))} /></Field>
          <Field label="Water Sewerage Cap (₹)"><Input type="number" value={config.waterCap} onChange={e => setConfig(p => ({ ...p, waterCap: e.target.value }))} /></Field>
          <Field label="Conservancy Rate %"><Input type="number" value={config.conservancyRate} onChange={e => setConfig(p => ({ ...p, conservancyRate: e.target.value }))} /></Field>
          <Field label="Street Light Rate %"><Input type="number" value={config.streetLightRate} onChange={e => setConfig(p => ({ ...p, streetLightRate: e.target.value }))} /></Field>
        </div>
      </section>

      {/* Feature Toggles */}
      <section style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: "1.75rem", marginBottom: "1.75rem" }}>
        <h3 style={{ color: C.gold, fontWeight: 800, fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 1.25rem" }}>Feature Toggles</h3>
        {[
          ["enableCalculator",   "Tax Calculator",     "Let citizens estimate tax on the portal"],
          ["enableOnlinePayment","Online Payment",      "Enable payment gateway integration"],
          ["maintenanceMode",    "Maintenance Mode",    "Show maintenance banner to all users"],
        ].map(([key, label, desc]) => (
          <div key={key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.85rem 0", borderBottom: `1px solid ${C.border}` }}>
            <div>
              <p style={{ color: C.ink, fontWeight: 700, margin: 0, fontSize: "0.88rem" }}>{label}</p>
              <p style={{ color: C.muted, fontSize: "0.75rem", margin: "0.15rem 0 0" }}>{desc}</p>
            </div>
            <button onClick={() => setConfig(p => ({ ...p, [key]: !p[key] }))} style={{
              width: 46, height: 26, borderRadius: 13, border: "none", cursor: "pointer",
              background: config[key] ? C.green : C.border, position: "relative", transition: "background 0.2s",
            }}>
              <div style={{
                width: 20, height: 20, borderRadius: "50%", background: "white",
                position: "absolute", top: 3, left: config[key] ? 23 : 3,
                transition: "left 0.2s", boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              }} />
            </button>
          </div>
        ))}
      </section>

      <Btn icon={saved ? Check : Save} onClick={save}>{saved ? "Saved!" : "Save Settings"}</Btn>
    </div>
  );
}

// ── Login Screen ──────────────────────────────────────────────────────────────
function AdminLogin({ onLogin }) {
  const [email, setEmail]   = useState("admin@tnulb.gov.in");
  const [pass,  setPass]    = useState("admin123");
  const [err,   setErr]     = useState("");

  const submit = () => {
    if (email === "admin@tnulb.gov.in" && pass === "admin123") onLogin();
    else setErr("Invalid credentials. Use admin@tnulb.gov.in / admin123");
  };

  return (
    <div style={{
      minHeight: "100vh", background: C.bg, display: "flex", alignItems: "center",
      justifyContent: "center", fontFamily: "sans-serif",
    }}>
      <div style={{ width: 420, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 24, padding: "2.5rem", boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: `linear-gradient(135deg,${C.gold},${C.goldLight})`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem" }}>
            <Shield size={26} color="#1a1000" />
          </div>
          <h1 style={{ color: C.ink, fontWeight: 900, fontSize: "1.5rem", margin: "0 0 0.25rem" }}>TaxAdmin Portal</h1>
          <p style={{ color: C.muted, fontSize: "0.82rem", margin: 0 }}>Tamil Nadu ULB — Restricted Access</p>
        </div>

        <Field label="Email">
          <Input value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@tnulb.gov.in" />
        </Field>
        <Field label="Password">
          <Input type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="••••••••" />
        </Field>

        {err && <p style={{ color: C.red, fontSize: "0.78rem", margin: "0.5rem 0" }}>{err}</p>}

        <button onClick={submit} style={{
          width: "100%", padding: "0.85rem", borderRadius: 12, border: "none",
          background: `linear-gradient(135deg,${C.gold},${C.goldLight})`, color: "#1a1000",
          fontWeight: 900, fontSize: "0.95rem", cursor: "pointer", marginTop: "0.5rem", fontFamily: "inherit",
        }}>
          Sign In
        </button>

        <p style={{ color: C.muted, fontSize: "0.74rem", textAlign: "center", marginTop: "1.25rem" }}>
          Demo: admin@tnulb.gov.in · admin123
        </p>
      </div>
    </div>
  );
}

// ── App Root ──────────────────────────────────────────────────────────────────
export default function AdminPanel() {
  const [page, setPage] = useState(() => {
    // Persist page on refresh via hash
    const hash = window.location.hash.replace('#', '');
    return NAV.some(n => n.id === hash) ? hash : "dashboard";
  });
  const [collapsed, setCollapsed] = useState(false);
  const [notifs,    setNotifs]    = useState([]);

  useEffect(() => {
    window.location.hash = page;
  }, [page]);

  // Use global auth state from localStorage
  const [userInfo] = useState(() => {
    try {
      const raw = localStorage.getItem('userInfo');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const isAdmin = userInfo && (userInfo.role === 'admin' || userInfo.role === 'Super Admin');

  const [districts, setDistricts] = useState(INIT_DISTRICTS);
  const [types, setTypes]         = useState(INIT_TYPES);
  const [amenities, setAmenities] = useState(AMENITIES_INIT);
  const [ageBands, setAgeBands]   = useState(AGE_BANDS_INIT);
  const [settings, setSettings]   = useState({
    siteName: "TN Property Tax Portal",
    fiscalYear: "2025–26",
    dueDates: "April 30 & October 31",
    lateFee: "2",
    waterCap: "18000",
    conservancyRate: "6",
    streetLightRate: "4",
    enableCalculator: true,
    enableOnlinePayment: false,
    maintenanceMode: false,
  });

  // Global Records State
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllData = async () => {
      if (!isAdmin || !userInfo?.token) return;
      try {
        // 1. Tax Records
        const response = await fetch('http://127.0.0.1:5000/api/tax/all', {
          headers: { 'Authorization': `Bearer ${userInfo.token}` }
        });
        const data = await response.json();
        if (response.ok) {
           const formatted = data.map(r => ({
            id: r._id,
            owner: r.user?.name || 'Unknown',
            district: r.propertyDetails?.address || 'Unknown',
            type: r.propertyDetails?.propertyType || 'Unknown',
            area: r.propertyDetails?.area || 0,
            amount: r.calculation?.totalTax || 0,
            status: r.status.toLowerCase(),
            date: r.createdAt.split('T')[0]
          }));
          setRecords(formatted);
        }

        // 2. configurations
        const cRes = await fetch('http://127.0.0.1:5000/api/config/all', {
          headers: { 'Authorization': `Bearer ${userInfo.token}` }
        });
        if (cRes.ok) {
          const cfg = await cRes.json();
          if (cfg.districts) setDistricts(cfg.districts);
          if (cfg.types)     setTypes(cfg.types);
          if (cfg.amenities) setAmenities(cfg.amenities);
          if (cfg.ageBands)  setAgeBands(cfg.ageBands);
          if (cfg.settings)  setSettings(cfg.settings);
        }

      } catch (err) {
        console.error('Data fetch failed', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllData();
  }, [isAdmin]);

  if (!isAdmin) {
    return (
      <div style={{ minHeight: '100vh', background: C.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', padding: '2rem', textAlign: 'center' }}>
        <div style={{ background: C.surface, padding: '3rem', borderRadius: 24, border: `1px solid ${C.border}`, boxShadow: '0 20px 50px rgba(0,0,0,0.3)' }}>
          <h1 style={{ color: C.red, fontWeight: 900, marginBottom: '1rem' }}>Access Denied</h1>
          <p style={{ color: C.muted, marginBottom: '2rem' }}>You do not have permission to view the Admin Panel.</p>
          <a href="/admin/login" style={{ 
            background: C.gold, color: '#1a1000', padding: '0.8rem 1.5rem', 
            borderRadius: 12, fontWeight: 800, textDecoration: 'none' 
          }}>Please Login as Admin</a>
        </div>
      </div>
    );
  }

  const updateAppConfig = async (key, value) => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    try {
      const res = await fetch(`http://127.0.0.1:5000/api/config/${key}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${userInfo.token}`
        },
        body: JSON.stringify({ value })
      });
      if (res.ok) {
        // Update local state
        if (key === 'districts') setDistricts(value);
        if (key === 'types')     setTypes(value);
        if (key === 'amenities') setAmenities(value);
        if (key === 'ageBands')  setAgeBands(value);
        if (key === 'settings')  setSettings(value);
      }
    } catch (err) {
      console.error(`Failed to sync config ${key}`, err);
      notify(setNotifs, `Failed to sync ${key} to database`, "error");
    }
  };

  const renderPage = () => {
    switch (page) {
      case "dashboard":  return <Dashboard records={records} loading={loading} />;
      case "districts":  return <DistrictsPage  districts={districts}  updateDistricts={(v) => updateAppConfig('districts', v)}   setNotifs={setNotifs} />;
      case "types":      return <TypesPage       types={types}          updateTypes={(v) => updateAppConfig('types', v)}            setNotifs={setNotifs} />;
      case "amenities":  return <AmenitiesPage   amenities={amenities}  updateAmenities={(v) => updateAppConfig('amenities', v)}   ageBands={ageBands} updateAgeBands={(v) => updateAppConfig('ageBands', v)} setNotifs={setNotifs} />;
      case "records":    return <RecordsPage     records={records} setRecords={setRecords} loading={loading} setNotifs={setNotifs} />;
      case "grievances": return <GrievancesPage  setNotifs={setNotifs} />;
      case "users":      return <UsersPage       setNotifs={setNotifs} />;
      case "settings":   return <SettingsPage    settings={settings}    updateSettings={(v) => updateAppConfig('settings', v)}      setNotifs={setNotifs} />;
      default: return null;
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: C.bg, fontFamily: "sans-serif", color: C.ink }}>
      <Sidebar page={page} setPage={setPage} collapsed={collapsed} setCollapsed={setCollapsed} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <Topbar page={page} notifs={notifs} setNotifs={setNotifs} userInfo={userInfo} />
        <main style={{ flex: 1, overflowY: "auto" }}>
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
