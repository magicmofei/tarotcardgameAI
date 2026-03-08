<template>
  <div class="divination-page">
    <!-- 阶段1: 抽牌阶段 -->
    <div v-if="stage === 'drawing'" class="drawing-stage">
      <div class="header">
        <van-icon name="arrow-left" @click="goBack" class="back-icon" />
        <h1 class="title">{{ spreadInfo.name }}</h1>
        <p class="subtitle">{{ spreadInfo.subtitle }}</p>
      </div>

      <!-- 牌阵区域 -->
      <div class="spread-area">
        <div class="spread-slots">
          <div
            v-for="(position, index) in spreadInfo.positions"
            :key="index"
            class="slot"
            :class="{ filled: drawnCards[index] }"
          >
            <div v-if="!drawnCards[index]" class="slot-placeholder">
              <span class="slot-number">{{ index + 1 }}</span>
              <span class="slot-label">{{ position }}</span>
            </div>
            <div v-else class="slot-card card-back">
              <div class="card-shine"></div>
            </div>
          </div>
        </div>
        <div class="progress-text">
          已抽取 {{ drawnCards.filter(c => c).length }} / {{ spreadInfo.cards }} 张牌
        </div>
      </div>

      <!-- 牌堆 -->
      <div class="deck-area">
        <p class="instruction">静心冥想你的问题，点击牌堆抽取塔罗牌</p>
        <div class="deck" @click="drawCard" :class="{ disabled: isDrawing || isComplete }">
          <div v-for="i in Math.min(5, 22 - drawnCards.filter(c => c).length)" :key="i" 
               class="deck-card" 
               :style="{ transform: `translateY(${-i * 2}px) translateX(${-i * 2}px)` }">
          </div>
        </div>
      </div>
    </div>

    <!-- 阶段2: 翻牌阶段 -->
    <div v-if="stage === 'revealing'" class="revealing-stage">
      <div class="header">
        <h1 class="title">{{ spreadInfo.name }}</h1>
        <p class="subtitle">点击卡牌查看结果</p>
      </div>

      <div class="reveal-area">
        <div class="reveal-cards">
          <div
            v-for="(card, index) in drawnCards"
            :key="index"
            class="reveal-card-wrapper"
            @click="revealCard(index)"
          >
            <div class="position-label">{{ spreadInfo.positions[index] }}</div>
            <div 
              class="reveal-card" 
              :class="{ 
                flipped: revealedCards[index],
                'can-flip': !revealedCards[index] && canReveal(index)
              }"
            >
              <div class="card-inner">
                <div class="card-back">
                  <div class="card-pattern"></div>
                </div>
                <div class="card-front">
                  <img :src="card.image" :alt="card.name" />
                  <div class="card-name">{{ card.name }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 阶段3: 解读阶段 -->
    <div v-if="stage === 'interpretation'" class="interpretation-stage">
      <div class="header">
        <h1 class="title">占卜结果</h1>
        <p class="subtitle">{{ spreadInfo.name }}</p>
      </div>

      <div class="result-content">
        <!-- 卡牌展示 -->
        <div class="cards-display">
          <div
            v-for="(card, index) in drawnCards"
            :key="index"
            class="result-card"
          >
            <div class="card-image">
              <img :src="card.image" :alt="card.name" />
            </div>
            <div class="card-info">
              <div class="card-position">{{ spreadInfo.positions[index] }}</div>
              <h3 class="card-name">{{ card.name }}</h3>
              <div class="card-keywords">
                <span v-for="keyword in card.keywords" :key="keyword" class="keyword">
                  {{ keyword }}
                </span>
              </div>
              <p class="card-meaning">{{ card.upright.general }}</p>
            </div>
          </div>
        </div>

        <!-- AI解读按钮 -->
        <div class="ai-section">
          <van-button 
            v-if="!showAIInterpretation"
            type="primary" 
            size="large" 
            @click="getAIInterpretation"
            :loading="aiLoading"
            class="ai-btn"
          >
            <van-icon name="chat-o" />
            AI深度解读
          </van-button>

          <div v-if="showAIInterpretation" class="ai-result">
            <div class="ai-header">
              <van-icon name="chat-o" />
              <span>AI深度解读</span>
            </div>
            <div class="ai-content">
              <div class="ai-section" v-if="aiInterpretation.energy">
                <h4>整体能量</h4>
                <p>{{ aiInterpretation.energy }}</p>
              </div>
              <div class="ai-section" v-if="aiInterpretation.analysis">
                <h4>牌面解析</h4>
                <p>{{ aiInterpretation.analysis }}</p>
              </div>
              <div class="ai-section" v-if="aiInterpretation.insight">
                <h4>深层洞察</h4>
                <p>{{ aiInterpretation.insight }}</p>
              </div>
              <div class="ai-section" v-if="aiInterpretation.advice">
                <h4>行动建议</h4>
                <p>{{ aiInterpretation.advice }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- 操作按钮 -->
        <div class="actions">
          <van-button type="default" size="large" @click="goHome" class="action-btn">
            返回首页
          </van-button>
          <van-button type="primary" size="large" @click="shareResult" class="action-btn">
            分享结果
          </van-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Icon as VanIcon, Button as VanButton, Toast } from 'vant'
import { getDeepInterpretation } from '../api/ai'
import { useDivinationStore } from '../store/divination'

const route = useRoute()
const router = useRouter()
const divinationStore = useDivinationStore()

const spreadType = route.params.spreadType

// 塔罗牌数据（简化版，实际应该从shared导入）
const TAROT_CARDS = [
  { id: 0, name: "愚者", image: "/pic/TarotCard/Major-Arcana/00_Fool.webp", keywords: ["新开始", "冒险", "自由"], upright: { general: "愚者代表新的开始和无限的可能性。" } },
  { id: 1, name: "魔术师", image: "/pic/TarotCard/Major-Arcana/01_Magician.webp", keywords: ["创造力", "技能", "意志力"], upright: { general: "魔术师象征着创造力和实现目标的能力。" } },
  { id: 2, name: "女祭司", image: "/pic/TarotCard/Major-Arcana/02_High_Priestess.webp", keywords: ["直觉", "神秘", "智慧"], upright: { general: "女祭司代表内在智慧和直觉。" } },
  { id: 3, name: "皇后", image: "/pic/TarotCard/Major-Arcana/03_Empress.webp", keywords: ["丰饶", "养育", "创造"], upright: { general: "皇后象征着丰盛、创造力和养育。" } },
  { id: 4, name: "皇帝", image: "/pic/TarotCard/Major-Arcana/04_Emperor.webp", keywords: ["权威", "结构", "稳定"], upright: { general: "皇帝代表权威、结构和稳定。" } },
  { id: 5, name: "教皇", image: "/pic/TarotCard/Major-Arcana/05_Hierophant.webp", keywords: ["传统", "教育", "信仰"], upright: { general: "教皇代表传统、教育和精神指导。" } },
  { id: 6, name: "恋人", image: "/pic/TarotCard/Major-Arcana/06_Lovers.webp", keywords: ["爱情", "选择", "和谐"], upright: { general: "恋人代表爱情、和谐和重要的选择。" } },
  { id: 7, name: "战车", image: "/pic/TarotCard/Major-Arcana/07_Chariot.webp", keywords: ["意志力", "决心", "胜利"], upright: { general: "战车象征意志力、决心和胜利。" } },
  { id: 8, name: "力量", image: "/pic/TarotCard/Major-Arcana/08_Strength.webp", keywords: ["勇气", "耐心", "内在力量"], upright: { general: "力量代表内在的勇气、耐心和同情心。" } },
  { id: 9, name: "隐士", image: "/pic/TarotCard/Major-Arcana/09_Hermit.webp", keywords: ["内省", "独处", "智慧"], upright: { general: "隐士代表内省、独处和寻求内在智慧。" } },
  { id: 10, name: "命运之轮", image: "/pic/TarotCard/Major-Arcana/10_Wheel_of_Fortune.webp", keywords: ["变化", "命运", "周期"], upright: { general: "命运之轮象征变化、周期和命运的转折。" } },
  { id: 11, name: "正义", image: "/pic/TarotCard/Major-Arcana/11_Justice.webp", keywords: ["公平", "真相", "因果"], upright: { general: "正义代表公平、真相和因果报应。" } },
  { id: 12, name: "倒吊人", image: "/pic/TarotCard/Major-Arcana/12_Hanged_Man.webp", keywords: ["牺牲", "新视角", "等待"], upright: { general: "倒吊人代表牺牲、新视角和暂停。" } },
  { id: 13, name: "死神", image: "/pic/TarotCard/Major-Arcana/13_Death.webp", keywords: ["转变", "结束", "新生"], upright: { general: "死神象征转变和新的开始。" } },
  { id: 14, name: "节制", image: "/pic/TarotCard/Major-Arcana/14_Temperance.webp", keywords: ["平衡", "和谐", "耐心"], upright: { general: "节制代表平衡、和谐和中庸之道。" } },
  { id: 15, name: "恶魔", image: "/pic/TarotCard/Major-Arcana/15_Devil.webp", keywords: ["束缚", "诱惑", "物质"], upright: { general: "恶魔代表束缚、诱惑和物质执着。" } },
  { id: 16, name: "塔", image: "/pic/TarotCard/Major-Arcana/16_Tower.webp", keywords: ["突变", "破坏", "启示"], upright: { general: "塔象征突然的变化和破坏。" } },
  { id: 17, name: "星星", image: "/pic/TarotCard/Major-Arcana/17_Star.webp", keywords: ["希望", "灵感", "宁静"], upright: { general: "星星代表希望、灵感和精神更新。" } },
  { id: 18, name: "月亮", image: "/pic/TarotCard/Major-Arcana/18_Moon.webp", keywords: ["幻觉", "直觉", "潜意识"], upright: { general: "月亮代表幻觉、直觉和潜意识。" } },
  { id: 19, name: "太阳", image: "/pic/TarotCard/Major-Arcana/19_Sun.webp", keywords: ["成功", "喜悦", "活力"], upright: { general: "太阳象征成功、喜悦和积极的能量。" } },
  { id: 20, name: "审判", image: "/pic/TarotCard/Major-Arcana/20_Judgement.webp", keywords: ["觉醒", "更新", "决定"], upright: { general: "审判代表觉醒、更新和重要的决定。" } },
  { id: 21, name: "世界", image: "/pic/TarotCard/Major-Arcana/21_World.webp", keywords: ["完成", "成就", "整合"], upright: { general: "世界象征完成、成就和圆满。" } }
]

const spreadConfigs = {
  cosmic: { name: '宇宙回响', subtitle: '今日能量', cards: 1, positions: ['今日主旋律'] },
  career: { name: '职场外挂', subtitle: '副本攻略', cards: 3, positions: ['当前装备', '关卡障碍', '通关掉落'] },
  love: { name: '恋爱盲盒', subtitle: '缘分雷达', cards: 3, positions: ['我', 'Ta', '连接点'] },
  emotion: { name: '精神内耗', subtitle: '情绪止痛', cards: 2, positions: ['暗面', '明面'] },
  escape: { name: '逃离计划', subtitle: '灵感方向', cards: 4, positions: ['Plan A', 'Plan B', 'Plan C', '灵魂归处'] },
  style: { name: '穿搭玄学', subtitle: 'OOTD指南', cards: 2, positions: ['里', '外'] },
  persona: { name: '剧本杀', subtitle: '人格侧写', cards: 3, positions: ['底色', '真相', '高我'] },
  timeline: { name: '时间胶囊', subtitle: '季度复盘', cards: 3, positions: ['过去', '现在', '未来'] }
}

const spreadInfo = computed(() => spreadConfigs[spreadType] || spreadConfigs.cosmic)

// 状态管理
const stage = ref('drawing') // drawing, revealing, interpretation
const deck = ref([...TAROT_CARDS].sort(() => Math.random() - 0.5))
const drawnCards = ref(Array(spreadInfo.value.cards).fill(null))
const revealedCards = ref(Array(spreadInfo.value.cards).fill(false))
const isDrawing = ref(false)
const isComplete = computed(() => drawnCards.value.every(c => c !== null))
const aiLoading = ref(false)
const showAIInterpretation = ref(false)
const aiInterpretation = ref({
  energy: '',
  analysis: '',
  insight: '',
  advice: ''
})

// 抽牌
const drawCard = () => {
  if (isDrawing.value || isComplete.value) return
  
  isDrawing.value = true
  const nextIndex = drawnCards.value.findIndex(c => c === null)
  
  setTimeout(() => {
    const card = deck.value.pop()
    drawnCards.value[nextIndex] = card
    isDrawing.value = false
    
    // 所有牌抽完后，延迟进入翻牌阶段
    if (isComplete.value) {
      setTimeout(() => {
        stage.value = 'revealing'
      }, 800)
    }
  }, 300)
}

// 翻牌
const canReveal = (index) => {
  // 可以按顺序翻牌，或者全部可翻
  return index === 0 || revealedCards.value[index - 1]
}

const revealCard = (index) => {
  if (revealedCards.value[index] || !canReveal(index)) return
  
  revealedCards.value[index] = true
  
  // 所有牌翻完后进入解读阶段
  if (revealedCards.value.every(r => r)) {
    setTimeout(() => {
      stage.value = 'interpretation'
    }, 1000)
  }
}

// AI解读
const getAIInterpretation = async () => {
  aiLoading.value = true
  
  try {
    const result = await getDeepInterpretation(
      drawnCards.value,
      spreadType,
      spreadInfo.value.name
    )
    
    aiInterpretation.value = result.interpretation
    showAIInterpretation.value = true
    
    // 保存到历史记录
    divinationStore.history.unshift({
      id: Date.now(),
      spreadType: spreadType,
      spreadName: spreadInfo.value.name,
      cards: drawnCards.value,
      aiInterpretation: `${result.interpretation.energy}\n\n${result.interpretation.analysis}\n\n${result.interpretation.insight}\n\n${result.interpretation.advice}`,
      timestamp: new Date().toISOString()
    })
    
    // 保存到本地存储
    localStorage.setItem('divinationHistory', JSON.stringify(divinationStore.history))
    
    if (!result.success) {
      Toast('使用备用解读（API未配置）')
    }
  } catch (error) {
    Toast.fail('AI解读失败，请稍后重试')
  } finally {
    aiLoading.value = false
  }
}

const shareResult = () => {
  Toast('分享功能开发中...')
}

const goHome = () => {
  router.push('/')
}

const goBack = () => {
  router.back()
}
</script>

<style lang="scss" scoped>
.divination-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #0d051e 0%, #1a0b2e 50%, #2d1b4e 100%);
  padding: 20px;
  padding-bottom: 80px;
}

.header {
  text-align: center;
  margin-bottom: 30px;
  position: relative;
  
  .back-icon {
    position: absolute;
    left: 0;
    top: 0;
    font-size: 24px;
    color: #d4af37;
    cursor: pointer;
  }
  
  .title {
    font-size: 28px;
    color: #d4af37;
    margin-bottom: 8px;
    font-weight: 600;
  }
  
  .subtitle {
    font-size: 14px;
    color: #b8a890;
  }
}

// ===== 抽牌阶段 =====
.drawing-stage {
  .spread-area {
    margin-bottom: 40px;
    
    .spread-slots {
      display: flex;
      justify-content: center;
      gap: 15px;
      flex-wrap: wrap;
      margin-bottom: 15px;
    }
    
    .slot {
      width: 80px;
      height: 120px;
      border: 2px dashed rgba(212, 175, 55, 0.4);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
      
      &.filled {
        border-style: solid;
        border-color: #d4af37;
      }
    }
    
    .slot-placeholder {
      text-align: center;
      color: #b8a890;
      font-size: 12px;
      
      .slot-number {
        display: block;
        font-size: 24px;
        margin-bottom: 5px;
      }
      
      .slot-label {
        display: block;
        font-size: 10px;
      }
    }
    
    .slot-card {
      width: 100%;
      height: 100%;
      background: url('/pic/card-back.svg') center/cover;
      border-radius: 6px;
      position: relative;
      overflow: hidden;
      animation: cardSlideIn 0.5s ease;
      
      .card-shine {
        position: absolute;
        top: -50%;
        left: -50%;
        width: 200%;
        height: 200%;
        background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
        animation: shine 2s infinite;
      }
    }
    
    .progress-text {
      text-align: center;
      color: #d4af37;
      font-size: 16px;
    }
  }
  
  .deck-area {
    text-align: center;
    
    .instruction {
      color: #b8a890;
      margin-bottom: 30px;
      font-size: 15px;
    }
    
    .deck {
      width: 120px;
      height: 180px;
      margin: 0 auto;
      position: relative;
      cursor: pointer;
      transition: transform 0.3s ease;
      
      &:hover:not(.disabled) {
        transform: scale(1.05);
      }
      
      &.disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    }
    
    .deck-card {
      position: absolute;
      width: 100%;
      height: 100%;
      background: url('/pic/card-back.svg') center/cover;
      border: 2px solid #d4af37;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    }
  }
}

// ===== 翻牌阶段 =====
.revealing-stage {
  .reveal-area {
    max-width: 800px;
    margin: 0 auto;
  }
  
  .reveal-cards {
    display: flex;
    justify-content: center;
    gap: 20px;
    flex-wrap: wrap;
  }
  
  .reveal-card-wrapper {
    text-align: center;
  }
  
  .position-label {
    color: #d4af37;
    font-size: 14px;
    margin-bottom: 10px;
  }
  
  .reveal-card {
    width: 140px;
    height: 210px;
    perspective: 1000px;
    cursor: pointer;
    
    &.can-flip:hover .card-inner {
      transform: rotateY(10deg);
    }
    
    &.flipped .card-inner {
      transform: rotateY(180deg);
    }
  }
  
  .card-inner {
    width: 100%;
    height: 100%;
    position: relative;
    transition: transform 0.6s;
    transform-style: preserve-3d;
  }
  
  .card-back,
  .card-front {
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
    border-radius: 8px;
    overflow: hidden;
  }
  
  .card-back {
    background: linear-gradient(135deg, #2d1b4e 0%, #1a0b2e 100%);
    border: 2px solid #d4af37;
    
    .card-pattern {
      width: 100%;
      height: 100%;
      background-color: #1a0b2e;
      background-image: 
        radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.15) 0%, transparent 50%),
        repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(212, 175, 55, 0.1) 10px, rgba(212, 175, 55, 0.1) 20px),
        repeating-linear-gradient(-45deg, transparent, transparent 10px, rgba(212, 175, 55, 0.1) 10px, rgba(212, 175, 55, 0.1) 20px);
      position: relative;
      
      &::before {
        content: '🔮';
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 40px;
        opacity: 0.3;
      }
    }
  }
  
  .card-front {
    background: #1a0b2e;
    border: 2px solid #d4af37;
    transform: rotateY(180deg);
    
    img {
      width: 100%;
      height: 85%;
      object-fit: cover;
    }
    
    .card-name {
      height: 15%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #d4af37;
      font-size: 14px;
      font-weight: 600;
    }
  }
}

// ===== 解读阶段 =====
.interpretation-stage {
  .result-content {
    max-width: 900px;
    margin: 0 auto;
  }
  
  .cards-display {
    display: grid;
    gap: 20px;
    margin-bottom: 30px;
  }
  
  .result-card {
    background: rgba(45, 27, 78, 0.6);
    border: 1px solid rgba(212, 175, 55, 0.3);
    border-radius: 12px;
    padding: 20px;
    display: flex;
    gap: 20px;
    
    .card-image {
      flex-shrink: 0;
      width: 100px;
      
      img {
        width: 100%;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
      }
    }
    
    .card-info {
      flex: 1;
      
      .card-position {
        font-size: 12px;
        color: #b8a890;
        margin-bottom: 5px;
      }
      
      .card-name {
        font-size: 20px;
        color: #d4af37;
        margin-bottom: 10px;
      }
      
      .card-keywords {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        margin-bottom: 10px;
        
        .keyword {
          background: rgba(212, 175, 55, 0.2);
          color: #d4af37;
          padding: 4px 10px;
          border-radius: 12px;
          font-size: 12px;
        }
      }
      
      .card-meaning {
        font-size: 14px;
        color: #b8a890;
        line-height: 1.6;
      }
    }
  }
  
  .ai-section {
    margin-bottom: 30px;
    
    .ai-btn {
      width: 100%;
      background: linear-gradient(135deg, #d4af37 0%, #b8a890 100%);
      border: none;
      color: #1a0b2e;
      font-weight: 600;
      
      .van-icon {
        margin-right: 8px;
      }
    }
    
    .ai-result {
      background: rgba(45, 27, 78, 0.6);
      border: 1px solid rgba(212, 175, 55, 0.3);
      border-radius: 12px;
      padding: 20px;
      animation: fadeIn 0.5s ease;
      
      .ai-header {
        display: flex;
        align-items: center;
        gap: 8px;
        color: #d4af37;
        font-size: 18px;
        font-weight: 600;
        margin-bottom: 15px;
      }
      
      .ai-content {
        color: #b8a890;
        line-height: 1.8;
        font-size: 15px;
        
        .ai-section {
          margin-bottom: 20px;
          
          &:last-child {
            margin-bottom: 0;
          }
          
          h4 {
            color: #d4af37;
            font-size: 16px;
            margin-bottom: 10px;
            font-weight: 600;
          }
          
          p {
            color: #b8a890;
            line-height: 1.8;
          }
        }
      }
    }
  }
  
  .actions {
    display: flex;
    gap: 12px;
    
    .action-btn {
      flex: 1;
      
      &[type="primary"] {
        background: linear-gradient(135deg, #d4af37 0%, #b8a890 100%);
        border: none;
        color: #1a0b2e;
      }
      
      &[type="default"] {
        background: transparent;
        border: 1px solid #d4af37;
        color: #d4af37;
      }
    }
  }
}

// 动画
@keyframes cardSlideIn {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes shine {
  0% {
    transform: translateX(-100%) translateY(-100%) rotate(45deg);
  }
  100% {
    transform: translateX(100%) translateY(100%) rotate(45deg);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 640px) {
  .result-card {
    flex-direction: column;
    
    .card-image {
      width: 120px;
      margin: 0 auto;
    }
  }
  
  .reveal-cards {
    gap: 15px;
  }
  
  .reveal-card {
    width: 100px;
    height: 150px;
  }
}
</style>
