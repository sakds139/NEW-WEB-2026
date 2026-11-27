"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LotusIcon } from "./lotus";

const nav = [
  { href: "/", label: "หน้าแรก", icon: "⌂" },
  { href: "/lotus", label: "ถวายดอกบัว", icon: "✿" },
  { href: "/siamsee", label: "เซียมซี", icon: "竹" },
  { href: "/prayers", label: "กำลังใจ", icon: "♡" },
  { href: "/traditions", label: "ประเพณี", icon: "◷" }
];

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" href="/" aria-label="หน้าแรก">
          <LotusIcon size={38} />
          <span>
            <strong>ลานดอกบัว</strong>
            <small>แห่งศรัทธา</small>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="เมนูหลัก">
          {nav.slice(1).map((item) => (
            <Link className={pathname === item.href ? "active" : ""} href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <button className="profile-button" aria-label="บัญชีผู้ใช้">ช</button>
      </header>
      <main>{children}</main>
      <nav className="bottom-nav" aria-label="เมนูมือถือ">
        {nav.map((item) => (
          <Link className={pathname === item.href ? "active" : ""} href={item.href} key={item.href}>
            <span>{item.icon}</span>
            <small>{item.label}</small>
          </Link>
        ))}
      </nav>
    </div>
  );
}
