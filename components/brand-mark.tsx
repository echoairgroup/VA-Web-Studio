import Link from "next/link";

type BrandMarkProps = { compact?: boolean; light?: boolean };

export function BrandMark({ compact = false, light = false }: BrandMarkProps) {
  return (
    <Link href="/" className={"brand" + (light ? " brand--light" : "") + (compact ? " brand--compact" : "")} aria-label="VA Web Studio home">
      <span className="brand__symbol" aria-hidden="true"><span>VA</span><i /></span>
      {!compact && <span className="brand__wordmark"><strong>VA Web Studio</strong><small>Virtual airline web development</small></span>}
    </Link>
  );
}