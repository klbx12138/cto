<template>
  <div class="navbar">
    <div class="navbar-left" @click="handleBack">
      <slot name="left">
        <span v-if="showBack" class="back-icon">←</span>
      </slot>
    </div>
    <div class="navbar-title">
      <slot>{{ title }}</slot>
    </div>
    <div class="navbar-right" @click="handleRight">
      <slot name="right"></slot>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  showBack: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['back', 'clickRight'])

const handleBack = () => {
  if (props.showBack) {
    emit('back')
  }
}

const handleRight = () => {
  emit('clickRight')
}
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--nav-height);
  padding: 0 16px;
  background: var(--card-background);
  border-bottom: 1px solid var(--border-color);
}

.navbar-left,
.navbar-right {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  min-width: 44px;
  height: 44px;
  cursor: pointer;
}

.navbar-title {
  flex: 1;
  text-align: center;
  font-size: 17px;
  font-weight: 500;
  color: var(--text-color);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.back-icon {
  font-size: 24px;
  color: var(--text-color);
}

.navbar-left:active,
.navbar-right:active {
  opacity: 0.6;
}
</style>
