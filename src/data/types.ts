// Domain model for the Clinic / EMR template. Human-readable labels render via
// i18n keys (statuses, appointment types, etc.); raw values (names, notes,
// numbers) live in the mock data and stores directly.

export type Sex = 'male' | 'female'
export type BloodType = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-'

export interface Patient {
  id: number
  name: string
  photo: string
  birthdate: string // ISO date
  sex: Sex
  phone: string
  email: string
  /** health insurance / convênio (free text, "Particular" when none) */
  insurance: string
  bloodType: BloodType
  allergies: string[]
  chronicConditions: string[]
  currentMedications: string[]
  /** last visit ISO date, used for "active patient" computation */
  lastVisit: string
  createdAt: string
}

export interface Doctor {
  id: number
  name: string
  photo: string
  /** specialty id (see SPECIALTIES) */
  specialtyId: string
  crm: string
  bio: string
}

export interface Specialty {
  /** stable id used to relate doctors / appointments and i18n description keys */
  id: string
  /** i18n key suffix under `specialties.items.<id>` */
  nameKey: string
  icon: string
  /** accent color hex for cards / charts */
  color: string
}

export type AppointmentType = 'in_person' | 'telemedicine'
export type AppointmentStatus = 'scheduled' | 'in_progress' | 'completed' | 'cancelled'

export interface Appointment {
  id: number
  patientId: number
  doctorId: number
  /** ISO date/time */
  datetime: string
  type: AppointmentType
  status: AppointmentStatus
  /** chief complaint / reason */
  reason: string
}

export interface Evolution {
  id: number
  patientId: number
  doctorId: number
  date: string // ISO date/time
  /** anamnese / chief complaint */
  anamnesis: string
  /** physical examination */
  physicalExam: string
  /** diagnostic hypothesis */
  hypothesis: string
  /** mock CID-10 code */
  cid: string
  /** conduct / plan */
  conduct: string
}

export interface PrescriptionDrug {
  name: string
  /** posology, e.g. "1 cp 8/8h" */
  dosage: string
  /** duration, e.g. "7 dias" */
  duration: string
}

export interface Prescription {
  id: number
  patientId: number
  doctorId: number
  date: string
  drugs: PrescriptionDrug[]
  notes: string
}

export type ExamStatus = 'requested' | 'collected' | 'result'

export interface Exam {
  id: number
  patientId: number
  doctorId: number
  /** exam name, e.g. "Hemograma completo" */
  name: string
  /** category, e.g. "laboratory" | "imaging" */
  category: string
  date: string
  status: ExamStatus
  /** mock result summary, present when status === 'result' */
  result: string
  /** mock attachment filename, present when status === 'result' */
  attachment: string
}

/** Latest recorded vital signs for a patient (mock, header display). */
export interface Vitals {
  patientId: number
  /** systolic/diastolic, e.g. "120/80" */
  bloodPressure: string
  /** bpm */
  heartRate: number
  /** °C */
  temperature: number
  /** % */
  oxygen: number
  /** kg */
  weight: number
  /** cm */
  height: number
}

export interface DashboardMetrics {
  appointmentsToday: number
  appointmentsWeek: number
  activePatients: number
  /** occupancy rate (%) */
  occupancy: number
  /** revenue this month */
  revenue: number
}

export interface SpecialtyCount {
  specialtyId: string
  count: number
}
