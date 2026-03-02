import { useEffect, useMemo, useState } from "react"
import { Toggle } from "./components/Toggle.jsx"
import { PricingCard } from "./components/PricingCard.jsx"
import { Button } from "./components/Button.jsx"
import { Input } from "./components/Input.jsx"
import { Card } from "./components/Card.jsx"
import { Modal } from "./components/Modal.jsx"

export default function App() {
  const [billing, setBilling] = useState("monthly")

  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState(null) // { name, price, period }
  const [step, setStep] = useState(1)

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [submitting, setSubmitting] = useState(false)

  const [variant, setVariant] = useState("A")

  useEffect(() => {
    const stored = localStorage.getItem("paywall_variant")
    if (stored === "A" || stored === "B") {
      setVariant(stored)
      return
    }

    const v = Math.random() < 0.5 ? "A" : "B"
    localStorage.setItem("paywall_variant", v)
    setVariant(v)
  }, [])

  const emailError =
    email && !/^\S+@\S+\.\S+$/.test(email) ? "Enter a valid email address." : ""

  const plans = useMemo(() => {
    const period = billing === "monthly" ? "mo" : "yr"

    return [
      {
        name: "Starter",
        price: billing === "monthly" ? 9 : 75,
        period,
        features: ["Basic tracking", "Weekly reminders", "Email support"],
        cta: "Choose Starter",
        finePrint: "Cancel anytime.",
      },
      {
        name: "Plus",
        price: billing === "monthly" ? 19 : 159,
        period,
        badge: variant === "A" ? "Recommended" : "Best value",
        highlight: true,
        cta: variant === "A" ? "Choose Plus" : "Start free trial",
        finePrint: variant === "A" ? "Cancel anytime." : "No commitment. 1-click cancel.",
        features: ["Everything in Starter", "Guided onboarding", "Priority support"],
      },
      {
        name: "Pro",
        price: billing === "monthly" ? 39 : 319,
        period,
        features: ["Everything in Plus", "Advanced insights", "Team features"],
        cta: "Choose Pro",
        finePrint: "Cancel anytime.",
      },
    ]
  }, [billing, variant])

  function openCheckout(planName) {
    console.log("[track] paywall_select_plan", { planName, billing, variant })
    const plan = plans.find((p) => p.name === planName)
    setSelectedPlan(plan)
    setStep(1)
    setCheckoutOpen(true)
  }

  function closeCheckout() {
    setCheckoutOpen(false)
    setSubmitting(false)
  }

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-slate-900 text-white">
              P
            </div>
            <span className="text-sm font-semibold">Pulse</span>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-slate-600 sm:flex">
            <a className="hover:text-slate-900" href="#features">Features</a>
            <a className="hover:text-slate-900" href="#pricing">Pricing</a>
            <a className="hover:text-slate-900" href="#faq">FAQ</a>
          </nav>

          <Button>Start trial</Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-12">
        <section className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              Calm, code-first subscription flow demo
            </h1>

            <p className="mt-4 max-w-prose text-pretty text-base leading-7 text-slate-600">
              We’ll build a mini paywall + checkout flow with clean UX, states, and reusable
              components — exactly how UX Engineers ship.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href="#pricing"
                className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
              >
                See pricing
              </a>

              <a
                href="#features"
                className="inline-flex items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 ring-1 ring-slate-200 hover:bg-slate-50"
              >
                What you get
              </a>
            </div>
          </div>

          <Card>
            <p className="text-sm font-semibold">Checkout (demo)</p>
            <p className="mt-2 text-sm text-slate-600">
              This block demonstrates UX states: empty, error, disabled.
            </p>

            <div className="mt-5 grid gap-4">
              <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
                hint="We’ll send your receipt here."
                error={emailError}
              />

              <Input
                label="Password"
                type="password"
                placeholder="At least 8 characters"
                error="Password must be at least 8 characters."
              />

              <div className="flex flex-wrap gap-3">
                <Button>Continue</Button>
                <Button variant="secondary" disabled>
                  Disabled
                </Button>
              </div>
            </div>
          </Card>
        </section>

        <section id="features" className="mt-16">
          <h2 className="text-xl font-semibold">Features</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Clear hierarchy", "Minimal cognitive load, strong information scent."],
              ["Component-based", "Buttons, inputs, cards — reusable building blocks."],
              ["CRO-ready", "Easy to create UI variants and test hypotheses."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl bg-white p-5 ring-1 ring-slate-200">
                <p className="font-semibold">{t}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="pricing" className="mt-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold">Pricing</h2>
              <p className="mt-2 text-sm text-slate-600">
                Toggle billing to demonstrate variant-driven UX.
              </p>
            </div>

            <Toggle
              value={billing}
              onChange={setBilling}
              options={[
                { value: "monthly", label: "Monthly" },
                { value: "yearly", label: "Yearly (save 30%)" },
              ]}
            />
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {plans.map((p) => (
              <PricingCard
                key={p.name}
                title={p.name}
                price={`$${p.price}`}
                period={p.period}
                badge={p.badge}
                highlight={p.highlight}
                features={p.features}
                cta={p.cta}
                finePrint={p.finePrint}
                onSelect={() => openCheckout(p.name)}
              />
            ))}
          </div>
        </section>
        <Modal
          title="Checkout"
          open={checkoutOpen}
          onClose={closeCheckout}
        >
          {/* Step indicator */}
          <div className="flex items-center justify-between text-sm text-slate-600">
            <span className={step === 1 ? "font-semibold text-slate-900" : ""}>1. Plan</span>
            <span className={step === 2 ? "font-semibold text-slate-900" : ""}>2. Account</span>
            <span className={step === 3 ? "font-semibold text-slate-900" : ""}>3. Done</span>
          </div>

          <div className="mt-5">
            {step === 1 && selectedPlan ? (
              <div className="grid gap-4">
                <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                  <p className="text-sm font-semibold">{selectedPlan.name}</p>
                  <p className="mt-1 text-2xl font-semibold">
                    ${selectedPlan.price}
                    <span className="text-base font-medium text-slate-500">/{selectedPlan.period}</span>
                  </p>
                </div>

                <ul className="mt-2 space-y-2 text-sm text-slate-600">
                  {selectedPlan.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="text-slate-900">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex gap-3 mt-2">
                  <Button variant="secondary" onClick={closeCheckout}>
                    Cancel
                  </Button>
                  <Button className="flex-1" onClick={() => setStep(2)}>
                    Continue
                  </Button>
                </div>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="grid gap-4">
                <Input
                  label="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  hint="We’ll send your receipt here."
                  error={emailError}
                />

                <Input
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  error={password && password.length < 8 ? "Password must be at least 8 characters." : ""}
                />

                <div className="flex gap-3">
                  <Button variant="secondary" onClick={() => setStep(1)}>
                    Back
                  </Button>

                  <Button
                    className="flex-1"
                    disabled={!email || Boolean(emailError) || password.length < 8 || submitting}
                    onClick={async () => {
                      setSubmitting(true)
                      // имитация запроса (fake request = “фейковый запрос”)
                      await new Promise((r) => setTimeout(r, 700))
                      console.log("[track] checkout_submit", { planName: selectedPlan?.name, billing, variant })
                      setSubmitting(false)
                      setStep(3)
                    }}
                  >
                    {submitting ? "Creating…" : "Create account"}
                  </Button>
                </div>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="grid gap-4">
                <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                  <p className="text-sm font-semibold text-slate-900">Success 🎉</p>
                  <p className="mt-1 text-sm text-slate-600">
                    Account created. This is where we’d route to the app.
                  </p>
                </div>

                <Button onClick={closeCheckout}>Close</Button>
              </div>
            ) : null}
          </div>
        </Modal>
      </main>
    </div>
  )
}