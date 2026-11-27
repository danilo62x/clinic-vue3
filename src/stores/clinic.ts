import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  APPOINTMENTS,
  DOCTORS,
  EVOLUTIONS,
  EXAMS,
  PATIENTS,
  PRESCRIPTIONS,
} from '@/data/mock'
import { SPECIALTIES } from '@/data/specialties'
import type {
  Appointment,
  AppointmentStatus,
  Evolution,
  Exam,
  ExamStatus,
  Prescription,
  PrescriptionDrug,
} from '@/data/types'

/** Draft of an in-progress evolution, persisted per patient. */
export interface EvolutionDraft {
  anamnesis: string
  physicalExam: string
  hypothesis: string
  cid: string
  conduct: string
}

const EMPTY_DRAFT: EvolutionDraft = { anamnesis: '', physicalExam: '', hypothesis: '', cid: '', conduct: '' }

/** Persisted patient-list filters. */
export interface PatientFilterState {
  sex: string
  insurance: string
  withAllergies: boolean
}

let seq = 5000
const nextId = () => ++seq

export const useClinicStore = defineStore(
  'cl-clinic',
  () => {
    const patients = ref(PATIENTS)
    const doctors = ref(DOCTORS)
    const specialties = ref(SPECIALTIES)
    const appointments = ref<Appointment[]>(APPOINTMENTS)
    const records = ref<Evolution[]>(EVOLUTIONS)
    const prescriptions = ref<Prescription[]>(PRESCRIPTIONS)
    const exams = ref<Exam[]>(EXAMS)

    const patientFilters = ref<PatientFilterState>({ sex: '', insurance: '', withAllergies: false })
    /** evolution drafts keyed by patientId */
    const evolutionDrafts = ref<Record<number, EvolutionDraft>>({})

    // Evolutions / prontuário
    function addEvolution(e: Omit<Evolution, 'id' | 'date'>): Evolution {
      const id = nextId()
      const evolution: Evolution = { ...e, id, date: new Date().toISOString() }
      records.value = [evolution, ...records.value]
      return evolution
    }
    function setEvolutionDraft(patientId: number, draft: Partial<EvolutionDraft>) {
      const current = evolutionDrafts.value[patientId] ?? EMPTY_DRAFT
      evolutionDrafts.value = { ...evolutionDrafts.value, [patientId]: { ...current, ...draft } }
    }
    function clearEvolutionDraft(patientId: number) {
      const next = { ...evolutionDrafts.value }
      delete next[patientId]
      evolutionDrafts.value = next
    }
    function getEvolutionDraft(patientId: number): EvolutionDraft {
      return evolutionDrafts.value[patientId] ?? EMPTY_DRAFT
    }

    // Prescriptions
    function addPrescription(p: {
      patientId: number
      doctorId: number
      drugs: PrescriptionDrug[]
      notes: string
    }): Prescription {
      const id = nextId()
      const prescription: Prescription = { ...p, id, date: new Date().toISOString() }
      prescriptions.value = [prescription, ...prescriptions.value]
      return prescription
    }

    // Exams
    function addExam(e: { patientId: number; doctorId: number; name: string; category: string }): Exam {
      const id = nextId()
      const exam: Exam = { ...e, id, date: new Date().toISOString(), status: 'requested', result: '', attachment: '' }
      exams.value = [exam, ...exams.value]
      return exam
    }
    function setExamStatus(id: number, status: ExamStatus, result = '', attachment = '') {
      exams.value = exams.value.map((e) =>
        e.id === id
          ? {
              ...e,
              status,
              result: status === 'result' ? result || e.result : e.result,
              attachment: status === 'result' ? attachment || e.attachment : e.attachment,
            }
          : e
      )
    }

    // Appointments
    function setAppointmentStatus(id: number, status: AppointmentStatus) {
      appointments.value = appointments.value.map((a) => (a.id === id ? { ...a, status } : a))
    }

    // Filters
    function setPatientFilters(patch: Partial<PatientFilterState>) {
      patientFilters.value = { ...patientFilters.value, ...patch }
    }

    function reset() {
      appointments.value = APPOINTMENTS
      records.value = EVOLUTIONS
      prescriptions.value = PRESCRIPTIONS
      exams.value = EXAMS
      patientFilters.value = { sex: '', insurance: '', withAllergies: false }
      evolutionDrafts.value = {}
    }

    return {
      patients,
      doctors,
      specialties,
      appointments,
      records,
      prescriptions,
      exams,
      patientFilters,
      evolutionDrafts,
      addEvolution,
      setEvolutionDraft,
      clearEvolutionDraft,
      getEvolutionDraft,
      addPrescription,
      addExam,
      setExamStatus,
      setAppointmentStatus,
      setPatientFilters,
      reset,
    }
  },
  {
    persist: {
      key: 'cl-clinic',
      // Persist mutable clinical data + drafts + filters.
      pick: ['appointments', 'records', 'prescriptions', 'exams', 'patientFilters', 'evolutionDrafts'],
    },
  }
)
