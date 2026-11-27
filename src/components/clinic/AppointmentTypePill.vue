<template>
  <Badge :color="type === 'telemedicine' ? 'brand' : 'gray'" :icon="type === 'telemedicine' ? 'video' : 'home'">
    {{ t(`appointments.types.${type}`) }}
  </Badge>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { AppointmentType } from '@/data/types'
import Badge from '@/components/ui/Badge.vue'

defineProps<{ type: AppointmentType }>()
const { t } = useI18n()
</script>
