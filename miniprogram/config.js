// 小程序配置
module.exports = {
  // API配置
  apiBaseUrl: 'https://your-api-domain.com/api',
  
  // 微信支付配置
  payment: {
    mchId: 'your-mch-id',
    // 其他支付配置
  },
  
  // 分享配置
  share: {
    title: '塔罗占卜 - AI智能解读',
    imageUrl: '/assets/share-image.png',
    path: '/pages/home/home'
  },
  
  // 付费方案
  plans: {
    times_10: {
      name: '10次占卜包',
      price: 9.9,
      times: 10,
      productId: 'times_10'
    },
    vip_month: {
      name: '月度VIP会员',
      price: 29.9,
      vipLevel: 1,
      duration: 30,
      productId: 'vip_month'
    },
    vip_year: {
      name: '年度VIP会员',
      price: 199,
      vipLevel: 2,
      duration: 365,
      productId: 'vip_year'
    }
  },
  
  // 邀请奖励配置
  invite: {
    inviterReward: 3, // 邀请人获得3次
    inviteeReward: 3  // 被邀请人获得3次
  }
}
