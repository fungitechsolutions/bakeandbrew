import Link from "next/link";
import { ArrowLeftIcon } from "@phosphor-icons/react/ssr";
import { cutouts } from "@/components/site/cutouts";
import { LiquidReveal } from "@/components/site/liquid-reveal";
import { SiteLogo } from "@/components/site/logo";

/** Form on one half, the hero's cut-out and a line of copy on the other. */
export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <main className="grid min-h-svh bg-paper font-site text-ink lg:grid-cols-2">
      <div className="flex flex-col">
        <header className="flex items-center justify-between gap-4 px-6 pt-6 sm:px-10 sm:pt-8">
          <SiteLogo />
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-[0.8125rem] text-ink-muted outline-none hover:text-ink focus-visible:text-ink"
          >
            <ArrowLeftIcon
              aria-hidden
              className="size-3.5 transition-transform duration-300 ease-out-expo group-hover:-translate-x-0.5"
            />
            <span className="link-underline group-hover:bg-size-[100%_1px] group-focus-visible:bg-size-[100%_1px]">
              Back to site
            </span>
          </Link>
        </header>
        <div className="flex flex-1 items-center justify-center px-6 py-14 sm:px-10">
          {children}
        </div>
      </div>

      <div className="relative isolate hidden flex-col items-center justify-center gap-6 overflow-hidden bg-surface p-12 lg:flex">
        <LiquidReveal
          base={cutouts.cup}
          reveal={cutouts.pie}
          label="A cappuccino with latte art that turns into a lattice pie"
          idle="drift"
          rings
          still="split"
          preload
          className="w-[min(100%,36rem,62svh)]"
        />
        <p className="display relative max-w-lg text-center text-5xl xl:text-6xl">
          Every great cup starts with a <em>first lesson.</em>
        </p>
      </div>
    </main>
  );
}
