<template>
  <section data-testid="vendor-audit-panel">
    <TablePageLayout>
      <template #filters>
        <div class="flex flex-col justify-between gap-4 lg:flex-row lg:items-end" data-testid="vendor-audit-filters">
          <div class="flex flex-1 flex-wrap items-end gap-2">
            <label class="flex min-w-[12rem] flex-1 flex-col gap-1 text-xs text-[var(--ink-2)]">
              <span>{{ t('vendorPortal.auditPanel.search') }}</span>
              <input v-model.trim="search" type="search" class="input h-8 py-1 text-xs"
                :placeholder="t('vendorPortal.auditPanel.searchPlaceholder')" data-testid="vendor-audit-search" />
            </label>
            <label class="flex min-w-[10rem] flex-col gap-1 text-xs text-[var(--ink-2)]">
              <span>{{ t('vendorPortal.auditPanel.action') }}</span>
              <select v-model="action" class="input h-8 py-1 text-xs" data-testid="vendor-audit-action">
                <option value="">{{ t('vendorPortal.auditPanel.allActions') }}</option>
                <option v-for="value in actions" :key="value" :value="value">{{ value }}</option>
              </select>
            </label>
            <label class="flex min-w-[10rem] flex-col gap-1 text-xs text-[var(--ink-2)]">
              <span>{{ t('vendorPortal.auditPanel.resource') }}</span>
              <select v-model="resource" class="input h-8 py-1 text-xs" data-testid="vendor-audit-resource">
                <option value="">{{ t('vendorPortal.auditPanel.allResources') }}</option>
                <option v-for="value in resources" :key="value" :value="value">{{ value }}</option>
              </select>
            </label>
          </div>
          <div class="flex items-center gap-3">
            <span class="text-xs tabular-nums text-[var(--ink-3)]" data-testid="vendor-audit-count">
              {{ t('vendorPortal.auditPanel.count', { filtered: filtered.length, total: entries.length }) }}
            </span>
            <button type="button" class="btn btn-secondary h-9 px-3 text-xs" data-testid="vendor-audit-reset" @click="reset">
              {{ t('vendorPortal.auditPanel.reset') }}
            </button>
          </div>
        </div>
      </template>
      <template #table>
        <div v-if="loading" class="py-14 text-center text-sm text-[var(--ink-2)]">
          {{ t('vendorPortal.auditPanel.loading') }}
        </div>
        <div v-else class="overflow-x-auto">
          <table class="table min-w-[820px]">
            <thead>
              <tr><th v-for="col in columns" :key="col">{{ t('vendorPortal.auditPanel.columns.' + col) }}</th></tr>
            </thead>
            <tbody>
              <tr v-for="entry in visibleRows" :key="entry.id">
                <td class="whitespace-nowrap">{{ formatTime(entry.created_at) }}</td>
                <td class="font-medium">{{ entry.action }}</td>
                <td>{{ entry.resource_type }}<span v-if="entry.resource_id"> #{{ entry.resource_id }}</span></td>
                <td class="max-w-[28rem] truncate font-mono text-xs text-[var(--ink-2)]" :title="metadataSummary(entry)">{{ metadataSummary(entry) }}</td>
                <td class="whitespace-nowrap">
                  <button type="button" class="btn btn-ghost px-2 py-1 text-xs text-primary-600"
                    data-testid="vendor-audit-detail" @click="selected = entry">{{ t('vendorPortal.auditPanel.viewDetail') }}</button>
                </td>
              </tr>
              <tr v-if="!visibleRows.length">
                <td colspan="5" class="px-4 py-10 text-center text-sm text-[var(--ink-2)]">
                  {{ t(entries.length ? 'vendorPortal.auditPanel.noMatches' : 'vendorPortal.auditPanel.empty') }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </template>
      <template #pagination>
        <Pagination v-if="filtered.length" v-model:page="page" v-model:page-size="pageSize" :total="filtered.length"
          :page-size-options="[20, 50, 100]" compact data-testid="vendor-audit-pagination" />
      </template>
    </TablePageLayout>
    <BaseDialog :show="selected !== null" :title="t('vendorPortal.auditPanel.detailTitle')" width="normal" @close="selected = null">
      <div v-if="selected" class="space-y-4 text-sm">
        <dl class="grid gap-3 sm:grid-cols-2">
          <div><dt class="text-xs text-[var(--ink-3)]">{{ t('vendorPortal.auditPanel.time') }}</dt>
            <dd class="mt-1">{{ formatTime(selected.created_at) }}</dd></div>
          <div><dt class="text-xs text-[var(--ink-3)]">{{ t('vendorPortal.auditPanel.action') }}</dt>
            <dd class="mt-1 font-medium">{{ selected.action }}</dd></div>
          <div><dt class="text-xs text-[var(--ink-3)]">{{ t('vendorPortal.auditPanel.resource') }}</dt>
            <dd class="mt-1">{{ selected.resource_type }}<span v-if="selected.resource_id"> #{{ selected.resource_id }}</span></dd></div>
          <div><dt class="text-xs text-[var(--ink-3)]">{{ t('vendorPortal.auditPanel.recordId') }}</dt>
            <dd class="mt-1 font-mono">#{{ selected.id }}</dd></div>
        </dl>
        <div>
          <p class="text-xs text-[var(--ink-3)]">{{ t('vendorPortal.auditPanel.metadata') }}</p>
          <pre class="mt-1 max-h-72 overflow-auto rounded border border-[var(--rule)] bg-[var(--surface-muted)] p-3 font-mono text-xs">{{ JSON.stringify(selected.metadata ?? {}, null, 2) }}</pre>
        </div>
      </div>
    </BaseDialog>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import BaseDialog from '@/components/common/BaseDialog.vue'
import Pagination from '@/components/common/Pagination.vue'
import TablePageLayout from '@/components/layout/TablePageLayout.vue'

interface VendorAuditEntry {
  id: number
  action: string
  resource_type: string
  resource_id?: number | null
  created_at: string
  metadata?: Record<string, unknown> | null
}

const props = defineProps<{ entries: VendorAuditEntry[], loading?: boolean }>()
const { t } = useI18n()
const search = ref('')
const action = ref('')
const resource = ref('')
const page = ref(1)
const pageSize = ref(20)
const selected = ref<VendorAuditEntry | null>(null)
const columns = ['time', 'action', 'resource', 'info', 'actions']
const actions = computed(() => [...new Set(props.entries.map(row => row.action).filter(Boolean))].sort())
const resources = computed(() => [...new Set(props.entries.map(row => row.resource_type).filter(Boolean))].sort())

function metadataSummary(entry: VendorAuditEntry) {
  const metadata = entry.metadata ?? {}
  return Object.keys(metadata).length ? JSON.stringify(metadata) : '—'
}

function formatTime(value: string) {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString()
}

const filtered = computed(() => {
  const query = search.value.toLocaleLowerCase()
  return props.entries.filter(row => {
    if (action.value && row.action !== action.value) return false
    if (resource.value && row.resource_type !== resource.value) return false
    return !query || [row.action, row.resource_type, row.resource_id, row.id, metadataSummary(row)]
      .some(value => String(value ?? '').toLocaleLowerCase().includes(query))
  })
})
const pageCount = computed(() => Math.max(1, Math.ceil(filtered.value.length / pageSize.value)))
const visibleRows = computed(() => filtered.value.slice((page.value - 1) * pageSize.value, page.value * pageSize.value))

watch([search, action, resource, () => props.entries], () => { page.value = 1 })
watch([pageCount, pageSize], ([count]) => { if (page.value > count) page.value = count })

function reset() {
  search.value = ''
  action.value = ''
  resource.value = ''
}
</script>
