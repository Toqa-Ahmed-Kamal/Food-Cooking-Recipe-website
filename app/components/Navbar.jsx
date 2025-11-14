"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore" },
  { href: "/help", label: "Help" },
  { href: "/favorites", label: "Favorites" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">

        <Link href="/" className="flex items-center gap-3">
          <img
            src="/logo.png"      
            alt="Cookpal logo"
            className="h-9 w-auto"
          />
        </Link>

 
        <div className="flex items-center gap-4">
          <nav className="hidden sm:flex gap-4 text-sm text-gray-600">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    "hover:text-green-600" +
                    (isActive
                      ? " text-green-700 font-semibold border-b-2 border-green-600 pb-[2px]"
                      : "")
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center text-sm font-semibold">
            U
          </div>
        </div>
      </div>
    </header>
  );
}
