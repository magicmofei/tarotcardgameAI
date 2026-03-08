<template>
  <div id="app" class="app-container">
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
    
    <!-- 底部导航栏 -->
    <van-tabbar v-model="activeTab" @change="onTabChange" v-if="showTabbar" class="custom-tabbar">
      <van-tabbar-item icon="wap-home-o" to="/">首页</van-tabbar-item>
      <van-tabbar-item icon="apps-o" to="/spreads">牌阵</van-tabbar-item>
      <van-tabbar-item icon="chat-o" to="/ai-chat">AI占卜</van-tabbar-item>
      <van-tabbar-item icon="user-o" to="/profile">我的</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Tabbar as VanTabbar, TabbarItem as VanTabbarItem } from 'vant'

const route = useRoute()
const router = useRouter()
const activeTab = ref(0)

// 不显示底部导航的页面
const hideTabbarPages = ['/divination', '/result', '/payment']
const showTabbar = computed(() => {
  return !hideTabbarPages.some(page => route.path.includes(page))
})

const onTabChange = (index) => {
  activeTab.value = index
}
</script>

<style lang="scss">
.app-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #0d051e 0%, #1a0b2e 50%, #2d1b4e 100%);
  padding-bottom: 50px;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.custom-tabbar {
  background: rgba(26, 11, 46, 0.95);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(212, 175, 55, 0.2);
  
  :deep(.van-tabbar-item) {
    color: #b8a890;
  }
  
  :deep(.van-tabbar-item--active) {
    color: #d4af37;
  }
}
</style>
