import type {
  Appointment,
  DashboardMetrics,
  Doctor,
  Evolution,
  Exam,
  Patient,
  SpecialtyCount,
} from './types'
import { DOCTORS } from './mock'

// ---- Patients -----------------------------------------------------------

export interface PatientFilters {
  query?: string
  sex?: string
  insurance?: string
  /** when true, only patients with at least one allergy */
  withAllergies?: boolean
}

export function searchPatients(list: Patient[], query: string): Patient[] {
  const q = query.trim().toLowerCase()
  if (!q) return list
  return list.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.email.toLowerCase().includes(q) ||
      p.phone.toLowerCase().includes(q) ||
      p.insurance.toLowerCase().includes(q)
  )
}

export function filterPatients(list: Patient[], f: PatientFilters): Patient[] {
  let out = list
  if (f.query) out = searchPatients(out, f.query)
  if (f.sex) out = out.filter((p) => p.sex === f.sex)
  if (f.insurance) out = out.filter((p) => p.insurance === f.insurance)
  if (f.withAllergies) out = out.filter((p) => p.allergies.length > 0)
  return out
}

export interface Page<T> {
  rows: T[]
  page: number
  pageCount: number
  total: number
  pageSize: number
}

export function paginate<T>(list: T[], page: number, pageSize: number): Page<T> {
  const total = list.length
  const pageCount = Math.max(1, Math.ceil(total / pageSize))
  const safePage = Math.min(Math.max(1, page), pageCount)
  const start = (safePage - 1) * pageSize
  return { rows: list.slice(start, start + pageSize), page: safePage, pageCount, total, pageSize }
}

// ---- Appointments -------------------------------------------------------

export function isToday(iso: string): boolean {
  const d = new Date(iso)
  const now = new Date()
  return d.toDateString() === now.toDateString()
}

export function isThisWeek(iso: string): boolean {
  const d = new Date(iso)
  const now = new Date()
  const start = new Date(now)
  start.setDate(now.getDate() - now.getDay())
  start.setHours(0, 0, 0, 0)
  const end = new Date(start)
  end.setDate(start.getDate() + 7)
  return d >= start && d < end
}

export function appointmentsToday(list: Appointment[]): Appointment[] {
  return list
    .filter((a) => isToday(a.datetime))
    .sort((a, b) => +new Date(a.datetime) - +new Date(b.datetime))
}

export function upcomingAppointments(list: Appointment[], limit = 5): Appointment[] {
  const now = Date.now()
  return list
    .filter((a) => +new Date(a.datetime) >= now && a.status !== 'cancelled')
    .sort((a, b) => +new Date(a.datetime) - +new Date(b.datetime))
    .slice(0, limit)
}

export interface AppointmentFilters {
  query?: string
  status?: string
  type?: string
  doctorId?: number | null
}

export function filterAppointments(
  list: Appointment[],
  f: AppointmentFilters,
  patientNameOf: (id: number) => string
): Appointment[] {
  let out = list
  if (f.query) {
    const q = f.query.trim().toLowerCase()
    out = out.filter(
      (a) => patientNameOf(a.patientId).toLowerCase().includes(q) || a.reason.toLowerCase().includes(q)
    )
  }
  if (f.status) out = out.filter((a) => a.status === f.status)
  if (f.type) out = out.filter((a) => a.type === f.type)
  if (f.doctorId) out = out.filter((a) => a.doctorId === f.doctorId)
  return out
}

// ---- Exams --------------------------------------------------------------

export function pendingExams(list: Exam[]): Exam[] {
  return list
    .filter((e) => e.status !== 'result')
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
}

// ---- Patient history ----------------------------------------------------

export function patientHistory(evolutions: Evolution[], patientId: number): Evolution[] {
  return evolutions
    .filter((e) => e.patientId === patientId)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
}

// ---- Lookups ------------------------------------------------------------

export function doctorName(id: number): string {
  return DOCTORS.find((d) => d.id === id)?.name ?? '—'
}

export function doctorsBySpecialty(specialtyId: string): Doctor[] {
  return DOCTORS.filter((d) => d.specialtyId === specialtyId)
}

// ---- Dashboard metrics --------------------------------------------------

/** "Active" = visited within the last 6 months. */
export function activePatientCount(patients: Patient[]): number {
  const cutoff = Date.now() - 1000 * 60 * 60 * 24 * 180
  return patients.filter((p) => +new Date(p.lastVisit) >= cutoff).length
}

export function computeMetrics(patients: Patient[], appointments: Appointment[]): DashboardMetrics {
  const today = appointmentsToday(appointments)
  const week = appointments.filter((a) => isThisWeek(a.datetime))
  // Occupancy = booked (non-cancelled) today vs. a nominal capacity of 16 slots.
  const capacity = 16
  const booked = today.filter((a) => a.status !== 'cancelled').length
  return {
    appointmentsToday: today.length,
    appointmentsWeek: week.length,
    activePatients: activePatientCount(patients),
    occupancy: Math.min(100, Math.round((booked / capacity) * 100)),
    revenue: 234000,
  }
}

/** Appointment count grouped by the treating doctor's specialty. */
export function appointmentsBySpecialty(appointments: Appointment[]): SpecialtyCount[] {
  const counts = new Map<string, number>()
  for (const a of appointments) {
    const sp = DOCTORS.find((d) => d.id === a.doctorId)?.specialtyId
    if (!sp) continue
    counts.set(sp, (counts.get(sp) ?? 0) + 1)
  }
  return Array.from(counts.entries())
    .map(([specialtyId, count]) => ({ specialtyId, count }))
    .sort((a, b) => b.count - a.count)
}

// ---- Age helper re-exported for convenience -----------------------------
export { age } from '@/lib/format'
