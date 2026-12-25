import { m, type Variants } from 'motion/react'
import {
  ArrowUpRight,
  Bug,
  GitMerge,
  Layers,
  LayoutDashboard,
  MessagesSquare,
  type LucideIcon,
} from 'lucide-react'
import { revealViewport, staggerChildren } from '../animations/variants'
import { Counter } from '../components/Counter'
import { TiltCard } from '../components/TiltCard'
import { stats } from '../data/profile'
import { projects } from '../data/projects'
import './Impact.css'

const icons: LucideIcon[] = [GitMerge, Layers, Bug, LayoutDashboard, MessagesSquare]

/** Cards swing up out of the page, like panels rising onto a desk. */
const rise: Variants = {
  hidden: { opacity: 0, rotateX: -32, y: 40 },
  visible: {
    opacity: 1,
    rotateX: 0,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
}

const demos = projects.filter((p) => p.live)

export function Impact() {
  return (
    <section id="impact" className="section impact" aria-labelledby="impact-title">
      <div className="container">
        <header className="impact__header">
          <p className="section-heading__eyebrow mono">
            <span className="section-heading__index">00</span>
            <span aria-hidden="true">/</span>
            Impact
          </p>
          <h2 id="impact-title" className="impact__title">
            Code reviewed and merged by <span className="gradient-text">external maintainers.</span>
          </h2>
        </header>

        <m.ul
          className="impact__grid"
          variants={staggerChildren(0.09)}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
        >
          {stats.map((stat, i) => {
            const Icon = icons[i % icons.length]
            return (
              <m.li key={stat.label} variants={rise} className="impact__cell">
                <TiltCard className="impact-card glass" maxTilt={8}>
                  <span className="impact-card__icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.8} />
                  </span>
                  <Counter
                    value={stat.value}
                    suffix={stat.suffix}
                    className="impact-card__value gradient-text"
                  />
                  <p className="impact-card__label">{stat.label}</p>
                  <p className="impact-card__context">{stat.context}</p>
                </TiltCard>
              </m.li>
            )
          })}
        </m.ul>

        <nav className="demos" aria-label="Live demos">
          <p className="demos__title">
            Don’t take my word for it. <span>Open {demos.length} live projects:</span>
          </p>
          <ul className="demos__list">
            {demos.map((p) => (
              <li key={p.id}>
                <a className="demos__link" href={p.live} target="_blank" rel="noopener noreferrer">
                  {p.title}
                  <ArrowUpRight size={15} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
