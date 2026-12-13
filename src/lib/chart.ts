type Point = readonly [number, number]

/**
 * Builds a smooth Catmull-Rom-ish bezier path for a small chart viewBox.
 * Values are plotted on a zero baseline so the area reads honestly.
 */
function smoothPath(points: Point[]): string {
  if (points.length === 0) return ''
  if (points.length === 1) {
    const [x, y] = points[0]
    return `M ${x.toFixed(2)} ${y.toFixed(2)}`
  }

  const d: string[] = [`M ${points[0][0].toFixed(2)} ${points[0][1].toFixed(2)}`]

  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] ?? points[i]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2] ?? p2

    const c1x = p1[0] + (p2[0] - p0[0]) / 6
    const c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6
    const c2y = p2[1] - (p3[1] - p1[1]) / 6

    d.push(
      `C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`,
    )
  }

  return d.join(' ')
}

export type ChartGeometry = {
  line: string
  area: string
  outflowLine: string
  peak: { xPct: number; yPct: number }
  peakIndex: number
  last: { xPct: number; yPct: number }
}

export function buildChart(inflow: number[], outflow: number[]): ChartGeometry {
  const width = 640
  const height = 180
  const padTop = 18
  const padBottom = 8
  const usable = height - padTop - padBottom

  const max = Math.max(...inflow, ...outflow, 1)
  const x = (i: number) => (i / Math.max(inflow.length - 1, 1)) * width
  const y = (value: number) => padTop + (1 - value / max) * usable

  const inflowPoints: Point[] = inflow.map((value, i) => [x(i), y(value)])
  const outflowPoints: Point[] = outflow.map((value, i) => [x(i), y(value)])

  const peakIndex = inflow.indexOf(Math.max(...inflow))
  const peakPoint = inflowPoints[peakIndex]

  const line = smoothPath(inflowPoints)

  return {
    line,
    area: `${line} L ${width} ${height} L 0 ${height} Z`,
    outflowLine: smoothPath(outflowPoints),
    peak: {
      xPct: (peakPoint[0] / width) * 100,
      yPct: (peakPoint[1] / height) * 100,
    },
    peakIndex,
    last: (() => {
      const point = inflowPoints[inflowPoints.length - 1]
      return { xPct: (point[0] / width) * 100, yPct: (point[1] / height) * 100 }
    })(),
  }
}

/**
 * Axis ticks are expressed in thousands of USD.
 * Rounded on thousands *before* scaling, so 280 -> "$280k" (not "$0k").
 */
export function formatAxisTick(value: number): string {
  if (value <= 0) return '$0'
  if (value >= 1000) {
    const millions = value / 1000
    return `$${millions % 1 === 0 ? millions.toFixed(0) : millions.toFixed(1)}M`
  }
  return `$${Math.round(value)}k`
}
