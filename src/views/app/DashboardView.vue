<template>
  <PageHeader :title="t('dashboard.title')" :subtitle="t('dashboard.welcome', { name: auth.user?.name ?? '' })" />

  <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
    <KpiCard :title="t('dashboard.kpis.appointmentsToday')" :value="m.appointmentsToday" icon="calendar" accent="brand" trend="up" trend-value="8%" />
    <KpiCard :title="t('dashboard.kpis.activePatients')" :value="m.activePatients" icon="users" accent="info" trend="up" trend-value="4%" />
    <KpiCard :title="t('dashboard.kpis.occupancy')" :value="`${m.occupancy}%`" icon="activity" accent="success" />
    <KpiCard :title="t('dashboard.kpis.revenue')" :value="formatCurrency(m.revenue, locale)" icon="dollar" accent="warning" trend="up" trend-value="11%" />
  </div>

  <div class="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
    <div class="surface-card rounded-2xl border p-5 xl:col-span-2">
      <h3 class="text-base font-semibold text-heading">{{ t('dashboard.appointmentsTitle') }}</h3>
      <div class="mt-4">
        <ApexChart type="area" :height="300" :series="apptSeries" :options="apptOptions" />
      </div>
    </div>

    <div class="surface-card rounded-2xl border p-5">
      <h3 class="text-base font-semibold text-heading">{{ t('dashboard.bySpecialtyTitle') }}</h3>
      <div class="mt-4">
        <ApexChart type="donut" :height="320" :series="donutSeries" :options="donutOptions" />
      </div>
    </div>
  </div>

  <div class="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
    <div class="surface-card rounded-2xl border p-5 xl:col-span-2">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-semibold text-heading">{{ t('dashboard.upcomingTitle') }}</h3>
        <RouterLink to="/app/agenda" class="text-sm font-medium text-brand-600 hover:text-brand-700">{{ t('common.viewAll') }}</RouterLink>
      </div>
      <ul class="mt-4 divide-y divide-themed">
        <li v-for="a in upcoming" :key="a.id" class="flex items-center gap-3 py-3">
          <span class="w-14 shrink-0 text-sm font-bold text-brand-600 dark:text-brand-400">
            {{ formatTime(a.datetime, locale) }}
          </span>
          <Avatar :src="patientById(a.patientId)?.photo" :name="patientById(a.patientId)?.name" size="sm" />
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-medium text-heading">{{ patientById(a.patientId)?.name ?? '—' }}</p>
            <p class="truncate text-xs text-muted">{{ a.reason }}</p>
          </div>
          <AppointmentStatusPill :status="a.status" />
        </li>
      </ul>
    </div>

    <div class="surface-card rounded-2xl border p-5">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-semibold text-heading">{{ t('dashboard.pendingExamsTitle') }}</h3>
        <RouterLink to="/app/exames" class="text-sm font-medium text-brand-600 hover:text-brand-700">{{ t('common.viewAll') }}</RouterLink>
      </div>
      <p v-if="pending.length === 0" class="mt-6 text-center text-sm text-muted">{{ t('dashboard.noPendingExams') }}</p>
      <ul v-else class="mt-4 divide-y divide-themed">
        <li v-for="e in pending" :key="e.id" class="flex items-center gap-3 py-3">
          <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-500 dark:bg-brand-500/15">
            <IconBase name="flask" :size="15" />
          </span>
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-medium text-heading">{{ e.name }}</p>
            <p class="truncate text-xs text-muted">{{ patientById(e.patientId)?.name ?? '—' }}</p>
          </div>
          <ExamStatusPill :status="e.status" />
        </li>
      </ul>
    </div>
  </div>

  <div class="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
    <div class="surface-card rounded-2xl border p-5">
      <p class="text-sm text-muted">{{ t('dashboard.kpis.appointmentsWeek') }}</p>
      <p class="mt-2 text-2xl font-bold text-heading">{{ m.appointmentsWeek }}</p>
    </div>
    <div class="surface-card rounded-2xl border p-5">
      <p class="text-sm text-muted">{{ t('dashboard.totalPatients') }}</p>
      <p class="mt-2 text-2xl font-bold text-heading">{{ clinic.patients.length }}</p>
    </div>
    <div class="surface-card rounded-2xl border p-5">
      <p class="text-sm text-muted">{{ t('dashboard.pendingExamsCount') }}</p>
      <p class="mt-2 text-2xl font-bold text-heading">{{ allPending.length }}</p>
    </div>
    <div class="surface-card rounded-2xl border p-5">
      <p class="text-sm text-muted">{{ t('dashboard.revenueMonth') }}</p>
      <p class="mt-2 text-2xl font-bold text-heading">{{ formatCompact(m.revenue, locale) }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { ApexOptions } from 'apexcharts'
import { usePageTitle } from '@/composables/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useClinicStore } from '@/stores/clinic'
import { APPOINTMENTS_SERIES, patientById } from '@/data/mock'
import { getSpecialty } from '@/data/specialties'
import { computeMetrics, appointmentsBySpecialty, upcomingAppointments, pendingExams } from '@/data/query'
import { formatCurrency, formatCompact, formatTime } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader.vue'
import KpiCard from '@/components/clinic/KpiCard.vue'
import ApexChart from '@/components/ui/ApexChart.vue'
import Avatar from '@/components/ui/Avatar.vue'
import IconBase from '@/components/ui/IconBase.vue'
import AppointmentStatusPill from '@/components/clinic/AppointmentStatusPill.vue'
import ExamStatusPill from '@/components/clinic/ExamStatusPill.vue'

const { t, locale } = useI18n()
usePageTitle(() => t('dashboard.title'))
const auth = useAuthStore()
const clinic = useClinicStore()

const m = computed(() => computeMetrics(clinic.patients, clinic.appointments))
const bySpecialty = computed(() => appointmentsBySpecialty(clinic.appointments))
const upcoming = computed(() => upcomingAppointments(clinic.appointments, 6))
const allPending = computed(() => pendingExams(clinic.exams))
const pending = computed(() => allPending.value.slice(0, 5))

const apptSeries = computed(() => [
  { name: t('appointments.types.in_person'), data: APPOINTMENTS_SERIES.inPerson },
  { name: t('appointments.types.telemedicine'), data: APPOINTMENTS_SERIES.telemedicine },
])

const apptOptions = computed<ApexOptions>(() => ({
  chart: { stacked: true },
  xaxis: { categories: APPOINTMENTS_SERIES.categories },
  fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0.05 } },
  legend: { show: true, position: 'top' },
  colors: ['#465fff', '#0ba5ec'],
}))

const donutSeries = computed(() => bySpecialty.value.map((s) => s.count))
const donutOptions = computed<ApexOptions>(() => ({
  labels: bySpecialty.value.map((s) => t(`specialties.items.${getSpecialty(s.specialtyId).nameKey}.name`)),
  colors: bySpecialty.value.map((s) => getSpecialty(s.specialtyId).color),
  legend: { position: 'bottom' },
  dataLabels: { enabled: true },
  plotOptions: { pie: { donut: { size: '62%' } } },
}))
</script>
