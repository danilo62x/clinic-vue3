<template>
  <ModalBase :model-value="open" :title="t('prescriptions.newTitle')" size="lg" @update:model-value="onClose">
    <div class="space-y-3">
      <div
        v-for="(drug, i) in drugs"
        :key="i"
        class="grid items-end gap-2 rounded-xl border border-themed p-3 sm:grid-cols-[1fr_1fr_1fr_auto]"
      >
        <div>
          <label class="mb-1 block text-xs font-medium text-muted">{{ t('prescriptions.fields.drug') }}</label>
          <input v-model="drug.name" placeholder="Losartana 50mg" :class="inputCls" />
        </div>
        <div>
          <label class="mb-1 block text-xs font-medium text-muted">{{ t('prescriptions.fields.dosage') }}</label>
          <input v-model="drug.dosage" placeholder="1 cp 12/12h" :class="inputCls" />
        </div>
        <div>
          <label class="mb-1 block text-xs font-medium text-muted">{{ t('prescriptions.fields.duration') }}</label>
          <input v-model="drug.duration" placeholder="30 dias" :class="inputCls" />
        </div>
        <button
          type="button"
          class="flex h-10 w-10 items-center justify-center rounded-lg border border-themed text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/10"
          :aria-label="t('common.delete')"
          @click="removeDrug(i)"
        >
          <IconBase name="trash" :size="16" />
        </button>
      </div>

      <button
        type="button"
        class="flex items-center gap-2 text-sm font-medium text-brand-600 hover:text-brand-700"
        @click="drugs.push(emptyDrug())"
      >
        <IconBase name="plus" :size="16" /> {{ t('prescriptions.addDrug') }}
      </button>

      <div>
        <label class="mb-1 block text-xs font-medium text-muted">{{ t('prescriptions.fields.notes') }}</label>
        <textarea v-model="notes" :rows="2" :class="inputCls" :placeholder="t('prescriptions.fields.notesPlaceholder')" />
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
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useClinicStore } from '@/stores/clinic'
import { useUiStore } from '@/stores/ui'
import type { PrescriptionDrug } from '@/data/types'
import ModalBase from '@/components/ui/ModalBase.vue'
import IconBase from '@/components/ui/IconBase.vue'

const props = defineProps<{ open: boolean; patientId: number; doctorId: number }>()
const emit = defineEmits<{ (e: 'close'): void }>()

const { t } = useI18n()
const clinic = useClinicStore()
const ui = useUiStore()

const emptyDrug = (): PrescriptionDrug => ({ name: '', dosage: '', duration: '' })

const drugs = ref<PrescriptionDrug[]>([emptyDrug()])
const notes = ref('')

const inputCls = 'focus-ring w-full rounded-lg border border-themed bg-transparent px-3 py-2 text-sm text-body'

function reset() {
  drugs.value = [emptyDrug()]
  notes.value = ''
}

function removeDrug(i: number) {
  if (drugs.value.length > 1) drugs.value.splice(i, 1)
}

function onClose() {
  emit('close')
}

function submit() {
  const valid = drugs.value.filter((d) => d.name.trim())
  if (valid.length === 0) {
    ui.notifyError(t('prescriptions.errors.empty'))
    return
  }
  clinic.addPrescription({ patientId: props.patientId, doctorId: props.doctorId, drugs: valid, notes: notes.value })
  ui.notifySuccess(t('prescriptions.created'))
  reset()
  emit('close')
}
</script>
