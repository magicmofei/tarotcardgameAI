// 小程序入口文件
App({
  globalData: {
    userInfo: null,
    token: null,
    apiBaseUrl: 'https://your-api-domain.com/api'
  },

  onLaunch() {
    // 检查登录状态
    const token = wx.getStorageSync('token')
    if (token) {
      this.globalData.token = token
      this.getUserInfo()
    }

    // 检查更新
    this.checkUpdate()
  },

  onShow() {
    // 小程序显示时
  },

  onHide() {
    // 小程序隐藏时
  },

  // 获取用户信息
  getUserInfo() {
    wx.request({
      url: `${this.globalData.apiBaseUrl}/user/info`,
      header: {
        'Authorization': `Bearer ${this.globalData.token}`
      },
      success: (res) => {
        if (res.data.code === 0) {
          this.globalData.userInfo = res.data.data
          wx.setStorageSync('userInfo', res.data.data)
        }
      }
    })
  },

  // 检查小程序更新
  checkUpdate() {
    if (wx.canIUse('getUpdateManager')) {
      const updateManager = wx.getUpdateManager()
      
      updateManager.onCheckForUpdate((res) => {
        if (res.hasUpdate) {
          updateManager.onUpdateReady(() => {
            wx.showModal({
              title: '更新提示',
              content: '新版本已经准备好，是否重启应用？',
              success: (res) => {
                if (res.confirm) {
                  updateManager.applyUpdate()
                }
              }
            })
          })
        }
      })
    }
  },

  // 登录
  login(callback) {
    wx.login({
      success: (res) => {
        if (res.code) {
          wx.request({
            url: `${this.globalData.apiBaseUrl}/auth/login`,
            method: 'POST',
            data: {
              code: res.code
            },
            success: (res) => {
              if (res.data.code === 0) {
                this.globalData.token = res.data.data.token
                this.globalData.userInfo = res.data.data.userInfo
                wx.setStorageSync('token', res.data.data.token)
                wx.setStorageSync('userInfo', res.data.data.userInfo)
                callback && callback(true)
              } else {
                callback && callback(false)
              }
            },
            fail: () => {
              callback && callback(false)
            }
          })
        }
      }
    })
  }
})
