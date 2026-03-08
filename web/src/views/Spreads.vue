<template>
  <div class="spreads-page">
    <div class="page-header">
      <h1>预设牌阵</h1>
      <p>选择适合你的占卜方式</p>
    </div>

    <div class="spreads-container">
      <div 
        v-for="spread in spreads" 
        :key="spread.id"
        class="spread-card"
        @click="selectSpread(spread.id)"
      >
        <div class="spread-header">
          <div class="spread-icon">{{ spread.icon }}</div>
          <van-tag v-if="spread.hot" type="danger" size="medium">热门</van-tag>
          <van-tag v-if="spread.vip" color="#d4af37" text-color="#1a0b2e" size="medium">VIP</van-tag>
        </div>
        <h2>{{ spread.name }}</h2>
        <p class="spread-subtitle">{{ spread.subtitle }}</p>
        <p class="spread-desc">{{ spread.description }}</p>
        <div class="spread-info">
          <span>🃏 {{ spread.cards }}张牌</span>
          <span>⏱️ {{ spread.duration }}分钟</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useUserStore } from '../store/user'
import { Tag as VanTag, showToast } from 'vant'

const router = useRouter()
const userStore = useUserStore()

const spreads = [
  {
    id: 'cosmic',
    icon: '🔮',
    name: '宇宙回响',
    subtitle: '今日能量',
    description: '探索今日的能量流动，获取行动指南',
    cards: 1,
    duration: 3,
    hot: true,
    vip: false
  },
  {
    id: 'career',
    icon: '🎮',
    name: '职场外挂',
    subtitle: '副本攻略',
    description: '像打游戏一样攻略职场，找到你的通关秘籍',
    cards: 3,
    duration: 8,
    hot: true,
    vip: false
  },
  {
    id: 'love',
    icon: '💌',
    name: '恋爱盲盒',
    subtitle: '缘分雷达',
    description: '探测你与Ta之间的化学反应',
    cards: 3,
    duration: 8,
    hot: true,
    vip: false
  },
  {
    id: 'emotion',
    icon: '🌙',
    name: '精神内耗',
    subtitle: '情绪止痛',
    description: '照亮内心的阴影，找到自愈的光芒',
    cards: 2,
    duration: 5,
    hot: false,
    vip: false
  },
  {
    id: 'escape',
    icon: '✈️',
    name: '逃离计划',
    subtitle: '灵感方向',
    description: '当你想要改变，宇宙会为你指引方向',
    cards: 4,
    duration: 10,
    hot: false,
    vip: false
  },
  {
    id: 'style',
    icon: '👗',
    name: '穿搭玄学',
    subtitle: 'OOTD指南',
    description: '让你的穿搭与灵魂共振',
    cards: 2,
    duration: 5,
    hot: false,
    vip: true
  },
  {
    id: 'persona',
    icon: '🎭',
    name: '剧本杀',
    subtitle: '人格侧写',
    description: '揭开面具，看见真实的自己',
    cards: 3,
    duration: 8,
    hot: false,
    vip: true
  },
  {
    id: 'timeline',
    icon: '⏳',
    name: '时间胶囊',
    subtitle: '季度复盘',
    description: '回顾过去，把握现在，展望未来',
    cards: 3,
    duration: 8,
    hot: false,
    vip: true
  }
]

const selectSpread = (spreadId) => {
  // 直接跳转到占卜页面
  router.push(`/divination/${spreadId}`)
}
</script>

<style lang="scss" scoped>
.spreads-page {
  min-height: 100vh;
  padding: 20px;
}

.page-header {
  text-align: center;
  margin-bottom: 30px;
  
  h1 {
    color: #d4af37;
    font-size: 2rem;
    margin-bottom: 10px;
    text-shadow: 0 0 20px rgba(212, 175, 55, 0.5);
  }
  
  p {
    color: #b8a890;
    font-size: 1rem;
  }
}

.spreads-container {
  display: grid;
  gap: 20px;
  max-width: 600px;
  margin: 0 auto;
}

.spread-card {
  background: linear-gradient(135deg, rgba(45, 27, 78, 0.8), rgba(22, 33, 62, 0.8));
  border: 2px solid rgba(212, 175, 55, 0.5);
  border-radius: 20px;
  padding: 25px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.1), transparent);
    transition: left 0.5s ease;
  }
  
  &:active {
    transform: translateY(-5px);
    border-color: #d4af37;
    box-shadow: 0 10px 40px rgba(212, 175, 55, 0.4);
    
    &::before {
      left: 100%;
    }
  }
  
  .spread-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 15px;
    
    .spread-icon {
      font-size: 3rem;
      filter: drop-shadow(0 0 10px #ffd700);
    }
  }
  
  h2 {
    color: #d4af37;
    font-size: 1.5rem;
    margin-bottom: 5px;
  }
  
  .spread-subtitle {
    color: #b8a890;
    font-size: 0.9rem;
    margin-bottom: 10px;
  }
  
  .spread-desc {
    color: #f0e6d2;
    font-size: 0.95rem;
    line-height: 1.6;
    margin-bottom: 15px;
  }
  
  .spread-info {
    display: flex;
    gap: 20px;
    color: #b8a890;
    font-size: 0.85rem;
  }
}
</style>
