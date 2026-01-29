<template>
  <div class="relative w-full max-w-xl">
    <div
      class="relative flex items-center w-full glass-card overflow-hidden"
      :class="{ 'ring-2 ring-indigo-500/50': isFocused }"
    >
      <Icon
        name="ri:search-line"
        class="absolute left-4 text-slate-400"
        size="20"
      />
      <input
        ref="inputRef"
        v-model="modelValue"
        type="text"
        :placeholder="placeholder"
        class="w-full py-3 pl-12 pr-10 bg-transparent text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none"
        @focus="isFocused = true"
        @blur="isFocused = false"
        @keyup.enter="$emit('search', modelValue)"
      />
      <button
        v-if="modelValue"
        @click="clear"
        class="absolute right-3 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
      >
        <Icon name="ri:close-line" size="16" />
      </button>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: '搜索网址...'
  }
})

const emit = defineEmits(['update:modelValue', 'search', 'clear'])

const inputRef = ref(null)
const isFocused = ref(false)

const modelValue = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

const clear = () => {
  modelValue.value = ''
  emit('clear')
  inputRef.value?.focus()
}

const focus = () => {
  inputRef.value?.focus()
}

defineExpose({
  focus
})
</script>
