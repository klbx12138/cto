<template>
  <div class="mobile-demo">
    <header class="top-bar">
      <button class="icon-button" type="button" aria-label="返回" @click="goBack">
        <svg class="icon-button__icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 6L9 12L15 18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
      <h1 class="top-bar__title">精选好物</h1>
      <button class="icon-button" type="button" aria-label="更多" @click="showMore">
        <svg class="icon-button__icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="6" r="1.6" fill="currentColor" />
          <circle cx="12" cy="12" r="1.6" fill="currentColor" />
          <circle cx="12" cy="18" r="1.6" fill="currentColor" />
        </svg>
      </button>
    </header>

    <section class="carousel" @touchstart="handleCarouselTouchStart" @touchend="handleCarouselTouchEnd">
      <div class="carousel__track" :style="{ transform: `translateX(-${activeSlide * 100}%)` }">
        <article v-for="item in carouselItems" :key="item.id" class="carousel__item">
          <img :src="item.image" :alt="item.title" class="carousel__image" />
          <div class="carousel__caption">
            <h2>{{ item.title }}</h2>
            <p>{{ item.subtitle }}</p>
          </div>
        </article>
      </div>
      <div class="carousel__dots">
        <button
          v-for="(item, index) in carouselItems"
          :key="item.id"
          type="button"
          class="carousel__dot"
          :class="{ 'is-active': index === activeSlide }"
          :aria-label="`切换到第 ${index + 1} 张`"
          @click="goToSlide(index)"
        ></button>
      </div>
    </section>

    <section class="section-header">
      <h2>今日推荐</h2>
      <span>灵感好物 · 精心挑选</span>
    </section>

    <section class="card-list">
      <article
        v-for="card in productCards"
        :key="card.id"
        class="card"
        :class="{ 'is-active': activeCardId === card.id }"
        role="button"
        tabindex="0"
        @touchstart.passive="handleCardPress(card.id)"
        @touchend.passive="resetActiveCard"
        @touchcancel.passive="resetActiveCard"
        @mousedown.prevent="handleCardPress(card.id)"
        @mouseup="resetActiveCard"
        @mouseleave="resetActiveCard"
        @focus="handleCardPress(card.id)"
        @blur="resetActiveCard"
        @keyup.enter="openCard(card)"
        @keyup.space.prevent="openCard(card)"
        @click="openCard(card)"
      >
        <div class="card__image-wrap">
          <img :src="card.image" :alt="card.title" class="card__image" />
          <span v-if="card.badge" class="card__badge">{{ card.badge }}</span>
        </div>
        <div class="card__body">
          <h3 class="card__title">{{ card.title }}</h3>
          <p class="card__desc">{{ card.desc }}</p>
          <div class="card__footer">
            <span class="card__price">¥{{ card.price }}</span>
            <span class="card__action">立即购买</span>
          </div>
        </div>
      </article>
    </section>

    <nav class="bottom-nav">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        type="button"
        class="bottom-nav__item"
        :class="{ 'is-active': activeTab === tab.key }"
        @click="selectTab(tab.key)"
      >
        <span class="bottom-nav__icon" aria-hidden="true">{{ tab.icon }}</span>
        <span class="bottom-nav__label">{{ tab.label }}</span>
      </button>
    </nav>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';

// 模拟轮播图数据，封面图来自公开图床
const carouselItems = [
  {
    id: 1,
    title: '城市慢生活',
    subtitle: '在晨光中邂逅温柔日常',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    title: '周末野餐',
    subtitle: '和好友共享明媚午后',
    image: 'https://images.unsplash.com/photo-1441123694162-e54a981ceba3?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    title: '山间旅途',
    subtitle: '带上一双好鞋出发吧',
    image: 'https://images.unsplash.com/photo-1521292270410-a8c4d716d518?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 4,
    title: '咖啡时光',
    subtitle: '一杯手冲唤醒灵感',
    image: 'https://images.unsplash.com/photo-1504753793650-d4a2b783c15e?auto=format&fit=crop&w=900&q=80',
  },
];

// 模拟内容卡片数据
const productCards = [
  {
    id: 1,
    title: '极简陶瓷马克杯',
    desc: '细腻磨砂触感，保温防烫设计。',
    price: '59',
    badge: '热销',
    image: 'https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    title: '有机原味麦片',
    desc: '每日早餐好选择，富含膳食纤维。',
    price: '39',
    badge: '新品',
    image: 'https://images.unsplash.com/photo-1506086679524-493c64fdfaa6?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    title: '便携蓝牙音响',
    desc: '8 小时续航，生活需要一点音乐。',
    price: '269',
    badge: '人气',
    image: 'https://images.unsplash.com/photo-1518443952241-2b1110a09626?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 4,
    title: '香氛加湿器',
    desc: '细腻雾化，滋润四季，伴随夜晚入眠。',
    price: '199',
    badge: null,
    image: 'https://images.unsplash.com/photo-1603297631975-3d7b45d3f1a5?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 5,
    title: '旅途多功能背包',
    desc: '防泼水材质，轻装出行更自在。',
    price: '329',
    badge: '推荐',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 6,
    title: '全棉水洗床品',
    desc: '柔软亲肤，营造舒适睡眠体验。',
    price: '459',
    badge: null,
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
  },
];

const tabs = [
  { key: 'home', label: '首页', icon: '🏠' },
  { key: 'category', label: '分类', icon: '🧭' },
  { key: 'cart', label: '购物车', icon: '🛒' },
  { key: 'profile', label: '我的', icon: '🙋‍♀️' },
];

const activeSlide = ref(0);
const activeCardId = ref(null);
const activeTab = ref(tabs[0].key);

let autoplayTimer = null;
let activeCardResetTimer = null;

const nextSlide = () => {
  activeSlide.value = (activeSlide.value + 1) % carouselItems.length;
};

const goToSlide = (index) => {
  activeSlide.value = index;
  restartAutoPlay();
};

// 启动与重置自动轮播，保证在用户交互后依旧顺滑
const startAutoPlay = () => {
  if (carouselItems.length <= 1) {
    return;
  }
  stopAutoPlay();
  autoplayTimer = setInterval(nextSlide, 3500);
};

const stopAutoPlay = () => {
  if (autoplayTimer) {
    clearInterval(autoplayTimer);
    autoplayTimer = null;
  }
};

const restartAutoPlay = () => {
  stopAutoPlay();
  startAutoPlay();
};

const handleCarouselTouchStart = () => {
  stopAutoPlay();
};

const handleCarouselTouchEnd = () => {
  startAutoPlay();
};

const handleCardPress = (id) => {
  activeCardId.value = id;
  if (activeCardResetTimer) {
    clearTimeout(activeCardResetTimer);
    activeCardResetTimer = null;
  }
};

const resetActiveCard = () => {
  if (activeCardResetTimer) {
    clearTimeout(activeCardResetTimer);
  }
  activeCardResetTimer = setTimeout(() => {
    activeCardId.value = null;
  }, 180);
};

const openCard = (card) => {
  activeCardId.value = card.id;
  if (activeCardResetTimer) {
    clearTimeout(activeCardResetTimer);
  }
  activeCardResetTimer = setTimeout(() => {
    activeCardId.value = null;
  }, 320);
};

const selectTab = (key) => {
  activeTab.value = key;
};

const goBack = () => {
  if (typeof window !== 'undefined' && window.history.length > 1) {
    window.history.back();
  } else {
    console.log('返回上一页');
  }
};

const showMore = () => {
  console.log('展示更多操作');
};

onMounted(() => {
  startAutoPlay();
});

onBeforeUnmount(() => {
  stopAutoPlay();
  if (activeCardResetTimer) {
    clearTimeout(activeCardResetTimer);
  }
});
</script>

<style scoped>
:global(body) {
  margin: 0;
  background-color: #f5f6f8;
  font-family: 'PingFang SC', 'Helvetica Neue', Arial, sans-serif;
}

.mobile-demo {
  position: relative;
  width: 100vw;
  min-height: 100vh;
  background: linear-gradient(180deg, #f9fafc 0%, #f2f4f8 100%);
  color: #1f2023;
  padding-bottom: 20vw;
  overflow-x: hidden;
}

.top-bar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 14vw;
  padding: 0 5vw;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(8px);
  border-bottom: 0.3vw solid rgba(0, 0, 0, 0.05);
}

.top-bar__title {
  font-size: 4.8vw;
  font-weight: 600;
  letter-spacing: 0.2vw;
}

.icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 10.4vw;
  height: 10.4vw;
  border-radius: 50%;
  background: rgba(243, 244, 248, 0.9);
  color: #272a33;
  border: none;
  transition: transform 0.2s ease, background 0.2s ease;
}

.icon-button__icon {
  width: 5vw;
  height: 5vw;
}

.icon-button:active {
  transform: scale(0.94);
  background: rgba(230, 232, 240, 0.9);
}

.carousel {
  position: relative;
  width: 90vw;
  margin: 5.5vw auto 6vw;
  border-radius: 5vw;
  overflow: hidden;
  box-shadow: 0 4vw 9vw rgba(32, 41, 56, 0.08);
  background: #fff;
}

.carousel__track {
  display: flex;
  width: 100%;
  transition: transform 0.6s cubic-bezier(0.22, 0.61, 0.36, 1);
}

.carousel__item {
  position: relative;
  width: 100%;
  flex-shrink: 0;
}

.carousel__image {
  width: 100%;
  height: 54vw;
  object-fit: cover;
}

.carousel__caption {
  position: absolute;
  bottom: 6vw;
  left: 6vw;
  right: 6vw;
  padding: 4vw;
  border-radius: 4vw;
  background: rgba(32, 35, 44, 0.52);
  color: #fff;
  backdrop-filter: blur(10px);
}

.carousel__caption h2 {
  margin: 0 0 1.8vw;
  font-size: 5vw;
  font-weight: 600;
}

.carousel__caption p {
  margin: 0;
  font-size: 3.6vw;
  opacity: 0.85;
}

.carousel__dots {
  position: absolute;
  bottom: 3.8vw;
  left: 50%;
  transform: translateX(-50%);
  display: inline-flex;
  align-items: center;
  gap: 2.4vw;
  padding: 1.6vw 3vw;
  border-radius: 4vw;
  background: rgba(0, 0, 0, 0.28);
  backdrop-filter: blur(6px);
}

.carousel__dot {
  width: 2.4vw;
  height: 2.4vw;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.45);
  transition: width 0.25s ease, background 0.25s ease;
}

.carousel__dot.is-active {
  width: 6vw;
  border-radius: 3vw;
  background: #ffffff;
}

.section-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding: 0 6vw;
  margin-bottom: 4vw;
}

.section-header h2 {
  margin: 0;
  font-size: 5vw;
  font-weight: 600;
}

.section-header span {
  font-size: 3.4vw;
  color: #848a9a;
}

.card-list {
  display: flex;
  flex-direction: column;
  gap: 4.5vw;
  padding: 0 4vw 6vw;
}

.card {
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border-radius: 5vw;
  overflow: hidden;
  box-shadow: 0 3vw 8vw rgba(55, 63, 80, 0.08);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  outline: none;
}

.card:active {
  transform: translateY(0.6vw) scale(0.99);
}

.card.is-active {
  transform: translateY(-1vw) scale(1.02);
  box-shadow: 0 4vw 11vw rgba(34, 43, 58, 0.12);
}

.card__image-wrap {
  position: relative;
  width: 100%;
  height: 44vw;
  overflow: hidden;
}

.card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card__badge {
  position: absolute;
  top: 4vw;
  left: 4vw;
  padding: 1.6vw 3vw;
  border-radius: 999px;
  background: linear-gradient(120deg, #ff7f50, #ff4f6d);
  color: #fff;
  font-size: 3.2vw;
  font-weight: 600;
  letter-spacing: 0.2vw;
}

.card__body {
  padding: 4.5vw 4.8vw 5vw;
}

.card__title {
  margin: 0 0 2vw;
  font-size: 4.4vw;
  font-weight: 600;
  color: #1f2023;
}

.card__desc {
  margin: 0 0 4vw;
  font-size: 3.6vw;
  line-height: 1.6;
  color: #6f7582;
}

.card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card__price {
  font-size: 5vw;
  font-weight: 700;
  color: #ff4f6d;
}

.card__action {
  font-size: 3.6vw;
  color: #356dff;
  font-weight: 600;
}

.bottom-nav {
  position: fixed;
  left: 50%;
  bottom: 4vw;
  transform: translateX(-50%);
  width: 90vw;
  height: 16vw;
  border-radius: 9vw;
  background: rgba(255, 255, 255, 0.94);
  box-shadow: 0 3vw 8vw rgba(32, 41, 56, 0.12);
  display: flex;
  align-items: center;
  justify-content: space-around;
  backdrop-filter: blur(12px);
  padding: 0 4vw;
}

.bottom-nav__item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.2vw;
  height: 100%;
  border: none;
  background: transparent;
  color: #7a8192;
  font-size: 3.2vw;
  transition: color 0.25s ease, transform 0.25s ease;
}

.bottom-nav__item:active {
  transform: scale(0.95);
}

.bottom-nav__item.is-active {
  color: #356dff;
}

.bottom-nav__icon {
  font-size: 5.6vw;
}

.bottom-nav__label {
  font-size: 3.2vw;
  font-weight: 500;
}

@media (min-width: 768px) {
  .mobile-demo {
    max-width: 414px;
    margin: 0 auto;
    border-radius: 24px;
  }

  .bottom-nav {
    bottom: 2.4vw;
  }
}
</style>
