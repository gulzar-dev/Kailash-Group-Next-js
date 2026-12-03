/**
 * Thin champagne-gold divider used between a navy CTA band and the navy footer,
 * so the two sections read as separate blocks.
 */
export function NavySeparator({ testId = "cta-footer-separator" }) {
  return (
    <div className="bg-[#0A2540] relative z-10" data-testid={testId} aria-hidden="true">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-12">
        <div className="flex items-center gap-4">
          <span className="flex-1 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/70 to-[#C6A15B]" />
          <span className="w-2.5 h-2.5 rotate-45 bg-[#C6A15B]" />
          <span className="flex-1 h-px bg-gradient-to-l from-transparent via-[#C6A15B]/70 to-[#C6A15B]" />
        </div>
      </div>
    </div>
  );
}
