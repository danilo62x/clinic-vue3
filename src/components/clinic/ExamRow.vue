<template>
  <div class="flex flex-col gap-3 rounded-xl border border-themed p-4 sm:flex-row sm:items-center">
    <span
      class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
      :class="
        exam.category === 'imaging'
          ? 'bg-blue-light-50 text-blue-light-500 dark:bg-blue-light-500/15'
          : 'bg-success-50 text-success-600 dark:bg-success-500/15'
      "
    >
      <IconBase :name="exam.category === 'imaging' ? 'clipboard' : 'flask'" :size="18" />
    </span>

    <div class="min-w-0 flex-1">
      <p class="font-medium text-heading">{{ exam.name }}</p>
      <p class="text-xs text-muted">
        {{ t(`exams.categories.${exam.category}`) }} · {{ formatDate(exam.date, locale) }}
      </p>
      <p v-if="exam.result" class="mt-1 text-sm text-body">{{ exam.result }}</p>
    </div>

    <div class="flex items-center gap-2">
      <ExamStatusPill :status="exam.status" />
      <a
        v-if="exam.attachment"
        href="#"
        class="flex h-9 items-center gap-1.5 rounded-lg border border-themed px-3 text-xs font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
        @click.prevent
      >
        <IconBase name="file-text" :size="14" /> {{ t('exams.attachment') }}
      </a>
      <button
        v-else-if="onAttach"
        type="button"
        class="flex h-9 items-center gap-1.5 rounded-lg bg-brand-500 px-3 text-xs font-medium text-white transition hover:bg-brand-600"
        @click="onAttach(exam)"
      >
        <IconBase name="plus" :size="14" /> {{ t('exams.addResult') }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { Exam } from '@/data/types'
import { formatDate } from '@/lib/format'
import IconBase from '@/components/ui/IconBase.vue'
import ExamStatusPill from './ExamStatusPill.vue'

defineProps<{ exam: Exam; onAttach?: (exam: Exam) => void }>()
const { t, locale } = useI18n()
</script>
