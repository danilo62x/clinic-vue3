<template>
  <PageHeader :title="t('prescriptions.title')" :subtitle="t('prescriptions.subtitle')">
    <template #action>
      <button
        type="button"
        class="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
        @click="modalOpen = true"
      >
        <IconBase name="plus" :size="16" /> {{ t('prescriptions.new') }}
      </button>
    </template>
  </PageHeader>

  <EmptyState
    v-if="sorted.length === 0"
    icon="pill"
    :title="t('prescriptions.empty')"
    :description="t('prescriptions.emptyDesc')"
  />
  <div v-else class="grid gap-5 lg:grid-cols-[360px_1fr]">
    <div class="surface-card rounded-2xl border p-4">
      <div class="relative mb-3">
        <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
          <IconBase name="search" :size="16" />
        </span>
        <input
          v-model="query"
          :placeholder="t('prescriptions.searchPlaceholder')"
          class="focus-ring w-full rounded-lg border border-themed bg-transparent py-2 pl-9 pr-3 text-sm text-body"
        />
      </div>
      <ul class="max-h-[560px] space-y-1 overflow-y-auto no-scrollbar">
        <li v-for="p in filtered" :key="p.id">
          <button
            type="button"
            class="flex w-full items-center gap-3 rounded-xl border p-3 text-left transition"
            :class="p.id === active ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10' : 'border-themed hover:bg-gray-50 dark:hover:bg-gray-800'"
            @click="selected = p.id"
          >
            <Avatar :src="patientById(p.patientId)?.photo" :name="patientById(p.patientId)?.name" size="sm" />
            <div class="min-w-0 flex-1">
              <p class="truncate text-sm font-medium text-heading">{{ patientById(p.patientId)?.name ?? '—' }}</p>
              <p class="truncate text-xs text-muted">
                {{ p.drugs.length === 1 ? p.drugs[0].name : t('prescriptions.drugCount', { count: p.drugs.length }) }}
              </p>
            </div>
            <span class="text-xs text-muted">{{ formatDate(p.date, locale) }}</span>
          </button>
        </li>
      </ul>
    </div>

    <div>
      <template v-if="activeRx">
        <RouterLink
          v-if="patientById(activeRx.patientId)"
          :to="`/app/prontuario/${activeRx.patientId}`"
          class="mb-3 inline-flex items-center gap-2 text-sm font-medium text-brand-600 hover:text-brand-700"
        >
          <IconBase name="clipboard" :size="15" />
          {{ patientById(activeRx.patientId)?.name }} — {{ t('prescriptions.openRecord') }}
        </RouterLink>
        <PrescriptionItem :prescription="activeRx" />
      </template>
      <EmptyState v-else icon="pill" :title="t('prescriptions.selectPrompt')" />
    </div>
  </div>

  <div class="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-dashed border-themed p-4">
    <label class="text-sm font-medium text-body">{{ t('prescriptions.forPatient') }}</label>
    <select
      v-model.number="modalPatient"
      class="h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body focus-ring surface-card"
    >
      <option v-for="p in clinic.patients" :key="p.id" :value="p.id">{{ p.name }}</option>
    </select>
  </div>

  <PrescriptionModal :open="modalOpen" :patient-id="modalPatient" :doctor-id="1" @close="modalOpen = false" />
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '@/composables/usePageTitle'
import { useClinicStore } from '@/stores/clinic'
import { patientById } from '@/data/mock'
import { formatDate } from '@/lib/format'
import PageHeader from '@/components/app/PageHeader.vue'
import Avatar from '@/components/ui/Avatar.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import IconBase from '@/components/ui/IconBase.vue'
import PrescriptionItem from '@/components/clinic/PrescriptionItem.vue'
import PrescriptionModal from '@/components/clinic/PrescriptionModal.vue'

const { t, locale } = useI18n()
usePageTitle(() => t('prescriptions.title'))
const clinic = useClinicStore()

const query = ref('')
const selected = ref<number | null>(null)
const modalPatient = ref<number>(clinic.patients[0]?.id ?? 1)
const modalOpen = ref(false)

const sorted = computed(() =>
  [...clinic.prescriptions].sort((a, b) => +new Date(b.date) - +new Date(a.date))
)

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return sorted.value
  return sorted.value.filter((p) => {
    const name = patientById(p.patientId)?.name.toLowerCase() ?? ''
    return name.includes(q) || p.drugs.some((d) => d.name.toLowerCase().includes(q))
  })
})

const active = computed(() => selected.value ?? filtered.value[0]?.id ?? null)
const activeRx = computed(() => filtered.value.find((p) => p.id === active.value))
</script>
