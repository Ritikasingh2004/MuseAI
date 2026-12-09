
import { cn } from '@/lib/utils';

/**
 * Subtle light background for Muse AI.
 * Uses soft blue gradients and a delicate grid.
 * No dark overlays, stars, or warm orange lighting.
 */

export default function AnimatedBackground({
  className = '',
  variant = 'page',
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden',
        className,
      )}
    >
      {/* Main soft blue background glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% 0%, rgb(219 234 254 / 0.65) 0%, transparent 75%)',
        }}
      />

      {/* Upper blue ambient glow */}
      <div
        className="absolute left-1/2 top-[-20rem] h-[42rem] w-[58rem] -translate-x-1/2 rounded-full blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgb(191 219 254 / 0.38) 0%, rgb(219 234 254 / 0.15) 45%, transparent 72%)',
        }}
      />

      {/* Secondary glow for page layouts */}
      {variant === 'page' && (
        <div
          className="absolute bottom-[-18rem] right-[-12rem] h-[38rem] w-[38rem] rounded-full blur-[110px]"
          style={{
            background:
              'radial-gradient(circle, rgb(219 234 254 / 0.45) 0%, transparent 70%)',
          }}
        />
      )}

      {/* Very subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(rgb(148 163 184 / 0.12) 1px, transparent 1px), linear-gradient(90deg, rgb(148 163 184 / 0.12) 1px, transparent 1px)',
          backgroundSize: '88px 88px',
          maskImage:
            'radial-gradient(ellipse 70% 60% at 50% 0%, black, transparent 85%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 70% 60% at 50% 0%, black, transparent 85%)',
        }}
      />
    </div>
  );
}
