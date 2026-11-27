<template>
  <ModalBase
    :model-value="open"
    :title="mode === 'request' ? t('exams.requestTitle') : t('exams.resultTitle')"
    :subtitle="mode === 'result' ? exam?.name : undefined"
    @update:model-value="$emit('close')"
  >
    <div v-if="mode === 'request'" class="space-y-4">
      <div>
        <label class="mb-1 block text-sm font-medium text-heading">{{ t('exams.fields.name') }}</label>
        <input v-model="name" placeholder="Hemograma completo" :class="inputCls" />
      </div>
      <div>
        <label class="mb-1 block text-sm font-medium text-heading">{{ t('exams.fields.category') }}</label>
        <select v-model="category" :class="inputCls">
          <option value="laboratory">{{ t('exams.categories.laboratory') }}</option>
          <option value="imaging">{{ t('exams.categories.imaging') }}</option>
        </select>
      </div>
    </div>
    <div v-else class="space-y-4">
      <div>
        <label class="mb-1 block text-sm font-medium text-heading">{{ t('exams.fields.result') }}</label>
        <textarea v-model="result" :rows="4" :class="inputCls" :placeholder="t('exams.fields.resultPlaceholder')" />
      </div>
      <div class="flex items-center gap-2 rounded-lg border border-dashed border-themed px-4 py-3 text-sm text-muted">
        <span>{{ t('exams.fields.attachHint') }}</span>
      </div>
    </div>

    <template #footer="{ close }">
      <button
        type="button"
        class="rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
        @click="close"
      >
        {{ t('common.cancel') }}
      </button>
      <button
        type="button"
        class="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600"
        @click="submit"
      >
        {{ t('common.save') }}
      </button>
    </template>
  </ModalBase>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useClinicStore } from '@/stores/clinic'
import { useUiStore } from '@/stores/ui'
import type { Exam } from '@/data/types'
import ModalBase from '@/components/ui/ModalBase.vue'

const props = defineProps<{
  open: boolean
  /** 'request' = create a new requested exam; 'result' = attach a result to one */
  mode: 'request' | 'result'
  patientId: number
  doctorId: number
  exam?: Exam | null
}>()
const emit = defineEmits<{ (e: 'close'): void }>()

const { t } = useI18n()
const clinic = useClinicStore()
const ui = useUiStore()

const name = ref('')
const category = ref('laboratory')
const result = ref('')

const inputCls = 'focus-ring w-full rounded-lg border border-themed bg-transparent px-3 py-2 text-sm text-body'

watch(
  () => props.open,
  (open) => {
    if (open) {
      name.value = ''
      category.value = 'laboratory'
      result.value = ''
    }
  }
)

function submit() {
  if (props.mode === 'request') {
    if (!name.value.trim()) {
      ui.notifyError(t('exams.errors.name'))
      return
    }
    clinic.addExam({ patientId: props.patientId, doctorId: props.doctorId, name: name.value.trim(), category: category.value })
    ui.notifySuccess(t('exams.requested_'))
  } else if (props.exam) {
    if (!result.value.trim()) {
      ui.notifyError(t('exams.errors.result'))
      return
    }
    clinic.setExamStatus(
      props.exam.id,
      'result',
      result.value.trim(),
      `${props.exam.name.toLowerCase().replace(/\s+/g, '_')}.pdf`
    )
    ui.notifySuccess(t('exams.resultAdded'))
  }
  emit('close')
}
</script>
