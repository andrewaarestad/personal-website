import type { PartialTheme } from "@nivo/theming";

/**
 * Shared Nivo chart theme matching the Electric Modern design system
 *
 * This theme ensures all charts across the site have consistent:
 * - Typography (the site's Inter, via the next/font CSS variable)
 * - Colors (infrastructure colors adapt to light/dark mode; brand colors remain consistent)
 * - Spacing and sizing
 * - Grid and axis styling
 *
 * Usage:
 * ```tsx
 * 'use client'
 * import { useTheme } from 'next-themes';
 * import { getNivoTheme } from "@/lib/nivo-theme";
 *
 * function MyChart() {
 *   const { resolvedTheme } = useTheme();
 *   const theme = getNivoTheme(resolvedTheme === 'dark');
 *   return <ResponsiveLine theme={theme} ... />
 * }
 * ```
 */
/** next/font registers Inter under a generated name; the CSS variable points at it. */
const FONT_FAMILY = "var(--font-inter), system-ui, -apple-system, sans-serif";

/**
 * The design tokens the chart theme uses, as hex (Nivo needs literal colors).
 * They mirror variables in app/globals.css; a test keeps them in sync.
 */
export const CHART_PALETTE = {
  light: {
    textPrimary: "#181B20", // --text-primary
    textSecondary: "#6B7280", // --text-secondary
    border: "#E5E7EB", // --border-light
    surface: "#FFFFFF", // --card
  },
  dark: {
    textPrimary: "#E5E7EB", // --text-primary
    textSecondary: "#9BA0AB", // --text-secondary
    border: "#242B38", // --border-light
    surface: "#161A22", // --card
  },
} as const;

export function getNivoTheme(isDark: boolean): PartialTheme {
  const c = CHART_PALETTE[isDark ? "dark" : "light"];
  return {
    // Typography - the site's sans font
    text: {
      fontFamily: FONT_FAMILY,
      fontSize: 14,
      fill: c.textSecondary, // text-secondary
    },

    // Background
    background: "transparent",

    // Axis styling
    axis: {
      domain: {
        line: {
          stroke: c.border, // border-light
          strokeWidth: 1,
        },
      },
      ticks: {
        line: {
          stroke: c.border, // border-light
          strokeWidth: 1,
        },
        text: {
          fill: c.textSecondary, // text-secondary
          fontSize: 12,
          fontFamily: FONT_FAMILY,
        },
      },
      legend: {
        text: {
          fill: c.textPrimary, // text-primary
          fontSize: 14,
          fontWeight: 600,
          fontFamily: FONT_FAMILY,
        },
      },
    },

    // Grid styling
    grid: {
      line: {
        stroke: c.border, // border-light
        strokeWidth: 1,
        strokeDasharray: "4 4", // Subtle dashed grid
      },
    },

    // Legends
    legends: {
      text: {
        fill: c.textPrimary, // text-primary
        fontSize: 14,
        fontFamily: FONT_FAMILY,
      },
      ticks: {
        line: {
          stroke: c.border,
          strokeWidth: 1,
        },
        text: {
          fill: c.textSecondary,
          fontSize: 12,
        },
      },
    },

    // Tooltip styling
    tooltip: {
      container: {
        background: c.surface, // card surface
        color: c.textPrimary, // text-primary
        fontSize: 14,
        borderRadius: "0.5rem", // --radius
        boxShadow: isDark
          ? "0 10px 25px -5px rgb(0 0 0 / 0.5), 0 8px 10px -6px rgb(0 0 0 / 0.3)"
          : "0 10px 25px -5px rgb(0 0 0 / 0.15), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
        padding: "12px 16px",
        border: `1px solid ${c.border}`, // border-light
        fontFamily: FONT_FAMILY,
      },
      basic: {
        whiteSpace: "pre-wrap",
        display: "flex",
        alignItems: "center",
      },
      chip: {
        marginRight: 8,
      },
      table: {},
      tableCell: {
        padding: "4px 8px",
      },
      tableCellValue: {
        fontWeight: 600,
      },
    },

    // Labels
    labels: {
      text: {
        fill: c.textPrimary, // text-primary
        fontSize: 12,
        fontWeight: 600,
        fontFamily: FONT_FAMILY,
      },
    },

    // Dots
    dots: {
      text: {
        fill: c.textPrimary,
        fontSize: 12,
        fontFamily: FONT_FAMILY,
      },
    },

    // Markers
    markers: {
      lineColor: c.border,
      lineStrokeWidth: 1,
      text: {
        fill: c.textPrimary,
        fontSize: 12,
        fontFamily: FONT_FAMILY,
        outlineWidth: 0,
        outlineColor: "transparent",
        outlineOpacity: 1,
      },
    },

    // Annotations
    annotations: {
      text: {
        fill: c.textPrimary,
        fontSize: 12,
        fontFamily: FONT_FAMILY,
        outlineWidth: 2,
        outlineColor: c.surface,
      },
      link: {
        stroke: c.border,
        strokeWidth: 1,
        outlineWidth: 2,
        outlineColor: c.surface,
      },
      outline: {
        stroke: c.border,
        strokeWidth: 2,
        outlineWidth: 2,
        outlineColor: c.surface,
      },
      symbol: {
        fill: c.border,
        outlineWidth: 2,
        outlineColor: c.surface,
      },
    },
  };
}

/**
 * Brand color palette for chart data series
 * Use these for consistent, accessible data visualization
 */
export const chartColors = {
  // Primary brand colors
  brand: "#EF4444", // Bright Red (--brand)
  brandSecondary: "#06B6D4", // Cyan (--brand-secondary)
  highlight: "#84CC16", // Lime (--highlight)

  // Semantic colors
  success: "#21C45D", // Success green (--success)
  warning: "#F97015", // Warning orange (--warning)
  error: "#EF4444", // Error red
  info: "#3B82F6", // Info blue

  // Extended palette for multi-series charts
  palette: [
    "#06B6D4", // Cyan - primary for most charts
    "#EF4444", // Red
    "#84CC16", // Lime
    "#21C45D", // Green (success)
    "#F97015", // Orange (warning)
    "#3B82F6", // Blue
    "#8B5CF6", // Purple
    "#EC4899", // Pink
  ],
};

/**
 * Common motion config for smooth, polished animations
 * Matches the site's 600ms fadeInUp animations
 */
export const chartMotionConfig = {
  mass: 1,
  tension: 170,
  friction: 26,
  clamp: false,
  precision: 0.01,
  velocity: 0,
} as const;
