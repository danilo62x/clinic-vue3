<template>
  <div
    v-if="!hasAllergies"
    class="flex items-center gap-2 rounded-xl border border-success-200 bg-success-50 px-4 py-3 text-sm text-success-700 dark:border-success-500/30 dark:bg-success-500/10 dark:text-success-400"
  >
    <IconBase name="shield-check" :size="18" />
    <span class="font-medium">{{ t('record.noAllergies') }}</span>
  </div>

  <div
    v-else
    role="alert"
    class="flex flex-col gap-2 rounded-xl border-l-4 border-error-500 bg-error-50 px-4 py-3 dark:bg-error-500/10 sm:flex-row sm:items-center sm:gap-3"
  >
    <span class="flex items-center gap-2 font-semibold text-error-600 dark:text-error-400">
      <IconBase name="alert-triangle" :size="18" :stroke-width="2.2" />
      {{ t('record.allergyAlert') }}
    </span>
    <div class="flex flex-wrap gap-1.5">
      <AllergyTag v-for="a in allergies" :key="a" :label="a" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import IconBase from '@/components/ui/IconBase.vue'
import AllergyTag from './AllergyTag.vue'

const props = defineProps<{ allergies: string[] }>()
const { t } = useI18n()
const hasAllergies = computed(() => props.allergies.length > 0)
</script>
