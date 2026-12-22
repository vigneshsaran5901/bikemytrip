export type AnnouncementCategory = 'Ride Update' | 'Weather' | 'Safety' | 'Event'

export interface Announcement {
  id: string
  date: string
  category: AnnouncementCategory
  title: string
  summary: string
  urgent?: boolean
  tag?: string
}

export interface Founder {
  id: string
  number: string
  name: string
  role: string
  bike: string
  engineCc: string
  kmLogged: string
  bio: string
  portrait: string
  instagram: string
  email: string
}

export type RideType = 'FREE' | 'PAID'
export type RideStatus = 'OPEN' | 'FILLING FAST' | 'WAITLIST' | 'CLOSED'
export type RideDifficulty = 'Cruiser Friendly' | 'Moderate Twisties' | 'Endurance Touring'

export interface FareLineItem {
  label: string
  amount: number
}

export interface Ride {
  id: string
  code: string
  title: string
  subtitle: string
  date: string
  flagOffTime: string
  route: string
  meetingPoint: string
  distanceKm: number
  durationLabel: string
  difficulty: RideDifficulty
  terrain: string
  weatherBadge: string
  weatherTemp: string
  rideType: RideType
  priceInr: number
  fareBreakdown?: FareLineItem[]
  totalSlots: number
  slotsRemaining: number
  status: RideStatus
  image: string
  highlights: string[]
  // NOTE: Never put WhatsApp invite URLs on public Ride objects!
  // They are fetched exclusively via verified backend RPC after registration/payment.
}

export interface PastRide {
  id: string
  title: string
  route: string
  distance: string
  bikes: string
  date: string
  terrain: string
  leadMarshal: string
  image: string
  story: string
  highlights: string[]
  coordinates: string
}

export interface TelemetryStat {
  label: string
  value: string
  sublabel: string
  accent?: boolean
}

export interface FaqItem {
  id: string
  question: string
  answer: string
  tag: string
}

export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-'

export interface RegistrationFormData {
  rideId: string
  fullName: string
  phone: string
  otpVerified: boolean
  bikeModel: string
  engineCc: number
  bikeStyle: 'Naked' | 'Cruiser' | 'ADV' | 'Faired' | 'Retro'
  bloodGroup: BloodGroup
  emergencyContactName: string
  emergencyContactPhone: string
  rulesAccepted: boolean
  paymentMethod?: 'RAZORPAY' | 'UPI_MANUAL'
  utrNumber?: string
  paymentReference?: string
}

export interface VerifiedRegistrationResponse {
  success: boolean
  passId: string
  rideId: string
  rideTitle: string
  riderName: string
  bikeLabel: string
  paymentStatus: 'FREE_CONFIRMED' | 'PAID_VERIFIED' | 'UPI_PENDING_VERIFY'
  whatsappInviteUrl: string
  verifiedAt: string
  mode: 'supabase' | 'demo'
}
