export function Toggle({ value, onChange, options }) {
  // options пример: [{ value: "monthly", label: "Monthly" }, ...]
  return (
    <div className="inline-flex rounded-xl bg-slate-100 p-1 ring-1 ring-slate-200">
      {options.map((opt) => {
        const active = opt.value === value
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={[
              "px-3 py-2 text-sm font-semibold rounded-lg transition",
              active
                ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200"
                : "text-slate-600 hover:text-slate-900",
            ].join(" ")}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}