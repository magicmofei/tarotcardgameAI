# 塔罗占卜应用 - 快速开始

## 🚀 启动项目

```bash
# 安装依赖（如果还没安装）
npm install

# 启动开发服务器
npm run dev
```

项目会自动在浏览器中打开 `http://localhost:3000`

## 🎴 完整占卜流程

### 1. 选择牌阵
在首页选择一个牌阵类型（宇宙回响、职场外挂、恋爱盲盒等）

### 2. 抽牌阶段
- 页面顶部显示牌阵虚位（根据牌阵需要的牌数）
- 点击底部的牌堆抽取塔罗牌
- 每抽一张牌，会自动填入牌阵的对应位置
- 抽满所有牌后，自动进入翻牌阶段

### 3. 翻牌阶段
- 所有牌以背面朝上显示在牌阵中
- 点击每张牌进行翻牌（带3D翻转动画）
- 可以按顺序翻牌，也可以随意翻牌
- 全部翻开后，自动进入解读阶段

### 4. 解读阶段
- 显示每张牌的详细信息（名称、关键词、含义）
- 点击"AI深度解读"按钮获取AI综合分析
- 可以分享结果或返回首页

## 🤖 配置 DeepSeek AI

### 获取 API Key

1. 访问 [DeepSeek 平台](https://platform.deepseek.com/)
2. 注册/登录账号
3. 在控制台创建 API Key

### 配置环境变量

编辑 `web/.env.development` 文件：

```env
VITE_DEEPSEEK_API_KEY=sk-your-actual-api-key-here
```

### 备用方案

如果没有配置 API Key，系统会自动使用备用解读文本，不影响基本功能。

## 📁 项目结构

```
tarot-game/
├── web/                    # 网页端（当前开发）
│   ├── src/
│   │   ├── views/
│   │   │   ├── Home.vue           # 首页
│   │   │   ├── Spreads.vue        # 牌阵选择
│   │   │   ├── Divination.vue     # 占卜主流程 ⭐
│   │   │   ├── AIChat.vue         # AI对话
│   │   │   └── Profile.vue        # 个人中心
│   │   ├── api/
│   │   │   └── ai.js              # DeepSeek AI 接口
│   │   └── router/
│   │       └── index.js           # 路由配置
│   └── index.html
├── shared/                 # 共享代码
│   └── tarot-data.js      # 塔罗牌数据
├── miniprogram/           # 小程序（预留）
└── server/                # 后端服务（预留）
```

## 🎨 技术栈

- **Vue 3** - 前端框架
- **Vite** - 构建工具
- **Vant 4** - UI 组件库
- **Vue Router** - 路由管理
- **Pinia** - 状态管理
- **DeepSeek API** - AI 解读

## 📝 开发说明

### 添加新牌阵

在 `web/src/views/Divination.vue` 的 `spreadConfigs` 中添加：

```javascript
newSpread: {
  name: '新牌阵名称',
  subtitle: '副标题',
  cards: 3,  // 需要的牌数
  positions: ['位置1', '位置2', '位置3']  // 每个位置的含义
}
```

### 修改塔罗牌数据

编辑 `shared/tarot-data.js` 或 `tarot-data.js`

## 🔮 功能特性

- ✅ 完整的三阶段占卜流程（抽牌→翻牌→解读）
- ✅ 8种预设牌阵
- ✅ 22张大阿卡纳塔罗牌
- ✅ 3D翻牌动画效果
- ✅ DeepSeek AI 深度解读
- ✅ 响应式设计，支持移动端
- 🚧 分享功能（开发中）
- 🚧 历史记录（开发中）

## 🎯 后续扩展

项目结构已预留扩展空间：
- `miniprogram/` - 微信小程序版本
- `server/` - 后端服务（用户系统、历史记录等）
- 可打包为 App（使用 Capacitor 或 Uni-app）

---

享受你的塔罗占卜之旅！🌟
