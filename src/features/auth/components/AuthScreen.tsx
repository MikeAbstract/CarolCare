import { useState, type FormEvent } from 'react'
import { uiTokens } from '../../../core/theme/uiTokens'
import { Icon } from '../../../shared/components/Icon'
import { DEMO_CREDENTIALS } from '../constants/authConstants'
import type { LoginPayload, RegisterPayload } from '../types/auth'

interface AuthScreenProps {
  error: string | null
  isSubmitting: boolean
  onLogin: (credentials: LoginPayload) => Promise<boolean>
  onRegister: (payload: RegisterPayload) => Promise<boolean>
  onClearError: () => void
}

export function AuthScreen({
  error,
  isSubmitting,
  onLogin,
  onRegister,
  onClearError,
}: AuthScreenProps) {
  const [isRegistering, setIsRegistering] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState<string>(DEMO_CREDENTIALS.email)
  const [password, setPassword] = useState<string>(DEMO_CREDENTIALS.password)
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (isRegistering) {
      void onRegister({ name, email, password })
      return
    }
    void onLogin({ email, password })
  }

  const fillDemoCredentials = () => {
    setEmail(DEMO_CREDENTIALS.email)
    setPassword(DEMO_CREDENTIALS.password)
    onClearError()
  }

  return (
    <div className="grid min-h-screen bg-mist text-sm text-ink lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
      <section className="relative hidden flex-col justify-between bg-[#0b3b36] p-10 text-white lg:flex xl:p-14">
        <div className="flex items-center gap-3">
          <div className="grid size-11 place-items-center rounded-xl bg-[#f5a623] text-[#173a31]">
            <Icon name="logo" size={26} />
          </div>
          <div>
            <div className="text-[26px] leading-none font-extrabold tracking-[-.045em]">
              CarolCare<span className="text-[#f5a623]">.</span>
            </div>
            <div className="mt-1 text-xs font-medium text-[#c2d9d3]">Inventario inteligente</div>
          </div>
        </div>

        <div className="max-w-md">
          <p className="mb-3 flex items-center gap-2 text-xs font-extrabold tracking-[.16em] text-[#f5a623]">
            <span className="size-1.5 rounded-full bg-[#f5a623]" /> OPERACIONES / ALMACÉN CENTRAL
          </p>
          <h1 className="text-[36px] leading-[1.12] font-extrabold tracking-[-.04em] text-white">
            Control total de tu inventario en tiempo real.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#c2d9d3]">
            Supervisa existencias, clasificación ABC, trazabilidad QR/RFID y condiciones ambientales
            IoT desde una sola plataforma.
          </p>

          <div className="mt-8 grid gap-3">
            {(
              [
                ['scan', 'Trazabilidad QR y RFID', 'Seguimiento por etapa en todo el almacén'],
                ['radio', 'Monitoreo IoT activo', 'Temperatura, humedad y lectores en vivo'],
                ['layers', 'Modelos EOQ y JIT', 'Alertas automáticas de reposición'],
              ] as const
            ).map(([icon, title, desc]) => (
              <div
                key={title}
                className="flex items-center gap-3 rounded-xl border border-white/12 bg-white/5 p-3.5"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#1b6b5c] text-[#f5a623]">
                  <Icon name={icon} size={19} />
                </span>
                <div>
                  <p className="font-bold text-white">{title}</p>
                  <p className="text-xs text-[#c2d9d3]">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-[#9fbcb4]">CarolCare · Plataforma de gestión logística</p>
      </section>

      <main className="flex flex-col items-center justify-center px-4 py-10 sm:px-6">
        <div className="w-full max-w-[430px]">
          <div className="mb-6 flex items-center justify-center gap-3 lg:hidden">
            <div className="grid size-10 place-items-center rounded-xl bg-[#f5a623] text-[#173a31]">
              <Icon name="logo" size={24} />
            </div>
            <div>
              <div className="text-[24px] leading-none font-extrabold tracking-[-.045em] text-ink">
                CarolCare<span className="text-[#f5a623]">.</span>
              </div>
              <div className="mt-0.5 text-xs font-medium text-muted">Inventario inteligente</div>
            </div>
          </div>

          <section className={`${uiTokens.panel} p-6 sm:p-8`} aria-labelledby="auth-title">
            <p className="text-xs font-extrabold tracking-[.14em] text-emerald">ACCESO SEGURO</p>
            <h2
              id="auth-title"
              className="mt-1.5 text-[28px] leading-tight font-extrabold tracking-[-.04em] text-ink"
            >
              {isRegistering ? 'Crear cuenta' : 'Iniciar sesión'}
            </h2>
            <p className="mt-1.5 text-muted">
              {isRegistering
                ? 'Crea una cuenta para acceder al panel de inventario.'
                : 'Ingresa tus credenciales para acceder al panel de inventario.'}
            </p>

            {error && (
              <div
                role="alert"
                className="mt-4 flex items-center gap-2 rounded-[10px] border border-[#f0c77c] bg-[#fff4df] px-3.5 py-2.5 font-semibold text-[#815000]"
              >
                <Icon name="alert" size={18} />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
              {isRegistering && (
                <label className="grid gap-1.5 font-semibold">
                  Nombre completo
                  <input
                    type="text"
                    required
                    autoComplete="name"
                    className={uiTokens.field}
                    value={name}
                    onChange={e => {
                      setName(e.target.value)
                      onClearError()
                    }}
                    placeholder="Ana Morales"
                  />
                </label>
              )}

              <label className="grid gap-1.5 font-semibold">
                Correo electrónico
                <input
                  type="email"
                  required
                  autoComplete="email"
                  className={uiTokens.field}
                  value={email}
                  onChange={e => {
                    setEmail(e.target.value)
                    onClearError()
                  }}
                  placeholder="ana.morales@carolcare.com"
                />
              </label>

              <label className="grid gap-1.5 font-semibold">
                Contraseña
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={4}
                    autoComplete="current-password"
                    className={`${uiTokens.field} pr-11`}
                    value={password}
                    onChange={e => {
                      setPassword(e.target.value)
                      onClearError()
                    }}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(prev => !prev)}
                    aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                    className="absolute top-0 right-0 grid size-11 place-items-center text-muted hover:text-ink"
                  >
                    <Icon name={showPassword ? 'eyeOff' : 'eye'} size={18} />
                  </button>
                </div>
              </label>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`${uiTokens.primary} mt-1 w-full disabled:cursor-not-allowed disabled:opacity-60`}
              >
                {isSubmitting
                  ? isRegistering
                    ? 'Creando cuenta...'
                    : 'Ingresando...'
                  : isRegistering
                    ? 'Crear cuenta'
                    : 'Entrar al panel'}{' '}
                <Icon name="arrow" size={17} />
              </button>
            </form>

            {isRegistering ? (
              <p className="mt-5 rounded-[11px] border border-line bg-[#f5f8f7] p-3.5 text-xs text-muted">
                Las cuentas nuevas se crean con el rol Operador de inventario.
              </p>
            ) : (
              <div className="mt-6 rounded-[11px] border border-line bg-[#f5f8f7] p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold tracking-[.08em] text-emerald">
                    CUENTA DE DEMOSTRACIÓN
                  </p>
                  <button
                    type="button"
                    onClick={fillDemoCredentials}
                    className="text-xs font-bold text-emerald underline underline-offset-2 hover:text-ink"
                  >
                    Rellenar datos
                  </button>
                </div>
                <p className="mt-1.5 text-xs text-muted">
                  Correo: <strong className="text-ink">{DEMO_CREDENTIALS.email}</strong>
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  Contraseña: <strong className="text-ink">{DEMO_CREDENTIALS.password}</strong>
                </p>
              </div>
            )}

            <p className="mt-5 text-center text-sm text-muted">
              {isRegistering ? '¿Ya tienes una cuenta?' : '¿No tienes una cuenta?'}{' '}
              <button
                type="button"
                onClick={() => {
                  setIsRegistering(value => !value)
                  onClearError()
                }}
                className="font-bold text-emerald underline underline-offset-2 hover:text-ink"
              >
                {isRegistering ? 'Iniciar sesión' : 'Crear cuenta'}
              </button>
            </p>
          </section>
        </div>
      </main>
    </div>
  )
}
