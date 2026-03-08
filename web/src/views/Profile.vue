<template>
  <div class="profile-page">
    <div class="profile-header">
      <div class="avatar">
        <img v-if="userStore.userInfo.avatar" :src="userStore.userInfo.avatar" alt="avatar" />
        <span v-else>👤</span>
      </div>
      <h2>{{ userStore.userInfo.nickname }}</h2>
      <p v-if="userStore.isVip" class="vip-badge">VIP会员</p>
    </div>

    <div class="stats-section">
      <div class="stat-item">
        <div class="stat-value">{{ userStore.userInfo.totalDivinations }}</div>
        <div class="stat-label">占卜次数</div>
      </div>
      <div class="stat-item">
        <div class="stat-value">{{ userStore.userInfo.remainingTimes }}</div>
        <div class="stat-label">剩余次数</div>
      </div>
      <div class="stat-item">
        <div class="stat-value">{{ divinationStore.history.length }}</div>
        <div class="stat-label">历史记录</div>
      </div>
    </div>

    <div class="menu-section">
      <van-cell-group>
        <van-cell title="占卜历史" icon="clock-o" is-link @click="goToHistory" />
        <van-cell title="购买次数" icon="gold-coin-o" is-link @click="goToPayment" />
        <van-cell title="分享有礼" icon="share-o" is-link @click="goToShare" />
        <van-cell title="清除历史" icon="delete-o" @click="clearHistory" />
      </van-cell-group>
    </div>

    <div class="about-section">
      <h3>关于塔罗占卜</h3>
      <p>塔罗牌是一种古老的占卜工具，通过解读牌面的象征意义，帮助我们探索内心、理解现状、预见未来。</p>
      <p>本应用结合AI技术，为您提供更深入、更个性化的解读体验。</p>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useUserStore } from '../store/user'
import { useDivinationStore } from '../store/divination'
import { CellGroup as VanCellGroup, Cell as VanCell, Dialog } from 'vant'

const router = useRouter()
const userStore = useUserStore()
const divinationStore = useDivinationStore()

const goToHistory = () => {
  router.push('/history')
}

const goToPayment = () => {
  router.push('/payment')
}

const goToShare = () => {
  router.push('/share')
}

const clearHistory = () => {
  Dialog.confirm({
    title: '确认清除',
    message: '确定要清除所有占卜历史吗？此操作不可恢复。',
  }).then(() => {
    divinationStore.clearHistory()
    Dialog.alert({
      message: '历史记录已清除',
    })
  }).catch(() => {
    // 取消
  })
}
</script>

<style lang="scss" scoped>
.profile-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #0d051e 0%, #1a0b2e 50%, #2d1b4e 100%);
  padding-bottom: 80px;
}

.profile-header {
  text-align: center;
  padding: 40px 20px;
  background: linear-gradient(135deg, rgba(45, 27, 78, 0.8), rgba(22, 33, 62, 0.8));
  
  .avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: rgba(212, 175, 55, 0.2);
    border: 3px solid #d4af37;
    margin: 0 auto 15px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 40px;
    overflow: hidden;
    
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
  
  h2 {
    color: #d4af37;
    font-size: 24px;
    margin-bottom: 8px;
  }
  
  .vip-badge {
    display: inline-block;
    background: linear-gradient(135deg, #d4af37 0%, #ffd700 100%);
    color: #1a0b2e;
    padding: 4px 12px;
    border-radius: 12px;
    font-size: 12px;
    font-weight: 600;
  }
}

.stats-section {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
  padding: 20px;
  
  .stat-item {
    text-align: center;
    background: rgba(45, 27, 78, 0.6);
    border: 1px solid rgba(212, 175, 55, 0.3);
    border-radius: 12px;
    padding: 20px 10px;
    
    .stat-value {
      color: #d4af37;
      font-size: 28px;
      font-weight: 600;
      margin-bottom: 5px;
    }
    
    .stat-label {
      color: #b8a890;
      font-size: 14px;
    }
  }
}

.menu-section {
  padding: 0 20px;
  margin-bottom: 20px;
  
  :deep(.van-cell-group) {
    background: transparent;
  }
  
  :deep(.van-cell) {
    background: rgba(45, 27, 78, 0.6);
    border: 1px solid rgba(212, 175, 55, 0.3);
    border-radius: 12px;
    margin-bottom: 10px;
    color: #f0e6d2;
    
    .van-cell__title {
      color: #f0e6d2;
    }
    
    .van-icon {
      color: #d4af37;
    }
  }
}

.about-section {
  padding: 20px;
  
  h3 {
    color: #d4af37;
    font-size: 18px;
    margin-bottom: 15px;
  }
  
  p {
    color: #b8a890;
    line-height: 1.8;
    margin-bottom: 10px;
  }
}
</style>
