<template>
  <div
    class="glass-card group cursor-pointer"
    :class="[
      hoverable ? 'hover:-translate-y-1 hover:shadow-xl' : '',
      padding
    ]"
    @click="$emit('click', $event)"
  >
    <slot />
  </div>
</template>

<script setup>
defineProps({
  hoverable: {
    type: Boolean,
    default: true
  },
  padding: {
    type: String,
    default: 'p-5'
  }
})

defineEmits(['click'])
</script>
