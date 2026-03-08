// 后端服务示例 - Express.js
const express = require('express')
const cors = require('cors')
const jwt = require('jsonwebtoken')
const app = express()

app.use(cors())
app.use(express.json())

// 配置
const JWT_SECRET = 'your-secret-key'
const PORT = 3001

// 模拟数据库
const users = new Map()
const divinations = new Map()

// 中间件：验证token
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '')
  
  if (!token) {
    return res.status(401).json({ code: 401, message: '未登录' })
  }
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    req.userId = decoded.userId
    next()
  } catch (error) {
    return res.status(401).json({ code: 401, message: 'Token无效' })
  }
}

// ========== 用户认证 ==========

// 登录/注册
app.post('/api/auth/login', (req, res) => {
  const { phone, code } = req.body
  
  // 简化处理：直接创建或获取用户
  let user = Array.from(users.values()).find(u => u.phone === phone)
  
  if (!user) {
    user = {
      id: Date.now().toString(),
      phone,
      nickname: `用户${Math.random().toString(36).substr(2, 6)}`,
      avatar: '',
      vipLevel: 0,
      vipExpireTime: null,
      remainingTimes: 3,
      totalDivinations: 0,
      inviteCode: generateInviteCode(),
      invitedBy: null,
      createdAt: new Date().toISOString()
    }
    users.set(user.id, user)
  }
  
  const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '30d' })
  
  res.json({
    code: 0,
    data: {
      token,
      userInfo: user
    }
  })
})

// 获取用户信息
app.get('/api/user/info', authMiddleware, (req, res) => {
  const user = users.get(req.userId)
  
  if (!user) {
    return res.status(404).json({ code: 404, message: '用户不存在' })
  }
  
  res.json({
    code: 0,
    data: user
  })
})

// 更新用户信息
app.put('/api/user/info', authMiddleware, (req, res) => {
  const user = users.get(req.userId)
  
  if (!user) {
    return res.status(404).json({ code: 404, message: '用户不存在' })
  }
  
  Object.assign(user, req.body)
  users.set(req.userId, user)
  
  res.json({
    code: 0,
    data: user
  })
})

// ========== 占卜服务 ==========

// 开始占卜
app.post('/api/divination/start', authMiddleware, (req, res) => {
  const user = users.get(req.userId)
  const { spreadType } = req.body
  
  // 检查次数
  if (user.vipLevel === 0 && user.remainingTimes <= 0) {
    return res.json({ code: 403, message: '占卜次数不足' })
  }
  
  // 消耗次数
  if (user.vipLevel === 0) {
    user.remainingTimes--
  }
  user.totalDivinations++
  users.set(req.userId, user)
  
  res.json({
    code: 0,
    data: {
      success: true,
      remainingTimes: user.remainingTimes
    }
  })
})

// 保存占卜记录
app.post('/api/divination/save', authMiddleware, (req, res) => {
  const { spreadType, cards, result, aiInterpretation } = req.body
  
  const record = {
    id: Date.now().toString(),
    userId: req.userId,
    spreadType,
    cards,
    result,
    aiInterpretation,
    timestamp: new Date().toISOString()
  }
  
  if (!divinations.has(req.userId)) {
    divinations.set(req.userId, [])
  }
  
  divinations.get(req.userId).unshift(record)
  
  res.json({
    code: 0,
    data: record
  })
})

// 获取占卜历史
app.get('/api/divination/history', authMiddleware, (req, res) => {
  const history = divinations.get(req.userId) || []
  
  res.json({
    code: 0,
    data: history
  })
})

// ========== AI解读 ==========

// AI对话
app.post('/api/ai/chat', authMiddleware, async (req, res) => {
  const { question, history } = req.body
  
  // 这里应该调用真实的AI接口
  // 示例：OpenAI, 文心一言, 通义千问等
  
  // 模拟AI响应
  setTimeout(() => {
    res.json({
      code: 0,
      data: {
        content: `关于"${question}"的占卜解读：\n\n这是一个模拟的AI响应。在实际部署中，这里应该调用真实的AI接口。`,
        cards: []
      }
    })
  }, 1000)
})

// ========== 支付服务 ==========

// 创建支付订单
app.post('/api/payment/create', authMiddleware, (req, res) => {
  const { planId } = req.body
  
  const order = {
    orderId: `ORDER${Date.now()}`,
    userId: req.userId,
    planId,
    amount: getPlanPrice(planId),
    status: 'pending',
    createdAt: new Date().toISOString()
  }
  
  // 这里应该调用微信支付API
  // 返回支付参数
  
  res.json({
    code: 0,
    data: {
      orderId: order.orderId,
      // 支付参数（实际应该从微信支付获取）
      paymentParams: {
        timeStamp: Date.now().toString(),
        nonceStr: Math.random().toString(36).substr(2),
        package: 'prepay_id=xxx',
        signType: 'RSA',
        paySign: 'xxx'
      }
    }
  })
})

// 支付回调
app.post('/api/payment/callback', (req, res) => {
  // 验证微信支付回调
  // 更新订单状态
  // 更新用户权益
  
  res.json({ code: 0, message: 'success' })
})

// ========== 邀请功能 ==========

// 生成邀请码
app.post('/api/invite/create', authMiddleware, (req, res) => {
  const user = users.get(req.userId)
  
  res.json({
    code: 0,
    data: {
      inviteCode: user.inviteCode
    }
  })
})

// 接受邀请
app.post('/api/invite/accept', authMiddleware, (req, res) => {
  const { inviteCode } = req.body
  const user = users.get(req.userId)
  
  // 查找邀请人
  const inviter = Array.from(users.values()).find(u => u.inviteCode === inviteCode)
  
  if (!inviter) {
    return res.json({ code: 404, message: '邀请码不存在' })
  }
  
  if (user.invitedBy) {
    return res.json({ code: 400, message: '已经使用过邀请码' })
  }
  
  // 双方获得奖励
  user.invitedBy = inviter.id
  user.remainingTimes += 3
  inviter.remainingTimes += 3
  
  users.set(req.userId, user)
  users.set(inviter.id, inviter)
  
  res.json({
    code: 0,
    data: {
      success: true,
      reward: 3
    }
  })
})

// 邀请统计
app.get('/api/invite/stats', authMiddleware, (req, res) => {
  const invitedUsers = Array.from(users.values()).filter(u => u.invitedBy === req.userId)
  
  res.json({
    code: 0,
    data: {
      totalInvites: invitedUsers.length,
      rewardTimes: invitedUsers.length * 3
    }
  })
})

// ========== 工具函数 ==========

function generateInviteCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = ''
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return code
}

function getPlanPrice(planId) {
  const prices = {
    times_10: 9.9,
    vip_month: 29.9,
    vip_year: 199
  }
  return prices[planId] || 0
}

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
  console.log(`📝 API Base URL: http://localhost:${PORT}/api`)
})

module.exports = app
