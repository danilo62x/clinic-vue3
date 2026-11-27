<template>
  <div class="surface-card flex flex-col rounded-2xl border p-5">
    <div class="flex items-center gap-3">
      <Avatar :src="patient.photo" :name="patient.name" size="lg" />
      <div class="min-w-0">
        <h3 class="truncate font-semibold text-heading">{{ patient.name }}</h3>
        <p class="text-xs text-muted">
          {{ t('patients.ageYears', { count: age(patient.birthdate) }) }} · {{ t(`patients.sexes.${patient.sex}`) }}
        </p>
        <p class="mt-0.5 text-xs text-muted">{{ patient.insurance }}</p>
      </div>
    </div>

    <div class="mt-4 flex items-center gap-2">
      <Badge color="error" variant="soft" icon="droplet">{{ patient.bloodType }}</Badge>
      <Badge v-if="patient.chronicConditions.length > 0" color="warning">
        {{ t('patients.conditionsCount', { count: patient.chronicConditions.length }) }}
      </Badge>
    </div>

    <div v-if="patient.allergies.length > 0" class="mt-3 flex flex-wrap gap-1.5">
      <AllergyTag v-for="a in patient.allergies" :key="a" :label="a" />
    </div>

    <RouterLink
      :to="`/app/prontuario/${patient.id}`"
      class="mt-4 flex h-10 items-center justify-center gap-2 rounded-lg bg-brand-500 text-sm font-medium text-white transition hover:bg-brand-600"
    >
      <IconBase name="clipboard" :size="16" /> {{ t('patients.openRecord') }}
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { Patient } from '@/data/types'
import { age } from '@/lib/format'
import Avatar from '@/components/ui/Avatar.vue'
import Badge from '@/components/ui/Badge.vue'
import IconBase from '@/components/ui/IconBase.vue'
import AllergyTag from './AllergyTag.vue'

defineProps<{ patient: Patient }>()
const { t } = useI18n()
</script>
