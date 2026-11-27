<template>
  <div class="flex flex-col gap-3 rounded-xl border border-themed p-4 sm:flex-row sm:items-center">
    <div class="flex w-20 shrink-0 flex-col items-center justify-center rounded-lg bg-brand-50 py-2 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
      <span class="text-base font-bold">{{ formatTime(appointment.datetime, locale) }}</span>
    </div>

    <div class="flex min-w-0 flex-1 items-center gap-3">
      <Avatar :src="patient?.photo" :name="patient?.name" size="sm" />
      <div class="min-w-0">
        <p class="truncate font-medium text-heading">{{ patient?.name ?? '—' }}</p>
        <p class="truncate text-xs text-muted">
          {{ patient ? t('patients.ageYears', { count: age(patient.birthdate) }) + ' · ' : '' }}
          {{ appointment.reason }}
        </p>
        <p class="mt-0.5 truncate text-xs text-muted">{{ doctor?.name }}</p>
      </div>
    </div>

    <div class="flex flex-wrap items-center gap-2">
      <AppointmentTypePill :type="appointment.type" />
      <AppointmentStatusPill :status="appointment.status" />
      <RouterLink
        v-if="patient"
        :to="`/app/prontuario/${patient.id}`"
        class="flex h-9 items-center gap-1.5 rounded-lg border border-themed px-3 text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
      >
        <IconBase name="clipboard" :size="15" /> {{ t('agenda.record') }}
      </RouterLink>
      <button
        v-if="startable"
        type="button"
        class="flex h-9 items-center gap-1.5 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white transition hover:bg-brand-600"
        @click="emit('start', appointment)"
      >
        <IconBase name="play" :size="14" /> {{ t('agenda.start') }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Appointment } from '@/data/types'
import { patientById, doctorById } from '@/data/mock'
import { formatTime, age } from '@/lib/format'
import Avatar from '@/components/ui/Avatar.vue'
import IconBase from '@/components/ui/IconBase.vue'
import AppointmentStatusPill from './AppointmentStatusPill.vue'
import AppointmentTypePill from './AppointmentTypePill.vue'

const props = defineProps<{ appointment: Appointment }>()
const emit = defineEmits<{ (e: 'start', a: Appointment): void }>()

const { t, locale } = useI18n()
const patient = computed(() => patientById(props.appointment.patientId))
const doctor = computed(() => doctorById(props.appointment.doctorId))
const startable = computed(
  () => props.appointment.status === 'scheduled' || props.appointment.status === 'in_progress'
)
</script>
