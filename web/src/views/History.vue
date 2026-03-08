<template>
  <div class="history-page">
    <div class="page-header">
      <h1>占卜历史</h1>
      <p>回顾你的塔罗之旅</p>
    </div>

    <div class="history-container">
      <div v-if="history.length === 0" class="empty-state">
        <div class="empty-icon">🔮</div>
        <p>还没有占卜记录</p>
        <van-button type="primary" @click="goToSpreads">开始占卜</van-button>
      </div>

      <div v-else class="history-list">
        <div
          v-for="record in history"
          :key="record.id"
          class="history-item"
          @click="viewDetail(record)"
        >
          <div class="item-header">
            <h3>{{ getSpreadName(record.spreadType) }}</h3>
            <span class="item-date">{{ formatDate(record.timestamp) }}</span>
          </div>
          <div class="item-cards">
            <div v-for="(card, index) in record.cards" :key="index" class="card-mini">
              <img :src="card.image" :alt="card.name" />
            </div>
          </div>
          <div class="item-preview" v-if="record.aiInterpretation">
            {{ record.aiInterpretation.substring(0, 100) }}...
          </div>
        </div>
      </div>
    </div>

    <!-- 详情弹窗 -->
    <van-popup v-model:show="showDetail" position="bottom" :style="{ height: '80%' }">
      <div class="detail-container" v-if="selectedRecord">
        <div class="detail-header">
          <h2>{{ getSpreadName(selectedRecord.spreadType) }}</h2>
          <van-icon name="cross" @click="showDetail = false" />
        </div>
        <div class="detail-content">
          <div class="detail-cards">
            <div v-for="(card, index) in selectedRecord.cards" :key="index" class="detail-card">
              <img :src="card.image" :alt="card.name" />
              <p>{{ card.name }}</p>
            </div>
          </div>
          <div class="detail-interpretation" v-if="selectedRecord.aiInterpretation">
            <h3>AI解读</h3>
            <p>{{ selectedRecord.aiInterpretation }}</p>
          </div>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useDivinationStore } from '../store/divination'
import { Button as VanButton, Popup as VanPopup, Icon as VanIcon } from 'vant'

const router = useRouter()
const divinationStore = useDivinationStore()

const history = computed(() => divinationStore.history)
const showDetail = ref(false)
const selectedRecord = ref(null)

const spreadNames = {
  cosmic: '宇宙回响',
  career: '职场外挂',
  love: '恋爱盲盒',
  emotion: '精神内耗',
  escape: '逃离计划',
  style: '穿搭玄学',
  persona: '剧本杀',
  timeline: '时间胶囊'
}

const getSpreadName = (type) => {
  return spreadNames[type] || '塔罗占卜'
}

const formatDate = (timestamp) => {
  const date = new Date(timestamp)
  const now = new Date()
  const diff = now - date
  
  if (diff < 60000) return '刚刚'
  if (diff < 3600000) return `${Math.floor(diff / 60000)}分钟前`
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前`
  
  return `${date.getMonth() + 1}月${date.getDate()}日`
}

const viewDetail = (record) => {
  selectedRecord.value = record
  showDetail.value = true
}

const goToSpreads = () => {
  router.push('/spreads')
}
</script>

<style lang="scss" scoped>
.history-page {
  min-height: 100vh;
  padding: 20px;
  background: linear-gradient(135deg, #0d051e 0%, #1a0b2e 50%, #2d1b4e 100%);
}

.page-header {
  text-align: center;
  margin-bottom: 30px;
  
  h1 {
    color: #d4af37;
    font-size: 2rem;
    margin-bottom: 10px;
  }
  
  p {
    color: #b8a890;
  }
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  
  .empty-icon {
    font-size: 4rem;
    margin-bottom: 20px;
    opacity: 0.5;
  }
  
  p {
    color: #b8a890;
    margin-bottom: 20px;
  }
  
  .van-button {
    background: linear-gradient(135deg, #d4af37 0%, #b8a890 100%);
    border: none;
    color: #1a0b2e;
  }
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.history-item {
  background: rgba(45, 27, 78, 0.6);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: 12px;
  padding: 15px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:active {
    transform: translateY(-2px);
    border-color: #d4af37;
  }
  
  .item-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
    
    h3 {
      color: #d4af37;
      font-size: 1.1rem;
    }
    
    .item-date {
      color: #b8a890;
      font-size: 0.85rem;
    }
  }
  
  .item-cards {
    display: flex;
    gap: 8px;
    margin-bottom: 10px;
    
    .card-mini {
      width: 50px;
      height: 75px;
      border-radius: 4px;
      overflow: hidden;
      
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
  }
  
  .item-preview {
    color: #b8a890;
    font-size: 0.9rem;
    line-height: 1.5;
  }
}

.detail-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, #0d051e 0%, #1a0b2e 50%, #2d1b4e 100%);
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid rgba(212, 175, 55, 0.2);
  
  h2 {
    color: #d4af37;
    font-size: 1.5rem;
  }
  
  .van-icon {
    color: #d4af37;
    font-size: 24px;
    cursor: pointer;
  }
}

.detail-content {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}

.detail-cards {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
  overflow-x: auto;
  
  .detail-card {
    flex-shrink: 0;
    text-align: center;
    
    img {
      width: 100px;
      height: 150px;
      border-radius: 8px;
      object-fit: cover;
      margin-bottom: 8px;
    }
    
    p {
      color: #d4af37;
      font-size: 0.9rem;
    }
  }
}

.detail-interpretation {
  background: rgba(45, 27, 78, 0.6);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: 12px;
  padding: 20px;
  
  h3 {
    color: #d4af37;
    font-size: 1.2rem;
    margin-bottom: 15px;
  }
  
  p {
    color: #b8a890;
    line-height: 1.8;
  }
}
</style>
