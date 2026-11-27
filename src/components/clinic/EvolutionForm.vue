<template>
  <form class="space-y-4" @submit="onSubmit" @blur.capture="syncDraft">
    <FormField
      name="anamnesis"
      as="textarea"
      :label="t('evolution.anamnesis')"
      :rows="3"
      :placeholder="t('evolution.anamnesisPlaceholder')"
    />
    <FormField
      name="physicalExam"
      as="textarea"
      :label="t('evolution.physicalExam')"
      :rows="3"
      :placeholder="t('evolution.physicalExamPlaceholder')"
    />
    <div class="grid gap-4 sm:grid-cols-[1fr_160px]">
      <FormField name="hypothesis" :label="t('evolution.hypothesis')" :placeholder="t('evolution.hypothesisPlaceholder')" />
      <FormField name="cid" :label="t('evolution.cid')" placeholder="ex.: I10" />
    </div>
    <FormField
      name="conduct"
      as="textarea"
      :label="t('evolution.conduct')"
      :rows="3"
      :placeholder="t('evolution.conductPlaceholder')"
    />
    <div class="flex items-center justify-between border-t border-themed pt-4">
      <p class="text-xs text-muted">{{ t('evolution.draftHint') }}</p>
      <button
        type="submit"
        class="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-5 text-sm font-medium text-white transition hover:bg-brand-600"
      >
        <IconBase name="check" :size="16" /> {{ t('evolution.save') }}
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/yup'
import * as yup from 'yup'
import { useClinicStore } from '@/stores/clinic'
import { useUiStore } from '@/stores/ui'
import { useAuthStore } from '@/stores/auth'
import FormField from '@/components/ui/FormField.vue'
import IconBase from '@/components/ui/IconBase.vue'

const props = defineProps<{ patientId: number; doctorId: number }>()

const { t } = useI18n()
const clinic = useClinicStore()
const ui = useUiStore()
const auth = useAuthStore()

const draft = clinic.getEvolutionDraft(props.patientId)

const schema = toTypedSchema(
  yup.object({
    anamnesis: yup.string().required(t('evolution.errors.anamnesis')),
    physicalExam: yup.string(),
    hypothesis: yup.string().required(t('evolution.errors.hypothesis')),
    cid: yup.string(),
    conduct: yup.string().required(t('evolution.errors.conduct')),
  })
)

const { handleSubmit, resetForm, values } = useForm({
  validationSchema: schema,
  initialValues: {
    anamnesis: draft.anamnesis,
    physicalExam: draft.physicalExam,
    hypothesis: draft.hypothesis,
    cid: draft.cid,
    conduct: draft.conduct,
  },
})

function syncDraft() {
  clinic.setEvolutionDraft(props.patientId, {
    anamnesis: values.anamnesis ?? '',
    physicalExam: values.physicalExam ?? '',
    hypothesis: values.hypothesis ?? '',
    cid: values.cid ?? '',
    conduct: values.conduct ?? '',
  })
}

const onSubmit = handleSubmit((vals) => {
  clinic.addEvolution({
    patientId: props.patientId,
    doctorId: props.doctorId || auth.user?.id || 1,
    anamnesis: vals.anamnesis ?? '',
    physicalExam: vals.physicalExam ?? '',
    hypothesis: vals.hypothesis ?? '',
    cid: vals.cid || '—',
    conduct: vals.conduct ?? '',
  })
  clinic.clearEvolutionDraft(props.patientId)
  resetForm({ values: { anamnesis: '', physicalExam: '', hypothesis: '', cid: '', conduct: '' } })
  ui.notifySuccess(t('evolution.saved'))
})
</script>
