<template>
  <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
    <div v-for="it in items" :key="it.label" class="rounded-xl border border-themed p-3">
      <div class="flex items-center gap-1.5 text-muted">
        <IconBase :name="it.icon" :size="14" :class="it.color" />
        <span class="text-[11px]">{{ it.label }}</span>
      </div>
      <p class="mt-1.5 text-base font-bold text-heading">
        {{ it.value }} <span class="text-xs font-normal text-muted">{{ it.unit }}</span>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Vitals } from '@/data/types'
import IconBase from '@/components/ui/IconBase.vue'

const props = defineProps<{ vitals: Vitals }>()
const { t } = useI18n()

const items = computed(() => {
  const v = props.vitals
  const bmi = v.height > 0 ? (v.weight / Math.pow(v.height / 100, 2)).toFixed(1) : '—'
  return [
    { icon: 'heart-pulse', label: t('vitals.bloodPressure'), value: `${v.bloodPressure}`, unit: 'mmHg', color: 'text-error-500' },
    { icon: 'activity', label: t('vitals.heartRate'), value: v.heartRate, unit: 'bpm', color: 'text-brand-500' },
    { icon: 'thermometer', label: t('vitals.temperature'), value: v.temperature.toFixed(1), unit: '°C', color: 'text-warning-500' },
    { icon: 'droplet', label: t('vitals.oxygen'), value: v.oxygen, unit: '%', color: 'text-blue-light-500' },
    { icon: 'user', label: t('vitals.weight'), value: v.weight, unit: 'kg', color: 'text-success-600' },
    { icon: 'bar-chart', label: t('vitals.bmi'), value: bmi, unit: 'kg/m²', color: 'text-brand-500' },
  ]
})
</script>
