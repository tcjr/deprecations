import { defineConfig, presetWind4 } from 'unocss';
import type { Theme } from '@unocss/preset-wind4/theme';

export default defineConfig({
  content: {
    pipeline: {
      // Look for utility classes in gjs/gts files
      include: [/\.(gjs|gts|html)($|\?)/],
    },
  },
  presets: [presetWind4()],
  theme: {
    spacing: { DEFAULT: '4px' },
    font: {
      mono: "'Geist Mono', monospace",
      sans: "'Geist', system-ui, -apple-system, sans-serif",
    },
    text: {
      '2xs': { fontSize: '0.6875rem' }, // 11px
      '3xs': { fontSize: '0.625rem' }, // 10px
      '4xs': { fontSize: '0.5625rem' }, // 9px
      '5xs': { fontSize: '0.5rem' }, // 8px
    },
    colors: {
      // Minimal black & white palette with subtle grays
      bg: {
        DEFAULT: 'var(--bg)',
        subtle: 'var(--bg-subtle)',
        muted: 'var(--bg-muted)',
        elevated: 'var(--bg-elevated)',
      },
      fg: {
        DEFAULT: 'var(--fg)',
        muted: 'var(--fg-muted)',
        subtle: 'var(--fg-subtle)',
      },
      border: {
        DEFAULT: 'var(--border)',
        subtle: 'var(--border-subtle)',
        hover: 'var(--border-hover)',
      },
      accent: {
        DEFAULT: 'var(--accent)',
        fallback: 'var(--accent-muted)',
      },
    },
    animation: {
      keyframes: {
        'skeleton-pulse': '{0%, 100% { opacity: 0.4 } 50% { opacity: 0.7 }}',
        'fade-in': '{from { opacity: 0 } to { opacity: 1 }}',
        'slide-up':
          '{from { opacity: 0; transform: translateY(8px) } to { opacity: 1; transform: translateY(0) }}',
        'scale-in':
          '{from { opacity: 0; transform: scale(0.95) } to { opacity: 1; transform: scale(1) }}',
      },
      durations: {
        'skeleton-pulse': '2s',
        'fade-in': '0.3s',
        'slide-up': '0.4s',
        'scale-in': '0.2s',
      },
      timingFns: {
        'skeleton-pulse': 'ease-in-out',
        'fade-in': 'ease-out',
        'slide-up': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'scale-in': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      counts: {
        'skeleton-pulse': 'infinite',
      },
    },
  } satisfies Theme,
});
