<template>
  <div class="flex flex-col gap-4 lg:flex-row lg:items-start" :class="showHeading ? 'lg:justify-between' : 'lg:justify-start'">
    <div v-if="showHeading || showMobileHeading" class="min-w-0" :class="showHeading ? '' : 'lg:hidden'">
      <h2 class="text-lg font-semibold tracking-tight text-gray-900 dark:text-white">{{ title }}</h2>
      <p v-if="description" class="mt-1 text-[13px] text-gray-500 dark:text-dark-400">{{ description }}</p>
    </div>
    <div class="flex w-full flex-wrap items-center justify-end gap-3 lg:w-auto">
      <div class="relative w-full sm:w-64">
        <Icon name="search" size="md" class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
        <input
          v-model.trim="search" type="search" class="input pl-10" :aria-label="title"
          :placeholder="placeholder ?? t('sharedUi.resourcePageToolbar.searchPlaceholder')" :data-testid="searchTestId"
        />
      </div>
      <span class="whitespace-nowrap text-xs tabular-nums text-gray-500 dark:text-dark-400" :data-testid="countTestId">
        {{ t('sharedUi.resourcePageToolbar.count', { visible: visibleCount, total: totalCount }) }}
      </span>
      <button v-if="search" type="button" class="btn btn-secondary h-9 px-3 text-xs" :data-testid="resetTestId" @click="search = ''">
        {{ t('common.reset') }}
      </button>
      <slot name="actions" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import Icon from '@/components/icons/Icon.vue'

const props = withDefaults(defineProps<{
  title: string
  visibleCount: number
  totalCount: number
  showHeading?: boolean
  showMobileHeading?: boolean
  description?: string
  modelValue?: string
  placeholder?: string
  searchTestId?: string
  resetTestId?: string
  countTestId?: string
}>(), {
  showHeading: true,
  showMobileHeading: true,
  description: '',
  modelValue: '',
  searchTestId: 'resource-search',
  resetTestId: 'resource-reset'
})

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
const { t } = useI18n()
const search = computed({
  get: () => props.modelValue,
  set: (value: string) => emit('update:modelValue', value)
})
</script>
