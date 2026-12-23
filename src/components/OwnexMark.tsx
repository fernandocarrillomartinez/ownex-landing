/**
 * Isotipo de Ownex: el circulo con la "C" y la porcion desplazada (trazado del
 * logo vigente desde el 21/12/2026, doc del proyecto "logo-ownex-c.md"). La
 * porcion va en verde en la marca madre y en laton en Ownex Institutional.
 */
export function OwnexMark({
  size = 28,
  ink = "#0E0F0C",
  slice = "#10B981",
  className,
}: {
  size?: number;
  ink?: string;
  slice?: string;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="8 5 88 88"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path fill={ink} d="M89.95,52.00 A40 40 0 1 1 48.00,10.05 L49.00,30.02 A20.00 20.00 0 1 0 69.98,51.00Z" />
      <path
        fill={slice}
        transform="translate(2.83 -2.83)"
        d="M52.00,10.05 A40 40 0 0 1 89.95,48.00 L69.98,49.00 A20.00 20.00 0 0 0 51.00,30.02Z"
      />
    </svg>
  );
}
