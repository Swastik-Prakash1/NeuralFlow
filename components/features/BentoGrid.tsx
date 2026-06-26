import SvgIcon from '@/components/ui/SvgIcon'
import type { Feature } from '@/lib/features'

interface Props {
  features: Feature[]
  activeIndex: number | null
  onHover: (index: number | null) => void
}

export default function BentoGrid({ features, activeIndex, onHover }: Props) {
  return (
    <div className="bento-grid" role="list" aria-label="Platform features">
      {features.map((feature, i) => (
        <article
          key={feature.id}
          role="listitem"
          className={`bento-card ${feature.size === 'large' ? 'bento-card--large' : ''} ${
            activeIndex === i ? 'bento-card--active' : ''
          }`}
          onMouseEnter={() => onHover(i)}
          onMouseLeave={() => onHover(null)}
          onFocus={() => onHover(i)}
          onBlur={() => onHover(null)}
          tabIndex={0}
          aria-label={`${feature.title} — ${feature.subtitle}`}
        >
          <div className="bento-card__header">
            <div className="bento-card__icon">
              <SvgIcon name={feature.icon} size={22} />
            </div>
            <span className="bento-card__stat">{feature.stat}</span>
          </div>
          <div className="bento-card__content">
            <h3 className="bento-card__title">{feature.title}</h3>
            <p className="bento-card__subtitle">{feature.subtitle}</p>
            <p className="bento-card__description">{feature.description}</p>
          </div>
        </article>
      ))}
    </div>
  )
}
