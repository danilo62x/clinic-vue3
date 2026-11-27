<template>
  <!-- Hero -->
  <section class="relative overflow-hidden">
    <div class="absolute inset-0 -z-10">
      <div class="absolute -top-40 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-brand-200/40 blur-3xl dark:bg-brand-500/10" />
    </div>
    <div class="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pt-24">
      <div class="mx-auto max-w-3xl text-center">
        <span class="inline-flex items-center gap-2 rounded-full border border-themed bg-card-bg px-3 py-1 text-xs font-medium text-brand-600 surface-card">
          <span class="h-1.5 w-1.5 rounded-full bg-brand-500" />
          {{ t('landing.hero.badge') }}
        </span>
        <h1 class="mt-6 text-4xl font-bold tracking-tight text-heading sm:text-5xl lg:text-6xl">
          {{ t('landing.hero.title') }}
        </h1>
        <p class="mx-auto mt-5 max-w-2xl text-lg text-muted">{{ t('landing.hero.subtitle') }}</p>
        <div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <RouterLink
            to="/registro"
            class="flex h-12 items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-semibold text-white shadow-theme-md transition hover:bg-brand-600"
          >
            {{ t('landing.hero.ctaPrimary') }}
            <IconBase name="calendar" :size="18" />
          </RouterLink>
          <RouterLink
            to="/especialidades"
            class="flex h-12 items-center justify-center rounded-lg border border-themed bg-card-bg px-6 text-sm font-semibold text-body transition hover:bg-gray-50 surface-card dark:hover:bg-gray-800"
          >
            {{ t('landing.hero.ctaSecondary') }}
          </RouterLink>
        </div>
        <p class="mt-4 text-xs text-muted">{{ t('landing.hero.note') }}</p>
      </div>

      <div class="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div v-for="s in STATS" :key="s.key" class="surface-card rounded-2xl border p-5 text-center">
          <p class="text-2xl font-bold text-heading sm:text-3xl">{{ s.value }}</p>
          <p class="mt-1 text-xs text-muted">{{ t(`landing.stats.${s.key}`) }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Specialties -->
  <section id="specialties" class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h2 class="text-3xl font-bold text-heading">{{ t('landing.specialties.title') }}</h2>
      <p class="mt-3 text-muted">{{ t('landing.specialties.subtitle') }}</p>
    </div>
    <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <SpecialtyCard
        v-for="s in featuredSpecialties"
        :key="s.id"
        :specialty="s"
        :doctor-count="doctorsBySpecialty(s.id).length"
      />
    </div>
    <div class="mt-8 text-center">
      <RouterLink to="/especialidades" class="text-sm font-medium text-brand-600 hover:text-brand-700">
        {{ t('landing.specialties.viewAll') }} →
      </RouterLink>
    </div>
  </section>

  <!-- How it works -->
  <section class="border-y border-themed bg-card-bg surface-card">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center">
        <h2 class="text-3xl font-bold text-heading">{{ t('landing.how.title') }}</h2>
        <p class="mt-3 text-muted">{{ t('landing.how.subtitle') }}</p>
      </div>
      <div class="mt-12 grid gap-8 md:grid-cols-3">
        <div v-for="(s, i) in STEPS" :key="s" class="text-center">
          <span class="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-500 text-lg font-bold text-white">
            {{ i + 1 }}
          </span>
          <h3 class="mt-5 text-lg font-semibold text-heading">{{ t(`landing.how.steps.${s}.title`) }}</h3>
          <p class="mt-2 text-sm text-muted">{{ t(`landing.how.steps.${s}.desc`) }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Doctors -->
  <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h2 class="text-3xl font-bold text-heading">{{ t('landing.doctors.title') }}</h2>
      <p class="mt-3 text-muted">{{ t('landing.doctors.subtitle') }}</p>
    </div>
    <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <DoctorCard v-for="d in featuredDoctors" :key="d.id" :doctor="d" :show-bio="false" />
    </div>
  </section>

  <!-- Insurances -->
  <section class="border-t border-themed bg-card-bg surface-card">
    <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 text-center">
      <h2 class="text-xl font-semibold text-heading">{{ t('landing.insurances.title') }}</h2>
      <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
        <span
          v-for="ins in INSURANCES"
          :key="ins"
          class="rounded-full border border-themed px-4 py-2 text-sm font-medium text-muted"
        >
          {{ ins }}
        </span>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <div class="overflow-hidden rounded-3xl bg-brand-500 px-6 py-14 text-center">
      <h2 class="text-3xl font-bold text-white">{{ t('landing.cta.title') }}</h2>
      <p class="mx-auto mt-3 max-w-xl text-brand-50">{{ t('landing.cta.subtitle') }}</p>
      <RouterLink
        to="/registro"
        class="mt-8 inline-flex h-12 items-center justify-center rounded-lg bg-white px-6 text-sm font-semibold text-brand-600 transition hover:bg-brand-50"
      >
        {{ t('landing.cta.button') }}
      </RouterLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { SPECIALTIES } from '@/data/specialties'
import { DOCTORS } from '@/data/mock'
import { doctorsBySpecialty } from '@/data/query'
import IconBase from '@/components/ui/IconBase.vue'
import SpecialtyCard from '@/components/clinic/SpecialtyCard.vue'
import DoctorCard from '@/components/clinic/DoctorCard.vue'

const STEPS = ['s1', 's2', 's3']
const INSURANCES = ['Unimed', 'Bradesco Saúde', 'SulAmérica', 'Amil', 'Hapvida', 'Particular']
const STATS = [
  { value: '8', key: 'specialties' },
  { value: '20+', key: 'doctors' },
  { value: '15k+', key: 'patients' },
  { value: '4.9★', key: 'rating' },
]

const { t } = useI18n()
usePageTitle()

const featuredSpecialties = SPECIALTIES.slice(0, 6)
const featuredDoctors = DOCTORS.slice(0, 4)
</script>
