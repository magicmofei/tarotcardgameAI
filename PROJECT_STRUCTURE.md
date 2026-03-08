# 项目结构说明

## 目录结构

```
tarot-game/
├── web/                          # 网页版（Vue 3）
│   ├── src/
│   │   ├── views/               # 页面组件
│   │   │   ├── Home.vue         # 首页
│   │   │   ├── Spreads.vue      # 预设牌阵页
│   │   │   ├── AIChat.vue       # AI占卜对话页
│   │   │   ├── Profile.vue      # 个人资料页
│   │   │   ├── Payment.vue      # 付费页面
│   │   │   ├── Share.vue        # 分享页面
│   │   │   └── History.vue      # 历史记录页
│   │   ├── components/          # 公共组件
│   │   ├── store/               # Pinia状态管理
│   │   │   ├── user.js          # 用户状态
│   │   │   └── divination.js   # 占卜状态
│   │   ├── api/                 # API接口
│   │   │   ├── request.js       # 请求封装
│   │   │   └── ai.js            # AI接口
│   │   ├── router/              # 路由配置
│   │   └── assets/              # 静态资源
│   ├── index.html
│   └── .env.*                   # 环境配置
│
├── miniprogram/                 # 微信小程序版
│   ├── pages/                   # 页面
│   │   ├── home/               # 首页
│   │   ├── spreads/            # 牌阵页
│   │   ├── ai-chat/            # AI对话页
│   │   ├── profile/            # 个人中心
│   │   ├── payment/            # 支付页
│   │   └── share/              # 分享页
│   ├── components/              # 组件
│   ├── utils/                   # 工具函数
│   │   └── util.js             # 通用工具
│   ├── api/                     # API接口
│   ├── app.js                   # 小程序入口
│   ├── app.json                 # 小程序配置
│   ├── app.wxss                 # 全局样式
│   ├── config.js                # 配置文件
│   └── project.config.json      # 项目配置
│
├── server/                      # 后端服务（示例）
│   ├── index.js                 # 服务入口
│   └── package.json             # 依赖配置
│
├── shared/                      # 共享代码
│   └── tarot-data.js           # 塔罗牌数据
│
├── pic/                         # 图片资源
│   └── TarotCard/              # 塔罗牌图片
│
├── package.json                 # 项目依赖
├── vite.config.js              # Vite配置
├── README.md                    # 项目说明
└── DEPLOYMENT.md               # 部署指南
```

## 核心功能模块

### 1. 首页 (Home)
- 每日运势卡抽取
- 快速开始入口
- 热门牌阵展示
- 用户状态显示

### 2. 预设牌阵 (Spreads)
- 8种专业牌阵
- VIP标识
- 热门标签
- 牌阵详情

### 3. AI占卜对话 (AIChat)
- 实时对话
- AI智能解读
- 卡牌展示
- 历史记录

### 4. 个人资料 (Profile)
- 用户信息
- VIP状态
- 占卜统计
- 功能入口

### 5. 付费系统 (Payment)
- 次数购买
- 会员订阅
- 支付集成
- 优惠展示

### 6. 分享功能 (Share)
- 邀请码生成
- 分享奖励
- 邀请统计
- 社交分享

### 7. 历史记录 (History)
- 占卜历史
- 详情查看
- 记录管理
- 分享功能

## 技术特点

### 网页版
- Vue 3 Composition API
- Pinia 状态管理
- Vue Router 路由
- Vant UI 组件库
- Vite 构建工具

### 小程序版
- 原生小程序开发
- Vant Weapp 组件
- 微信支付集成
- 微信分享API

### 商业化功能
- 免费次数限制
- 付费次数包
- VIP会员系统
- 邀请奖励机制
- 分享裂变

### AI集成
- 智能对话
- 卡牌解读
- 个性化建议
- 深度分析

## 数据流转

1. 用户登录 → 获取用户信息 → 更新本地状态
2. 选择牌阵 → 检查权限 → 开始占卜
3. 抽取卡牌 → 调用AI → 生成解读
4. 保存记录 → 更新历史 → 消耗次数
5. 分享邀请 → 生成邀请码 → 奖励发放

## 状态管理

### User Store
- 用户信息
- 登录状态
- VIP状态
- 占卜次数

### Divination Store
- 当前占卜
- 选中卡牌
- 占卜结果
- 历史记录

## API接口

### 认证相关
- POST /api/auth/login - 登录
- GET /api/user/info - 获取用户信息
- PUT /api/user/info - 更新用户信息

### 占卜相关
- POST /api/divination/start - 开始占卜
- POST /api/divination/save - 保存记录
- GET /api/divination/history - 获取历史

### AI相关
- POST /api/ai/chat - AI对话
- POST /api/ai/interpretation - AI解读

### 支付相关
- POST /api/payment/create - 创建订单
- POST /api/payment/callback - 支付回调

### 邀请相关
- POST /api/invite/create - 生成邀请码
- POST /api/invite/accept - 接受邀请
- GET /api/invite/stats - 邀请统计

## 部署流程

### 网页版
1. npm install
2. npm run build
3. 部署 dist 目录

### 小程序版
1. 配置 AppID
2. 导入项目
3. 上传审核
4. 发布上线

### 后端服务
1. 部署服务器
2. 配置环境变量
3. 启动服务
4. 配置域名

## 注意事项

1. 需要备案域名（网页版）
2. 需要企业资质（小程序）
3. 需要支付资质（支付功能）
4. 需要AI接口密钥
5. 内容合规审查
