import { Button } from "./Button.jsx"
import { Card } from "./Card.jsx"

export function PricingCard({
  title,
  price,
  period,
  badge,
  features,
  cta,
  finePrint,
  onSelect,
  highlight = false,
}) {
  return (
    <Card className={highlight ? "ring-2 ring-slate-900/10" : ""}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold">{title}</p>
          <p className="mt-2 text-3xl font-semibold">
            {price}
            <span className="text-base font-medium text-slate-500">/{period}</span>
          </p>
        </div>

        {badge ? (
          <span className="rounded-full bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white">
            {badge}
          </span>
        ) : null}
      </div>

      <ul className="mt-5 space-y-2 text-sm text-slate-600">
        {features.map((f) => (
          <li key={f} className="flex gap-2">
            <span className="text-slate-900">✓</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <Button className="mt-6 w-full" onClick={onSelect}>
        {cta}
      </Button>

      <p className="mt-3 text-center text-xs text-slate-500">
        {finePrint}
      </p>
    </Card>
  )
}