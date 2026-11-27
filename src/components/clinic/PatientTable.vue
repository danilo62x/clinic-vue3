<template>
  <DataTable :columns="columns" :data="patients" :page-size="pageSize" />
</template>

<script setup lang="ts">
import { h } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import type { ColumnDef } from '@tanstack/vue-table'
import type { Patient } from '@/data/types'
import { age } from '@/lib/format'
import DataTable from '@/components/ui/DataTable.vue'
import Avatar from '@/components/ui/Avatar.vue'
import Badge from '@/components/ui/Badge.vue'
import IconBase from '@/components/ui/IconBase.vue'
import AllergyTag from './AllergyTag.vue'

const props = withDefaults(defineProps<{ patients: Patient[]; pageSize?: number }>(), { pageSize: 8 })
void props

const { t } = useI18n()
const router = useRouter()

const columns: ColumnDef<Patient, any>[] = [
  {
    accessorKey: 'name',
    header: () => t('patients.columns.name'),
    cell: ({ row }) => {
      const p = row.original
      return h(
        'button',
        {
          type: 'button',
          class: 'flex items-center gap-3 text-left',
          onClick: () => router.push(`/app/prontuario/${p.id}`),
        },
        [
          h(Avatar, { src: p.photo, name: p.name, size: 'sm' }),
          h('div', [
            h('p', { class: 'font-medium text-heading hover:text-brand-600' }, p.name),
            h('p', { class: 'text-xs text-muted' }, p.email),
          ]),
        ]
      )
    },
  },
  {
    id: 'age',
    header: () => t('patients.columns.age'),
    accessorFn: (p) => age(p.birthdate),
    cell: ({ row }) =>
      h(
        'span',
        { class: 'text-muted' },
        `${t('patients.ageYears', { count: age(row.original.birthdate) })} · ${t(`patients.sexes.${row.original.sex}`)}`
      ),
  },
  {
    accessorKey: 'insurance',
    header: () => t('patients.columns.insurance'),
    cell: ({ row }) => h('span', { class: 'text-muted' }, row.original.insurance),
  },
  {
    accessorKey: 'bloodType',
    header: () => t('patients.columns.bloodType'),
    cell: ({ row }) =>
      h(Badge, { color: 'error', variant: 'soft', icon: 'droplet' }, () => row.original.bloodType),
  },
  {
    id: 'allergies',
    header: () => t('patients.columns.allergies'),
    cell: ({ row }) => {
      const a = row.original.allergies
      if (a.length === 0) return h('span', { class: 'text-xs text-muted' }, '—')
      const tags = a.slice(0, 2).map((label) => h(AllergyTag, { key: label, label }))
      if (a.length > 2) tags.push(h('span', { class: 'text-xs text-muted' }, `+${a.length - 2}`))
      return h('div', { class: 'flex flex-wrap gap-1' }, tags)
    },
  },
  {
    id: 'actions',
    header: () => '',
    cell: ({ row }) =>
      h('div', { class: 'flex justify-end' }, [
        h(
          'button',
          {
            type: 'button',
            class: 'rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-600 dark:hover:bg-gray-800',
            'aria-label': t('patients.openRecord'),
            onClick: () => router.push(`/app/prontuario/${row.original.id}`),
          },
          [h(IconBase, { name: 'clipboard', size: 16 })]
        ),
      ]),
  },
]
</script>
