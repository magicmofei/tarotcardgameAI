# 塔罗占卜 AI 应用 - 完整版

一个高标准的、功能完整的 AI 辅助塔罗牌占卜工具。

## ✨ 核心特性

### 🎴 完整占卜流程
- **三阶段体验**：抽牌 → 翻牌 → 解读
- **8种预设牌阵**：宇宙回响、职场外挂、恋爱盲盒、精神内耗、逃离计划、穿搭玄学、剧本杀、时间胶囊
- **22张大阿卡纳**：完整塔罗牌数据，包含正逆位解读
- **精美动画**：3D翻牌效果、抽牌动画、渐入效果

### 🤖 AI 智能解读
- **DeepSeek API 集成**：专业的 AI 深度解读
- **实时对话**：AI 占卜师对话功能
- **个性化分析**：根据牌阵和选牌生成定制解读
- **备用方案**：API 未配置时自动降级

### 📱 完整功能模块
- **首页**：每日运势、快速开始、热门牌阵
- **牌阵选择**：8种专业牌阵，带标签和说明
- **占卜流程**：完整的三阶段交互体验
- **AI 对话**：与 AI 占卜师实时对话
- **历史记录**：查看和回顾占卜历史
- **个人中心**：统计数据、设置管理
- **购买系统**：次数套餐、VIP 会员
- **分享功能**：邀请好友、获得奖励

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

访问 `http://localhost:3000`

### 构建生产版本
```bash
npm run build
```

## 🔧 配置

### DeepSeek AI API

1. 获取 API Key：访问 [DeepSeek 平台](https://platform.deepseek.com/)
2. 编辑 `web/.env.development`：
```env
VITE_DEEPSEEK_API_KEY=sk-your-actual-api-key-here
```

### 环境变量说明
- `VITE_API_BASE_URL`：后端 API 地址（预留）
- `VITE_DEEPSEEK_API_KEY`：DeepSeek AI API 密钥

## 📁 项目结构

```
tarot-game/
├── web/                          # 网页端应用
│   ├── src/
│   │   ├── views/               # 页面组件
│   │   │   ├── Home.vue         # 首页
│   │   │   ├── Spreads.vue      # 牌阵选择
│   │   │   ├── Divination.vue   # 占卜主流程 ⭐
│   │   │   ├── AIChat.vue       # AI 对话
│   │   │   ├── History.vue      # 历史记录
│   │   │   ├── Profile.vue      # 个人中心
│   │   │   ├── Payment.vue      # 购买页面
│   │   │   └── Share.vue        # 分享页面
│   │   ├── api/
│   │   │   ├── ai.js            # DeepSeek AI 接口
│   │   │   └── request.js       # HTTP 请求封装
│   │   ├── store/
│   │   │   ├── user.js          # 用户状态管理
│   │   │   └── divination.js   # 占卜状态管理
│   │   ├── router/
│   │   │   └── index.js         # 路由配置
│   │   ├── assets/
│   │   │   └── styles/          # 全局样式
│   │   ├── App.vue              # 根组件
│   │   └── main.js              # 入口文件
│   ├── index.html               # HTML 模板
│   ├── .env.development         # 开发环境配置
│   └── .env.example             # 环境变量示例
├── shared/                       # 共享代码
│   └── tarot-data.js            # 塔罗牌数据
├── pic/                          # 图片资源
│   └── TarotCard/
│       └── Major-Arcana/        # 22张大阿卡纳牌图片
├── miniprogram/                  # 小程序（预留）
├── server/                       # 后端服务（预留）
├── vite.config.js               # Vite 配置
├── package.json                 # 项目配置
├── QUICKSTART.md                # 快速开始指南
└── README.md                    # 本文件
```

## 🎯 功能详解

### 1. 占卜流程（Divination.vue）

#### 阶段一：抽牌
- 顶部显示牌阵虚位（根据牌阵需要的牌数）
- 点击底部牌堆抽取塔罗牌
- 每抽一张牌自动填入对应位置
- 抽满后自动进入翻牌阶段

#### 阶段二：翻牌
- 所有牌背面朝上显示
- 点击卡牌触发 3D 翻转动画
- 可按顺序或随意翻牌
- 全部翻开后进入解读阶段

#### 阶段三：解读
- 显示每张牌的详细信息
- 包含：图片、名称、关键词、基础含义
- 点击"AI深度解读"获取综合分析
- 可分享结果或返回首页

### 2. AI 功能

#### DeepSeek API 集成
```javascript
// web/src/api/ai.js
export const getDeepInterpretation = async (cards, spreadType, spreadName)
export const chatWithAI = async (message, history)
```

#### 提示词设计
- 系统角色：专业塔罗占卜师
- 输入：牌阵类型、选中的牌、牌的含义
- 输出：综合解读（300-500字）

#### 备用方案
- API 调用失败时自动使用预设解读
- 不影响基本功能体验

### 3. 数据持久化

#### LocalStorage 存储
- 用户信息：`userInfo`
- 占卜历史：`divinationHistory`
- 每日运势：`dailyCard`、`lastDailyDraw`

#### Pinia 状态管理
- `useUserStore`：用户状态、VIP、次数
- `useDivinationStore`：占卜记录、历史

### 4. 路由设计

```javascript
/                    # 首页
/spreads            # 牌阵选择
/divination/:type   # 占卜流程
/ai-chat            # AI 对话
/history            # 历史记录
/profile            # 个人中心
/payment            # 购买页面
/share              # 分享页面
```

## 🎨 设计特色

### 视觉风格
- **配色**：深紫色渐变背景 + 金色点缀
- **字体**：优雅的衬线字体
- **动画**：流畅的过渡和交互反馈
- **响应式**：完美适配移动端和桌面端

### 交互设计
- **直观操作**：点击、滑动、翻转
- **即时反馈**：Toast 提示、加载状态
- **流畅动画**：3D 翻牌、渐入渐出
- **沉浸体验**：全屏占卜流程

## 🔮 牌阵说明

| 牌阵 | 牌数 | 适用场景 |
|------|------|----------|
| 宇宙回响 | 1张 | 今日能量、行动指南 |
| 职场外挂 | 3张 | 工作问题、职业发展 |
| 恋爱盲盒 | 3张 | 感情问题、关系分析 |
| 精神内耗 | 2张 | 情绪困扰、心理调节 |
| 逃离计划 | 4张 | 重大决策、方向选择 |
| 穿搭玄学 | 2张 | 形象气质、风格建议 |
| 剧本杀 | 3张 | 自我认知、人格探索 |
| 时间胶囊 | 3张 | 过去现在未来、周期复盘 |

## 📊 技术栈

- **前端框架**：Vue 3 (Composition API)
- **构建工具**：Vite 5
- **UI 组件**：Vant 4
- **路由管理**：Vue Router 4
- **状态管理**：Pinia
- **HTTP 客户端**：Axios
- **AI 服务**：DeepSeek API
- **样式方案**：SCSS

## 🚧 后续扩展

### 已预留接口
- 后端 API 集成（`server/`）
- 微信小程序版本（`miniprogram/`）
- 用户登录注册系统
- 支付系统集成
- 社交分享功能

### 可扩展功能
- 更多牌阵类型
- 小阿卡纳牌（56张）
- 牌阵自定义
- 占卜日记
- 社区功能
- 占卜师认证

## 📝 开发说明

### 添加新牌阵
在 `web/src/views/Divination.vue` 中：
```javascript
const spreadConfigs = {
  newSpread: {
    name: '新牌阵名称',
    subtitle: '副标题',
    cards: 3,
    positions: ['位置1', '位置2', '位置3']
  }
}
```

### 修改塔罗牌数据
编辑 `shared/tarot-data.js` 或 `tarot-data.js`

### 自定义主题
修改 `web/src/assets/styles/global.scss`

## 🐛 问题排查

### 路由跳转失败
- 检查路由配置是否正确
- 确认组件文件存在
- 查看浏览器控制台错误

### AI 解读失败
- 检查 API Key 是否配置
- 确认网络连接正常
- 查看 API 调用日志

### 样式显示异常
- 清除浏览器缓存
- 检查 SCSS 编译
- 确认 Vant 组件导入

## 📄 许可证

MIT License

---

**享受你的塔罗占卜之旅！** 🌟✨🔮
