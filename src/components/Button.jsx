export function Button({
  variant = "primary", // variant (вариант) = внешний вид кнопки
  as = "button",       // as (как) = чем рендерить: button или a
  className = "",
  children,
  disabled = false,
  ...props
}) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold " +
    "transition focus-visible:outline-2 focus-visible:outline-offset-2"

  const variants = {
    primary:
      "bg-slate-900 text-white hover:bg-slate-800 focus-visible:outline-slate-900",
    secondary:
      "bg-white text-slate-900 ring-1 ring-slate-200 hover:bg-slate-50 focus-visible:outline-slate-300",
  }

  const disabledStyles = disabled ? "opacity-50 pointer-events-none" : ""

  const Comp = as

  return (
    <Comp
      className={[base, variants[variant], disabledStyles, className].join(" ")}
      disabled={as === "button" ? disabled : undefined}
      aria-disabled={as !== "button" ? disabled : undefined}
      {...props}
    >
      {children}
    </Comp>
  )
}