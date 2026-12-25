import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FinalCtaBanner() {
  return (
    <section className="border-t border-border py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className="relative overflow-hidden rounded-2xl p-8 text-white shadow-lg sm:p-12"
          style={{
            background: "linear-gradient(110deg, #122b66 0%, #14499b 52%, #0891b2 100%)",
          }}
        >
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">
                UNDUNK Technologies Private Limited
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to Build a Digital Product or Scale Your Marketing?
              </h2>
              <p className="text-base text-sky-100/90">
                Share your software goals, brand launch, or advertising requirements—our team replies within 24 hours with a tailored roadmap and quote.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/connect"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#122b66] shadow-sm transition-colors hover:bg-sky-50"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
