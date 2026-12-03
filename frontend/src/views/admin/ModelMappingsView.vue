<template>
  <AppLayout :page-description="t('admin.adminPages.modelMappings.pageDescription')">
    <TablePageLayout>
      <template #filters>
        <ResourcePageToolbar
          v-model="search" :title="t('admin.adminPages.modelMappings.title')" :show-heading="false" :show-mobile-heading="false"
          :visible-count="filteredMappings.length" :total-count="mappings.length" :placeholder="t('admin.adminPages.modelMappings.searchPlaceholder')"
          search-test-id="admin-model-mappings-search" reset-test-id="admin-model-mappings-reset"
        >
          <template #actions>
            <button class="btn btn-secondary" :title="t('common.refresh')" :disabled="loading" @click="loadMappings">
              <Icon name="refresh" size="md" :class="loading ? 'animate-spin' : ''" />
            </button>
            <button class="btn btn-primary" @click="openCreate">
              <Icon name="plus" size="md" class="mr-2" /> {{ t('admin.modelMappings.create') }}
            </button>
          </template>
        </ResourcePageToolbar>
      </template>
      <template #table>
        <ModelMappingsTable :mappings="filteredMappings" :loading="loading" @edit="openEdit" @delete="openDelete" />
      </template>
    </TablePageLayout>
    <BaseDialog :show="editorOpen" :title="editingId ? t('admin.modelMappings.edit') : t('admin.modelMappings.create')" @close="closeEditor">
      <form class="space-y-4" @submit.prevent="save">
        <div>
          <label class="form-label">{{ t('admin.modelMappings.downstreamPrefix') }}</label>
          <input v-model="draft.downstream_model_prefix" type="text" class="input" required placeholder="claude-3" />
        </div>
        <div>
          <label class="form-label">{{ t('admin.modelMappings.upstreamModel') }}</label>
          <input v-model="draft.upstream_model" type="text" class="input" required placeholder="gpt-4o" />
        </div>
        <div>
          <label class="form-label">{{ t('admin.modelMappings.accountType') }}</label>
          <Select v-model="draft.account_type" :options="accountOptions" />
        </div>
        <div v-if="draft.account_type === 'oauth'">
          <label class="form-label">{{ t('admin.modelMappings.effort') }}</label>
          <Select v-model="draft.effort" :options="effortOptions" />
        </div>
        <div class="flex items-center gap-2">
          <input id="mapping-enabled" v-model="draft.enabled" type="checkbox" class="h-4 w-4 rounded border-gray-300" />
          <label for="mapping-enabled" class="form-label mb-0">{{ t('common.enabled') }}</label>
        </div>
        <div class="flex justify-end gap-3 pt-2">
          <button type="button" class="btn btn-secondary" @click="closeEditor">{{ t('common.cancel') }}</button>
          <button type="submit" class="btn btn-primary" :disabled="saving">{{ saving ? t('common.saving') : t('common.save') }}</button>
        </div>
      </form>
    </BaseDialog>
    <ConfirmDialog
      :show="deleteOpen" :title="t('admin.modelMappings.deleteTitle')"
      :message="t('admin.modelMappings.deleteConfirm', { prefix: deleteTarget?.downstream_model_prefix })"
      @confirm="removeMapping" @cancel="deleteOpen = false"
    />
  </AppLayout>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { modelMappingsAPI, type ModelMapping, type ModelMappingDraft } from '@/api/admin/modelMappings'
import BaseDialog from '@/components/common/BaseDialog.vue'
import ConfirmDialog from '@/components/common/ConfirmDialog.vue'
import ResourcePageToolbar from '@/components/common/ResourcePageToolbar.vue'
import Icon from '@/components/icons/Icon.vue'
import AppLayout from '@/components/layout/AppLayout.vue'
import TablePageLayout from '@/components/layout/TablePageLayout.vue'
import ModelMappingsTable from '@/components/modelMappings/ModelMappingsTable.vue'
import { useAppStore } from '@/stores'
import { extractApiErrorMessage } from '@/utils/apiError'

const { t } = useI18n()
const appStore = useAppStore()
const loading = ref(false)
const saving = ref(false)
const mappings = ref<ModelMapping[]>([])
const search = ref('')
const filteredMappings = computed(() => {
  const query = search.value.trim().toLocaleLowerCase()
  if (!query) return mappings.value
  return mappings.value.filter(row =>
    `${row.id} ${row.downstream_model_prefix} ${row.upstream_model} ${row.account_type} ${row.effort ?? ''}`.toLocaleLowerCase().includes(query)
  )
})

const editorOpen = ref(false)
const editingId = ref<number | null>(null)
const deleteOpen = ref(false)
const deleteTarget = ref<ModelMapping | null>(null)
const emptyDraft = (): ModelMappingDraft => ({
  downstream_model_prefix: '', upstream_model: '', account_type: 'oauth', effort: 'medium', enabled: true
})
const draft = ref(emptyDraft())
const accountOptions = [{ value: 'oauth', label: 'OAuth (Codex)' }, { value: 'apikey', label: 'API Key' }]
const effortOptions = [{ value: '', label: t('common.none') }, { value: 'medium', label: 'medium' }, { value: 'high', label: 'high' }]

async function loadMappings() {
  loading.value = true
  try {
    mappings.value = await modelMappingsAPI.list()
  } catch (error) {
    appStore.showError(extractApiErrorMessage(error, t('common.unknownError')))
  } finally {
    loading.value = false
  }
}

function openCreate() {
  editingId.value = null
  draft.value = emptyDraft()
  editorOpen.value = true
}

function openEdit(row: ModelMapping) {
  editingId.value = row.id
  const { downstream_model_prefix, upstream_model, account_type, effort, enabled } = row
  draft.value = { downstream_model_prefix, upstream_model, account_type, effort, enabled }
  editorOpen.value = true
}

function closeEditor() {
  editorOpen.value = false
  editingId.value = null
}

async function save() {
  saving.value = true
  try {
    if (editingId.value) await modelMappingsAPI.update(editingId.value, draft.value)
    else await modelMappingsAPI.create(draft.value)
    appStore.showSuccess(t('common.savedSuccessfully'))
    closeEditor()
    await loadMappings()
  } catch (error) {
    appStore.showError(extractApiErrorMessage(error, t('common.unknownError')))
  } finally {
    saving.value = false
  }
}

function openDelete(row: ModelMapping) {
  deleteTarget.value = row
  deleteOpen.value = true
}

async function removeMapping() {
  if (!deleteTarget.value) return
  try {
    await modelMappingsAPI.delete(deleteTarget.value.id)
    appStore.showSuccess(t('common.deletedSuccessfully'))
    deleteOpen.value = false
    deleteTarget.value = null
    await loadMappings()
  } catch (error) {
    appStore.showError(extractApiErrorMessage(error, t('common.unknownError')))
  }
}

onMounted(loadMappings)
</script>
