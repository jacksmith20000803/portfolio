/** Fixed full-viewport gradient canvas — sits behind all page content. */
export function SiteBackground() {
  return (
    <div className="site-bg-root" aria-hidden="true">
      <div className="site-bg-base" />
      <div className="site-bg-aurora site-bg-aurora--1" />
      <div className="site-bg-aurora site-bg-aurora--2" />
      <div className="site-bg-aurora site-bg-aurora--3" />
      <div className="site-bg-aurora site-bg-aurora--4" />
      <div className="site-bg-mesh" />
      <div className="site-bg-shimmer" />
      <div className="site-bg-noise noise" />
    </div>
  )
}
