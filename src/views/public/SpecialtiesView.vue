<template>
  <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h1 class="text-3xl font-bold text-heading sm:text-4xl">{{ t('specialties.title') }}</h1>
      <p class="mt-3 text-muted">{{ t('specialties.subtitle') }}</p>
    </div>
    <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <SpecialtyCard
        v-for="s in SPECIALTIES"
        :key="s.id"
        :specialty="s"
        :doctor-count="doctorsBySpecialty(s.id).length"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { SPECIALTIES } from '@/data/specialties'
import { doctorsBySpecialty } from '@/data/query'
import SpecialtyCard from '@/components/clinic/SpecialtyCard.vue'

const { t } = useI18n()
usePageTitle(() => t('specialties.title'))
</script>
