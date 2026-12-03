<template>
  <img :src="url" :alt="alt" @error="failed = true" />
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { defaultLogo, logoSource } from './branding'

const props = withDefaults(defineProps<{ src?: string; variant?: 'mark' | 'wordmark'; alt?: string }>(), {
  src: '',
  variant: 'mark',
  alt: 'Logo'
})
const failed = ref(false)
const url = computed(() => failed.value ? defaultLogo(props.variant) : logoSource(props.src, props.variant))
watch(() => [props.src, props.variant], () => { failed.value = false })
</script>
