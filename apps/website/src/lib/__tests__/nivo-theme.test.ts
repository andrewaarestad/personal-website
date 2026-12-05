import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it, expect } from "vitest";
import { CHART_PALETTE, chartColors } from "../nivo-theme";

// Nivo needs literal colors, so nivo-theme.ts mirrors CSS variables as hex.
// These tests fail when either side changes without the other.

const css = readFileSync(join(__dirname, "../../app/globals.css"), "utf8");
const darkStart = css.indexOf(".dark {");
const blocks = { light: css.slice(0, darkStart), dark: css.slice(darkStart) };

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
  };
  return [f(0), f(8), f(4)];
}

function cssVar(mode: "light" | "dark", name: string): [number, number, number] {
  const match = new RegExp(`--${name}:\\s*([\\d.]+)\\s+([\\d.]+)%\\s+([\\d.]+)%`).exec(
    blocks[mode]
  );
  if (!match) throw new Error(`--${name} not found in the ${mode} block of globals.css`);
  const [, h, s, l] = match.map(Number);
  return hslToRgb(h!, s! / 100, l! / 100);
}

function hex(value: string): [number, number, number] {
  return [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16)) as [number, number, number];
}

/** Within rounding of the HSL percentages. */
function expectClose(actual: string, expected: [number, number, number]) {
  hex(actual).forEach((channel, i) =>
    expect(Math.abs(channel - expected[i]!)).toBeLessThanOrEqual(2)
  );
}

describe("chart colors match the CSS design tokens", () => {
  const tokens = {
    textPrimary: "text-primary",
    textSecondary: "text-secondary",
    border: "border-light",
    surface: "card",
  } as const;

  for (const mode of ["light", "dark"] as const) {
    for (const [key, variable] of Object.entries(tokens)) {
      it(`${mode} ${key} = --${variable}`, () => {
        expectClose(CHART_PALETTE[mode][key as keyof typeof tokens], cssVar(mode, variable));
      });
    }
  }

  it.each([
    ["brand", "brand"],
    ["brandSecondary", "brand-secondary"],
    ["highlight", "highlight"],
    ["success", "success"],
    ["warning", "warning"],
  ] as const)("%s = --%s", (key, variable) => {
    expectClose(chartColors[key], cssVar("light", variable));
  });
});
