<template>
  <div class="rounded-xl border border-themed p-4">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-500 dark:bg-brand-500/15">
          <IconBase name="pill" :size="18" />
        </span>
        <div>
          <p class="text-sm font-medium text-heading">{{ doctorById(prescription.doctorId)?.name ?? '—' }}</p>
          <p class="text-xs text-muted">{{ formatDate(prescription.date, locale) }}</p>
        </div>
      </div>
      <button
        type="button"
        class="flex h-9 items-center gap-1.5 rounded-lg border border-themed px-3 text-xs font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
      >
        <IconBase name="download" :size="14" /> {{ t('prescriptions.print') }}
      </button>
    </div>

    <ul class="mt-3 divide-y divide-themed">
      <li v-for="(d, i) in prescription.drugs" :key="i" class="flex items-start gap-2 py-2">
        <IconBase name="check" :size="14" class="mt-1 text-brand-500" />
        <div>
          <p class="text-sm font-medium text-heading">{{ d.name }}</p>
          <p class="text-xs text-muted">{{ d.dosage }} · {{ d.duration }}</p>
        </div>
      </li>
    </ul>

    <p
      v-if="prescription.notes"
      class="mt-2 rounded-lg bg-gray-50 px-3 py-2 text-xs text-muted dark:bg-gray-900/40"
    >
      {{ prescription.notes }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { Prescription } from '@/data/types'
import { doctorById } from '@/data/mock'
import { formatDate } from '@/lib/format'
import IconBase from '@/components/ui/IconBase.vue'

defineProps<{ prescription: Prescription }>()
const { t, locale } = useI18n()
</script>
