<template>
  <div class="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-3xl text-center">
      <h1 class="text-3xl font-bold text-heading sm:text-4xl">{{ t('about.title') }}</h1>
      <p class="mt-4 text-lg text-muted">{{ t('about.intro') }}</p>
    </div>

    <div class="mt-12 grid gap-6 sm:grid-cols-2">
      <div class="surface-card rounded-2xl border p-6">
        <h2 class="text-lg font-semibold text-heading">{{ t('about.missionTitle') }}</h2>
        <p class="mt-2 text-sm text-muted">{{ t('about.mission') }}</p>
      </div>
      <div class="surface-card rounded-2xl border p-6">
        <h2 class="text-lg font-semibold text-heading">{{ t('about.visionTitle') }}</h2>
        <p class="mt-2 text-sm text-muted">{{ t('about.vision') }}</p>
      </div>
    </div>

    <h2 class="mt-14 text-center text-2xl font-bold text-heading">{{ t('about.valuesTitle') }}</h2>
    <div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <div v-for="v in VALUES" :key="v.key" class="surface-card rounded-2xl border p-6 text-center">
        <span class="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
          <IconBase :name="v.icon" :size="24" />
        </span>
        <h3 class="mt-4 text-base font-semibold text-heading">{{ t(`about.values.${v.key}.title`) }}</h3>
        <p class="mt-2 text-sm text-muted">{{ t(`about.values.${v.key}.desc`) }}</p>
      </div>
    </div>

    <div class="mt-14 overflow-hidden rounded-3xl bg-brand-500 px-6 py-12 text-center">
      <h2 class="text-2xl font-bold text-white">{{ t('about.ctaTitle') }}</h2>
      <RouterLink
        to="/contato"
        class="mt-6 inline-flex h-11 items-center justify-center rounded-lg bg-white px-6 text-sm font-semibold text-brand-600 transition hover:bg-brand-50"
      >
        {{ t('about.ctaButton') }}
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import IconBase from '@/components/ui/IconBase.vue'

const VALUES = [
  { icon: 'heart-pulse', key: 'care' },
  { icon: 'shield-check', key: 'safety' },
  { icon: 'user-md', key: 'expertise' },
  { icon: 'clock', key: 'access' },
]

const { t } = useI18n()
usePageTitle(() => t('about.title'))
</script>
