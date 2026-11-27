<template>
  <Badge :color="EXAM_COLOR[status]" dot>
    {{ t(`exams.statuses.${status}`) }}
  </Badge>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { ExamStatus } from '@/data/types'
import Badge from '@/components/ui/Badge.vue'

type Color = 'brand' | 'success' | 'warning' | 'error' | 'gray'

const EXAM_COLOR: Record<ExamStatus, Color> = {
  requested: 'warning',
  collected: 'brand',
  result: 'success',
}

defineProps<{ status: ExamStatus }>()
const { t } = useI18n()
</script>
