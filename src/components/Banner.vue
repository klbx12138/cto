<template>
  <div class="banner" @touchstart="handleTouchStart" @touchmove="handleTouchMove" @touchend="handleTouchEnd">
    <div class="banner-wrapper" :style="{ transform: `translateX(${offset}px)` }">
      <div v-for="(item, index) in banners" :key="index" class="banner-item">
        <img :src="item.image" :alt="item.title" />
      </div>
    </div>
    <div class="banner-indicators">
      <span v-for="(item, index) in banners" :key="index" class="indicator" :class="{ active: index === currentIndex }"></span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, defineProps } from 'vue'

const props = defineProps({
  banners: {
    type: Array,
    default: () => []
  },
  autoplay: {
    type: Boolean,
    default: true
  },
  interval: {
    type: Number,
    default: 3000
  }
})

const currentIndex = ref(0)
const offset = ref(0)
const startX = ref(0)
const moveX = ref(0)
const isDragging = ref(false)
let timer = null

const containerWidth = computed(() => {
  if (typeof window !== 'undefined') {
    return Math.min(window.innerWidth, 750)
  }
  return 375
})

const handleTouchStart = (e) => {
  isDragging.value = true
  startX.value = e.touches[0].clientX
  stopAutoplay()
}

const handleTouchMove = (e) => {
  if (!isDragging.value) return
  moveX.value = e.touches[0].clientX - startX.value
  offset.value = -currentIndex.value * containerWidth.value + moveX.value
}

const handleTouchEnd = () => {
  if (!isDragging.value) return
  isDragging.value = false
  
  if (Math.abs(moveX.value) > containerWidth.value / 4) {
    if (moveX.value > 0 && currentIndex.value > 0) {
      currentIndex.value--
    } else if (moveX.value < 0 && currentIndex.value < props.banners.length - 1) {
      currentIndex.value++
    }
  }
  
  offset.value = -currentIndex.value * containerWidth.value
  moveX.value = 0
  startAutoplay()
}

const next = () => {
  if (currentIndex.value < props.banners.length - 1) {
    currentIndex.value++
  } else {
    currentIndex.value = 0
  }
  offset.value = -currentIndex.value * containerWidth.value
}

const startAutoplay = () => {
  if (!props.autoplay) return
  stopAutoplay()
  timer = setInterval(next, props.interval)
}

const stopAutoplay = () => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

onMounted(() => {
  startAutoplay()
})

onUnmounted(() => {
  stopAutoplay()
})
</script>

<style scoped>
.banner {
  position: relative;
  width: 100%;
  height: 180px;
  overflow: hidden;
  background: var(--background-color);
}

.banner-wrapper {
  display: flex;
  height: 100%;
  transition: transform 0.3s ease-out;
}

.banner-item {
  flex: 0 0 100%;
  width: 100%;
  height: 100%;
}

.banner-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.banner-indicators {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 6px;
}

.indicator {
  width: 6px;
  height: 6px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.5);
  transition: all 0.3s;
}

.indicator.active {
  width: 16px;
  background: rgba(255, 255, 255, 0.9);
}
</style>
