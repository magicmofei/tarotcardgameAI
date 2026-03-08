<template>
  <div class="share-page">
    <div class="page-header">
      <van-icon name="arrow-left" @click="goBack" class="back-icon" />
      <h1>分享有礼</h1>
      <p>邀请好友，共享占卜之旅</p>
    </div>

    <div class="invite-card">
      <div class="invite-icon">🎁</div>
      <h2>邀请好友得奖励</h2>
      <p>每邀请1位好友注册，你和好友各得5次占卜机会</p>
      
      <div class="invite-code">
        <div class="code-label">我的邀请码</div>
        <div class="code-value">{{ inviteCode }}</div>
        <van-button type="primary" size="small" @click="copyCode">复制邀请码</van-button>
      </div>
    </div>

    <div class="share-methods">
      <h3>分享方式</h3>
      <div class="methods-grid">
        <div class="method-item" @click="shareToWechat">
          <div class="method-icon">💬</div>
          <p>微信好友</p>
        </div>
        <div class="method-item" @click="shareToMoments">
          <div class="method-icon">📱</div>
          <p>朋友圈</p>
        </div>
        <div class="method-item" @click="shareToQQ">
          <div class="method-icon">🐧</div>
          <p>QQ好友</p>
        </div>
        <div class="method-item" @click="shareToWeibo">
          <div class="method-icon">📢</div>
          <p>微博</p>
        </div>
      </div>
    </div>

    <div class="invite-stats">
      <h3>邀请统计</h3>
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-value">{{ inviteStats.total }}</div>
          <div class="stat-label">累计邀请</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">{{ inviteStats.rewards }}</div>
          <div class="stat-label">获得奖励</div>
        </div>
      </div>
    </div>

    <div class="invite-list" v-if="inviteRecords.length > 0">
      <h3>邀请记录</h3>
      <div class="record-item" v-for="record in inviteRecords" :key="record.id">
        <div class="record-avatar">👤</div>
        <div class="record-info">
          <p class="record-name">{{ record.nickname }}</p>
          <p class="record-time">{{ formatDate(record.time) }}</p>
        </div>
        <div class="record-reward">+5次</div>
      </div>
    </div>

    <div class="share-tips">
      <h3>活动规则</h3>
      <ul>
        <li>好友通过你的邀请码注册，双方各得5次占卜机会</li>
        <li>邀请人数无上限，奖励即时到账</li>
        <li>活动长期有效，随时可参与</li>
        <li>严禁作弊，一经发现取消资格</li>
      </ul>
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

const inviteCode = ref(userStore.userInfo.inviteCode || generateInviteCode())
const inviteStats = ref({
  total: 0,
  rewards: 0
})
const inviteRecords = ref([])

function generateInviteCode() {
  return 'TR' + Math.random().toString(36).substring(2, 8).toUpperCase()
}

function copyCode() {
  // 复制邀请码到剪贴板
  if (navigator.clipboard) {
    navigator.clipboard.writeText(inviteCode.value).then(() => {
      Toast.success('邀请码已复制')
    }).catch(() => {
      Toast.fail('复制失败，请手动复制')
    })
  } else {
    // 降级方案
    const input = document.createElement('input')
    input.value = inviteCode.value
    document.body.appendChild(input)
    input.select()
    document.execCommand('copy')
    document.body.removeChild(input)
    Toast.success('邀请码已复制')
  }
}

function shareToWechat() {
  Toast('请复制邀请码分享给微信好友')
}

function shareToMoments() {
  Toast('请复制邀请码分享到朋友圈')
}

function shareToQQ() {
  Toast('请复制邀请码分享给QQ好友')
}

function shareToWeibo() {
  Toast('请复制邀请码分享到微博')
}

function formatDate(timestamp) {
  const date = new Date(timestamp)
  return `${date.getMonth() + 1}月${date.getDate()}日`
}

function goBack() {
  router.back()
}
</script>

<style lang="scss" scoped>
.share-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #0d051e 0%, #1a0b2e 50%, #2d1b4e 100%);
  padding: 20px;
  padding-bottom: 80px;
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

.invite-card {
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.2), rgba(255, 215, 0, 0.1));
  border: 2px solid #d4af37;
  border-radius: 20px;
  padding: 30px 20px;
  text-align: center;
  margin-bottom: 30px;
  
  .invite-icon {
    font-size: 60px;
    margin-bottom: 15px;
  }
  
  h2 {
    color: #d4af37;
    font-size: 22px;
    margin-bottom: 10px;
  }
  
  p {
    color: #b8a890;
    font-size: 14px;
    line-height: 1.6;
    margin-bottom: 20px;
  }
  
  .invite-code {
    background: rgba(26, 11, 46, 0.6);
    border-radius: 12px;
    padding: 15px;
    
    .code-label {
      color: #b8a890;
      font-size: 12px;
      margin-bottom: 8px;
    }
    
    .code-value {
      color: #d4af37;
      font-size: 28px;
      font-weight: 600;
      letter-spacing: 4px;
      margin-bottom: 15px;
    }
    
    .van-button {
      background: linear-gradient(135deg, #d4af37 0%, #b8a890 100%);
      border: none;
      color: #1a0b2e;
    }
  }
}

.share-methods,
.invite-stats,
.invite-list,
.share-tips {
  margin-bottom: 30px;
  
  h3 {
    color: #d4af37;
    font-size: 18px;
    margin-bottom: 15px;
  }
}

.methods-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
}

.method-item {
  background: rgba(45, 27, 78, 0.6);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: 12px;
  padding: 20px 10px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:active {
    transform: scale(0.95);
    border-color: #d4af37;
  }
  
  .method-icon {
    font-size: 32px;
    margin-bottom: 8px;
  }
  
  p {
    color: #b8a890;
    font-size: 12px;
  }
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
}

.stat-card {
  background: rgba(45, 27, 78, 0.6);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: 12px;
  padding: 20px;
  text-align: center;
  
  .stat-value {
    color: #d4af37;
    font-size: 32px;
    font-weight: 600;
    margin-bottom: 8px;
  }
  
  .stat-label {
    color: #b8a890;
    font-size: 14px;
  }
}

.record-item {
  background: rgba(45, 27, 78, 0.6);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: 12px;
  padding: 15px;
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 10px;
  
  .record-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: rgba(212, 175, 55, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
  }
  
  .record-info {
    flex: 1;
    
    .record-name {
      color: #f0e6d2;
      font-size: 14px;
      margin-bottom: 4px;
    }
    
    .record-time {
      color: #b8a890;
      font-size: 12px;
    }
  }
  
  .record-reward {
    color: #d4af37;
    font-size: 16px;
    font-weight: 600;
  }
}

.share-tips {
  ul {
    background: rgba(45, 27, 78, 0.6);
    border: 1px solid rgba(212, 175, 55, 0.3);
    border-radius: 12px;
    padding: 20px;
    list-style: none;
    
    li {
      color: #b8a890;
      font-size: 14px;
      line-height: 1.8;
      margin-bottom: 10px;
      padding-left: 20px;
      position: relative;
      
      &::before {
        content: '•';
        position: absolute;
        left: 0;
        color: #d4af37;
      }
    }
  }
}
</style>
