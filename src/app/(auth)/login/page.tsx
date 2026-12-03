import Image from "next/image";
import LoginForm from "@/components/auth/LoginForm";
import SectionHeader from "@/components/shared/SectionHeader";

export default function LoginPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      {/* LEFT SIDE INSTITUTIONAL HERO */}
      <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-[#070b1a] p-12 text-white border-r border-slate-800/80">
        {/* Layered atmospheric background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(34,0,243,0.28),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(79,70,229,0.18),transparent_55%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
        />

        {/* Subtle university crest watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 h-[440px] w-[440px] select-none opacity-[0.045]"
        >
          <Image
            src="/logo.png"
            alt=""
            fill
            sizes="440px"
            className="object-contain brightness-0 invert"
          />
        </div>

        {/* Centered institutional crest & hero copy */}
        <div className="relative z-10 my-auto mx-auto flex max-w-lg flex-col items-center space-y-7 py-8 text-center">
          <div className="flex flex-col items-center space-y-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white p-2.5 shadow-2xl shadow-black/40 ring-4 ring-white/15">
              <Image
                src="/logo.png"
                alt="Jahangirnagar University Crest"
                width={64}
                height={64}
                className="h-full w-full object-contain"
                priority
              />
            </div>

            <div className="space-y-1">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-300/90">
                Jahangirnagar University
              </span>
              <span className="block text-2xl font-bold tracking-tight text-white">
                UniInventory
              </span>
              <span className="block text-xs text-slate-400">
                Department Asset &amp; Stock Management
              </span>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.9)]" />
            <span>Campus Inventory &amp; Procurement Portal</span>
          </div>

          <div className="space-y-4">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl sm:leading-[1.15]">
              Intelligent Inventory &amp;{" "}
              <span className="bg-gradient-to-r from-white via-indigo-200 to-sky-300 bg-clip-text text-transparent">
                Requisition Control
              </span>
            </h1>
            <p className="mx-auto max-w-md text-sm leading-relaxed text-slate-300/90">
              Streamline faculty requisitions, serialized equipment custody,
              central store ledgers, and departmental approval workflows with
              complete audit accountability.
            </p>
          </div>

          <div className="h-px w-16 bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent" />
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-slate-400">
          <span>Department of Computer Science &amp; Engineering</span>
          <span className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-300">
            Internal Use Only
          </span>
        </div>
      </div>

      {/* RIGHT SIDE LOGIN FORM */}
      <div className="flex w-full flex-col items-center justify-center bg-background p-6 sm:p-10 md:p-14">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile branding header */}
          <div className="mb-4 flex items-center justify-center gap-3 lg:hidden">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-white p-1.5 shadow-sm">
              <Image
                src="/logo.png"
                alt="Jahangirnagar University Crest"
                width={32}
                height={32}
                className="h-full w-full object-contain"
                priority
              />
            </div>
            <div className="text-left">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-primary">
                Jahangirnagar University
              </span>
              <span className="block text-base font-bold tracking-tight text-foreground">
                UniInventory
              </span>
            </div>
          </div>

          <SectionHeader
            title="Sign In"
            description="Enter your institutional credentials to access your dashboard"
          />

          <LoginForm />
        </div>
      </div>
    </div>
  );
}
