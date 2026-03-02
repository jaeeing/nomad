import { Button } from "@/components/ui/button";
import { Users, ArrowRight } from "lucide-react";
import Link from "next/link";

export function CommunityCta() {
  return (
    <section className="py-16 bg-gradient-to-br from-emerald-700 via-teal-700 to-cyan-800 text-white overflow-hidden relative">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-56 h-56 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/4 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="flex items-center justify-center gap-2 text-emerald-300">
          <Users size={20} />
          <span className="text-sm font-semibold uppercase tracking-wide">
            커뮤니티
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
          🌏 국내 노마드 891명과
          <br />
          함께하세요
        </h2>

        <p className="text-white/75 text-lg max-w-xl mx-auto leading-relaxed">
          리뷰 작성하고, 밋업 참가하고,
          <br />
          나만의 노마드 지도를 만들어보세요
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            size="lg"
            className="bg-white text-emerald-700 hover:bg-emerald-50 gap-2 px-8 font-semibold shadow-lg"
            asChild
          >
            <Link href="/signup">
              무료로 시작하기
              <ArrowRight size={16} />
            </Link>
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="border-white/40 text-white hover:bg-white/10 px-8"
            asChild
          >
            <Link href="/about">더 알아보기</Link>
          </Button>
        </div>

        <p className="text-white/50 text-sm">
          회원가입은 무료입니다 · 언제든지 탈퇴할 수 있어요
        </p>
      </div>
    </section>
  );
}
