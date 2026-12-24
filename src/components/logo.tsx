/** Nueve hojas de iraca que forman la media luna del abanico, con su aro. */
const HOJAS =
  "M31.0 1.5Q70.0 -2.4 92.6 16.3Q64.9 26.2 29.6 9.2Z" +
  "M28.6 12.0Q66.6 21.6 81.4 47.0Q52.0 46.8 24.7 18.7Z" +
  "M22.7 21.1Q55.2 43.1 60.4 72.0Q32.9 61.8 16.8 26.1Z" +
  "M14.2 27.6Q37.1 59.4 32.1 88.3Q9.7 69.3 6.9 30.2Z" +
  "M3.9 30.8Q14.6 68.5 0.0 94.0Q-14.6 68.5 -3.9 30.8Z" +
  "M-6.9 30.2Q-9.7 69.3 -32.1 88.3Q-37.1 59.4 -14.2 27.6Z" +
  "M-16.8 26.1Q-32.9 61.8 -60.4 72.0Q-55.2 43.1 -22.7 21.1Z" +
  "M-24.7 18.7Q-52.0 46.8 -81.4 47.0Q-66.6 21.6 -28.6 12.0Z" +
  "M-29.6 9.2Q-64.9 26.2 -92.6 16.3Q-70.0 -2.4 -31.0 1.5Z";

/** Toma el color del texto. Es decorativo: el nombre va aparte. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="-96 -24 192 120" className={className} aria-hidden="true">
      <path d={HOJAS} fill="currentColor" />
      <circle r="19" fill="none" stroke="currentColor" strokeWidth="8" />
    </svg>
  );
}
