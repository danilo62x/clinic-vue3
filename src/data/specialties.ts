import type { Specialty } from './types'

/** Clinical specialties offered by the clinic. */
export const SPECIALTIES: Specialty[] = [
  { id: 'cardiology', nameKey: 'cardiology', icon: 'heart-pulse', color: '#f04438' },
  { id: 'pediatrics', nameKey: 'pediatrics', icon: 'syringe', color: '#0ba5ec' },
  { id: 'dermatology', nameKey: 'dermatology', icon: 'user-md', color: '#f79009' },
  { id: 'orthopedics', nameKey: 'orthopedics', icon: 'stethoscope', color: '#7592ff' },
  { id: 'gynecology', nameKey: 'gynecology', icon: 'heart-pulse', color: '#ee46bc' },
  { id: 'neurology', nameKey: 'neurology', icon: 'clipboard', color: '#465fff' },
  { id: 'general', nameKey: 'general', icon: 'stethoscope', color: '#12b76a' },
  { id: 'endocrinology', nameKey: 'endocrinology', icon: 'flask', color: '#9333ea' },
]

export function getSpecialty(id: string): Specialty {
  return SPECIALTIES.find((s) => s.id === id) ?? SPECIALTIES[0]
}
