import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowRight,
  Bell,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  ExternalLink,
  Loader2,
  Lock,
  MessageCircle,
  QrCode,
  ShieldCheck,
  X,
} from 'lucide-react'
import { SITE_CONFIG } from '../data/siteConfig'
import {
  joinRideWaitlist,
  submitVerifiedRegistration,
  supabase,
} from '../lib/supabase'
import type {
  BloodGroup,
  Ride,
  VerifiedRegistrationResponse,
} from '../types'

interface RegistrationDrawerProps {
  ride: Ride | null
  mode: 'register' | 'waitlist'
  onClose: () => void
  onRegistrationComplete: (rideId: string) => void
}

const BLOOD_GROUPS: BloodGroup[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
const BIKE_STYLES = ['Naked', 'Cruiser', 'ADV', 'Faired', 'Retro'] as const

function UpiQrGraphic() {
  const cells = [
    '11111010111011111',
    '10001001001010001',
    '10101011100010101',
    '10001000110010001',
    '11111010101011111',
    '00000011010000000',
    '10110101011101101',
    '01001010100010010',
    '11011101110111011',
    '00100010001001001',
    '10101101011010101',
    '00000011010100110',
    '11111010100110101',
    '10001001110010011',
    '10101010011101101',
    '10001001010010110',
    '11111011001110001',
  ]
  return (
    <svg
      viewBox="0 0 19 19"
      className="h-36 w-36 bg-white p-2 border border-[#111111]"
      role="img"
      aria-label="UPI Payment QR Code placeholder for Bike My Trip Chennai"
    >
      {cells.map((row, y) =>
        row.split('').map((bit, x) =>
          bit === '1' ? (
            <rect key={`${x}-${y}`} x={x + 1} y={y + 1} width="1" height="1" fill="#111111" />
          ) : null
        )
      )}
    </svg>
  )
}

export function RegistrationDrawer({
  ride,
  mode,
  onClose,
  onRegistrationComplete,
}: RegistrationDrawerProps) {
  // Core form fields
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')

  // Phone OTP verification state (Supabase Send SMS Hook -> Fast2SMS)
  const [otpSent, setOtpSent] = useState(false)
  const [otpCode, setOtpCode] = useState('')
  const [phoneVerified, setPhoneVerified] = useState(false)
  const [verifiedUserId, setVerifiedUserId] = useState<string | null>(null)
  const [otpStatus, setOtpStatus] = useState<string | null>(null)
  const [otpSending, setOtpSending] = useState(false)
  const [otpVerifying, setOtpVerifying] = useState(false)

  const [bikeModel, setBikeModel] = useState('')
  const [engineCc, setEngineCc] = useState('350')
  const [bikeStyle, setBikeStyle] = useState<(typeof BIKE_STYLES)[number]>('Naked')
  const [bloodGroup, setBloodGroup] = useState<BloodGroup>('O+')
  const [emergencyContactName, setEmergencyContactName] = useState('')
  const [emergencyContactPhone, setEmergencyContactPhone] = useState('')
  const [rulesAccepted, setRulesAccepted] = useState(false)

  // Step / payment / success states
  const [step, setStep] = useState<'form' | 'payment' | 'success' | 'waitlist-done'>('form')
  const [paymentTab, setPaymentTab] = useState<'RAZORPAY' | 'UPI_MANUAL'>('RAZORPAY')
  const [utrNumber, setUtrNumber] = useState('')
  const [upiCopied, setUpiCopied] = useState(false)
  const [inviteCopied, setInviteCopied] = useState(false)

  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [verifiedResult, setVerifiedResult] =
    useState<VerifiedRegistrationResponse | null>(null)

  useEffect(() => {
    if (ride) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [ride])

  // Sync existing phone-verified Supabase session if present
  useEffect(() => {
    const client = supabase
    if (!ride || !client) return

    let active = true

    const syncSession = async () => {
      const {
        data: { session },
      } = await client.auth.getSession()
      if (!active) return
      if (session?.user?.phone) {
        setPhoneVerified(true)
        setVerifiedUserId(session.user.id)
        const digits = session.user.phone.replace(/\D/g, '').slice(-10)
        if (digits.length === 10) setPhone(digits)
        setOtpStatus('Phone verified via OTP.')
      }
    }

    syncSession()

    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((_event, session) => {
      if (!active) return
      if (session?.user?.phone) {
        setPhoneVerified(true)
        setVerifiedUserId(session.user.id)
        setOtpStatus('Phone verified via OTP.')
      }
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [ride])

  const handleClose = () => {
    setError(null)
    setStep('form')
    setVerifiedResult(null)
    setOtpSent(false)
    setOtpCode('')
    setOtpStatus(null)
    setUtrNumber('')
    setSubmitting(false)
    onClose()
  }

  useEffect(() => {
    if (!ride) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [ride])

  const parsedCc = Number(engineCc)
  const ccInvalid =
    engineCc !== '' && (Number.isNaN(parsedCc) || parsedCc < 155 || parsedCc > 650)

  const handleSendOtp = async () => {
    setError(null)
    const digits = phone.replace(/\D/g, '').slice(-10)
    if (digits.length !== 10) {
      setError('Enter a valid 10-digit Indian mobile number.')
      return
    }

    const client = supabase
    if (!client) {
      setError('Supabase is not configured in this environment.')
      return
    }

    setOtpSending(true)
    const { error: authError } = await client.auth.signInWithOtp({
      phone: `+91${digits}`,
    })
    setOtpSending(false)

    if (authError) {
      setError(authError.message)
    } else {
      setOtpSent(true)
      setOtpStatus('OTP sent via SMS. Enter the 6-digit code below.')
    }
  }

  const handleVerifyOtp = async () => {
    setError(null)
    const digits = phone.replace(/\D/g, '').slice(-10)
    const code = otpCode.replace(/\D/g, '').trim()

    if (digits.length !== 10) {
      setError('Enter a valid 10-digit Indian mobile number.')
      return
    }
    if (code.length < 4) {
      setError('Enter the OTP code sent to your phone.')
      return
    }

    const client = supabase
    if (!client) {
      setError('Supabase is not configured in this environment.')
      return
    }

    setOtpVerifying(true)
    const { data, error: verifyError } = await client.auth.verifyOtp({
      phone: `+91${digits}`,
      token: code,
      type: 'sms',
    })
    setOtpVerifying(false)

    if (verifyError) {
      setError(verifyError.message)
    } else {
      setPhoneVerified(true)
      setVerifiedUserId(data.session?.user?.id ?? data.user?.id ?? null)
      setOtpStatus('Phone verified via OTP.')
    }
  }

  const validateBaseForm = (): boolean => {
    const cleanPhone = phone.replace(/\D/g, '').slice(-10)
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.')
      return false
    }
    if (cleanPhone.length !== 10) {
      setError('Please enter a valid 10-digit WhatsApp/mobile number.')
      return false
    }
    if (!bikeModel.trim()) {
      setError('Please enter your motorcycle model (e.g., Yamaha MT-15, Triumph Speed 400).')
      return false
    }
    if (Number.isNaN(parsedCc) || parsedCc < 155 || parsedCc > 650) {
      setError('Bike eligibility strictly requires 155cc to 650cc. Any bike style is welcome.')
      return false
    }

    if (mode === 'waitlist') return true

    if (!phoneVerified) {
      setError('Please verify your mobile number with OTP before submitting.')
      return false
    }
    const cleanEmerg = emergencyContactPhone.replace(/\D/g, '').slice(-10)
    if (!emergencyContactName.trim() || cleanEmerg.length !== 10) {
      setError('Please provide an emergency contact name and 10-digit number.')
      return false
    }
    if (!rulesAccepted) {
      setError(
        'You must confirm compliance with mandatory riding gear and Bike My Trip road rules.'
      )
      return false
    }
    return true
  }

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!ride) return
    setError(null)
    if (!validateBaseForm()) return

    if (mode === 'waitlist') {
      setSubmitting(true)
      try {
        await joinRideWaitlist({
          rideId: ride.id,
          fullName: fullName.trim(),
          phone: phone.replace(/\D/g, '').slice(-10),
          bikeModel: bikeModel.trim(),
          engineCc: parsedCc,
        })
        setStep('waitlist-done')
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Waitlist signup failed.')
      } finally {
        setSubmitting(false)
      }
      return
    }

    if (ride.rideType === 'PAID') {
      setStep('payment')
      return
    }

    await completeRegistration()
  }

  const completeRegistration = async (
    paymentMethod?: 'RAZORPAY' | 'UPI_MANUAL',
    paymentRef?: string
  ) => {
    if (!ride) return
    const cleanPhone = phone.replace(/\D/g, '').slice(-10)
    setError(null)
    setSubmitting(true)
    try {
      const result = await submitVerifiedRegistration(
        {
          rideId: ride.id,
          userId: verifiedUserId ?? undefined,
          phone: cleanPhone,
          fullName: fullName.trim(),
          otpVerified: phoneVerified,
          bikeModel: bikeModel.trim(),
          engineCc: parsedCc,
          bikeStyle,
          bloodGroup,
          emergencyContactName: emergencyContactName.trim(),
          emergencyContactPhone: emergencyContactPhone.replace(/\D/g, '').slice(-10),
          rulesAccepted,
          paymentMethod,
          utrNumber: paymentMethod === 'UPI_MANUAL' ? utrNumber.trim() : undefined,
          paymentReference: paymentRef,
        },
        ride
      )
      setVerifiedResult(result)
      setStep('success')
      onRegistrationComplete(ride.id)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleRazorpayDemo = async () => {
    const fakePaymentId = `pay_BMT${Date.now().toString().slice(-8)}`
    await completeRegistration('RAZORPAY', fakePaymentId)
  }

  const handleUpiSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (utrNumber.trim().length < 8) {
      setError('Enter a valid 12-digit UPI UTR / Transaction Reference ID (min 8 chars).')
      return
    }
    await completeRegistration('UPI_MANUAL', utrNumber.trim())
  }

  const copyText = (text: string, type: 'upi' | 'invite') => {
    navigator.clipboard.writeText(text).catch(() => {})
    if (type === 'upi') {
      setUpiCopied(true)
      setTimeout(() => setUpiCopied(false), 1800)
    } else {
      setInviteCopied(true)
      setTimeout(() => setInviteCopied(false), 2000)
    }
  }

  return (
    <AnimatePresence>
      {ride && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-[110] flex justify-end bg-[#0B0B0B]/85 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-full w-full max-w-xl flex-col border-l border-[#333333] bg-[#111111] text-[#F4F3EF] overflow-hidden"
          >
            {/* Top Sticky Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#333333] bg-[#0B0B0B] p-5 sm:p-6">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span
                    className={`px-2 py-0.5 font-mono-label text-[9px] font-bold ${
                      mode === 'waitlist'
                        ? 'bg-[#333333] text-[#F4F3EF]'
                        : ride.rideType === 'FREE'
                        ? 'bg-[#D1FF00] text-[#111111]'
                        : 'bg-[#F4F3EF] text-[#111111]'
                    }`}
                  >
                    {mode === 'waitlist'
                      ? 'WAITLIST ALERT'
                      : ride.rideType === 'FREE'
                      ? 'FREE RIDE'
                      : `PAID RIDE · ₹${ride.priceInr.toLocaleString('en-IN')}`}
                  </span>
                  <span className="font-mono-label text-[9px] text-[#9A9A95]">
                    {ride.code}
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-black uppercase leading-none text-[#F4F3EF]">
                  {ride.title}
                </h2>
                <p className="mt-1 font-mono-label text-[10px] text-[#9A9A95]">
                  {ride.date} · {ride.flagOffTime} · {ride.distanceKm} KM
                </p>
              </div>
              <button
                onClick={handleClose}
                aria-label="Close registration drawer"
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#333333] text-[#F4F3EF] hover:border-[#D1FF00] hover:text-[#D1FF00] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Step Progress Indicator (Register mode only) */}
            {mode === 'register' && (
              <div className="grid grid-cols-3 border-b border-[#242424] bg-[#141414] font-mono-label text-[9px]">
                {[
                  { id: 'form', label: '01 Rider & OTP' },
                  {
                    id: 'payment',
                    label: ride.rideType === 'PAID' ? '02 Payment' : '02 Instant Check',
                  },
                  { id: 'success', label: '03 WhatsApp Unlock' },
                ].map((s, idx) => {
                  const active =
                    step === s.id ||
                    (ride.rideType === 'FREE' && idx === 1 && step === 'success') ||
                    (step === 'success' && idx < 2)
                  return (
                    <div
                      key={s.id}
                      className={`px-3 py-2.5 text-center border-r last:border-r-0 border-[#242424] ${
                        active ? 'text-[#D1FF00] bg-[#1A1A1A]' : 'text-[#666666]'
                      }`}
                    >
                      {s.label}
                    </div>
                  )
                })}
              </div>
            )}

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6">
              {error && (
                <div className="mb-5 flex items-start gap-2.5 border border-red-500/50 bg-red-950/30 p-3.5 text-xs text-red-200">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-400" />
                  <span>{error}</span>
                </div>
              )}

              {/* STEP 1: FORM */}
              {step === 'form' && (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div>
                    <label className="block font-mono-label text-[10px] text-[#9A9A95] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g., Karthik Subramanian"
                      required
                      className="w-full border border-[#333333] bg-[#1A1A1A] px-3.5 py-3 text-sm text-[#F4F3EF] placeholder:text-[#666666] focus:border-[#D1FF00] focus:outline-none"
                    />
                  </div>

                  {/* WhatsApp / Mobile Number + SMS OTP Verification */}
                  <div>
                    <label className="block font-mono-label text-[10px] text-[#9A9A95] mb-1.5">
                      WhatsApp / Mobile Number (+91) *
                    </label>
                    <div className="flex gap-2">
                      <div className="flex items-center border border-[#333333] bg-[#0B0B0B] px-3 font-mono text-xs text-[#9A9A95]">
                        +91
                      </div>
                      <input
                        type="tel"
                        maxLength={10}
                        disabled={phoneVerified}
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value.replace(/\D/g, ''))
                          setOtpSent(false)
                        }}
                        placeholder="98400 12345"
                        required
                        className="flex-1 border border-[#333333] bg-[#1A1A1A] px-3.5 py-3 font-mono text-sm text-[#F4F3EF] placeholder:text-[#666666] focus:border-[#D1FF00] focus:outline-none disabled:opacity-60"
                      />
                      {mode === 'register' &&
                        (!phoneVerified ? (
                          <button
                            type="button"
                            onClick={handleSendOtp}
                            disabled={otpSending || phone.replace(/\D/g, '').length !== 10}
                            className="shrink-0 bg-[#F4F3EF] px-3.5 font-mono-label text-[10px] font-bold text-[#111111] hover:bg-[#D1FF00] disabled:opacity-40 cursor-pointer"
                          >
                            {otpSending ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : otpSent ? (
                              'Resend OTP'
                            ) : (
                              'Send OTP'
                            )}
                          </button>
                        ) : (
                          <div className="inline-flex items-center gap-1 border border-[#D1FF00] bg-[#D1FF00]/10 px-3 font-mono-label text-[9px] font-bold text-[#D1FF00]">
                            <Check className="h-3.5 w-3.5" />
                            Verified
                          </div>
                        ))}
                    </div>

                    {mode === 'register' && otpSent && !phoneVerified && (
                      <div className="mt-2.5 flex gap-2">
                        <input
                          type="text"
                          inputMode="numeric"
                          maxLength={6}
                          value={otpCode}
                          onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                          placeholder="6-digit OTP"
                          className="flex-1 border border-[#333333] bg-[#0B0B0B] px-3.5 py-2.5 font-mono text-sm tracking-widest text-[#F4F3EF] placeholder:text-[#666666] focus:border-[#D1FF00] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleVerifyOtp}
                          disabled={otpVerifying || otpCode.trim().length < 4}
                          className="shrink-0 bg-[#D1FF00] px-4 font-mono-label text-[10px] font-bold text-[#111111] hover:bg-[#bde800] disabled:opacity-40 cursor-pointer"
                        >
                          {otpVerifying ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            'Verify OTP'
                          )}
                        </button>
                      </div>
                    )}

                    {otpStatus && (
                      <p className="mt-1.5 font-mono text-[10px] text-[#D1FF00]">
                        {otpStatus}
                      </p>
                    )}
                  </div>

                  {/* Bike Model + Engine CC */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                    <div className="sm:col-span-8">
                      <label className="block font-mono-label text-[10px] text-[#9A9A95] mb-1.5">
                        Bike Model *
                      </label>
                      <input
                        type="text"
                        value={bikeModel}
                        onChange={(e) => setBikeModel(e.target.value)}
                        placeholder="e.g., KTM 390 Duke / RE Interceptor"
                        required
                        className="w-full border border-[#333333] bg-[#1A1A1A] px-3.5 py-3 text-sm text-[#F4F3EF] placeholder:text-[#666666] focus:border-[#D1FF00] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <label className="block font-mono-label text-[10px] text-[#9A9A95] mb-1.5">
                        Engine CC *
                      </label>
                      <input
                        type="number"
                        min={155}
                        max={650}
                        value={engineCc}
                        onChange={(e) => setEngineCc(e.target.value)}
                        required
                        className={`w-full border bg-[#1A1A1A] px-3.5 py-3 font-mono text-sm text-[#F4F3EF] focus:outline-none ${
                          ccInvalid
                            ? 'border-red-500'
                            : 'border-[#333333] focus:border-[#D1FF00]'
                        }`}
                      />
                    </div>
                  </div>
                  <p
                    className={`-mt-3 font-mono text-[10px] ${
                      ccInvalid ? 'text-red-400' : 'text-[#9A9A95]'
                    }`}
                  >
                    {ccInvalid
                      ? 'Outside eligible range: strictly 155cc to 650cc allowed.'
                      : 'Eligible range: 155cc–650cc. Any style welcome.'}
                  </p>

                  {/* Bike Style Pills */}
                  <div>
                    <label className="block font-mono-label text-[10px] text-[#9A9A95] mb-1.5">
                      Bike Style
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {BIKE_STYLES.map((style) => (
                        <button
                          key={style}
                          type="button"
                          onClick={() => setBikeStyle(style)}
                          className={`px-3 py-1.5 font-mono-label text-[10px] border transition-colors cursor-pointer ${
                            bikeStyle === style
                              ? 'bg-[#D1FF00] text-[#111111] border-[#D1FF00] font-bold'
                              : 'bg-[#1A1A1A] text-[#9A9A95] border-[#333333] hover:text-[#F4F3EF]'
                          }`}
                        >
                          {style}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Additional fields for Full Registration */}
                  {mode === 'register' && (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block font-mono-label text-[10px] text-[#9A9A95] mb-1.5">
                            Blood Group *
                          </label>
                          <select
                            value={bloodGroup}
                            onChange={(e) => setBloodGroup(e.target.value as BloodGroup)}
                            className="w-full border border-[#333333] bg-[#1A1A1A] px-3 py-3 text-sm text-[#F4F3EF] focus:border-[#D1FF00] focus:outline-none"
                          >
                            {BLOOD_GROUPS.map((bg) => (
                              <option key={bg} value={bg}>
                                {bg}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block font-mono-label text-[10px] text-[#9A9A95] mb-1.5">
                            Emergency Contact Name *
                          </label>
                          <input
                            type="text"
                            value={emergencyContactName}
                            onChange={(e) => setEmergencyContactName(e.target.value)}
                            placeholder="Family member / close friend"
                            required
                            className="w-full border border-[#333333] bg-[#1A1A1A] px-3.5 py-3 text-sm text-[#F4F3EF] placeholder:text-[#666666] focus:border-[#D1FF00] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-mono-label text-[10px] text-[#9A9A95] mb-1.5">
                          Emergency Contact Phone (+91) *
                        </label>
                        <input
                          type="tel"
                          maxLength={10}
                          value={emergencyContactPhone}
                          onChange={(e) =>
                            setEmergencyContactPhone(e.target.value.replace(/\D/g, ''))
                          }
                          placeholder="10-digit emergency number"
                          required
                          className="w-full border border-[#333333] bg-[#1A1A1A] px-3.5 py-3 font-mono text-sm text-[#F4F3EF] placeholder:text-[#666666] focus:border-[#D1FF00] focus:outline-none"
                        />
                      </div>

                      <label className="flex items-start gap-3 border border-[#333333] bg-[#1A1A1A] p-4 cursor-pointer hover:border-[#D1FF00]/60 transition-colors">
                        <input
                          type="checkbox"
                          checked={rulesAccepted}
                          onChange={(e) => setRulesAccepted(e.target.checked)}
                          className="mt-0.5 h-4 w-4 accent-[#D1FF00] cursor-pointer"
                        />
                        <span className="text-xs leading-relaxed text-[#F4F3EF]/85">
                          I confirm I will carry valid RC, Insurance, PUC, and MCWG license, wear mandatory full-face helmet + armored gear, and follow Bike My Trip’s zero-alcohol and speed discipline rules.
                        </span>
                      </label>
                    </>
                  )}

                  <div className="flex items-center gap-2 text-[11px] text-[#9A9A95]">
                    <Lock className="h-3.5 w-3.5 text-[#D1FF00] shrink-0" />
                    <span>
                      {mode === 'waitlist'
                        ? 'We will alert you via WhatsApp/SMS if a slot opens before flag-off.'
                        : 'WhatsApp group invite link unlocks strictly after SMS OTP verification completes.'}
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting || (mode === 'register' && !phoneVerified)}
                    className="flex w-full items-center justify-center gap-2 bg-[#D1FF00] py-4 font-mono-label text-xs font-bold text-[#111111] transition-all hover:bg-[#bde800] disabled:opacity-40 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Processing...
                      </>
                    ) : mode === 'waitlist' ? (
                      <>
                        <Bell className="h-4 w-4" />
                        Join Waitlist & Notify Me
                      </>
                    ) : ride.rideType === 'PAID' ? (
                      <>
                        Continue to Payment (₹{ride.priceInr.toLocaleString('en-IN')})
                        <ArrowRight className="h-4 w-4" />
                      </>
                    ) : (
                      <>
                        Complete Free Registration & Unlock WhatsApp
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* STEP 2: CONDITIONAL PAYMENT PORTAL (PAID RIDES ONLY) */}
              {step === 'payment' && ride.rideType === 'PAID' && (
                <div className="space-y-6">
                  <div className="border border-[#333333] bg-[#1A1A1A] p-5">
                    <span className="font-mono-label text-[10px] text-[#D1FF00] block mb-3">
                      FARE BREAKDOWN (INR)
                    </span>
                    <div className="space-y-2.5 text-sm">
                      {(ride.fareBreakdown ?? []).map((item) => (
                        <div
                          key={item.label}
                          className="flex items-center justify-between gap-4 text-[#F4F3EF]/85"
                        >
                          <span className="text-xs sm:text-[13px]">{item.label}</span>
                          <span className="font-mono text-xs shrink-0">
                            ₹{item.amount.toLocaleString('en-IN')}
                          </span>
                        </div>
                      ))}
                      <div className="pt-3 mt-2 border-t border-[#333333] flex items-center justify-between">
                        <span className="font-mono-label text-xs font-bold text-[#F4F3EF]">
                          Total Payable
                        </span>
                        <span className="font-display text-3xl font-black text-[#D1FF00]">
                          ₹{ride.priceInr.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 border border-[#333333]">
                    <button
                      type="button"
                      onClick={() => setPaymentTab('RAZORPAY')}
                      className={`flex items-center justify-center gap-2 py-3 font-mono-label text-[10px] font-bold transition-colors cursor-pointer ${
                        paymentTab === 'RAZORPAY'
                          ? 'bg-[#D1FF00] text-[#111111]'
                          : 'bg-[#141414] text-[#9A9A95] hover:text-[#F4F3EF]'
                      }`}
                    >
                      <CreditCard className="h-3.5 w-3.5" />
                      Razorpay Checkout
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentTab('UPI_MANUAL')}
                      className={`flex items-center justify-center gap-2 py-3 font-mono-label text-[10px] font-bold transition-colors cursor-pointer ${
                        paymentTab === 'UPI_MANUAL'
                          ? 'bg-[#D1FF00] text-[#111111]'
                          : 'bg-[#141414] text-[#9A9A95] hover:text-[#F4F3EF]'
                      }`}
                    >
                      <QrCode className="h-3.5 w-3.5" />
                      UPI QR + UTR
                    </button>
                  </div>

                  {paymentTab === 'RAZORPAY' ? (
                    <div className="border border-[#333333] bg-[#141414] p-5 space-y-4">
                      <p className="text-xs leading-relaxed text-[#9A9A95]">
                        Instant confirmation via UPI, Cards, NetBanking, or Wallets powered by Razorpay. Once verified, your private WhatsApp invite unlocks immediately.
                      </p>
                      <div className="border border-[#2B2B2B] bg-[#0B0B0B] p-3 font-mono text-[10px] text-[#9A9A95]">
                        TEST / PLACEHOLDER GATEWAY — Live Razorpay key wired via{' '}
                        <code className="text-[#D1FF00]">VITE_RAZORPAY_KEY_ID</code>
                      </div>
                      <button
                        type="button"
                        onClick={handleRazorpayDemo}
                        disabled={submitting}
                        className="flex w-full items-center justify-center gap-2 bg-[#D1FF00] py-4 font-mono-label text-xs font-bold text-[#111111] hover:bg-[#bde800] disabled:opacity-50 cursor-pointer"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Verifying Payment...
                          </>
                        ) : (
                          <>
                            Pay ₹{ride.priceInr.toLocaleString('en-IN')} with Razorpay
                            <ArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleUpiSubmit}
                      className="border border-[#333333] bg-[#141414] p-5 space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row items-center gap-5">
                        <UpiQrGraphic />
                        <div className="space-y-2 text-center sm:text-left">
                          <span className="font-mono-label text-[9px] text-[#D1FF00]">
                            SCAN WITH GPAY / PHONEPE / PAYTM
                          </span>
                          <p className="font-display text-xl font-bold uppercase text-[#F4F3EF]">
                            {SITE_CONFIG.upiPayeeName}
                          </p>
                          <div className="flex items-center justify-center sm:justify-start gap-2">
                            <code className="border border-[#333333] bg-[#0B0B0B] px-2.5 py-1.5 font-mono text-xs text-[#F4F3EF]">
                              {SITE_CONFIG.upiId}
                            </code>
                            <button
                              type="button"
                              onClick={() => copyText(SITE_CONFIG.upiId, 'upi')}
                              className="border border-[#333333] p-1.5 text-[#D1FF00] hover:border-[#D1FF00] cursor-pointer"
                              aria-label="Copy UPI ID"
                            >
                              {upiCopied ? (
                                <Check className="h-3.5 w-3.5" />
                              ) : (
                                <Copy className="h-3.5 w-3.5" />
                              )}
                            </button>
                          </div>
                          <p className="text-[11px] text-[#9A9A95]">
                            Exact amount:{' '}
                            <strong className="text-[#F4F3EF]">
                              ₹{ride.priceInr.toLocaleString('en-IN')}
                            </strong>
                          </p>
                        </div>
                      </div>

                      <div>
                        <label className="block font-mono-label text-[10px] text-[#9A9A95] mb-1.5">
                          UPI UTR / Transaction Reference ID *
                        </label>
                        <input
                          type="text"
                          value={utrNumber}
                          onChange={(e) => setUtrNumber(e.target.value)}
                          placeholder="e.g., 435612908765"
                          required
                          className="w-full border border-[#333333] bg-[#0B0B0B] px-3.5 py-3 font-mono text-sm text-[#F4F3EF] placeholder:text-[#666666] focus:border-[#D1FF00] focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="flex w-full items-center justify-center gap-2 bg-[#D1FF00] py-4 font-mono-label text-xs font-bold text-[#111111] hover:bg-[#bde800] disabled:opacity-50 cursor-pointer"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Submitting UTR...
                          </>
                        ) : (
                          <>
                            Submit UTR & Unlock WhatsApp
                            <ShieldCheck className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    </form>
                  )}

                  <button
                    type="button"
                    onClick={() => setStep('form')}
                    className="font-mono-label text-[10px] text-[#9A9A95] hover:text-[#F4F3EF] underline underline-offset-4 cursor-pointer"
                  >
                    ← Back to Rider Details
                  </button>
                </div>
              )}

              {/* STEP 3: POST-REGISTRATION WHATSAPP UNLOCK SCREEN */}
              {step === 'success' && verifiedResult && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div className="border border-[#D1FF00] bg-[#D1FF00]/10 p-5 flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-[#D1FF00] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-mono-label text-[10px] font-bold text-[#D1FF00]">
                        {verifiedResult.paymentStatus === 'UPI_PENDING_VERIFY'
                          ? 'REGISTERED · UTR QUEUED FOR AUDIT'
                          : 'VERIFIED & CONFIRMED'}
                      </span>
                      <h3 className="font-display text-3xl font-black uppercase text-[#F4F3EF] mt-0.5">
                        You’re In The Pack!
                      </h3>
                      <p className="text-xs text-[#F4F3EF]/80 mt-1">
                        Private ride group link unlocked for your verified registration below.
                      </p>
                    </div>
                  </div>

                  <div className="border border-[#333333] bg-[#1A1A1A] p-5 space-y-3">
                    <div className="flex items-center justify-between border-b border-[#333333] pb-3">
                      <span className="font-mono-label text-[9px] text-[#9A9A95]">
                        DIGITAL RIDE PASS
                      </span>
                      <span className="bg-[#111111] border border-[#D1FF00] px-2 py-0.5 font-mono text-xs font-bold text-[#D1FF00]">
                        {verifiedResult.passId}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="block font-mono-label text-[9px] text-[#9A9A95]">
                          Rider
                        </span>
                        <span className="font-semibold text-[#F4F3EF]">
                          {verifiedResult.riderName}
                        </span>
                      </div>
                      <div>
                        <span className="block font-mono-label text-[9px] text-[#9A9A95]">
                          Machine
                        </span>
                        <span className="font-semibold text-[#F4F3EF]">
                          {verifiedResult.bikeLabel}
                        </span>
                      </div>
                      <div>
                        <span className="block font-mono-label text-[9px] text-[#9A9A95]">
                          Flag-off
                        </span>
                        <span className="font-semibold text-[#F4F3EF]">
                          {ride.flagOffTime} · {ride.date}
                        </span>
                      </div>
                      <div>
                        <span className="block font-mono-label text-[9px] text-[#9A9A95]">
                          Status
                        </span>
                        <span className="font-semibold text-[#D1FF00]">
                          {verifiedResult.paymentStatus.replace(/_/g, ' ')}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <a
                      href={verifiedResult.whatsappInviteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex w-full items-center justify-center gap-2.5 bg-[#D1FF00] py-4 font-mono-label text-xs font-bold text-[#111111] hover:bg-[#bde800] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Join Ride WhatsApp Group
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={() => copyText(verifiedResult.whatsappInviteUrl, 'invite')}
                      className="flex w-full items-center justify-center gap-2 border border-[#333333] bg-[#1A1A1A] py-3 font-mono-label text-[11px] font-bold text-[#F4F3EF] hover:border-[#D1FF00] hover:text-[#D1FF00] transition-colors cursor-pointer"
                    >
                      {inviteCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#D1FF00]" />
                          Invite Link Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Link
                        </>
                      )}
                    </button>

                    <p className="text-center font-mono text-[9px] text-[#9A9A95]">
                      {verifiedResult.mode === 'demo'
                        ? 'Demo backend response — configure Supabase Edge Function for live private group URLs.'
                        : 'Verified via Supabase backend — do not share this invite outside registered riders.'}
                    </p>
                  </div>
                </motion.div>
              )}

              {/* WAITLIST CONFIRMATION */}
              {step === 'waitlist-done' && (
                <div className="space-y-5 py-6 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center border border-[#D1FF00] bg-[#D1FF00]/10 text-[#D1FF00]">
                    <Bell className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-4xl font-black uppercase text-[#F4F3EF]">
                    You’re On The Waitlist
                  </h3>
                  <p className="text-sm text-[#9A9A95] max-w-sm mx-auto leading-relaxed">
                    We’ve saved{' '}
                    <strong className="text-[#F4F3EF]">
                      {bikeModel} ({engineCc}cc)
                    </strong>{' '}
                    for <strong className="text-[#F4F3EF]">{ride.title}</strong>. You’ll
                    receive priority alert at +91 {phone} if a slot opens up.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-flex items-center justify-center bg-[#D1FF00] px-8 py-3 font-mono-label text-xs font-bold text-[#111111] cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}