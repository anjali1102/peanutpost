import { useActionState, useState } from 'react'
import { Eye, EyeOff, Star } from 'lucide-react'
import {
  AnyaPortrait,
  OperativeAvatar,
  PeanutIcon,
  SakuraFlower,
  SparkleIcon,
} from '@/components/illustrations/EdenArtwork'
import { OPERATIVE_LIST } from '@/data/seed'
import type { OperativeId } from '@/types/eden'
import { cn } from '@/lib/utils'

interface OperativeGateProps {
  onAuthenticated: (operative: OperativeId) => void
}

interface LoginState {
  error: string | null
}

export function OperativeGate({ onAuthenticated }: OperativeGateProps) {
  const [selectedRole, setSelectedRole] = useState<OperativeId>('anya')
  const [showPassword, setShowPassword] = useState(false)

  const [state, submitAction, isPending] = useActionState(
    async (_prevState: LoginState, formData: FormData): Promise<LoginState> => {
      const email = String(formData.get('email') ?? '').trim()
      const password = String(formData.get('password') ?? '').trim()

      if (!email) {
        return { error: 'Please enter an operative email.' }
      }
      if (!password) {
        return { error: 'Please enter your Eden passcode.' }
      }

      await new Promise((resolve) => setTimeout(resolve, 250))
      onAuthenticated(selectedRole)
      return { error: null }
    },
    { error: null },
  )

  return (
    <div className="eden-grid-bg relative flex min-h-screen items-center justify-center overflow-hidden p-4 sm:p-8">
      {/* Decorative floating stationery accents */}
      <SakuraFlower className="pointer-events-none absolute left-8 top-10 h-10 w-10 opacity-75" />
      <SakuraFlower className="pointer-events-none absolute bottom-12 right-12 h-12 w-12 opacity-75" />
      <PeanutIcon className="pointer-events-none absolute bottom-10 left-14 h-12 w-12 opacity-70" />
      <SparkleIcon className="pointer-events-none absolute right-16 top-16 h-6 w-6 opacity-80" />

      <div className="relative z-10 grid w-full max-w-3xl overflow-hidden rounded-2xl border-2 border-[#e2cfc3] bg-[#fdfbf7] shadow-xl md:grid-cols-12">
        {/* Left Panel: Blush Pink Operative Showcase */}
        <div className="eden-pink-grid-bg relative flex flex-col items-center justify-center border-b border-[#eed4d7] px-6 py-9 text-center md:col-span-5 md:border-b-0 md:border-r">
          <SakuraFlower className="absolute left-4 top-4 h-7 w-7 opacity-70" />
          <SparkleIcon className="absolute right-6 top-8 h-5 w-5" />
          <SakuraFlower className="absolute bottom-5 right-5 h-6 w-6 opacity-65" />

          <AnyaPortrait className="h-40 w-40 drop-shadow-sm sm:h-44 sm:w-44" />

          <p className="mt-5 text-base font-extrabold tracking-tight text-[#4b3633]">
            “Waku waku! / わくわく!”
          </p>
          <p className="mt-1 text-sm font-bold text-[#5e4440]">
            Missions start after tea!
          </p>
          <p className="mt-1 text-xs font-medium text-[#8a6864]">
            お茶のあとでミッション開始！
          </p>
        </div>

        {/* Right Panel: Sign-in Form */}
        <div className="flex flex-col justify-center bg-[#fdfbf7] p-6 sm:p-9 md:col-span-7">
          <div className="text-center">
            <h1 className="text-xl font-extrabold tracking-wide text-[#4b3633]">
              OPERATIVE SIGN IN
            </h1>
            <p className="mt-0.5 text-xs font-medium text-[#8a726d]">
              オペレーター ログイン
            </p>
          </div>

          <form action={submitAction} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="eden-email"
                className="mb-1.5 block text-xs font-bold text-[#5d4642]"
              >
                Email
              </label>
              <input
                id="eden-email"
                name="email"
                type="email"
                defaultValue="anya@eden.academy"
                placeholder="anya@eden.academy"
                className="h-10 w-full rounded-lg border border-[#dfd0c4] bg-white px-3 text-sm text-[#4b3633] placeholder:text-[#b29e98] focus:border-[#e28f96] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="eden-password"
                className="mb-1.5 block text-xs font-bold text-[#5d4642]"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="eden-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  defaultValue="peanuts-stella-007"
                  placeholder="••••••••"
                  className="h-10 w-full rounded-lg border border-[#dfd0c4] bg-white pl-3 pr-10 text-sm text-[#4b3633] placeholder:text-[#b29e98] focus:border-[#e28f96] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#9a847e] hover:text-[#4b3633]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <span className="mb-2 block text-xs font-bold text-[#5d4642]">
                Role
              </span>
              <div className="grid grid-cols-4 gap-2">
                {OPERATIVE_LIST.map((op) => {
                  const isSelected = selectedRole === op.id
                  return (
                    <button
                      key={op.id}
                      type="button"
                      onClick={() => setSelectedRole(op.id)}
                      className={cn(
                        'flex items-center justify-center gap-1.5 rounded-lg border px-2 py-1.5 text-xs font-bold transition-all',
                        isSelected
                          ? 'border-[#e08993] bg-[#fbe6e8] text-[#6d373d] shadow-xs'
                          : 'border-[#e4d5c9] bg-white text-[#6f5954] hover:bg-[#faf4ea]',
                      )}
                    >
                      <OperativeAvatar operative={op.id} className="h-5 w-5" />
                      <span className="truncate">{op.jpName}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {state.error ? (
              <p className="rounded-lg bg-[#fbe5e6] px-3 py-2 text-xs font-semibold text-[#9d3c44]">
                {state.error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={isPending}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#b96b73] bg-gradient-to-b from-[#eb9ca4] to-[#df868f] text-xs font-extrabold tracking-wider text-white shadow-sm transition-all hover:brightness-105 active:translate-y-px disabled:opacity-60"
            >
              <span>{isPending ? 'VERIFYING...' : 'ENTER EDEN BOARD'}</span>
              <Star className="h-3.5 w-3.5 fill-current" />
              <span>ログイン</span>
            </button>

            <p className="text-center text-[11px] font-medium text-[#957f79]">
              React 19 (useActionState)
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
