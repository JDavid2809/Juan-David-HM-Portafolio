export function PortalStaticFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden bg-[linear-gradient(145deg,#1D4ED8_0%,#2563EB_45%,#93C5FD_100%)] dark:bg-[linear-gradient(145deg,#06102A_0%,#1D4ED8_52%,#60A5FA_100%)]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(219,234,254,0.38)_0%,rgba(37,99,235,0.12)_45%,rgba(7,9,14,0.28)_100%)]" />
    </div>
  );
}
