<template>
  <DataTable :columns="columns" :data="mappings" :loading="loading" :virtualize-threshold="100">
    <template #cell-downstream_model_prefix="{ row }">
      <code class="rounded bg-gray-100 px-1.5 py-0.5 text-xs dark:bg-dark-800">{{ row.downstream_model_prefix }}</code>
    </template>
    <template #cell-upstream_model="{ row }">
      <code class="rounded bg-gray-100 px-1.5 py-0.5 text-xs dark:bg-dark-800">{{ row.upstream_model }}</code>
    </template>
    <template #cell-account_type="{ row }">
      <span class="badge" :class="row.account_type === 'oauth' ? 'badge-blue' : 'badge-purple'">
        {{ row.account_type === 'oauth' ? 'OAuth' : 'API Key' }}
      </span>
    </template>
    <template #cell-effort="{ row }">
      <span v-if="row.effort" class="badge" :class="row.effort === 'high' ? 'badge-orange' : 'badge-gray'">{{ row.effort }}</span>
      <span v-else class="text-gray-400">—</span>
    </template>
    <template #cell-enabled="{ row }">
      <span class="badge" :class="row.enabled ? 'badge-green' : 'badge-red'">
        {{ row.enabled ? t('sharedUi.modelMappingsTable.enabled') : t('sharedUi.modelMappingsTable.disabled') }}
      </span>
    </template>
    <template #cell-updated_at="{ row }">
      <span class="text-xs text-gray-500 dark:text-dark-400">{{ formatUpdatedAt(row.updated_at) }}</span>
    </template>
    <template v-if="!readonly" #cell-actions="{ row }">
      <div class="flex items-center gap-2">
        <button type="button" class="btn-icon btn-icon-sm text-blue-600 hover:text-blue-800 dark:text-blue-400" :title="t('common.edit')" @click="$emit('edit', row)">
          <Icon name="edit" size="sm" />
        </button>
        <button type="button" class="btn-icon btn-icon-sm text-red-600 hover:text-red-800 dark:text-red-400" :title="t('common.delete')" @click="$emit('delete', row)">
          <Icon name="trash" size="sm" />
        </button>
      </div>
    </template>
    <template #empty>
      <div class="py-8 text-center text-sm text-gray-500 dark:text-dark-400">{{ t('sharedUi.modelMappingsTable.empty') }}</div>
    </template>
  </DataTable>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { ModelMapping } from '@/api/admin/modelMappings'
import DataTable from '@/components/common/DataTable.vue'
import Icon from '@/components/icons/Icon.vue'

const props = withDefaults(defineProps<{
  mappings: ModelMapping[]
  loading?: boolean
  readonly?: boolean
}>(), { loading: false, readonly: false })
defineEmits<{ edit: [mapping: ModelMapping], delete: [mapping: ModelMapping] }>()
const { t } = useI18n()
const columns = computed(() => [
  { key: 'id', label: 'ID', sortable: true, class: 'w-16' },
  { key: 'downstream_model_prefix', label: t('sharedUi.modelMappingsTable.columns.downstreamModelPrefix'), sortable: true },
  { key: 'upstream_model', label: t('sharedUi.modelMappingsTable.columns.upstreamModel'), sortable: true },
  { key: 'account_type', label: t('sharedUi.modelMappingsTable.columns.accountType'), sortable: true, class: 'w-28' },
  { key: 'effort', label: t('sharedUi.modelMappingsTable.columns.effort'), sortable: true, class: 'w-24' },
  { key: 'enabled', label: t('common.status'), sortable: true, class: 'w-20' },
  props.readonly
    ? { key: 'updated_at', label: t('sharedUi.modelMappingsTable.columns.updatedAt'), sortable: true, class: 'min-w-[10rem]' }
    : { key: 'actions', label: t('common.actions'), sortable: false, class: 'w-20' }
])

function formatUpdatedAt(value?: string | null): string {
  if (!value) return '—'
  const date = new Date(String(value))
  return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString()
}
</script>
