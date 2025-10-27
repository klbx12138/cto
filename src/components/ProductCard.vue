<template>
  <div class="product-card" @click="handleClick">
    <div class="product-image">
      <img :src="product.image" :alt="product.title" />
      <span v-if="product.tag" class="product-tag">{{ product.tag }}</span>
    </div>
    <div class="product-info">
      <h3 class="product-title">{{ product.title }}</h3>
      <p class="product-desc">{{ product.description }}</p>
      <div class="product-footer">
        <div class="product-price">
          <span class="price-symbol">¥</span>
          <span class="price-value">{{ product.price }}</span>
          <span v-if="product.originalPrice" class="price-original">¥{{ product.originalPrice }}</span>
        </div>
        <div class="product-sales">
          已售 {{ product.sales }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['click'])

const handleClick = () => {
  emit('click', props.product)
}
</script>

<style scoped>
.product-card {
  display: flex;
  background: var(--card-background);
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  cursor: pointer;
  transition: transform 0.2s;
}

.product-card:active {
  transform: scale(0.98);
}

.product-image {
  position: relative;
  flex: 0 0 100px;
  width: 100px;
  height: 100px;
  overflow: hidden;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-tag {
  position: absolute;
  top: 4px;
  left: 0;
  padding: 2px 8px;
  background: linear-gradient(135deg, #ff6b6b, #ee5a6f);
  color: #fff;
  font-size: 11px;
  border-radius: 0 8px 8px 0;
}

.product-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 12px;
}

.product-title {
  font-size: 15px;
  font-weight: 500;
  color: var(--text-color);
  margin-bottom: 6px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.product-desc {
  font-size: 12px;
  color: var(--text-color-secondary);
  margin-bottom: auto;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.product-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 8px;
}

.product-price {
  display: flex;
  align-items: baseline;
  color: var(--danger-color);
}

.price-symbol {
  font-size: 12px;
  font-weight: 500;
}

.price-value {
  font-size: 18px;
  font-weight: 600;
  margin-left: 2px;
}

.price-original {
  font-size: 12px;
  color: var(--text-color-secondary);
  text-decoration: line-through;
  margin-left: 6px;
}

.product-sales {
  font-size: 12px;
  color: var(--text-color-secondary);
}
</style>
