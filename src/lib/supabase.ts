import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import type {
  RegistrationFormData,
  Ride,
  VerifiedRegistrationResponse,
} from '../types'
import { UPCOMING_RIDES } from '../data/siteConfig'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    supabaseUrl.startsWith('http') &&
    !supabaseUrl.includes('your-project')
)

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null

/**
 * Fetches upcoming rides from Supabase if configured, otherwise falls back
 * cleanly to the local single-source-of-truth array.
 * Notice: No WhatsApp group invite URLs are ever returned here.
 */
export async function fetchUpcomingRides(): Promise<{
  rides: Ride[]
  mode: 'supabase' | 'demo'
}> {
  if (!supabase) {
    return { rides: UPCOMING_RIDES, mode: 'demo' }
  }

  try {
    const { data, error } = await supabase
      .from('rides')
      .select(
        'id, code, title, subtitle, date, flag_off_time, route, meeting_point, distance_km, duration_label, difficulty, terrain, weather_badge, weather_temp, ride_type, price_inr, fare_breakdown, total_slots, slots_remaining, status, image, highlights'
      )
      .order('created_at', { ascending: true })

    if (error || !data || data.length === 0) {
      return { rides: UPCOMING_RIDES, mode: 'demo' }
    }

    const mapped: Ride[] = data.map((row) => ({
      id: row.id,
      code: row.code,
      title: row.title,
      subtitle: row.subtitle,
      date: row.date,
      flagOffTime: row.flag_off_time,
      route: row.route,
      meetingPoint: row.meeting_point,
      distanceKm: row.distance_km,
      durationLabel: row.duration_label,
      difficulty: row.difficulty,
      terrain: row.terrain,
      weatherBadge: row.weather_badge,
      weatherTemp: row.weather_temp,
      rideType: row.ride_type,
      priceInr: row.price_inr,
      fareBreakdown: row.fare_breakdown ?? undefined,
      totalSlots: row.total_slots,
      slotsRemaining: row.slots_remaining,
      status: row.status,
      image: row.image,
      highlights: row.highlights ?? [],
    }))

    return { rides: mapped, mode: 'supabase' }
  } catch {
    return { rides: UPCOMING_RIDES, mode: 'demo' }
  }
}

/**
 * Triggers SMS OTP via Supabase Auth when configured.
 * In demo mode, returns a simulated OTP challenge (demo code: 123456 or any 6 digits).
 */
export async function sendPhoneOtp(phoneDigits: string): Promise<{
  ok: boolean
  mode: 'supabase' | 'demo'
  message: string
}> {
  const e164 = `+91${phoneDigits}`

  if (!supabase) {
    await wait(650)
    return {
      ok: true,
      mode: 'demo',
      message: `Demo OTP sent to +91 ${phoneDigits}. Enter 123456 to verify.`,
    }
  }

  const { error } = await supabase.auth.signInWithOtp({ phone: e164 })
  if (error) {
    return {
      ok: false,
      mode: 'supabase',
      message: error.message,
    }
  }

  return {
    ok: true,
    mode: 'supabase',
    message: `Verification OTP sent via SMS to +91 ${phoneDigits}.`,
  }
}

/**
 * Verifies the 6-digit phone OTP via Supabase Auth or demo verifier.
 */
export async function verifyPhoneOtp(
  phoneDigits: string,
  token: string
): Promise<{ verified: boolean; message: string }> {
  const e164 = `+91${phoneDigits}`

  if (!supabase) {
    await wait(550)
    if (/^\d{6}$/.test(token)) {
      return { verified: true, message: 'Phone number verified (Demo Mode).' }
    }
    return { verified: false, message: 'Please enter a valid 6-digit OTP code (demo: 123456).' }
  }

  const { error } = await supabase.auth.verifyOtp({
    phone: e164,
    token,
    type: 'sms',
  })

  if (error) {
    return { verified: false, message: error.message }
  }

  return { verified: true, message: 'Phone number verified via Supabase Auth.' }
}

/**
 * Registers the rider & unlocks that specific ride's private WhatsApp invite URL.
 *
 * SECURITY ARCHITECTURE:
 * In production, `supabase.functions.invoke('verify-ride-registration')` or a
 * SECURITY DEFINER RPC validates OTP session + bike CC + payment reference on
 * the server before querying the locked `ride_private_links` table.
 * Public clients NEVER see WhatsApp URLs in HTML, state, or public ride lists.
 */
export async function submitVerifiedRegistration(
  payload: RegistrationFormData,
  ride: Ride
): Promise<VerifiedRegistrationResponse> {
  // Enforce bike CC eligibility even at the service boundary
  if (payload.engineCc < 155 || payload.engineCc > 650) {
    throw new Error('Only motorcycles between 155cc and 650cc are eligible for Bike My Trip.')
  }

  if (!payload.otpVerified) {
    throw new Error('Phone OTP verification is required before completing registration.')
  }

  const passId = `BMT-${ride.code.replace(/[^0-9]/g, '')}-${Math.random()
    .toString(36)
    .substring(2, 6)
    .toUpperCase()}`

  const paymentStatus: VerifiedRegistrationResponse['paymentStatus'] =
    ride.rideType === 'FREE'
      ? 'FREE_CONFIRMED'
      : payload.paymentMethod === 'RAZORPAY'
      ? 'PAID_VERIFIED'
      : 'UPI_PENDING_VERIFY'

  if (!supabase) {
    await wait(900)
    // Simulated private backend lookup — never embedded in public Ride cards
    const simulatedPrivateInviteMap: Record<string, string> = {
      'ecr-dawn-jan-2027': 'https://chat.whatsapp.com/BMT-CHN-ECR-Dawn-069-DEMO',
      'yelagiri-stay-jan-2027': 'https://chat.whatsapp.com/BMT-CHN-Yelagiri-070-DEMO',
      'kodaikanal-long-feb-2027': 'https://chat.whatsapp.com/BMT-CHN-Kodai-071-DEMO',
      'tada-forest-dec-2026': 'https://chat.whatsapp.com/BMT-CHN-Tada-068-DEMO',
    }

    return {
      success: true,
      passId,
      rideId: ride.id,
      rideTitle: ride.title,
      riderName: payload.fullName.trim(),
      bikeLabel: `${payload.bikeModel.trim()} (${payload.engineCc}cc · ${payload.bikeStyle})`,
      paymentStatus,
      whatsappInviteUrl:
        simulatedPrivateInviteMap[ride.id] ??
        'https://chat.whatsapp.com/BMT-CHN-VerifiedPack-DEMO',
      verifiedAt: new Date().toISOString(),
      mode: 'demo',
    }
  }

  // Production path: invoke Supabase RPC / Edge Function returning the private invite link
  const { data, error } = await supabase.functions.invoke('verify-ride-registration', {
    body: {
      ...payload,
      passId,
      paymentStatus,
    },
  })

  if (error || !data?.whatsappInviteUrl) {
    throw new Error(
      error?.message || 'Registration saved, but invite link verification failed. Contact admin@bikemytrip.in.'
    )
  }

  return {
    success: true,
    passId: data.passId ?? passId,
    rideId: ride.id,
    rideTitle: ride.title,
    riderName: payload.fullName.trim(),
    bikeLabel: `${payload.bikeModel.trim()} (${payload.engineCc}cc · ${payload.bikeStyle})`,
    paymentStatus,
    whatsappInviteUrl: data.whatsappInviteUrl,
    verifiedAt: new Date().toISOString(),
    mode: 'supabase',
  }
}

/**
 * Waitlist submission when a ride is full or closed.
 */
export async function joinRideWaitlist(params: {
  rideId: string
  fullName: string
  phone: string
  bikeModel: string
  engineCc: number
}): Promise<{ ok: boolean; mode: 'supabase' | 'demo' }> {
  if (!supabase) {
    await wait(600)
    return { ok: true, mode: 'demo' }
  }

  const { error } = await supabase.from('ride_waitlist').insert({
    ride_id: params.rideId,
    full_name: params.fullName,
    phone: `+91${params.phone}`,
    bike_model: params.bikeModel,
    engine_cc: params.engineCc,
  })

  if (error) {
    throw new Error(error.message)
  }
  return { ok: true, mode: 'supabase' }
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
