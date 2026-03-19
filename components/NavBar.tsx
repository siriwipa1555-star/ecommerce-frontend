"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/customers", label: "Customers" },
  { href: "/products", label: "Products" },
  { href: "/orders", label: "Orders" },
  { href: "/create-order", label: "Create Order" },
];

export default function NavBar() {
  const pathname = usePathname();

  return (
    <nav className="bg-black px-6 py-4 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap gap-6">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={pathname === link.href ? "font-bold underline" : "hover:underline"}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}