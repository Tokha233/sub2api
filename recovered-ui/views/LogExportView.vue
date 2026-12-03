<script setup>
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { apiClient } from '@/api/client'
import { extractApiErrorMessage } from '@/utils/apiError'
import AppLayout from '@/components/layout/AppLayout.vue'
import OpsSystemLogTable from '@/views/admin/ops/components/OpsSystemLogTable.vue'

const { t } = useI18n()
const endpoint = '/admin/log-export/kafka'
const config = ref({
  generation: 1,
  enabled: false,
  brokers: [],
  topic: '',
  tls_enabled: true,
  sasl: {
    enabled: false,
    mechanism: 'plain',
    username: '',
    credentials_readable: false,
    password_configured: false,
  },
  scopes: {},
  capture: {},
  encryption_ready: false,
})
const brokersText = ref('')
const captureText = ref('{}')
const loading = ref(false)
const saving = ref(false)
const testing = ref(false)
const configUnavailable = ref(true)
const status = ref(null)
const message = ref('')
const failed = ref(false)

const scopes = computed(() => ['business', 'auxiliary', 'moderation'].map(key => ({
  key, label: t(`admin.adminPages.logExport.scopes.${key}`),
})))

function applyConfig(value) {
  config.value = value
  brokersText.value = value.brokers.join('\n')
  captureText.value = JSON.stringify(value.capture, null, 2)
}

async function refresh() {
  loading.value = true
  message.value = ''
  const [settings, runtime] = await Promise.allSettled([
    apiClient.get(endpoint),
    apiClient.get(endpoint + '/status'),
  ])
  if (settings.status === 'fulfilled') {
    applyConfig(settings.value.data)
    configUnavailable.value = false
  } else {
    configUnavailable.value = true
    message.value = extractApiErrorMessage(settings.reason, t('admin.adminPages.logExport.loadConfigFailed'))
    failed.value = true
  }
  if (runtime.status === 'fulfilled') {
    status.value = runtime.value.data
  } else {
    status.value = null
    message.value = extractApiErrorMessage(runtime.reason, t('admin.adminPages.logExport.loadStatusFailed'))
    failed.value = true
  }
  loading.value = false
}

async function save() {
  saving.value = true
  message.value = ''
  failed.value = false
  try {
    const capture = JSON.parse(captureText.value)
    if (!capture || typeof capture !== 'object' || Array.isArray(capture)) {
      throw new Error(t('admin.adminPages.logExport.captureMustBeObject'))
    }
    const { data } = await apiClient.put(endpoint, {
      ...config.value,
      capture,
      brokers: brokersText.value.split(/[\n,]/).map(broker => broker.trim()).filter(Boolean),
    })
    applyConfig(data)
    message.value = t('admin.adminPages.logExport.saved')
    try {
      status.value = (await apiClient.get(endpoint + '/status')).data
    } catch {
      status.value = null
      message.value += t('admin.adminPages.logExport.statusRefreshFailed')
    }
  } catch (error) {
    failed.value = true
    message.value = extractApiErrorMessage(error, t('admin.adminPages.logExport.saveFailed'))
  } finally {
    saving.value = false
  }
}

async function sendTest() {
  testing.value = true
  failed.value = false
  try {
    await apiClient.post(endpoint + '/test', { generation: config.value.generation })
    message.value = t('admin.adminPages.logExport.testAccepted')
  } catch (error) {
    failed.value = true
    message.value = extractApiErrorMessage(error, t('admin.adminPages.logExport.testFailed'))
  } finally {
    testing.value = false
  }
}

onMounted(refresh)
</script>

<template>
  <AppLayout>
    <div class="space-y-3">
      <section class="card space-y-3 p-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <h2 class="text-sm font-medium">{{ t('admin.adminPages.logExport.title') }}</h2>
            <span class="badge badge-gray">{{ t('admin.adminPages.logExport.configVersion', { generation: config.generation }) }}</span>
          </div>
          <label class="flex items-center gap-2 text-xs">
            <input v-model="config.enabled" type="checkbox" :disabled="loading">{{ t('admin.adminPages.logExport.enableConfig') }}
          </label>
        </div>
        <p v-if="status" class="rounded border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-300" role="status">
          {{ status.runtime_available === true ? t('admin.adminPages.logExport.runtimeAvailable') : t('admin.adminPages.logExport.runtimeUnavailable') }}
        </p>
        <div class="grid gap-3 md:grid-cols-2">
          <label class="text-xs text-gray-600 dark:text-gray-300">Brokers<textarea v-model="brokersText" rows="2" class="input mt-1 w-full" :placeholder="t('admin.adminPages.logExport.brokersPlaceholder')" :disabled="loading" />
          </label>
          <div class="space-y-2">
            <label class="block text-xs text-gray-600 dark:text-gray-300">Topic<input v-model="config.topic" class="input mt-1 w-full" :placeholder="t('admin.adminPages.logExport.topicPlaceholder')" :disabled="loading">
            </label>
            <label class="flex items-center gap-2 text-xs">
              <input v-model="config.tls_enabled" type="checkbox">{{ t('admin.adminPages.logExport.useTls') }}
            </label>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-4 border-t border-gray-100 pt-3 text-xs dark:border-dark-700">
          <span class="text-gray-500">{{ t('admin.adminPages.logExport.scopeLabel') }}</span>
          <label v-for="scope in scopes" :key="scope.key" class="flex items-center gap-1.5">
            <input v-model="config.scopes[scope.key]" type="checkbox">{{ scope.label }}
          </label>
        </div>
        <details class="rounded border border-gray-200 px-3 py-2 dark:border-dark-700">
          <summary class="cursor-pointer text-xs font-medium">{{ t('admin.adminPages.logExport.authAndCapture') }}</summary>
          <div class="mt-3 grid gap-3 md:grid-cols-3">
            <label class="flex items-center gap-2 text-xs">
              <input v-model="config.sasl.enabled" type="checkbox">{{ t('admin.adminPages.logExport.saslAuth') }}
            </label>
            <label class="text-xs">{{ t('admin.adminPages.logExport.saslMechanism') }}<select v-model="config.sasl.mechanism" class="input mt-1 w-full">
                <option value="plain">PLAIN</option>
                <option value="scram-sha-256">SCRAM-SHA-256</option>
                <option value="scram-sha-512">SCRAM-SHA-512</option>
              </select>
            </label>
            <label class="text-xs">{{ t('admin.adminPages.logExport.saslUsername') }}<input v-model="config.sasl.username" class="input mt-1 w-full" autocomplete="off">
            </label>
            <label class="text-xs md:col-span-3">{{ t('admin.adminPages.logExport.captureJson') }}<textarea v-model="captureText" rows="3" class="input mt-1 w-full font-mono text-xs" spellcheck="false" />
            </label>
          </div>
          <p class="mt-2 text-xs text-gray-500">{{ t('admin.adminPages.logExport.passwordNote') }}</p>
        </details>
        <p v-if="message" class="text-xs" :class="failed ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'" role="status">{{ message }}</p>
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" class="btn btn-primary" :disabled="saving || loading || configUnavailable" @click="save">
            {{ saving ? t('admin.adminPages.logExport.saving') : t('admin.adminPages.logExport.save') }}
          </button>
          <button type="button" class="btn btn-secondary" :disabled="testing || saving || loading || status?.runtime_available !== true" @click="sendTest">
            {{ testing ? t('admin.adminPages.logExport.testing') : t('admin.adminPages.logExport.sendTest') }}
          </button>
          <button type="button" class="btn btn-secondary" :disabled="loading || saving" @click="refresh">{{ t('admin.adminPages.logExport.refresh') }}</button>
          <span class="text-[11px] text-gray-500">{{ t('admin.adminPages.logExport.testNote') }}</span>
        </div>
      </section>
      <OpsSystemLogTable :show-description="false" />
    </div>
  </AppLayout>
</template>
