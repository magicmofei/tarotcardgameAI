<template>
  <div class="payment-page">
    <div class="page-header">
      <van-icon name="arrow-left" @click="goBack" class="back-icon" />
      <h1>购买占卜次数</h1>
      <p>解锁更多占卜体验</p>
    </div>

    <div class="current-status">
      <div class="status-card">
        <div class="status-icon">💎</div>
        <div class="status-info">
          <p>当前剩余次数</p>
          <h2>{{ userStore.userInfo.remainingTimes }}</h2>
        </div>
      </div>
    </div>

    <div class="packages-section">
      <h3>选择套餐</h3>
      <div class="packages">
        <div
          v-for="pkg in packages"
          :key="pkg.id"
          class="package-card"
          :class="{ selected: selectedPackage === pkg.id, recommended: pkg.recommended }"
          @click="selectPackage(pkg.id)"
        >
          <div v-if="pkg.recommended" class="recommended-badge">推荐</div>
          <div class="package-icon">{{ pkg.icon }}</div>
          <h3>{{ pkg.name }}</h3>
          <div class="package-times">{{ pkg.times }}次</div>
          <div class="package-price">
            <span class="price">¥{{ pkg.price }}</span>
            <span v-if="pkg.originalPrice" class="original-price">¥{{ pkg.originalPrice }}</span>
          </div>
          <div class="package-desc">{{ pkg.desc }}</div>
        </div>
      </div>
    </div>

    <div class="vip-section">
      <h3>VIP会员</h3>
      <div class="vip-cards">
        <div
          v-for="vip in vipPlans"
          :key="vip.id"
          class="vip-card"
          :class="{ selected: selectedPackage === vip.id }"
          @click="selectPackage(vip.id)"
        >
          <div class="vip-badge">{{ vip.badge }}</div>
          <h3>{{ vip.name }}</h3>
          <div class="vip-price">¥{{ vip.price }}/{{ vip.period }}</div>
          <ul class="vip-benefits">
            <li v-for="benefit in vip.benefits" :key="benefit">✓ {{ benefit }}</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="payment-footer">
      <van-button
        type="primary"
        size="large"
        :disabled="!selectedPackage"
        @click="handlePayment"
        class="pay-btn"
      >
        立即购买
      </van-button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../store/user'
import { Icon as VanIcon, Button as VanButton, Toast } from 'vant'

const router = useRouter()
const userStore = useUserStore()
const selectedPackage = ref(null)

const packages = [
  {
    id: 'basic',
    icon: '🌟',
    name: '基础套餐',
    times: 10,
    price: 9.9,
    originalPrice: null,
    desc: '适合初次体验'
  },
  {
    id: 'standard',
    icon: '✨',
    name: '标准套餐',
    times: 30,
    price: 24.9,
    originalPrice: 29.7,
    desc: '最受欢迎',
    recommended: true
  },
  {
    id: 'premium',
    icon: '💫',
    name: '高级套餐',
    times: 100,
    price: 69.9,
    originalPrice: 99,
    desc: '超值优惠'
  }
]

const vipPlans = [
  {
    id: 'vip-month',
    badge: 'VIP',
    name: '月度会员',
    price: 29.9,
    period: '月',
    benefits: [
      '无限次占卜',
      'AI深度解读',
      '专属牌阵',
      '历史记录保存',
      '优先客服'
    ]
  },
  {
    id: 'vip-year',
    badge: 'SVIP',
    name: '年度会员',
    price: 299,
    period: '年',
    benefits: [
      '所有月度权益',
      '赠送100次分享',
      '专属占卜师咨询',
      '定制牌阵',
      '生日特别占卜'
    ]
  }
]

const selectPackage = (id) => {
  selectedPackage.value = id
}

const handlePayment = () => {
  if (!selectedPackage.value) return
  
  // 模拟支付流程
  Toast.loading({ message: '正在跳转支付...', forbidClick: true, duration: 0 })
  
  setTimeout(() => {
    Toast.clear()
    Toast.success('支付成功！')
    
    // 更新用户次数（实际应该从服务器获取）
    const pkg = packages.find(p => p.id === selectedPackage.value)
    if (pkg) {
      userStore.addDivinationTimes(pkg.times)
    } else {
      // VIP会员
      userStore.updateUserInfo({ vipLevel: 1 })
    }
    
    setTimeout(() => {
      router.back()
    }, 1000)
  }, 2000)
}

const goBack = () => {
  router.back()
}
</script>

<style lang="scss" scoped>
.payment-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #0d051e 0%, #1a0b2e 50%, #2d1b4e 100%);
  padding: 20px;
  padding-bottom: 100px;
}

.page-header {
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
  
  h1 {
    color: #d4af37;
    font-size: 24px;
    margin-bottom: 8px;
  }
  
  p {
    color: #b8a890;
    font-size: 14px;
  }
}

.current-status {
  margin-bottom: 30px;
  
  .status-card {
    background: linear-gradient(135deg, rgba(212, 175, 55, 0.2), rgba(255, 215, 0, 0.1));
    border: 2px solid #d4af37;
    border-radius: 16px;
    padding: 20px;
    display: flex;
    align-items: center;
    gap: 20px;
    
    .status-icon {
      font-size: 48px;
    }
    
    .status-info {
      p {
        color: #b8a890;
        font-size: 14px;
        margin-bottom: 5px;
      }
      
      h2 {
        color: #d4af37;
        font-size: 32px;
        font-weight: 600;
      }
    }
  }
}

.packages-section,
.vip-section {
  margin-bottom: 30px;
  
  h3 {
    color: #d4af37;
    font-size: 18px;
    margin-bottom: 15px;
  }
}

.packages {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 15px;
}

.package-card {
  background: rgba(45, 27, 78, 0.6);
  border: 2px solid rgba(212, 175, 55, 0.3);
  border-radius: 16px;
  padding: 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  
  &.recommended {
    border-color: #d4af37;
  }
  
  &.selected {
    background: rgba(212, 175, 55, 0.2);
    border-color: #d4af37;
    transform: scale(1.05);
  }
  
  .recommended-badge {
    position: absolute;
    top: -10px;
    right: 10px;
    background: linear-gradient(135deg, #d4af37 0%, #ffd700 100%);
    color: #1a0b2e;
    padding: 4px 12px;
    border-radius: 12px;
    font-size: 12px;
    font-weight: 600;
  }
  
  .package-icon {
    font-size: 40px;
    margin-bottom: 10px;
  }
  
  h3 {
    color: #d4af37;
    font-size: 16px;
    margin-bottom: 8px;
  }
  
  .package-times {
    color: #f0e6d2;
    font-size: 24px;
    font-weight: 600;
    margin-bottom: 8px;
  }
  
  .package-price {
    margin-bottom: 8px;
    
    .price {
      color: #d4af37;
      font-size: 20px;
      font-weight: 600;
    }
    
    .original-price {
      color: #b8a890;
      font-size: 14px;
      text-decoration: line-through;
      margin-left: 5px;
    }
  }
  
  .package-desc {
    color: #b8a890;
    font-size: 12px;
  }
}

.vip-cards {
  display: grid;
  gap: 15px;
}

.vip-card {
  background: linear-gradient(135deg, rgba(45, 27, 78, 0.8), rgba(22, 33, 62, 0.8));
  border: 2px solid rgba(212, 175, 55, 0.5);
  border-radius: 16px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &.selected {
    border-color: #d4af37;
    background: linear-gradient(135deg, rgba(212, 175, 55, 0.2), rgba(255, 215, 0, 0.1));
  }
  
  .vip-badge {
    display: inline-block;
    background: linear-gradient(135deg, #d4af37 0%, #ffd700 100%);
    color: #1a0b2e;
    padding: 4px 12px;
    border-radius: 12px;
    font-size: 12px;
    font-weight: 600;
    margin-bottom: 10px;
  }
  
  h3 {
    color: #d4af37;
    font-size: 20px;
    margin-bottom: 10px;
  }
  
  .vip-price {
    color: #f0e6d2;
    font-size: 24px;
    font-weight: 600;
    margin-bottom: 15px;
  }
  
  .vip-benefits {
    list-style: none;
    padding: 0;
    
    li {
      color: #b8a890;
      font-size: 14px;
      margin-bottom: 8px;
      padding-left: 20px;
      position: relative;
      
      &::before {
        content: '✓';
        position: absolute;
        left: 0;
        color: #d4af37;
      }
    }
  }
}

.payment-footer {
  position: fixed;
  bottom: 50px;
  left: 0;
  right: 0;
  padding: 15px 20px;
  background: rgba(26, 11, 46, 0.95);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(212, 175, 55, 0.2);
  
  .pay-btn {
    width: 100%;
    background: linear-gradient(135deg, #d4af37 0%, #b8a890 100%);
    border: none;
    color: #1a0b2e;
    font-weight: 600;
    font-size: 16px;
  }
}
</style>
