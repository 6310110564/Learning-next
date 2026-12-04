"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="border-b border-border p-4 flex items-center space-x-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
        <Image src="/icons/wallet.svg" alt="" width={20} height={20} />
      </div>

      <div className="mr-6 flex flex-col">
        <h1 className="text-2xl font-bold">Expense Tracker</h1>
        <p className="text-sm font-gray-500">บันทึกค่าใช้จ่าย</p>
      </div>
    

      <ul className="flex items-center space-x-6">
        <li>
          <Link
            href="/"
            className={pathname === "/" ? "text-primary font-medium" : "text-muted hover:text-foreground"}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            href="/contacts"
            className={
              pathname === "/contacts" ? "text-primary font-medium" : "text-muted hover:text-foreground"
            }
          >
            Contacts
          </Link>
        </li>
      </ul>
    </nav>
  );
}