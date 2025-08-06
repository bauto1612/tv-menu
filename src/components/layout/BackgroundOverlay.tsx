export function BackgroundOverlay() {
  return (
    <>
      <div className="fixed inset-0 bg-gradient-to-br from-gray-900/50 via-black to-gray-900/50" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900/20 via-transparent to-transparent" />
    </>
  )
}