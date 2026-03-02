import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

const benefits = ["도시 리뷰 작성", "커뮤니티 참여", "북마크 저장", "맞춤 추천"];

export default function RegisterPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-20"
      style={{
        background: "linear-gradient(135deg, #e8f4e8 0%, #faf7f0 40%, #f5e6c8 100%)",
      }}
    >
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <span className="text-2xl">🌿</span>
            <span className="font-bold text-xl text-[#2d3a2e]">노마드코리아</span>
          </Link>
          <h1 className="text-2xl font-bold text-[#2d3a2e]">노마드 여정을 시작하세요</h1>
          <p className="text-[#6b7c6b] mt-1 text-sm">무료로 가입하고 모든 기능을 이용하세요</p>

          {/* Benefits */}
          <div className="flex flex-wrap justify-center gap-1.5 mt-3">
            {benefits.map((b) => (
              <Badge
                key={b}
                variant="secondary"
                className="bg-white/80 text-[#4a7c59] border border-[#d4c5a9] rounded-full text-xs"
              >
                ✓ {b}
              </Badge>
            ))}
          </div>
        </div>

        {/* Form Card */}
        <div
          className="rounded-2xl p-8 space-y-5"
          style={{
            background: "#fefcf7",
            border: "1px solid #d4c5a9",
            boxShadow: "0 4px 24px rgba(74,124,89,0.08)",
          }}
        >
          {/* Name */}
          <div className="space-y-1.5">
            <Label htmlFor="name" className="text-sm font-medium text-[#2d3a2e]">
              이름
            </Label>
            <Input
              id="name"
              type="text"
              placeholder="홍길동"
              className="h-11 bg-white border-[#d4c5a9] focus-visible:ring-[#4a7c59] text-[#2d3a2e] placeholder:text-[#aaaaaa] rounded-xl"
            />
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <Label htmlFor="email" className="text-sm font-medium text-[#2d3a2e]">
              이메일
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="hello@nomad.kr"
              className="h-11 bg-white border-[#d4c5a9] focus-visible:ring-[#4a7c59] text-[#2d3a2e] placeholder:text-[#aaaaaa] rounded-xl"
            />
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <Label htmlFor="password" className="text-sm font-medium text-[#2d3a2e]">
              비밀번호
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="8자 이상 입력하세요"
              className="h-11 bg-white border-[#d4c5a9] focus-visible:ring-[#4a7c59] text-[#2d3a2e] rounded-xl"
            />
          </div>

          {/* Confirm Password */}
          <div className="space-y-1.5">
            <Label htmlFor="confirmPassword" className="text-sm font-medium text-[#2d3a2e]">
              비밀번호 확인
            </Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="비밀번호를 다시 입력하세요"
              className="h-11 bg-white border-[#d4c5a9] focus-visible:ring-[#4a7c59] text-[#2d3a2e] rounded-xl"
            />
          </div>

          {/* Terms */}
          <p className="text-xs text-[#6b7c6b] leading-relaxed">
            가입하면 노마드코리아의{" "}
            <Link href="/terms" className="text-[#4a7c59] hover:underline">
              이용약관
            </Link>
            과{" "}
            <Link href="/privacy" className="text-[#4a7c59] hover:underline">
              개인정보처리방침
            </Link>
            에 동의하는 것으로 간주됩니다.
          </p>

          {/* Submit */}
          <Button
            className="w-full h-11 text-white font-medium rounded-xl"
            style={{ background: "#4a7c59" }}
          >
            무료 가입하기
          </Button>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#e8dcc8]" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-[#fefcf7] px-3 text-[#6b7c6b]">또는</span>
            </div>
          </div>

          {/* Social */}
          <Button
            variant="outline"
            className="w-full h-11 border-[#d4c5a9] text-[#2d3a2e] hover:bg-[#f0e8d5] rounded-xl font-medium"
          >
            <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Google로 계속하기
          </Button>
        </div>

        {/* Login Link */}
        <p className="text-center text-sm text-[#6b7c6b] mt-6">
          이미 계정이 있으신가요?{" "}
          <Link
            href="/login"
            className="font-medium text-[#4a7c59] hover:text-[#3d6b4a] transition-colors"
          >
            로그인하기
          </Link>
        </p>
      </div>
    </div>
  );
}
