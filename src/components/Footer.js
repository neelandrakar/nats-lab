import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="container footer-inner items-center">
        <Link href="/" className="flex items-center gap-2" aria-label="Nats LAB Home">
          <Image
            src="/logo-horizontal.png"
            alt="Nats LAB"
            width={130}
            height={26}
            className="h-6 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
          />
        </Link>
        <div className="flex flex-wrap items-center gap-4 text-xs text-[#6d6d68]">
          <span>© 2026 NATS Lab · Software • Web • Automation</span>
          <span className="hidden sm:inline text-[#deddd6]">•</span>
          <Link href="/privacy" className="hover:text-[#171717] transition-colors underline-offset-4 hover:underline">
            Privacy Policy
          </Link>
          <span className="text-[#deddd6]">•</span>
          <Link href="/terms" className="hover:text-[#171717] transition-colors underline-offset-4 hover:underline">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
