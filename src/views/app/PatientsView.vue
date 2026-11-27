<template>
  <PageHeader :title="t('patients.title')" :subtitle="t('patients.subtitle')" />

  <div class="mb-4 flex flex-wrap items-center gap-3">
    <div class="relative w-full max-w-xs">
      <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
        <IconBase name="search" :size="16" />
      </span>
      <input
        v-model="query"
        :placeholder="t('patients.searchPlaceholder')"
        class="focus-ring w-full rounded-lg border border-themed bg-transparent py-2 pl-9 pr-3 text-sm text-body"
      />
    </div>
    <select :value="clinic.patientFilters.sex" :class="selectCls" @change="clinic.setPatientFilters({ sex: ($event.target as HTMLSelectElement).value })">
      <option value="">{{ t('patients.filters.allSexes') }}</option>
      <option value="female">{{ t('patients.sexes.female') }}</option>
      <option value="male">{{ t('patients.sexes.male') }}</option>
    </select>
    <select :value="clinic.patientFilters.insurance" :class="selectCls" @change="clinic.setPatientFilters({ insurance: ($event.target as HTMLSelectElement).value })">
      <option value="">{{ t('patients.filters.allInsurances') }}</option>
      <option v-for="i in insurances" :key="i" :value="i">{{ i }}</option>
    </select>
    <label class="flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-themed px-3 text-sm text-body surface-card">
      <input
        type="checkbox"
        :checked="clinic.patientFilters.withAllergies"
        class="h-4 w-4 rounded border-themed accent-brand-500"
        @change="clinic.setPatientFilters({ withAllergies: ($event.target as HTMLInputElement).checked })"
      />
      {{ t('patients.filters.withAllergies') }}
    </label>
  </div>

  <PatientTable :patients="rows" />
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useClinicStore } from '@/stores/clinic'
import { filterPatients } from '@/data/query'
import PageHeader from '@/components/app/PageHeader.vue'
import PatientTable from '@/components/clinic/PatientTable.vue'
import IconBase from '@/components/ui/IconBase.vue'

const { t } = useI18n()
usePageTitle(() => t('patients.title'))
const clinic = useClinicStore()

const query = ref('')

const selectCls = 'h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body focus-ring surface-card'

const insurances = computed(() => Array.from(new Set(clinic.patients.map((p) => p.insurance))).sort())

const rows = computed(() =>
  filterPatients(clinic.patients, {
    query: query.value,
    sex: clinic.patientFilters.sex,
    insurance: clinic.patientFilters.insurance,
    withAllergies: clinic.patientFilters.withAllergies,
  })
)
</script>
