import { useEffect } from "react"

export function Modal({ title, open, onClose, children }) {
  useEffect(() => {
    if (!open) return

    // 1) блокируем скролл фона
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    // 2) закрытие по Escape
    const onKeyDown = (e) => {
        if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKeyDown)

    return () => {
        document.body.style.overflow = prevOverflow
        window.removeEventListener("keydown", onKeyDown)
    }
    }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onMouseDown={(e) => {
        // закрываем по клику на фон (backdrop = “подложка”)
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-lg ring-1 ring-slate-200">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
          <div>
            <p className="text-sm font-semibold text-slate-900">{title}</p>
            <p className="mt-1 text-sm text-slate-600">Demo checkout flow</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-2 py-1 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  )
}