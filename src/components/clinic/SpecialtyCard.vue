<template>
  <div class="surface-card rounded-2xl border p-6 transition hover:shadow-theme-md">
    <span
      class="flex h-12 w-12 items-center justify-center rounded-xl"
      :style="{ backgroundColor: `${specialty.color}1f`, color: specialty.color }"
    >
      <IconBase :name="specialty.icon" :size="24" />
    </span>
    <h3 class="mt-5 text-lg font-semibold text-heading">
      {{ t(`specialties.items.${specialty.nameKey}.name`) }}
    </h3>
    <p class="mt-2 text-sm text-muted">{{ t(`specialties.items.${specialty.nameKey}.desc`) }}</p>
    <p v-if="doctorCount != null" class="mt-3 text-xs font-medium text-brand-600 dark:text-brand-400">
      {{ t('specialties.doctorCount', { count: doctorCount }) }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { Specialty } from '@/data/types'
import IconBase from '@/components/ui/IconBase.vue'

defineProps<{ specialty: Specialty; doctorCount?: number }>()
const { t } = useI18n()
</script>
