"use client";

import { ArrowUpRight, Component, Layers3 } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { dashboardConfig } from "@/config/dashboard";
import { navigationGroups } from "@/config/navigation";

export function Sidebar({ collapsed = false, onNavigate }: {
  collapsed?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  return (
    <aside className="shell-rail" data-collapsed={collapsed}>
      <Link href="/" onClick={onNavigate} aria-label={dashboardConfig.name} className="shell-brand">
        <span className="shell-mark"><Layers3 size={19} strokeWidth={2.1} aria-hidden /></span>
        <span className="shell-brand-copy">
          <strong>{dashboardConfig.name}</strong>
          <small>SaaS Workspace</small>
        </span>
      </Link>
      <nav aria-label="Navegación principal" className="shell-modules">
        {navigationGroups.map(group => (
          <div key={group.label} className="shell-group">
            <p aria-hidden={collapsed}>{group.label}</p>
            {group.items.map(({ title, href, icon: Icon }) => (
              <Link key={href} href={href} onClick={onNavigate} aria-label={title} title={collapsed ? title : undefined}
                aria-current={pathname === href ? "page" : undefined}>
                <Icon size={16} strokeWidth={1.85} aria-hidden /><span>{title}</span>
              </Link>
            ))}
          </div>
        ))}
      </nav>
      <Link href="/components-showcase" onClick={onNavigate} className="shell-kit" aria-label="Abrir kit de interfaz" title={collapsed ? "Kit de interfaz" : undefined}>
        <Component size={17} strokeWidth={1.9} aria-hidden /><span>Kit de interfaz</span><ArrowUpRight size={14} aria-hidden />
      </Link>
    </aside>
  );
}
