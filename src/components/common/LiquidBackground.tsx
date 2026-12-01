import desktopSrc from '@/assets/images/liquid-bg.webp'
import tabletSrc from '@/assets/images/liquid-bg-md.webp'
import mobileSrc from '@/assets/images/liquid-bg-mobile.webp'

/**
 * Fixed, full-viewport liquid wallpaper that sits behind all interface layers.
 *
 * Layers (back to front):
 *  1. wallpaper image  - object-cover keeps proportions; never stretched
 *  2. ambient light    - soft cool light from the top-left, warm bronze glow bottom-right
 *  3. scrim            - gentle darkening so text on glass keeps its contrast
 */
export function LiquidBackground() {
  return (
    <div className="liquid-bg" aria-hidden="true">
      <picture>
        <source media="(max-width: 640px)" srcSet={mobileSrc} />
        <source media="(max-width: 1100px)" srcSet={tabletSrc} />
        <img className="liquid-bg__image" src={desktopSrc} alt="" decoding="async" fetchPriority="high" />
      </picture>
      <div className="liquid-bg__light" />
      <div className="liquid-bg__scrim" />
    </div>
  )
}
