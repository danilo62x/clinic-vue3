<template>
  <PageHeader :title="t('exams.title')" :subtitle="t('exams.subtitle')" />

  <div class="mb-4 flex flex-wrap gap-3">
    <select v-model="statusFilter" :class="selectCls">
      <option value="">{{ t('exams.filters.allStatuses') }}</option>
      <option v-for="s in STATUSES" :key="s" :value="s">{{ t(`exams.statuses.${s}`) }}</option>
    </select>
    <select v-model="categoryFilter" :class="selectCls">
      <option value="">{{ t('exams.filters.allCategories') }}</option>
      <option value="laboratory">{{ t('exams.categories.laboratory') }}</option>
      <option value="imaging">{{ t('exams.categories.imaging') }}</option>
    </select>
  </div>

  <DataTable :columns="columns" :data="rows" :page-size="10" />

  <ExamResultModal
    :open="examToResult !== null"
    mode="result"
    :exam="examToResult"
    :patient-id="examToResult?.patientId ?? 0"
    :doctor-id="examToResult?.doctorId ?? 1"
    @close="examToResult = null"
  />
</template>

<script setup lang="ts">
import { ref, computed, h } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import type { ColumnDef } from '@tanstack/vue-table'
import { usePageTitle } from '@/composables/usePageTitle'
import { useClinicStore } from '@/stores/clinic'
import { patientById } from '@/data/mock'
import { formatDate } from '@/lib/format'
import type { Exam, ExamStatus } from '@/data/types'
import PageHeader from '@/components/app/PageHeader.vue'
import DataTable from '@/components/ui/DataTable.vue'
import Avatar from '@/components/ui/Avatar.vue'
import IconBase from '@/components/ui/IconBase.vue'
import ExamStatusPill from '@/components/clinic/ExamStatusPill.vue'
import ExamResultModal from '@/components/clinic/ExamResultModal.vue'

const STATUSES: ExamStatus[] = ['requested', 'collected', 'result']

const { t, locale } = useI18n()
usePageTitle(() => t('exams.title'))
const router = useRouter()
const clinic = useClinicStore()

const statusFilter = ref('')
const categoryFilter = ref('')
const examToResult = ref<Exam | null>(null)

const selectCls = 'h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body focus-ring surface-card'

const rows = computed(() => {
  let out = [...clinic.exams].sort((a, b) => +new Date(b.date) - +new Date(a.date))
  if (statusFilter.value) out = out.filter((e) => e.status === statusFilter.value)
  if (categoryFilter.value) out = out.filter((e) => e.category === categoryFilter.value)
  return out
})

const columns = computed<ColumnDef<Exam, any>[]>(() => [
  {
    id: 'patient',
    header: () => t('exams.columns.patient'),
    accessorFn: (e) => patientById(e.patientId)?.name ?? '',
    cell: ({ row }) => {
      const p = patientById(row.original.patientId)
      return h(
        'button',
        {
          type: 'button',
          class: 'flex items-center gap-3 text-left',
          onClick: () => router.push(`/app/prontuario/${row.original.patientId}`),
        },
        [
          h(Avatar, { src: p?.photo, name: p?.name, size: 'sm' }),
          h('span', { class: 'font-medium text-heading hover:text-brand-600' }, p?.name ?? '—'),
        ]
      )
    },
  },
  {
    accessorKey: 'name',
    header: () => t('exams.columns.exam'),
    cell: ({ row }) =>
      h('div', [
        h('p', { class: 'font-medium text-heading' }, row.original.name),
        h('p', { class: 'text-xs text-muted' }, t(`exams.categories.${row.original.category}`)),
      ]),
  },
  {
    accessorKey: 'date',
    header: () => t('exams.columns.date'),
    cell: ({ row }) => h('span', { class: 'text-muted' }, formatDate(row.original.date, locale.value)),
  },
  {
    accessorKey: 'status',
    header: () => t('exams.columns.status'),
    cell: ({ row }) => h(ExamStatusPill, { status: row.original.status }),
  },
  {
    id: 'actions',
    header: () => '',
    cell: ({ row }) => {
      const e = row.original
      const actions = []
      if (e.status === 'requested') {
        actions.push(
          h(
            'button',
            {
              type: 'button',
              class: 'rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-600 dark:hover:bg-gray-800',
              title: t('exams.markCollected'),
              onClick: () => clinic.setExamStatus(e.id, 'collected'),
            },
            [h(IconBase, { name: 'check', size: 16 })]
          )
        )
      }
      if (e.status !== 'result') {
        actions.push(
          h(
            'button',
            {
              type: 'button',
              class: 'rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-600 dark:hover:bg-gray-800',
              title: t('exams.addResult'),
              onClick: () => (examToResult.value = e),
            },
            [h(IconBase, { name: 'file-text', size: 16 })]
          )
        )
      }
      if (e.attachment) {
        actions.push(
          h(
            'a',
            {
              href: '#',
              class: 'rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-600 dark:hover:bg-gray-800',
              title: t('exams.attachment'),
              onClick: (ev: Event) => ev.preventDefault(),
            },
            [h(IconBase, { name: 'download', size: 16 })]
          )
        )
      }
      return h('div', { class: 'flex justify-end gap-1' }, actions)
    },
  },
])
</script>
