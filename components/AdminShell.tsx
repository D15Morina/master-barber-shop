"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { CalendarDays, LayoutDashboard, Menu, Package, Scissors, ShoppingBag, Star, Users, X } from "lucide-react";

const links = [
  { href: "/admin", label: "Përmbledhje", icon: LayoutDashboard },
  { href: "/admin/terminet", label: "Terminet", icon: CalendarDays },
  { href: "/admin/berberet", label: "Berberët", icon: Users },
  { href: "/admin/sherbimet", label: "Shërbimet", icon: Scissors },
  { href: "/admin/produktet", label: "Produktet", icon: Package },
  { href: "/admin/porosite", label: "Porositë", icon: ShoppingBag },
  { href: "/admin/vleresimet", label: "Vlerësimet", icon: Star },
];

export function AdminShell({ children, title, subtitle = "E mërkurë, 15 Korrik" }: { children: ReactNode; title: string; subtitle?: string }) {
  const [mobileNav, setMobileNav] = useState(false);
  const pathname = usePathname();

  return <div className="dashboard-shell">
    {mobileNav && <button className="sidebar-backdrop" aria-label="Mbyll menynë" onClick={() => setMobileNav(false)} />}
    <aside className={mobileNav ? "dashboard-sidebar open" : "dashboard-sidebar"}>
      <div className="dashboard-brand"><span><Scissors/></span><div><b>MASTER</b><small>ADMIN PANEL</small></div></div>
      <nav>{links.map(({ href, label, icon: Icon }) => {
        const active = href === "/admin" ? pathname === href : pathname.startsWith(href);
        return <Link key={href} href={href} className={active ? "active" : ""} onClick={() => setMobileNav(false)}><Icon/> {label}</Link>;
      })}</nav>
      <Link href="/">← Kthehu në website</Link>
    </aside>
    <main className="dashboard-main">
      <header className="dashboard-header">
        <button className="icon-button dashboard-menu" aria-label="Hap menynë" onClick={() => setMobileNav(!mobileNav)}>{mobileNav ? <X/> : <Menu/>}</button>
        <div><small>{subtitle}</small><h1>{title}</h1></div><div className="admin-avatar">AM</div>
      </header>
      {children}
    </main>
  </div>;
}
