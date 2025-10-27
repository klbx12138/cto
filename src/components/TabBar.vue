<template>
  <div class="tabbar">
    <div
      v-for="(item, index) in tabs"
      :key="index"
      class="tabbar-item"
      :class="{ active: activeIndex === index }"
      @click="handleClick(index)"
    >
      <span class="tabbar-icon">{{ item.icon }}</span>
      <span class="tabbar-text">{{ item.text }}</span>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  tabs: {
    type: Array,
    default: () => []
  },
  activeIndex: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['change'])

const handleClick = (index) => {
  if (index !== props.activeIndex) {
    emit('change', index)
  }
}
</script>

<style scoped>
.tabbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  display: flex;
  height: var(--tabbar-height);
  background: var(--card-background);
  border-top: 1px solid var(--border-color);
  padding-bottom: env(safe-area-inset-bottom);
}

.tabbar-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  color: var(--text-color-secondary);
  cursor: pointer;
  transition: color 0.2s;
}

.tabbar-item.active {
  color: var(--primary-color);
}

.tabbar-icon {
  font-size: 22px;
  margin-bottom: 2px;
}

.tabbar-text {
  font-size: 11px;
}

.tabbar-item:active {
  opacity: 0.6;
}
</style>
