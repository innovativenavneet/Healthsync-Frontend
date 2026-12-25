import { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import { PASTED_AUTH_TEXT } from '../../../constants'
import { SCRIBE_DEMO_TEMPS } from '../model/auth.model'

interface ScribeDemoProps {
  busy: boolean
}

export function ScribeDemo({ busy }: ScribeDemoProps) {
  const ref = useRef<SVGSVGElement>(null)
  const busyRef = useRef(busy)
  busyRef.current = busy

  useEffect(() => {
    const svg = d3.select(ref.current)
    svg.selectAll('*').remove()

    const text = (x: number, y: number, cls: string, str = '') =>
      svg.append('text').attr('x', x).attr('y', y).attr('class', cls).text(str)

    const bars = svg
      .selectAll('.hs-bar')
      .data(d3.range(38))
      .join('rect')
      .attr('class', 'hs-bar')
      .attr('x', (i) => 16 + i * 9.8)
      .attr('width', 4)
      .attr('rx', 2)
    const status = text(200, 80, 'hs-status')

    svg
      .append('rect')
      .attr('class', 'hs-paper')
      .attr('x', 20)
      .attr('y', 98)
      .attr('width', 360)
      .attr('height', 244)
      .attr('rx', 16)
    text(42, 138, 'hs-rx', PASTED_AUTH_TEXT.scribeRxSymbol)
    text(358, 130, 'hs-small hs-end', PASTED_AUTH_TEXT.scribeExampleDraft)
    const rxLines = PASTED_AUTH_TEXT.scribeRxLines
    const lines = rxLines.map((_, i) =>
      text(80, 134 + i * 28, i ? 'hs-line' : 'hs-line hs-drug'),
    )

    svg.append('path').attr('class', 'hs-rule').attr('d', 'M42,214H358')
    text(42, 238, 'hs-small', PASTED_AUTH_TEXT.scribeTempLabel)

    const temps = [...SCRIBE_DEMO_TEMPS]
    const x = d3.scalePoint<number>(d3.range(temps.length), [52, 348])
    const y = d3.scaleLinear([98, 102.5], [306, 256])
    const lineGen = d3
      .line<number>()
      .x((_, i) => x(i) ?? 0)
      .y((d) => y(d))
      .curve(d3.curveMonotoneX)
    const trend = svg
      .append('path')
      .attr('class', 'hs-trend')
      .attr('d', lineGen(temps) ?? '')
    const len = trend.node()?.getTotalLength() ?? 0
    trend.attr('stroke-dasharray', len)

    const points = svg
      .selectAll('.hs-point')
      .data(temps)
      .join('g')
      .attr('class', 'hs-point')
      .attr('transform', (d, i) => `translate(${x(i) ?? 0},${y(d)})`)
    points.append('circle').attr('r', 4)
    points.append('text').attr('y', 22).text((d) => d)

    const total = rxLines.join('').length
    const draw = (sec: number, t: number) => {
      const listening = sec < 3
      bars.each(function (i) {
        const amp = listening
          ? 6 + 38 * Math.abs(Math.sin(t / 190 + i * 0.7) * Math.sin(t / 530 + i * 0.23))
          : 4
        d3.select(this).attr('height', amp).attr('y', 34 - amp / 2)
      })
      status.text(
        listening
          ? PASTED_AUTH_TEXT.scribeListening
          : sec < 7
            ? PASTED_AUTH_TEXT.scribeWriting
            : PASTED_AUTH_TEXT.scribeReady,
      )
      let left = Math.floor(total * Math.min(1, Math.max(0, (sec - 3) / 4)))
      lines.forEach((line, i) => {
        line.text(rxLines[i].slice(0, left))
        left = Math.max(0, left - rxLines[i].length)
      })
      const drawn = Math.min(1, Math.max(0, (sec - 6.5) / 2))
      trend.attr('stroke-dashoffset', len * (1 - drawn))
      points.attr('opacity', (_, i) => (drawn > 0 && drawn >= i / 4 ? 1 : 0))
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      draw(10, 0)
      return
    }
    let clock = 0
    let last = 0
    const timer = d3.timer((t) => {
      clock += ((t - last) / 1000) * (busyRef.current ? 2.5 : 1)
      last = t
      draw(clock % 12, t)
    })
    return () => timer.stop()
  }, [])

  return (
    <svg
      ref={ref}
      viewBox="0 0 400 350"
      className="hs-net"
      role="img"
      aria-label={PASTED_AUTH_TEXT.scribeAriaLabel}
    />
  )
}
