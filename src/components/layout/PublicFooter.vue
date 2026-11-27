<template>
  <footer class="border-t border-themed bg-card-bg surface-card">
    <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div class="grid gap-8 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div class="max-w-sm">
          <RouterLink to="/" class="flex items-center gap-2.5">
            <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-white">
              <IconBase name="stethoscope" :size="18" />
            </span>
            <span class="text-lg font-bold text-heading">{{ t('brand') }}</span>
          </RouterLink>
          <p class="mt-4 text-sm text-muted">{{ t('landing.footer.tagline') }}</p>
          <ul class="mt-4 space-y-1.5 text-sm text-muted">
            <li class="flex items-center gap-2">
              <IconBase name="map-pin" :size="15" /> {{ t('landing.contactInfo.address') }}
            </li>
            <li class="flex items-center gap-2">
              <IconBase name="phone" :size="15" /> {{ t('landing.contactInfo.phone') }}
            </li>
            <li class="flex items-center gap-2">
              <IconBase name="clock" :size="15" /> {{ t('landing.contactInfo.hours') }}
            </li>
          </ul>
        </div>

        <div>
          <h4 class="text-sm font-semibold text-heading">{{ t('landing.footer.navTitle') }}</h4>
          <ul class="mt-3 space-y-2 text-sm">
            <li><RouterLink to="/especialidades" class="text-muted hover:text-brand-600">{{ t('nav.specialties') }}</RouterLink></li>
            <li><RouterLink to="/medicos" class="text-muted hover:text-brand-600">{{ t('nav.doctors') }}</RouterLink></li>
            <li><RouterLink to="/sobre" class="text-muted hover:text-brand-600">{{ t('nav.about') }}</RouterLink></li>
            <li><RouterLink to="/contato" class="text-muted hover:text-brand-600">{{ t('nav.contact') }}</RouterLink></li>
          </ul>
        </div>

        <div>
          <h4 class="text-sm font-semibold text-heading">{{ t('landing.footer.accessTitle') }}</h4>
          <ul class="mt-3 space-y-2 text-sm">
            <li><RouterLink to="/login" class="text-muted hover:text-brand-600">{{ t('nav.login') }}</RouterLink></li>
            <li><RouterLink to="/registro" class="text-muted hover:text-brand-600">{{ t('nav.bookAppointment') }}</RouterLink></li>
            <li><a href="#" class="text-muted hover:text-brand-600" @click.prevent>{{ t('landing.footer.privacy') }}</a></li>
          </ul>
        </div>
      </div>

      <div class="mt-10 flex flex-col items-center justify-between gap-4 border-t border-themed pt-6 sm:flex-row">
        <p class="text-xs text-muted">© {{ year }} {{ t('brand') }}. {{ t('landing.footer.rights') }}</p>
        <div class="flex items-center gap-3">
          <a
            v-for="icon in ['globe', 'mail', 'phone']"
            :key="icon"
            href="#"
            :aria-label="icon"
            class="flex h-9 w-9 items-center justify-center rounded-full border border-themed text-muted transition hover:text-brand-500"
            @click.prevent
          >
            <IconBase :name="icon" :size="16" />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import IconBase from '@/components/ui/IconBase.vue'

const { t } = useI18n()
const year = new Date().getFullYear()
</script>
