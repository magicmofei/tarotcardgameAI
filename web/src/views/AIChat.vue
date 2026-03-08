<template>
  <div class="ai-chat-page">
    <div class="chat-header">
      <van-icon name="arrow-left" @click="goBack" class="back-icon" />
      <h1>AI塔罗占卜师</h1>
      <p>与AI对话，获取专属指引</p>
    </div>

    <div class="chat-container" ref="chatContainer">
      <div class="messages">
        <div v-for="(msg, index) in messages" :key="index" class="message" :class="msg.role">
          <div class="message-avatar">
            <span v-if="msg.role === 'assistant'">🔮</span>
            <span v-else>👤</span>
          </div>
          <div class="message-content">
            <div class="message-text">{{ msg.content }}</div>
            <div class="message-time">{{ formatTime(msg.timestamp) }}</div>
          </div>
        </div>
        
        <div v-if="isLoading" class="message assistant">
          <div class="message-avatar">🔮</div>
          <div class="message-content">
            <div class="typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="chat-input">
      <van-field
        v-model="inputText"
        placeholder="输入你的问题..."
        @keyup.enter="sendMessage"
      />
      <van-button type="primary" @click="sendMessage" :disabled="!inputText.trim() || isLoading">
        发送
      </van-button>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Icon as VanIcon, Button as VanButton, Field as VanField, Toast } from 'vant'
import { chatWithAI } from '../api/ai'

const router = useRouter()
const chatContainer = ref(null)
const inputText = ref('')
const isLoading = ref(false)
const messages = ref([
  {
    role: 'assistant',
    content: '你好！我是你的AI塔罗占卜师。你可以向我提问任何关于生活、工作、感情的问题，我会为你提供指引和建议。',
    timestamp: Date.now()
  }
])

const formatTime = (timestamp) => {
  const date = new Date(timestamp)
  return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`
}

const scrollToBottom = () => {
  nextTick(() => {
    if (chatContainer.value) {
      chatContainer.value.scrollTop = chatContainer.value.scrollHeight
    }
  })
}

const sendMessage = async () => {
  if (!inputText.value.trim() || isLoading.value) return
  
  const userMessage = {
    role: 'user',
    content: inputText.value,
    timestamp: Date.now()
  }
  
  messages.value.push(userMessage)
  const question = inputText.value
  inputText.value = ''
  scrollToBottom()
  
  isLoading.value = true
  
  try {
    const history = messages.value.slice(0, -1).map(msg => ({
      role: msg.role,
      content: msg.content
    }))
    
    const result = await chatWithAI(question, history)
    
    messages.value.push({
      role: 'assistant',
      content: result.content,
      timestamp: Date.now()
    })
    
    scrollToBottom()
  } catch (error) {
    Toast.fail('AI响应失败，请稍后重试')
    messages.value.push({
      role: 'assistant',
      content: '抱歉，我现在无法回答。请稍后再试。',
      timestamp: Date.now()
    })
  } finally {
    isLoading.value = false
  }
}

const goBack = () => {
  router.back()
}

onMounted(() => {
  scrollToBottom()
})
</script>

<style lang="scss" scoped>
.ai-chat-page {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, #0d051e 0%, #1a0b2e 50%, #2d1b4e 100%);
}

.chat-header {
  padding: 20px;
  text-align: center;
  border-bottom: 1px solid rgba(212, 175, 55, 0.2);
  position: relative;
  
  .back-icon {
    position: absolute;
    left: 20px;
    top: 20px;
    font-size: 24px;
    color: #d4af37;
    cursor: pointer;
  }
  
  h1 {
    color: #d4af37;
    font-size: 24px;
    margin-bottom: 5px;
  }
  
  p {
    color: #b8a890;
    font-size: 14px;
  }
}

.chat-container {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  padding-bottom: 80px;
}

.messages {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.message {
  display: flex;
  gap: 10px;
  
  &.user {
    flex-direction: row-reverse;
    
    .message-content {
      background: linear-gradient(135deg, #d4af37 0%, #b8a890 100%);
      color: #1a0b2e;
    }
  }
  
  &.assistant {
    .message-content {
      background: rgba(45, 27, 78, 0.8);
      color: #f0e6d2;
    }
  }
}

.message-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(212, 175, 55, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  flex-shrink: 0;
}

.message-content {
  max-width: 70%;
  padding: 12px 16px;
  border-radius: 12px;
  
  .message-text {
    line-height: 1.6;
    white-space: pre-wrap;
    word-break: break-word;
  }
  
  .message-time {
    font-size: 12px;
    opacity: 0.6;
    margin-top: 5px;
  }
}

.typing-indicator {
  display: flex;
  gap: 4px;
  padding: 8px 0;
  
  span {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #d4af37;
    animation: typing 1.4s infinite;
    
    &:nth-child(2) {
      animation-delay: 0.2s;
    }
    
    &:nth-child(3) {
      animation-delay: 0.4s;
    }
  }
}

.chat-input {
  position: fixed;
  bottom: 50px;
  left: 0;
  right: 0;
  padding: 15px 20px;
  background: rgba(26, 11, 46, 0.95);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(212, 175, 55, 0.2);
  display: flex;
  gap: 10px;
  
  :deep(.van-field) {
    flex: 1;
    background: rgba(45, 27, 78, 0.6);
    border: 1px solid rgba(212, 175, 55, 0.3);
    border-radius: 20px;
    color: #f0e6d2;
    
    .van-field__control {
      color: #f0e6d2;
    }
  }
  
  .van-button {
    background: linear-gradient(135deg, #d4af37 0%, #b8a890 100%);
    border: none;
    color: #1a0b2e;
    border-radius: 20px;
    padding: 0 20px;
  }
}

@keyframes typing {
  0%, 60%, 100% {
    transform: translateY(0);
    opacity: 0.7;
  }
  30% {
    transform: translateY(-10px);
    opacity: 1;
  }
}
</style>
