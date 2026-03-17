"use client";

import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { Zap } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const Header = () => {
  const pathname = usePathname();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-50 h-12 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 border-b border-neutral-600 py-8">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <Zap size={16} className="text-primary" />
            <span className="text-sm font-bold tracking-tight">VEND</span>
          </Link>

          <nav className="flex items-center gap-1">
            <Link
              href="/"
              className={`rounded-md px-3 py-1.5 text-xs transition-colors ${
                pathname === "/"
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Browse
            </Link>

            <Link
              href="/create"
              className={`rounded-md px-3 py-1.5 text-xs transition-colors ${
                pathname === "/create"
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Deploy
            </Link>
          </nav>
        </div>

        {/* ✅ FIX: render only on client */}
        <div>{mounted && <WalletMultiButton />}</div>
      </div>
    </header>
  );
};

export default Header;
