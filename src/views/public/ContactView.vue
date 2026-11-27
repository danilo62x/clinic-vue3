<template>
  <div class="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-2xl text-center">
      <h1 class="text-3xl font-bold text-heading sm:text-4xl">{{ t('contact.title') }}</h1>
      <p class="mt-3 text-muted">{{ t('contact.subtitle') }}</p>
    </div>

    <div class="mt-12 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
      <div class="space-y-4">
        <div v-for="i in info" :key="i.label" class="surface-card flex items-start gap-4 rounded-2xl border p-5">
          <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
            <IconBase :name="i.icon" :size="20" />
          </span>
          <div>
            <p class="text-sm font-medium text-heading">{{ i.label }}</p>
            <p class="mt-0.5 text-sm text-muted">{{ i.value }}</p>
          </div>
        </div>
      </div>

      <div class="surface-card rounded-2xl border p-6 md:p-8">
        <form class="space-y-5" @submit="onSubmit">
          <div class="grid gap-5 sm:grid-cols-2">
            <FormField name="name" :label="t('contact.form.name')" placeholder="Maria Silva" />
            <FormField name="email" type="email" :label="t('contact.form.email')" placeholder="seu@email.com" />
          </div>
          <FormField name="subject" :label="t('contact.form.subject')" :placeholder="t('contact.form.subject')" />
          <FormField name="message" as="textarea" :rows="5" :label="t('contact.form.message')" :placeholder="t('contact.form.message')" />
          <button
            type="submit"
            :disabled="isSubmitting"
            class="flex h-11 w-full items-center justify-center rounded-lg bg-brand-500 text-sm font-medium text-white transition hover:bg-brand-600 focus-ring disabled:opacity-60"
          >
            {{ isSubmitting ? t('contact.form.sending') : t('contact.form.send') }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/yup'
import * as yup from 'yup'
import { usePageTitle } from '@/composables/usePageTitle'
import { useUiStore } from '@/stores/ui'
import FormField from '@/components/ui/FormField.vue'
import IconBase from '@/components/ui/IconBase.vue'

const { t } = useI18n()
usePageTitle(() => t('contact.title'))
const ui = useUiStore()

const info = computed(() => [
  { icon: 'mail', label: t('contact.info.email'), value: 'contato@vitalisclinica.com' },
  { icon: 'phone', label: t('contact.info.phone'), value: '+55 11 4000-2000' },
  { icon: 'map-pin', label: t('contact.info.address'), value: t('contact.info.addressValue') },
  { icon: 'clock', label: t('contact.info.hours'), value: t('contact.info.hoursValue') },
])

const schema = toTypedSchema(
  yup.object({
    name: yup.string().required(t('contact.form.errors.name')),
    email: yup.string().email(t('contact.form.errors.email')).required(t('contact.form.errors.email')),
    subject: yup.string().required(t('contact.form.errors.subject')),
    message: yup.string().min(10, t('contact.form.errors.message')).required(t('contact.form.errors.message')),
  })
)

const { handleSubmit, resetForm, isSubmitting } = useForm({
  validationSchema: schema,
  initialValues: { name: '', email: '', subject: '', message: '' },
})

const onSubmit = handleSubmit(async () => {
  await new Promise((r) => setTimeout(r, 500))
  ui.notifySuccess(t('contact.form.success'))
  resetForm()
})
</script>
