"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Boxes,
  FileText,
  LayoutDashboard,
  Package,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const QUICK_LINKS = [
  {
    title: "Dashboard",
    subtitle: "Overview & metrics",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Item Catalog",
    subtitle: "Browse inventory items",
    href: "/inventory",
    icon: Package,
  },
  {
    title: "Requisitions",
    subtitle: "Requests & tracking",
    href: "/requisitions",
    icon: FileText,
  },
  {
    title: "Stock Balances",
    subtitle: "Store levels & ledger",
    href: "/stock",
    icon: Boxes,
  },
];

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="relative flex min-h-svh flex-col justify-between overflow-hidden bg-[#070b1a] text-white">
      {/* Layered atmospheric lighting & architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,0,243,0.28),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(79,70,229,0.16),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
      />

      {/* Subtle crest watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 select-none opacity-[0.03]"
      >
        <Image
          src="/logo.png"
          alt=""
          fill
          sizes="520px"
          className="object-contain brightness-0 invert"
        />
      </div>

      {/* Top Institutional Bar */}
      <header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between px-6 pt-8">
        <Link href="/dashboard" className="group flex items-center gap-3.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white p-1.5 shadow-lg shadow-black/30 ring-1 ring-white/20 transition-transform duration-200 group-hover:scale-105">
            <Image
              src="/logo.png"
              alt="Jahangirnagar University Crest"
              width={32}
              height={32}
              className="h-full w-full object-contain"
              priority
            />
          </div>
          <div className="leading-tight">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-indigo-300/90">
              Jahangirnagar University
            </span>
            <span className="block text-base font-bold tracking-tight text-white">
              UniInventory
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] text-slate-300 backdrop-blur-sm sm:inline-flex">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]" />
          <span>HTTP 404 • NOT FOUND</span>
        </div>
      </header>

      {/* Main Hero */}
      <main className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-6 py-12 text-center">
        {/* Sculptural 404 Display */}
        <div className="relative select-none">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 mx-auto my-auto h-32 w-64 rounded-full bg-indigo-500/25 blur-3xl"
          />
          <p className="bg-gradient-to-b from-white via-indigo-100 to-indigo-400/50 bg-clip-text font-sans text-[7rem] font-black leading-none tracking-tighter text-transparent sm:text-[9.5rem]">
            404
          </p>
        </div>

        <div className="mt-4 space-y-3">
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
            This page could not be located
          </h1>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-slate-300/85 sm:text-base">
            The resource or route you requested does not exist, was moved, or is
            no longer available in this workspace.
          </p>
        </div>

        {/* Primary & Secondary Actions */}
        <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
            className="h-11 w-full gap-2 border-white/15 bg-white/[0.04] px-5 text-white hover:bg-white/[0.1] hover:text-white sm:w-auto"
          >
            <ArrowLeft className="size-4" />
            Go Back
          </Button>

          <Button
            asChild
            className="h-11 w-full gap-2 bg-white px-6 font-semibold text-slate-950 shadow-xl shadow-indigo-950/50 hover:bg-indigo-50 sm:w-auto"
          >
            <Link href="/dashboard">
              <LayoutDashboard className="size-4" />
              Return to Dashboard
            </Link>
          </Button>
        </div>

        {/* Quick Navigation Grid */}
        <div className="mt-12 w-full">
          <div className="mb-3 flex items-center justify-center gap-3 text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400">
            <span className="h-px w-8 bg-white/10" />
            <span>Quick Destinations</span>
            <span className="h-px w-8 bg-white/10" />
          </div>

          <div className="grid grid-cols-1 gap-3 text-left sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/35 hover:bg-white/[0.06]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-400/20">
                      <Icon className="size-4" />
                    </div>
                    <ArrowUpRight className="size-4 text-slate-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-300" />
                  </div>
                  <div className="mt-3">
                    <div className="text-xs font-semibold text-white">
                      {item.title}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-400">
                      {item.subtitle}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-2 border-t border-white/10 px-6 py-5 text-xs text-slate-400 sm:flex-row">
        <span>Department of Computer Science &amp; Engineering</span>
        <span className="text-slate-500">University Asset &amp; Inventory Portal</span>
      </footer>
    </div>
  );
}
