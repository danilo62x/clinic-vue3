<template>
  <PageHeader :title="t('settings.title')" :subtitle="t('settings.subtitle')" />
  <div class="surface-card rounded-2xl border p-6">
    <Tabs v-model="tab" :tabs="tabs">
      <!-- Profile -->
      <template #tab-0>
        <form class="max-w-xl space-y-4" @submit="onProfileSubmit">
          <div class="flex items-center gap-4">
            <Avatar :src="auth.user ? 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=160&h=160&fit=crop&q=70&auto=format' : undefined" :name="auth.user?.name" size="lg" />
            <button
              type="button"
              class="rounded-lg border border-themed px-4 py-2 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              {{ t('settings.profile.changePhoto') }}
            </button>
          </div>
          <div class="grid gap-4 sm:grid-cols-2">
            <FormField name="name" :label="t('settings.profile.name')" />
            <FormField name="email" type="email" :label="t('settings.profile.email')" />
          </div>
          <div class="grid gap-4 sm:grid-cols-2">
            <FormField name="crm" :label="t('settings.profile.crm')" />
            <FormField name="role" :label="t('settings.profile.role')" />
          </div>
          <button type="submit" class="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
            {{ t('settings.profile.save') }}
          </button>
        </form>
      </template>

      <!-- Clinic -->
      <template #tab-1>
        <form class="max-w-xl space-y-4" @submit="onClinicSubmit">
          <div class="grid gap-4 sm:grid-cols-2">
            <FormField name="name" :label="t('settings.clinic.name')" />
            <FormField name="cnpj" :label="t('settings.clinic.cnpj')" />
          </div>
          <FormField name="phone" :label="t('settings.clinic.phone')" />
          <FormField name="address" :label="t('settings.clinic.address')" />
          <button type="submit" class="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
            {{ t('common.save') }}
          </button>
        </form>
      </template>

      <!-- Notifications -->
      <template #tab-2>
        <div class="max-w-xl">
          <div
            v-for="k in NOTIF_KEYS"
            :key="k"
            class="flex items-center justify-between border-b border-themed py-4 last:border-0"
          >
            <div>
              <p class="text-sm font-medium text-heading">{{ t(`settings.notifications.${k}`) }}</p>
              <p class="text-xs text-muted">{{ t(`settings.notifications.${k}Desc`) }}</p>
            </div>
            <SwitchToggle v-model="notif[k]" />
          </div>
          <button
            type="button"
            class="mt-5 rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600"
            @click="ui.notifySuccess(t('settings.notifications.saved'))"
          >
            {{ t('common.save') }}
          </button>
        </div>
      </template>
    </Tabs>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useForm } from 'vee-validate'
import { usePageTitle } from '@/composables/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import PageHeader from '@/components/app/PageHeader.vue'
import Tabs from '@/components/ui/Tabs.vue'
import Avatar from '@/components/ui/Avatar.vue'
import SwitchToggle from '@/components/ui/SwitchToggle.vue'
import FormField from '@/components/ui/FormField.vue'

const { t } = useI18n()
usePageTitle(() => t('settings.title'))
const auth = useAuthStore()
const ui = useUiStore()
const tab = ref(0)

const NOTIF_KEYS = ['appointments', 'examResults', 'telemedicine', 'email'] as const
const notif = reactive<Record<(typeof NOTIF_KEYS)[number], boolean>>({
  appointments: true,
  examResults: true,
  telemedicine: true,
  email: false,
})

const tabs = computed(() => [
  { label: t('settings.tabs.profile'), icon: 'user-md' },
  { label: t('settings.tabs.clinic'), icon: 'home' },
  { label: t('settings.tabs.notifications'), icon: 'bell' },
])

const { handleSubmit: handleProfileSubmit } = useForm({
  initialValues: {
    name: auth.user?.name ?? '',
    email: auth.user?.email ?? '',
    crm: auth.user?.crm ?? '',
    role: auth.user?.role ?? '',
  },
})
const onProfileSubmit = handleProfileSubmit((values) => {
  auth.updateProfile(values)
  ui.notifySuccess(t('settings.profile.saved'))
})

const { handleSubmit: handleClinicSubmit } = useForm({
  initialValues: {
    name: 'Clínica Vitalis',
    cnpj: '12.345.678/0001-90',
    phone: '+55 11 4000-2000',
    address: 'Av. Paulista, 1500 — São Paulo, SP',
  },
})
const onClinicSubmit = handleClinicSubmit(() => {
  ui.notifySuccess(t('settings.clinic.saved'))
})
</script>
