import { Icon } from './Icon'

export function ToastNotice({ message }: { message: string }) {
  return (
    <div
      role="status"
      className={
        message
          ? 'fixed right-4 bottom-4 z-50 flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-xl bg-[#0b3b36] px-4 py-3 font-semibold text-white shadow-lg'
          : 'sr-only'
      }
    >
      {message && (
        <>
          <Icon name="check" size={18} />
          {message}
        </>
      )}
    </div>
  )
}
