<template>
  <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h1 class="text-3xl font-bold text-heading sm:text-4xl">{{ t('doctors.title') }}</h1>
      <p class="mt-3 text-muted">{{ t('doctors.subtitle') }}</p>
    </div>

    <div class="mt-8 flex flex-wrap justify-center gap-2">
      <button
        type="button"
        class="rounded-full border px-4 py-1.5 text-sm font-medium transition"
        :class="filter === '' ? 'border-brand-500 bg-brand-500 text-white' : 'border-themed text-body hover:bg-gray-50 dark:hover:bg-gray-800'"
        @click="filter = ''"
      >
        {{ t('doctors.all') }}
      </button>
      <button
        v-for="s in SPECIALTIES"
        :key="s.id"
        type="button"
        class="rounded-full border px-4 py-1.5 text-sm font-medium transition"
        :class="filter === s.id ? 'border-brand-500 bg-brand-500 text-white' : 'border-themed text-body hover:bg-gray-50 dark:hover:bg-gray-800'"
        @click="filter = s.id"
      >
        {{ t(`specialties.items.${s.nameKey}.name`) }}
      </button>
    </div>

    <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <DoctorCard v-for="d in doctors" :key="d.id" :doctor="d" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { DOCTORS } from '@/data/mock'
import { SPECIALTIES } from '@/data/specialties'
import DoctorCard from '@/components/clinic/DoctorCard.vue'

const { t } = useI18n()
usePageTitle(() => t('doctors.title'))

const filter = ref('')
const doctors = computed(() => (filter.value ? DOCTORS.filter((d) => d.specialtyId === filter.value) : DOCTORS))
</script>
