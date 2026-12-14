"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { homeFor, signOut, useSession, type Role } from "@/lib/auth";
import { Notifications } from "./Notifications";
import s from "./shell.module.css";

type LinkItem = { label: string; href: string; icon: string };
type GroupItem = { label: string; icon: string; children: { label: string; href: string }[] };
type NavItem = LinkItem | GroupItem;

const NAV: Record<Role, NavItem[]> = {
  operator: [
    { label: "Dashboard", href: "/operator", icon: "nav-dashboard" },
    { label: "E-Learning", href: "/operator/e-learning", icon: "nav-elearning" },
    { label: "Chatbot", href: "/operator/chatbot", icon: "nav-chatbot" },
  ],
  admin: [
    {
      label: "Dashboard",
      icon: "nav-dashboard",
      children: [
        { label: "Operator Dashboard", href: "/admin/operator" },
        { label: "Site Dashboard", href: "/admin/site" },
        { label: "Unit Dashboard", href: "/admin/unit" },
      ],
    },
    { label: "Chatbot", href: "/admin/chatbot", icon: "nav-chatbot" },
  ],
};

export function AppShell({ role, children }: { role: Role; children: ReactNode }) {
  const session = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (session === null) router.replace("/login");
    else if (session && session.role !== role) router.replace(homeFor(session.role));
  }, [session, role, router]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  if (!session || session.role !== role) {
    return <div className={s.boot} aria-busy="true" aria-label="Loading" />;
  }

  function logOut() {
    signOut();
    router.replace("/login");
  }

  return (
    <div className={s.shell} data-menu={menuOpen ? "open" : "closed"}>
      <a href="#main" className={s.skip}>
        Skip to content
      </a>
      <header className={s.header}>
        <Link href={homeFor(role)} className={s.brand} aria-label="UT ACE home">
          <Image src="/images/header-shape.webp" alt="" width={315} height={59} priority className={s.brandShape} />
          <Image
            src="/images/ut-logo-header.webp"
            alt="United Tractors, member of Astra"
            width={192}
            height={39}
            priority
            className={s.brandLogo}
          />
        </Link>
        <div className={s.headerEnd}>
          <Notifications role={role} />
          <ProfileMenu name={session.name} avatar={session.avatar} role={role} onLogOut={logOut} />
          <button
            type="button"
            className={s.menuButton}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="sidebar"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <aside id="sidebar" className={s.sidebar}>
        <Link href={homeFor(role)} className={s.logo} onClick={() => setMenuOpen(false)}>
          <Image src="/images/ace-logo.svg" alt="UT ACE" width={166} height={48} />
        </Link>
        <nav aria-label="Main">
          <ul className={s.nav}>
            {NAV[role].map((item) =>
              "children" in item ? (
                <NavGroup key={item.label} item={item} pathname={pathname} onNavigate={() => setMenuOpen(false)} />
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={s.navItem}
                    aria-current={pathname === item.href ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    <Icon name={item.icon} size={25} />
                    {item.label}
                  </Link>
                </li>
              ),
            )}
            <li>
              <Link
                href={`/${role}/settings`}
                className={s.navItem}
                aria-current={pathname === `/${role}/settings` ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                <Icon name="nav-setting" size={25} />
                Setting
              </Link>
            </li>
          </ul>
        </nav>
        <button type="button" className={s.logout} onClick={logOut}>
          <Icon name="nav-logout" size={30} />
          Log Out
        </button>
      </aside>
      <button type="button" className={s.scrim} aria-label="Close menu" tabIndex={-1} onClick={() => setMenuOpen(false)} />

      <main id="main" className={s.main}>
        {children}
      </main>
    </div>
  );
}

function NavGroup({ item, pathname, onNavigate }: { item: GroupItem; pathname: string; onNavigate: () => void }) {
  const active = item.children.some((c) => c.href === pathname);
  const [open, setOpen] = useState(active);
  const listId = `nav-${item.label.toLowerCase()}`;

  return (
    <li>
      <button
        type="button"
        className={s.navItem}
        data-active={active}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
      >
        <Icon name={item.icon} size={25} />
        {item.label}
        <Icon name="chevron-down" width={14} height={9} className={s.navChevron} />
      </button>
      <ul id={listId} className={s.subnav} hidden={!open}>
        {item.children.map((child) => (
          <li key={child.href}>
            <Link
              href={child.href}
              className={s.subnavItem}
              aria-current={pathname === child.href ? "page" : undefined}
              onClick={onNavigate}
            >
              {child.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}

function ProfileMenu({
  name,
  avatar,
  role,
  onLogOut,
}: {
  name: string;
  avatar: string;
  role: Role;
  onLogOut: () => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={s.profile} ref={ref}>
      <button
        type="button"
        className={s.profileButton}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((v) => !v)}
      >
        <Image src={avatar} alt="" width={34} height={34} className={s.avatar} />
        <span className={s.profileName}>{name}</span>
        <Icon name="chevron-small" size={15} className={s.profileChevron} />
      </button>
      {open && (
        <div className={s.profileMenu} role="menu">
          <p className={s.profileRole}>{role === "admin" ? "Admin" : "Operator"}</p>
          <Link href={`/${role}/settings`} role="menuitem" className={s.profileMenuItem} onClick={() => setOpen(false)}>
            <Icon name="nav-setting" size={22} />
            Setting
          </Link>
          <button type="button" role="menuitem" className={s.profileMenuItem} onClick={onLogOut}>
            <Icon name="nav-logout" size={22} />
            Log Out
          </button>
        </div>
      )}
    </div>
  );
}
