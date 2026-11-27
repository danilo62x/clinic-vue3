<template>
  <EmptyState
    v-if="evolutions.length === 0"
    icon="clipboard"
    :title="t('record.timeline.empty')"
    :description="t('record.timeline.emptyDesc')"
  />

  <ol v-else class="relative space-y-6 border-l border-themed pl-6">
    <li v-for="e in evolutions" :key="e.id" class="relative">
      <span class="absolute -left-[31px] flex h-6 w-6 items-center justify-center rounded-full bg-brand-500 text-white ring-4 ring-[var(--tx-card-bg)]">
        <IconBase name="clipboard" :size="12" />
      </span>
      <div class="rounded-xl border border-themed p-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p class="text-sm font-semibold text-heading">{{ doctorById(e.doctorId)?.name ?? '—' }}</p>
            <p class="text-xs text-muted">{{ formatDateTime(e.date, locale) }}</p>
          </div>
          <Badge color="brand">CID {{ e.cid }}</Badge>
        </div>
        <dl class="mt-3 space-y-2 text-sm">
          <div v-if="e.anamnesis">
            <dt class="text-xs font-medium uppercase tracking-wide text-muted">{{ t('evolution.anamnesis') }}</dt>
            <dd class="text-body">{{ e.anamnesis }}</dd>
          </div>
          <div v-if="e.physicalExam">
            <dt class="text-xs font-medium uppercase tracking-wide text-muted">{{ t('evolution.physicalExam') }}</dt>
            <dd class="text-body">{{ e.physicalExam }}</dd>
          </div>
          <div v-if="e.hypothesis">
            <dt class="text-xs font-medium uppercase tracking-wide text-muted">{{ t('evolution.hypothesis') }}</dt>
            <dd class="text-body">{{ e.hypothesis }}</dd>
          </div>
          <div v-if="e.conduct">
            <dt class="text-xs font-medium uppercase tracking-wide text-muted">{{ t('evolution.conduct') }}</dt>
            <dd class="text-body">{{ e.conduct }}</dd>
          </div>
        </dl>
      </div>
    </li>
  </ol>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { Evolution } from '@/data/types'
import { doctorById } from '@/data/mock'
import { formatDateTime } from '@/lib/format'
import Badge from '@/components/ui/Badge.vue'
import IconBase from '@/components/ui/IconBase.vue'
import EmptyState from '@/components/ui/EmptyState.vue'

defineProps<{ evolutions: Evolution[] }>()
const { t, locale } = useI18n()
</script>
