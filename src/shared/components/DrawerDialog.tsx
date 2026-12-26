import { useEffect, useRef, type ReactNode } from 'react'
import { uiTokens } from '../../core/theme/uiTokens'
import { Icon } from './Icon'

interface DrawerDialogProps {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
}

export function DrawerDialog({ open, title, onClose, children }: DrawerDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (open && !dialogRef.current?.open) dialogRef.current?.showModal()
    else if (!open && dialogRef.current?.open) dialogRef.current.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={e => {
        if (e.target === e.currentTarget) onClose()
      }}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[500px] bg-white p-0 text-ink shadow-2xl backdrop:bg-[#092e29]/50"
      aria-labelledby="dialog-title"
    >
      {open && (
        <div className="flex min-h-full flex-col">
          <div className="flex items-start justify-between gap-3 border-b border-line p-5 sm:p-6">
            <div>
              <p className="text-xs font-bold tracking-[.12em] text-emerald">CAROLCARE</p>
              <h2 id="dialog-title" className="mt-1 text-2xl font-extrabold tracking-tight">
                {title}
              </h2>
            </div>
            <button
              className={`${uiTokens.control} w-11 px-0`}
              aria-label="Cerrar panel"
              onClick={onClose}
            >
              <Icon name="x" />
            </button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  )
}
