<template>
  <div class="surface-card flex flex-col rounded-2xl border p-6 text-center">
    <div class="mx-auto">
      <Avatar :src="doctor.photo" :name="doctor.name" size="xl" />
    </div>
    <h3 class="mt-4 font-semibold text-heading">{{ doctor.name }}</h3>
    <p class="mt-1 inline-flex items-center justify-center gap-1.5 text-sm font-medium" :style="{ color: sp.color }">
      <IconBase :name="sp.icon" :size="15" />
      {{ t(`specialties.items.${sp.nameKey}.name`) }}
    </p>
    <p class="mt-1 text-xs text-muted">{{ doctor.crm }}</p>
    <p v-if="showBio" class="mt-3 text-sm text-muted">{{ doctor.bio }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Doctor } from '@/data/types'
import { getSpecialty } from '@/data/specialties'
import Avatar from '@/components/ui/Avatar.vue'
import IconBase from '@/components/ui/IconBase.vue'

const props = withDefaults(defineProps<{ doctor: Doctor; showBio?: boolean }>(), { showBio: true })
const { t } = useI18n()
const sp = computed(() => getSpecialty(props.doctor.specialtyId))
</script>
