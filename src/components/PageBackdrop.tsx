/** Paper-white canvas — stage carries the grid, not a busy wash. */
export function PageBackdrop() {
  return <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-paper" />
}
