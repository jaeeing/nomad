import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MobileMenu } from "@/components/layout/mobile-menu";

const navItems = [
  { label: "도시탐색", href: "/cities" },
  { label: "랭킹", href: "/ranking" },
  { label: "커뮤니티", href: "/community" },
  { label: "지도", href: "/map" },
];

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#faf7f0]/90 backdrop-blur-md border-b border-[#d4c5a9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-xl">🌿</span>
            <span className="font-bold text-lg text-[#2d3a2e]">
              노마드코리아
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#6b7c6b] hover:text-[#4a7c59] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-2">
            <Button variant="ghost" size="sm" className="text-[#6b7c6b] hover:text-[#4a7c59]" asChild>
              <Link href="/login">로그인</Link>
            </Button>
            <Button size="sm" className="bg-[#4a7c59] hover:bg-[#3d6b4a] text-white" asChild>
              <Link href="/register">가입</Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          <MobileMenu navItems={navItems} />
        </div>
      </div>
    </header>
  );
}
