export function FooterWave() {
  return (
    <div aria-hidden="true" className="w-full overflow-hidden leading-none">
      <svg
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        className="block h-[44px] w-full -mb-px sm:h-[68px] lg:h-[92px]"
      >
        <path
          d="M0,74 C260,68 480,38 760,34 C1020,30 1220,4 1440,10 L1440,96 L0,96 Z"
          fill="var(--accent)"
        />
      </svg>
    </div>
  );
}
