# 塔罗占卜应用 - 部署指南

## 网页版部署

### 1. 安装依赖
```bash
cd /Users/cyberwen/Documents/A-trae_projects/tarot-game
npm install
```

### 2. 开发环境运行
```bash
npm run dev
```

### 3. 生产环境构建
```bash
npm run build
```

构建完成后，将 `dist` 目录部署到服务器即可。

### 4. 环境配置
- 开发环境：修改 `web/.env.development`
- 生产环境：修改 `web/.env.production`

## 微信小程序部署

### 1. 准备工作
- 注册微信小程序账号（需要企业资质）
- 下载微信开发者工具
- 获取小程序 AppID

### 2. 配置小程序
1. 打开 `miniprogram/project.config.json`
2. 修改 `appid` 为你的小程序 AppID
3. 修改 `miniprogram/config.js` 中的 API 地址

### 3. 导入项目
1. 打开微信开发者工具
2. 导入项目，选择 `miniprogram` 目录
3. 填入 AppID

### 4. 上传发布
1. 点击"上传"按钮
2. 登录微信公众平台
3. 提交审核
4. 审核通过后发布

## 后端服务部署（需自行开发）

### 必需的API接口

#### 1. 用户认证
- `POST /api/auth/login` - 用户登录
- `POST /api/auth/register` - 用户注册
- `GET /api/user/info` - 获取用户信息
- `PUT /api/user/info` - 更新用户信息

#### 2. 占卜服务
- `POST /api/divination/start` - 开始占卜
- `POST /api/divination/save` - 保存占卜记录
- `GET /api/divination/history` - 获取占卜历史

#### 3. AI解读
- `POST /api/ai/chat` - AI对话
- `POST /api/ai/interpretation` - 获取AI解读

#### 4. 支付服务
- `POST /api/payment/create` - 创建支付订单
- `POST /api/payment/callback` - 支付回调
- `GET /api/payment/orders` - 获取订单列表

#### 5. 分享邀请
- `POST /api/invite/create` - 生成邀请码
- `POST /api/invite/accept` - 接受邀请
- `GET /api/invite/stats` - 邀请统计

### 推荐技术栈
- Node.js + Express / Koa
- Python + Flask / FastAPI
- 数据库：MySQL / MongoDB
- AI接口：OpenAI / 文心一言 / 通义千问

## AI接口集成

### OpenAI
```javascript
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

async function getAIInterpretation(cards, question) {
  const response = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [
      {
        role: "system",
        content: "你是一位专业的塔罗占卜师..."
      },
      {
        role: "user",
        content: `问题：${question}\n抽到的牌：${cards.map(c => c.name).join(', ')}`
      }
    ]
  })
  
  return response.choices[0].message.content
}
```

### 文心一言
```javascript
import axios from 'axios'

async function getErnieInterpretation(cards, question) {
  const response = await axios.post(
    'https://aip.baidubce.com/rpc/2.0/ai_custom/v1/wenxinworkshop/chat/completions',
    {
      messages: [
        {
          role: "user",
          content: `作为塔罗占卜师，解读：${question}`
        }
      ]
    },
    {
      params: {
        access_token: 'YOUR_ACCESS_TOKEN'
      }
    }
  )
  
  return response.data.result
}
```

## 微信支付集成

### 小程序支付流程
1. 用户选择套餐
2. 调用后端创建订单
3. 后端调用微信支付统一下单API
4. 返回支付参数给小程序
5. 小程序调用 `wx.requestPayment`
6. 支付完成后接收回调
7. 更新用户权益

### 示例代码
```javascript
// 小程序端
wx.requestPayment({
  timeStamp: paymentData.timeStamp,
  nonceStr: paymentData.nonceStr,
  package: paymentData.package,
  signType: 'RSA',
  paySign: paymentData.paySign,
  success: (res) => {
    wx.showToast({ title: '支付成功' })
  },
  fail: (err) => {
    wx.showToast({ title: '支付失败', icon: 'none' })
  }
})
```

## 分享功能实现

### 小程序分享
```javascript
// 页面中添加
onShareAppMessage() {
  return {
    title: '塔罗占卜 - AI智能解读',
    path: '/pages/home/home?inviteCode=' + this.data.inviteCode,
    imageUrl: '/assets/share-image.png'
  }
}

onShareTimeline() {
  return {
    title: '塔罗占卜 - 探索命运的奥秘',
    query: 'inviteCode=' + this.data.inviteCode,
    imageUrl: '/assets/share-image.png'
  }
}
```

### 网页分享
使用微信JS-SDK或其他社交分享插件

## 数据统计与分析

### 关键指标
- DAU/MAU（日活/月活）
- 新增用户数
- 付费转化率
- 用户留存率
- 分享转化率
- ARPU（平均每用户收入）

### 推荐工具
- 微信小程序数据助手
- Google Analytics
- 友盟统计
- 神策数据

## 运营建议

### 用户增长
1. 新用户首次免费体验
2. 每日签到送次数
3. 分享得次数（邀请1人得3次）
4. 节日活动（限时优惠）

### 付费转化
1. 免费次数用完后引导购买
2. VIP专属牌阵吸引
3. AI深度解读（付费功能）
4. 限时优惠促销

### 用户留存
1. 每日运势推送
2. 占卜历史记录
3. 个性化推荐
4. 社区互动功能

## 注意事项

### 合规要求
- 需要ICP备案（网页版）
- 微信小程序需要企业资质
- 涉及支付需要支付资质
- 内容审核要符合平台规范
- 不能涉及封建迷信宣传

### 安全建议
- API接口加密传输（HTTPS）
- 用户数据加密存储
- 防止接口被刷
- 支付安全验证
- 定期备份数据

## 成本预估

### 初期投入
- 服务器：¥200-500/月
- 域名：¥50-100/年
- SSL证书：¥0-500/年
- AI接口：¥500-2000/月
- 微信认证：¥300/年

### 运营成本
- 带宽流量费用
- AI调用费用
- 支付手续费（0.6%）
- 推广费用

## 技术支持

如需帮助，请参考：
- 微信小程序官方文档
- Vue.js官方文档
- Vant组件库文档
- OpenAI API文档
