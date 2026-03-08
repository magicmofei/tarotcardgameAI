<template>
  <div class="home-page">
    <!-- 头部 -->
    <div class="header">
      <div class="header-bg"></div>
      <div class="header-content">
        <h1 class="title">塔罗占卜</h1>
        <p class="subtitle">AI智能解读 · 探索命运奥秘</p>
      </div>
    </div>

    <!-- 每日运势卡片 -->
    <div class="daily-fortune">
      <div class="fortune-card" @click="drawDailyCard">
        <div class="fortune-icon">🌟</div>
        <div class="fortune-content">
          <h3>今日运势</h3>
          <p v-if="!dailyCard">点击抽取今日指引卡</p>
          <div v-else class="daily-result">
            <p class="card-name">{{ dailyCard.name }}</p>
            <p class="card-hint">{{ dailyCard.hint }}</p>
          </div>
        </div>
        <van-icon name="arrow" class="fortune-arrow" />
      </div>
    </div>

    <!-- 快速开始 -->
    <div class="quick-start">
      <h2 class="section-title">快速开始</h2>
      <div class="quick-actions">
        <div class="action-card" @click="goToSpreads">
          <div class="action-icon">🔮</div>
          <h3>预设牌阵</h3>
          <p>8种专业牌阵</p>
        </div>
        <div class="action-card" @click="goToAIChat">
          <div class="action-icon">💬</div>
          <h3>AI对话</h3>
          <p>智能实时解读</p>
        </div>
      </div>
    </div>

    <!-- 热门牌阵 -->
    <div class="popular-spreads">
      <h2 class="section-title">热门牌阵</h2>
      <div class="spread-list">
        <div 
          v-for="spread in popularSpreads" 
          :key="spread.id"
          class="spread-item"
          @click="startSpread(spread.id)"
        >
          <div class="spread-icon">{{ spread.icon }}</div>
          <div class="spread-info">
            <h3>{{ spread.name }}</h3>
            <p>{{ spread.desc }}</p>
          </div>
          <van-tag type="primary" v-if="spread.hot">热门</van-tag>
        </div>
      </div>
    </div>

    <!-- 用户状态提示 -->
    <div class="user-status" v-if="!userStore.isVip">
      <div class="status-card">
        <p>剩余占卜次数：<span class="highlight">{{ userStore.userInfo.remainingTimes }}</span></p>
        <van-button type="primary" size="small" @click="goToPayment">购买次数</van-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../store/user'
import { useDivinationStore } from '../store/divination'
import { Icon as VanIcon, Button as VanButton, Tag as VanTag, showToast } from 'vant'
import { TAROT_CARDS } from '../../../shared/tarot-data'

const router = useRouter()
const userStore = useUserStore()
const divinationStore = useDivinationStore()

const dailyCard = ref(null)

const popularSpreads = [
  { id: 'cosmic', icon: '🔮', name: '宇宙回响', desc: '今日能量·行动指南', hot: true },
  { id: 'love', icon: '💌', name: '恋爱盲盒', desc: '缘分雷达·火花探测', hot: true },
  { id: 'career', icon: '🎮', name: '职场外挂', desc: '副本攻略·通关秘籍', hot: false },
  { id: 'emotion', icon: '🌙', name: '精神内耗', desc: '情绪止痛·自愈力量', hot: false }
]

const drawDailyCard = () => {
  // 检查今天是否已经抽过
  const today = new Date().toDateString()
  const lastDraw = localStorage.getItem('lastDailyDraw')
  
  if (lastDraw === today && dailyCard.value) {
    showToast('今日已抽取过运势卡')
    return
  }
  
  // 随机抽取一张牌
  const randomCard = TAROT_CARDS[Math.floor(Math.random() * TAROT_CARDS.length)]
  const isReversed = Math.random() > 0.5
  
  dailyCard.value = {
    name: randomCard.name + (isReversed ? ' (逆位)' : ''),
    hint: isReversed ? randomCard.reversed.general : randomCard.upright.general
  }
  
  localStorage.setItem('lastDailyDraw', today)
  localStorage.setItem('dailyCard', JSON.stringify(dailyCard.value))
  
  showToast('已为您抽取今日指引卡')
}

const goToSpreads = () => {
  router.push('/spreads')
}

const goToAIChat = () => {
  router.push('/ai-chat')
}

const startSpread = (spreadId) => {
  router.push(`/divination/${spreadId}`)
}

const goToPayment = () => {
  router.push('/payment')
}

onMounted(() => {
  // 加载今日运势卡
  const today = new Date().toDateString()
  const lastDraw = localStorage.getItem('lastDailyDraw')
  
  if (lastDraw === today) {
    const saved = localStorage.getItem('dailyCard')
    if (saved) {
      try {
        dailyCard.value = JSON.parse(saved)
      } catch (e) {
        console.error('Failed to load daily card:', e)
      }
    }
  }
})
</script>

<style lang="scss" scoped>
.home-page {
  min-height: 100vh;
  padding-bottom: 80px;
}

.header {
  position: relative;
  height: 280px;
  overflow: hidden;
  
  .header-bg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(ellipse at top, rgba(212, 175, 55, 0.3), transparent),
                linear-gradient(135deg, #1a0b2e, #2d1b4e);
    
    &::before {
      content: '';
      position: absolute;
      width: 100%;
      height: 100%;
      background-image: 
        radial-gradient(2px 2px at 20% 30%, rgba(212, 175, 55, 0.4), transparent),
        radial-gradient(2px 2px at 60% 70%, rgba(212, 175, 55, 0.3), transparent);
      animation: stars 8s ease-in-out infinite;
    }
  }
  
  .header-content {
    position: relative;
    z-index: 1;
    text-align: center;
    padding-top: 80px;
    
    .title {
      font-size: 3rem;
      font-weight: 700;
      color: #d4af37;
      text-shadow: 0 0 20px rgba(212, 175, 55, 0.6);
      margin-bottom: 0.5rem;
      letter-spacing: 0.3rem;
    }
    
    .subtitle {
      font-size: 1rem;
      color: #b8a890;
      letter-spacing: 0.3rem;
    }
  }
}

.daily-fortune {
  margin: -60px 20px 20px;
  position: relative;
  z-index: 2;
  
  .fortune-card {
    background: linear-gradient(135deg, rgba(45, 27, 78, 0.9), rgba(22, 33, 62, 0.9));
    backdrop-filter: blur(10px);
    border: 2px solid #d4af37;
    border-radius: 20px;
    padding: 20px;
    display: flex;
    align-items: center;
    gap: 15px;
    cursor: pointer;
    transition: all 0.3s ease;
    
    &:active {
      transform: scale(0.98);
    }
    
    .fortune-icon {
      font-size: 2.5rem;
      filter: drop-shadow(0 0 10px #ffd700);
    }
    
    .fortune-content {
      flex: 1;
      
      h3 {
        color: #d4af37;
        font-size: 1.2rem;
        margin-bottom: 5px;
      }
      
      p {
        color: #b8a890;
        font-size: 0.9rem;
      }
      
      .daily-result {
        .card-name {
          color: #d4af37;
          font-weight: 600;
          margin-bottom: 5px;
        }
        
        .card-hint {
          font-size: 0.85rem;
          line-height: 1.4;
        }
      }
    }
    
    .fortune-arrow {
      color: #d4af37;
      font-size: 1.2rem;
    }
  }
}

.section-title {
  color: #d4af37;
  font-size: 1.5rem;
  margin: 30px 20px 15px;
  font-weight: 600;
}

.quick-start {
  .quick-actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px;
    padding: 0 20px;
    
    .action-card {
      background: linear-gradient(135deg, rgba(45, 27, 78, 0.8), rgba(22, 33, 62, 0.8));
      border: 2px solid rgba(212, 175, 55, 0.5);
      border-radius: 15px;
      padding: 25px 15px;
      text-align: center;
      cursor: pointer;
      transition: all 0.3s ease;
      
      &:active {
        transform: translateY(-5px);
        border-color: #d4af37;
        box-shadow: 0 10px 30px rgba(212, 175, 55, 0.3);
      }
      
      .action-icon {
        font-size: 2.5rem;
        margin-bottom: 10px;
        filter: drop-shadow(0 0 10px #ffd700);
      }
      
      h3 {
        color: #d4af37;
        font-size: 1.1rem;
        margin-bottom: 5px;
      }
      
      p {
        color: #b8a890;
        font-size: 0.85rem;
      }
    }
  }
}

.popular-spreads {
  .spread-list {
    padding: 0 20px;
    
    .spread-item {
      background: linear-gradient(135deg, rgba(45, 27, 78, 0.6), rgba(22, 33, 62, 0.6));
      border: 1px solid rgba(212, 175, 55, 0.3);
      border-radius: 12px;
      padding: 15px;
      margin-bottom: 12px;
      display: flex;
      align-items: center;
      gap: 15px;
      cursor: pointer;
      transition: all 0.3s ease;
      
      &:active {
        transform: translateX(5px);
        border-color: #d4af37;
      }
      
      .spread-icon {
        font-size: 2rem;
        filter: drop-shadow(0 0 8px #ffd700);
      }
      
      .spread-info {
        flex: 1;
        
        h3 {
          color: #d4af37;
          font-size: 1.1rem;
          margin-bottom: 3px;
        }
        
        p {
          color: #b8a890;
          font-size: 0.85rem;
        }
      }
    }
  }
}

.user-status {
  margin: 30px 20px;
  
  .status-card {
    background: linear-gradient(135deg, rgba(212, 175, 55, 0.15), rgba(255, 215, 0, 0.1));
    border: 2px solid #d4af37;
    border-radius: 12px;
    padding: 15px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    
    p {
      color: #f0e6d2;
      font-size: 1rem;
      
      .highlight {
        color: #d4af37;
        font-size: 1.3rem;
        font-weight: 600;
      }
    }
  }
}

@keyframes stars {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}
</style>
