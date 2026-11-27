<template>
  <PageHeader :title="t('agenda.title')" :subtitle="t('agenda.subtitle')" />

  <div class="mb-4 flex flex-wrap items-center gap-3">
    <div class="inline-flex rounded-lg border border-themed p-1">
      <button
        v-for="v in (['today', 'week'] as const)"
        :key="v"
        type="button"
        class="rounded-md px-4 py-1.5 text-sm font-medium transition"
        :class="view === v ? 'bg-brand-500 text-white' : 'text-body hover:bg-gray-50 dark:hover:bg-gray-800'"
        @click="view = v"
      >
        {{ t(`agenda.views.${v}`) }}
      </button>
    </div>

    <div class="relative ml-auto w-full max-w-xs">
      <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
        <IconBase name="search" :size="16" />
      </span>
      <input
        v-model="query"
        :placeholder="t('agenda.searchPlaceholder')"
        class="focus-ring w-full rounded-lg border border-themed bg-transparent py-2 pl-9 pr-3 text-sm text-body"
      />
    </div>
    <select v-model="status" :class="selectCls">
      <option value="">{{ t('agenda.filters.allStatuses') }}</option>
      <option v-for="s in STATUSES" :key="s" :value="s">{{ t(`appointments.statuses.${s}`) }}</option>
    </select>
    <select v-model="type" :class="selectCls">
      <option value="">{{ t('agenda.filters.allTypes') }}</option>
      <option value="in_person">{{ t('appointments.types.in_person') }}</option>
      <option value="telemedicine">{{ t('appointments.types.telemedicine') }}</option>
    </select>
  </div>

  <EmptyState v-if="rows.length === 0" icon="calendar" :title="t('agenda.empty')" :description="t('agenda.emptyDesc')" />
  <div v-else class="space-y-3">
    <AppointmentRow v-for="a in rows" :key="a.id" :appointment="a" @start="handleStart" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useClinicStore } from '@/stores/clinic'
import { useUiStore } from '@/stores/ui'
import { appointmentsToday, isThisWeek, filterAppointments } from '@/data/query'
import { patientById } from '@/data/mock'
import type { Appointment, AppointmentStatus } from '@/data/types'
import PageHeader from '@/components/app/PageHeader.vue'
import AppointmentRow from '@/components/clinic/AppointmentRow.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import IconBase from '@/components/ui/IconBase.vue'

const STATUSES: AppointmentStatus[] = ['scheduled', 'in_progress', 'completed', 'cancelled']

const { t } = useI18n()
usePageTitle(() => t('agenda.title'))
const router = useRouter()
const clinic = useClinicStore()
const ui = useUiStore()

const view = ref<'today' | 'week'>('today')
const query = ref('')
const status = ref('')
const type = ref('')

const selectCls = 'h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body focus-ring surface-card'

const base = computed(() => {
  const list =
    view.value === 'today'
      ? appointmentsToday(clinic.appointments)
      : clinic.appointments.filter((a) => isThisWeek(a.datetime))
  return [...list].sort((a, b) => +new Date(a.datetime) - +new Date(b.datetime))
})

const rows = computed(() =>
  filterAppointments(
    base.value,
    { query: query.value, status: status.value, type: type.value },
    (id) => patientById(id)?.name ?? ''
  )
)

function handleStart(a: Appointment) {
  clinic.setAppointmentStatus(a.id, 'in_progress')
  ui.notifySuccess(t('agenda.started'))
  router.push(`/app/prontuario/${a.patientId}`)
}
</script>
