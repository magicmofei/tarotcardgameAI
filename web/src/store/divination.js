import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useDivinationStore = defineStore('divination', () => {
  // 当前占卜状态
  const currentSpread = ref(null)
  const selectedCards = ref([])
  const divinationResult = ref(null)
  const aiInterpretation = ref('')

  // 占卜历史
  const history = ref([])

  // 方法
  const startDivination = (spreadType) => {
    currentSpread.value = spreadType
    selectedCards.value = []
    divinationResult.value = null
    aiInterpretation.value = ''
  }

  const selectCard = (card) => {
    selectedCards.value.push(card)
  }

  const setResult = (result) => {
    divinationResult.value = result
  }

  const setAIInterpretation = (interpretation) => {
    aiInterpretation.value = interpretation
  }

  const saveToHistory = () => {
    const record = {
      id: Date.now(),
      spreadType: currentSpread.value,
      cards: [...selectedCards.value],
      result: divinationResult.value,
      aiInterpretation: aiInterpretation.value,
      timestamp: new Date().toISOString()
    }
    history.value.unshift(record)
    
    // 只保留最近50条记录
    if (history.value.length > 50) {
      history.value = history.value.slice(0, 50)
    }
    
    // 保存到本地存储
    localStorage.setItem('divinationHistory', JSON.stringify(history.value))
  }

  const loadHistory = () => {
    const saved = localStorage.getItem('divinationHistory')
    if (saved) {
      try {
        history.value = JSON.parse(saved)
      } catch (e) {
        console.error('Failed to load history:', e)
      }
    }
  }

  const clearHistory = () => {
    history.value = []
    localStorage.removeItem('divinationHistory')
  }

  const reset = () => {
    currentSpread.value = null
    selectedCards.value = []
    divinationResult.value = null
    aiInterpretation.value = ''
  }

  // 初始化
  loadHistory()

  return {
    currentSpread,
    selectedCards,
    divinationResult,
    aiInterpretation,
    history,
    startDivination,
    selectCard,
    setResult,
    setAIInterpretation,
    saveToHistory,
    loadHistory,
    clearHistory,
    reset
  }
})
