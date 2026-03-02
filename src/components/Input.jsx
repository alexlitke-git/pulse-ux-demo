export function Input({
  label,              // label (лейбл) = подпись поля
  hint,               // hint (подсказка) = вспомогательный текст
  error,              // error (ошибка) = текст ошибки (если есть)
  id,
  className = "",
  ...props
}) {
  // Если id не передали — генерим простой (для демо достаточно)
  const inputId = id ?? `input-${label?.toLowerCase().replace(/\s+/g, "-")}`

  return (
    <div className={["grid gap-1.5", className].join(" ")}>
      {label ? (
        <label htmlFor={inputId} className="text-sm font-semibold text-slate-900">
          {label}
        </label>
      ) : null}

      <input
        id={inputId}
        className={[
          "h-11 w-full rounded-lg bg-white px-3 text-sm text-slate-900",
          "ring-1 ring-slate-200",
          "placeholder:text-slate-400",
          "focus:outline-none focus:ring-2 focus:ring-slate-900/20",
          error ? "ring-red-500 focus:ring-red-500/20" : "",
          "disabled:bg-slate-50 disabled:text-slate-500 disabled:cursor-not-allowed",
        ].join(" ")}
        aria-invalid={Boolean(error)}
        aria-describedby={hint || error ? `${inputId}-help` : undefined}
        {...props}
      />

      {error ? (
        <p id={`${inputId}-help`} className="text-sm text-red-600">
          {error}
        </p>
      ) : hint ? (
        <p id={`${inputId}-help`} className="text-sm text-slate-500">
          {hint}
        </p>
      ) : null}
    </div>
  )
}