<template>
  <div class="home">
    <NavBar title="首页">
      <template #right>
        <span class="search-icon">🔍</span>
      </template>
    </NavBar>

    <div class="container">
      <div
        class="refresh-container"
        @touchstart="handleTouchStart"
        @touchmove="handleTouchMove"
        @touchend="handleTouchEnd"
      >
        <div class="pull-refresh-header" :style="{ height: pullDistance + 'px' }">
          <div class="refresh-content">
            <span v-if="pullDistance < refreshThreshold">⬇️ 下拉刷新</span>
            <span v-else-if="!isRefreshing">⬆️ 释放刷新</span>
            <span v-else class="loading-spinner"></span>
          </div>
        </div>

        <Banner :banners="banners" />

        <div class="page-content">
          <div class="section-title">热门推荐</div>

          <div v-if="loading" class="loading-container">
            <div class="loading-spinner"></div>
            <div style="margin-top: 12px">加载中...</div>
          </div>

          <div v-else-if="products.length === 0" class="empty-state">
            <div class="empty-icon">📦</div>
            <div class="empty-text">暂无商品</div>
          </div>

          <div v-else class="product-list">
            <ProductCard
              v-for="product in products"
              :key="product.id"
              :product="product"
              @click="handleProductClick"
            />
          </div>

          <div v-if="hasMore && !loading" class="load-more" @click="loadMore">
            <span v-if="loadingMore" class="loading-spinner"></span>
            <span v-else>加载更多</span>
          </div>

          <div v-if="!hasMore && products.length > 0" class="no-more">
            没有更多了
          </div>
        </div>
      </div>
    </div>

    <TabBar :tabs="tabs" :activeIndex="activeTab" @change="handleTabChange" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import NavBar from '../components/NavBar.vue'
import Banner from '../components/Banner.vue'
import ProductCard from '../components/ProductCard.vue'
import TabBar from '../components/TabBar.vue'

const banners = ref([
  {
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&h=400&fit=crop',
    title: 'Banner 1'
  },
  {
    image: 'https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=800&h=400&fit=crop',
    title: 'Banner 2'
  },
  {
    image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?w=800&h=400&fit=crop',
    title: 'Banner 3'
  }
])

const tabs = ref([
  { icon: '🏠', text: '首页' },
  { icon: '🛍️', text: '分类' },
  { icon: '🛒', text: '购物车' },
  { icon: '👤', text: '我的' }
])

const activeTab = ref(0)
const loading = ref(false)
const loadingMore = ref(false)
const isRefreshing = ref(false)
const hasMore = ref(true)
const products = ref([])
const page = ref(1)
const pageSize = 10

const pullDistance = ref(0)
const startY = ref(0)
const refreshThreshold = 60

const mockProducts = (startId = 1) => {
  return Array.from({ length: pageSize }, (_, i) => ({
    id: startId + i,
    title: `精选商品 ${startId + i}`,
    description: '高品质商品，值得信赖。超值优惠，限时抢购！',
    image: `https://images.unsplash.com/photo-${1607082348824 + i}?w=200&h=200&fit=crop`,
    price: (Math.random() * 500 + 50).toFixed(2),
    originalPrice: (Math.random() * 800 + 100).toFixed(2),
    sales: Math.floor(Math.random() * 10000),
    tag: i % 3 === 0 ? '热卖' : ''
  }))
}

const fetchProducts = async (reset = false) => {
  if (reset) {
    page.value = 1
    products.value = []
    hasMore.value = true
  }

  loading.value = reset
  loadingMore.value = !reset

  try {
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const newProducts = mockProducts((page.value - 1) * pageSize + 1)
    
    if (reset) {
      products.value = newProducts
    } else {
      products.value = [...products.value, ...newProducts]
    }
    
    page.value++
    
    if (products.value.length >= 30) {
      hasMore.value = false
    }
  } catch (error) {
    console.error('加载失败:', error)
  } finally {
    loading.value = false
    loadingMore.value = false
  }
}

const loadMore = () => {
  if (!loadingMore.value && hasMore.value) {
    fetchProducts(false)
  }
}

const handleRefresh = async () => {
  isRefreshing.value = true
  await fetchProducts(true)
  isRefreshing.value = false
  pullDistance.value = 0
}

const handleTouchStart = (e) => {
  if (window.scrollY === 0) {
    startY.value = e.touches[0].clientY
  }
}

const handleTouchMove = (e) => {
  if (window.scrollY === 0 && !isRefreshing.value) {
    const currentY = e.touches[0].clientY
    const distance = currentY - startY.value
    
    if (distance > 0) {
      e.preventDefault()
      pullDistance.value = Math.min(distance * 0.5, refreshThreshold * 1.5)
    }
  }
}

const handleTouchEnd = () => {
  if (pullDistance.value >= refreshThreshold) {
    handleRefresh()
  } else {
    pullDistance.value = 0
  }
}

const handleProductClick = (product) => {
  console.log('点击商品:', product)
  alert(`您点击了：${product.title}`)
}

const handleTabChange = (index) => {
  activeTab.value = index
  
  const tabNames = ['首页', '分类', '购物车', '我的']
  if (index !== 0) {
    alert(`切换到：${tabNames[index]}`)
  }
}

onMounted(() => {
  fetchProducts(true)
})
</script>

<style scoped>
.home {
  width: 100%;
  min-height: 100vh;
}

.container {
  padding-top: var(--nav-height);
  padding-bottom: var(--tabbar-height);
}

.search-icon {
  font-size: 20px;
}

.refresh-container {
  position: relative;
}

.pull-refresh-header {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  overflow: hidden;
  transition: height 0.2s;
}

.refresh-content {
  padding: 10px;
  font-size: 14px;
  color: var(--text-color-secondary);
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-color);
  padding: 16px 0 12px;
}

.product-list {
  margin-top: 0;
}

.load-more {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  color: var(--primary-color);
  cursor: pointer;
  font-size: 14px;
}

.load-more:active {
  opacity: 0.6;
}

.no-more {
  text-align: center;
  padding: 20px;
  color: var(--text-color-secondary);
  font-size: 12px;
}
</style>
