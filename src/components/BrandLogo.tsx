/**
 * Calistify wordmark.
 *
 * The supplied artwork is named by ink colour: the dark-ink logo reads on a
 * light background, the pale-ink logo reads on the dark theme. Both are shown
 * and swapped by the `light` / `dark` class on <html>, so the correct one
 * paints on the first frame without waiting for React state.
 */
export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <>
      <img
        src="/assets/logo-on-dark.png"
        alt="Calistify"
        width={254}
        height={140}
        className={`hidden dark:block ${className}`}
      />
      <img
        src="/assets/logo-on-light.png"
        alt=""
        aria-hidden="true"
        width={266}
        height={140}
        className={`hidden [.light_&]:block ${className}`}
      />
    </>
  );
}
