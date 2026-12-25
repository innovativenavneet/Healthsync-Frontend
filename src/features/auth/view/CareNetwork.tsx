import { useEffect, useRef } from 'react'
import * as d3 from 'd3'

const HUB = { x: 200, y: 190 }
const ROLES = [
  { id: 'Doctor', note: 'Patients, consultations and notes', x: 200, y: 52 },
  { id: 'Patient', note: 'Appointments and your care overview', x: 66, y: 298 },
  { id: 'Admin', note: 'Dashboards and workspace operations', x: 334, y: 298 },
]

interface CareNetworkProps {
  busy: boolean
  active: string | null
  onActive: (role: string | null) => void
}

export function CareNetwork({ busy, active, onActive }: CareNetworkProps) {
  const ref = useRef<SVGSVGElement>(null)
  const busyRef = useRef(busy)
  busyRef.current = busy

  useEffect(() => {
    const svg = d3.select(ref.current)
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    svg.selectAll('*').remove()
    const links = ROLES.map((role, i) => {
      const bend = i === 0 ? 46 : i === 1 ? -34 : 34
      const mx = (HUB.x + role.x) / 2 + (i === 0 ? bend : 0)
      const my = (HUB.y + role.y) / 2 + (i === 0 ? 0 : Math.abs(bend))
      const path = svg.append('path').attr('class', 'hs-link').attr('data-role', role.id)
        .attr('d', `M${role.x},${role.y} Q${mx},${my} ${HUB.x},${HUB.y}`)
      const length = path.node()?.getTotalLength() || 0
      if (!still) {
        path.attr('stroke-dasharray', length).attr('stroke-dashoffset', length)
          .transition().delay(200 + i * 180).duration(900).ease(d3.easeCubicOut)
          .attr('stroke-dashoffset', 0)
      }
      return { path: path.node(), length }
    })
    svg.selectAll('.hs-ring').data([0, 1, 2]).join('circle')
      .attr('class', 'hs-ring').attr('cx', HUB.x).attr('cy', HUB.y).attr('r', 34)
    const dots = svg.selectAll('.hs-dot').data(d3.range(45)).join('circle')
      .attr('class', 'hs-dot').attr('r', (d) => 4.5 - (d % 5) * 0.75).attr('opacity', 0)
    svg.append('circle').attr('class', 'hs-hub').attr('cx', HUB.x).attr('cy', HUB.y).attr('r', 34)
    svg.append('path').attr('class', 'hs-cross').attr('transform', `translate(${HUB.x},${HUB.y})`)
      .attr('d', 'M-5,-16H5V-5H16V5H5V16H-5V5H-16V-5H-5Z')
    const nodes = svg.selectAll('.hs-node').data(ROLES).join('g')
      .attr('class', 'hs-node').attr('data-role', (d) => d.id)
      .attr('transform', (d) => `translate(${d.x},${d.y})`)
      .attr('tabindex', 0).attr('role', 'button')
      .attr('aria-label', (d) => `${d.id}: ${d.note}`)
      .on('mouseenter focus click', (_, d) => onActive(d.id))
      .on('mouseleave blur', () => onActive(null))
    nodes.append('circle').attr('r', still ? 40 : 0)
      .transition().delay((_, i) => 100 + i * 180).duration(700)
      .ease(d3.easeBackOut.overshoot(2)).attr('r', 40)
    nodes.append('text').attr('dy', '0.35em').text((d) => d.id)
    if (still) return
    let phase = 0
    let last = 0
    const timer = d3.timer((time) => {
      phase += (time - last) * (busyRef.current ? 0.0009 : 0.00022)
      last = time
      if (time < 1100) return
      const hit = new Set<string>()
      dots.each(function (d) {
        const n = Math.floor(d / 5)
        const tail = d % 5
        const link = links[n % 3]
        if (!link.path) return
        const position = (phase + n / 9 - tail * 0.018 + 1) % 1
        const eased = d3.easeSinInOut(position)
        const toHub = n % 2 === 1
        const point = link.path.getPointAtLength((toHub ? eased : 1 - eased) * link.length)
        if (!toHub && tail === 0 && position > 0.82) hit.add(ROLES[n % 3].id)
        d3.select(this).attr('cx', point.x).attr('cy', point.y)
          .attr('opacity', Math.min(1, Math.sin(position * Math.PI) * 2) * (1 - tail * 0.2))
      })
      nodes.classed('is-hit', (d) => hit.has(d.id))
      const cycle = (phase * 6) % 1
      const thump = (at: number) => Math.exp(-(((cycle - at) / 0.055) ** 2))
      const scale = 1 + 0.1 * thump(0.15) + 0.06 * thump(0.38)
      svg.selectAll('.hs-hub').attr('r', 34 * scale)
      svg.select('.hs-cross').attr('transform', `translate(${HUB.x},${HUB.y}) scale(${scale})`)
      svg.selectAll('.hs-ring').each(function (_, i) {
        const position = (phase * 1.6 + i / 3) % 1
        d3.select(this).attr('r', 34 + position * 46).attr('opacity', (1 - position) * 0.5)
      })
    })
    return () => timer.stop()
  }, [onActive])

  useEffect(() => {
    d3.select(ref.current).selectAll('[data-role]')
      .classed('is-on', function () { return (this as SVGElement).dataset.role === active })
  }, [active])

  return <svg ref={ref} viewBox="0 0 400 350" className="hs-net" />
}
