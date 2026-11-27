<template>
  <span class="inline-flex items-center gap-1 rounded-full bg-error-50 px-2.5 py-1 text-xs font-semibold text-error-600 ring-1 ring-error-200 dark:bg-error-500/15 dark:text-error-400 dark:ring-error-500/30">
    <IconBase name="alert-triangle" :size="12" :stroke-width="2.4" />
    {{ label }}
  </span>
</template>

<script setup lang="ts">
import IconBase from '@/components/ui/IconBase.vue'

defineProps<{ label: string }>()
</script>
