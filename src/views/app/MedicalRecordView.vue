<template>
  <EmptyState
    v-if="!patient"
    icon="users"
    :title="t('record.notFound')"
  >
    <template #action>
      <RouterLink to="/app/pacientes" class="text-sm font-medium text-brand-600">{{ t('common.back') }}</RouterLink>
    </template>
  </EmptyState>

  <template v-else>
    <PageHeader
      :title="t('record.title')"
      :crumbs="[
        { label: t('appNav.patients'), href: '/app/pacientes', icon: 'users' },
        { label: patient.name },
      ]"
    />

    <!-- Patient header -->
    <div class="surface-card rounded-2xl border p-6">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Avatar :src="patient.photo" :name="patient.name" size="xl" />
        <div class="flex-1">
          <h2 class="text-xl font-bold text-heading">{{ patient.name }}</h2>
          <p class="text-sm text-muted">
            {{ t('patients.ageYears', { count: age(patient.birthdate) }) }} · {{ t(`patients.sexes.${patient.sex}`) }} ·
            {{ formatDate(patient.birthdate, locale) }}
          </p>
          <div class="mt-2 flex flex-wrap items-center gap-2">
            <Badge color="error" variant="soft" icon="droplet">{{ patient.bloodType }}</Badge>
            <Badge color="gray" icon="shield">{{ patient.insurance }}</Badge>
            <Badge v-for="c in patient.chronicConditions" :key="c" color="warning">{{ c }}</Badge>
          </div>
        </div>
        <div class="flex flex-col gap-2 text-sm text-muted">
          <span class="flex items-center gap-2"><IconBase name="phone" :size="15" /> {{ patient.phone }}</span>
          <span class="flex items-center gap-2"><IconBase name="mail" :size="15" /> {{ patient.email }}</span>
        </div>
      </div>

      <!-- Allergy alert — ALWAYS prominently visible -->
      <div class="mt-5">
        <AlertBanner :allergies="patient.allergies" />
      </div>

      <!-- Current medications -->
      <div v-if="patient.currentMedications.length > 0" class="mt-4 rounded-xl border border-themed p-4">
        <p class="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted">
          <IconBase name="pill" :size="14" /> {{ t('record.currentMedications') }}
        </p>
        <div class="mt-2 flex flex-wrap gap-2">
          <span
            v-for="med in patient.currentMedications"
            :key="med"
            class="rounded-lg bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700 dark:bg-brand-500/15 dark:text-brand-300"
          >
            {{ med }}
          </span>
        </div>
      </div>

      <!-- Vitals -->
      <div class="mt-4">
        <p class="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted">
          <IconBase name="heart-pulse" :size="14" /> {{ t('record.vitalsTitle') }}
        </p>
        <VitalsCard :vitals="vitalsForPatient(pid)" />
      </div>
    </div>

    <!-- Tabs -->
    <div class="mt-5 surface-card rounded-2xl border p-6">
      <Tabs v-model="tab" :tabs="tabs">
        <template #tab-0>
          <div class="space-y-8">
            <div class="surface-card rounded-2xl border p-5">
              <h3 class="mb-4 flex items-center gap-2 text-base font-semibold text-heading">
                <IconBase name="clipboard" :size="18" class="text-brand-500" /> {{ t('evolution.newTitle') }}
              </h3>
              <EvolutionForm :patient-id="pid" :doctor-id="doctorId" />
            </div>
            <div>
              <h3 class="mb-4 text-base font-semibold text-heading">{{ t('record.timeline.title') }}</h3>
              <MedicalRecordTimeline :evolutions="history" />
            </div>
          </div>
        </template>

        <template #tab-1>
          <div>
            <div class="mb-4 flex justify-end">
              <button
                type="button"
                class="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
                @click="rxOpen = true"
              >
                <IconBase name="plus" :size="16" /> {{ t('prescriptions.new') }}
              </button>
            </div>
            <div v-if="patientRx.length > 0" class="space-y-3">
              <PrescriptionItem v-for="p in patientRx" :key="p.id" :prescription="p" />
            </div>
            <EmptyState v-else icon="pill" :title="t('prescriptions.empty')" :description="t('prescriptions.emptyDesc')" />
          </div>
        </template>

        <template #tab-2>
          <div>
            <div class="mb-4 flex justify-end">
              <button
                type="button"
                class="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
                @click="examOpen = true"
              >
                <IconBase name="plus" :size="16" /> {{ t('exams.request') }}
              </button>
            </div>
            <div v-if="patientExams.length > 0" class="space-y-3">
              <ExamRow v-for="e in patientExams" :key="e.id" :exam="e" :on-attach="(ex) => (examToResult = ex)" />
            </div>
            <EmptyState v-else icon="flask" :title="t('exams.empty')" :description="t('exams.emptyDesc')" />
          </div>
        </template>
      </Tabs>
    </div>

    <PrescriptionModal :open="rxOpen" :patient-id="pid" :doctor-id="doctorId" @close="rxOpen = false" />
    <ExamResultModal :open="examOpen" mode="request" :patient-id="pid" :doctor-id="doctorId" @close="examOpen = false" />
    <ExamResultModal
      :open="examToResult !== null"
      mode="result"
      :exam="examToResult"
      :patient-id="pid"
      :doctor-id="doctorId"
      @close="examToResult = null"
    />
  </template>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useClinicStore } from '@/stores/clinic'
import { useAuthStore } from '@/stores/auth'
import { patientHistory } from '@/data/query'
import { vitalsForPatient } from '@/data/mock'
import { age, formatDate } from '@/lib/format'
import type { Exam } from '@/data/types'
import PageHeader from '@/components/app/PageHeader.vue'
import Avatar from '@/components/ui/Avatar.vue'
import Badge from '@/components/ui/Badge.vue'
import Tabs from '@/components/ui/Tabs.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import IconBase from '@/components/ui/IconBase.vue'
import AlertBanner from '@/components/clinic/AlertBanner.vue'
import VitalsCard from '@/components/clinic/VitalsCard.vue'
import EvolutionForm from '@/components/clinic/EvolutionForm.vue'
import MedicalRecordTimeline from '@/components/clinic/MedicalRecordTimeline.vue'
import PrescriptionItem from '@/components/clinic/PrescriptionItem.vue'
import ExamRow from '@/components/clinic/ExamRow.vue'
import PrescriptionModal from '@/components/clinic/PrescriptionModal.vue'
import ExamResultModal from '@/components/clinic/ExamResultModal.vue'

const { t, locale } = useI18n()
const route = useRoute()
const clinic = useClinicStore()
const auth = useAuthStore()

const pid = computed(() => Number(route.params.id))
const patient = computed(() => clinic.patients.find((p) => p.id === pid.value))
usePageTitle(() => patient.value?.name)

const tab = ref(0)
const rxOpen = ref(false)
const examOpen = ref(false)
const examToResult = ref<Exam | null>(null)

const doctorId = computed(() => auth.user?.id ?? 1)

const history = computed(() => patientHistory(clinic.records, pid.value))
const patientRx = computed(() =>
  clinic.prescriptions.filter((p) => p.patientId === pid.value).sort((a, b) => +new Date(b.date) - +new Date(a.date))
)
const patientExams = computed(() =>
  clinic.exams.filter((e) => e.patientId === pid.value).sort((a, b) => +new Date(b.date) - +new Date(a.date))
)

const tabs = computed(() => [
  { label: t('record.tabs.evolution'), icon: 'clipboard' },
  { label: t('record.tabs.prescription'), icon: 'pill' },
  { label: t('record.tabs.exams'), icon: 'flask' },
])
</script>
