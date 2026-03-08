import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  // 状态
  const userInfo = ref({
    id: null,
    nickname: '游客',
    avatar: '',
    phone: '',
    vipLevel: 0, // 0: 普通用户, 1: 月度会员, 2: 年度会员
    vipExpireTime: null,
    remainingTimes: 3, // 剩余占卜次数
    totalDivinations: 0, // 总占卜次数
    inviteCode: '', // 邀请码
    invitedBy: null // 被谁邀请
  })

  const token = ref(localStorage.getItem('token') || '')

  // 计算属性
  const isLoggedIn = computed(() => !!token.value)
  const isVip = computed(() => userInfo.value.vipLevel > 0)
  const canDivine = computed(() => {
    return isVip.value || userInfo.value.remainingTimes > 0
  })

  // 方法
  const login = (data) => {
    token.value = data.token
    userInfo.value = { ...userInfo.value, ...data.userInfo }
    localStorage.setItem('token', data.token)
    localStorage.setItem('userInfo', JSON.stringify(userInfo.value))
  }

  const logout = () => {
    token.value = ''
    userInfo.value = {
      id: null,
      nickname: '游客',
      avatar: '',
      phone: '',
      vipLevel: 0,
      vipExpireTime: null,
      remainingTimes: 3,
      totalDivinations: 0,
      inviteCode: '',
      invitedBy: null
    }
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
  }

  const updateUserInfo = (data) => {
    userInfo.value = { ...userInfo.value, ...data }
    localStorage.setItem('userInfo', JSON.stringify(userInfo.value))
  }

  const consumeDivination = () => {
    if (!isVip.value && userInfo.value.remainingTimes > 0) {
      userInfo.value.remainingTimes--
      localStorage.setItem('userInfo', JSON.stringify(userInfo.value))
    }
    userInfo.value.totalDivinations++
  }

  const addDivinationTimes = (times) => {
    userInfo.value.remainingTimes += times
    localStorage.setItem('userInfo', JSON.stringify(userInfo.value))
  }

  // 初始化
  const initUser = () => {
    const savedUserInfo = localStorage.getItem('userInfo')
    if (savedUserInfo) {
      try {
        userInfo.value = JSON.parse(savedUserInfo)
      } catch (e) {
        console.error('Failed to parse user info:', e)
      }
    }
  }

  initUser()

  return {
    userInfo,
    token,
    isLoggedIn,
    isVip,
    canDivine,
    login,
    logout,
    updateUserInfo,
    consumeDivination,
    addDivinationTimes
  }
})
