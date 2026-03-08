# 图片加载问题解决方案

## 问题原因

### Vite 配置导致的路径问题
在 `vite.config.js` 中设置了 `root: 'web'`，这意味着：
- Vite 的根目录是 `web/` 文件夹
- 静态资源需要放在 `web/public/` 目录下
- 原来的 `pic/` 文件夹在项目根目录，Vite 无法访问

### 路径对比
```
错误的结构：
tarot-game/
├── pic/                    # ❌ Vite 访问不到
│   └── TarotCard/
└── web/
    ├── src/
    └── index.html

正确的结构：
tarot-game/
└── web/
    ├── public/             # ✅ Vite 可以访问
    │   └── pic/
    │       ├── card-back.svg
    │       └── TarotCard/
    │           └── Major-Arcana/
    │               ├── 00_Fool.webp
    │               ├── 01_Magician.webp
    │               └── ...
    ├── src/
    └── index.html
```

## 解决方案

### 1. 复制图片到正确位置
```bash
# 创建 public 目录
mkdir -p web/public

# 复制所有图片
cp -r pic web/public/
```

### 2. 图片路径说明
在代码中使用的路径：
```javascript
// ✅ 正确 - Vite 会从 web/public/ 查找
image: "/pic/TarotCard/Major-Arcana/00_Fool.webp"

// ❌ 错误 - 找不到文件
image: "../../../pic/TarotCard/Major-Arcana/00_Fool.webp"
```

### 3. Vite Public 目录规则
- `web/public/` 目录下的文件会被直接复制到构建输出
- 访问时使用绝对路径 `/`
- 不需要 import，直接引用路径即可

## 文件清单

### 已复制的文件
```
web/public/pic/
├── card-back.svg                    # 牌背图案
├── backgroud.jpg                    # 背景图
└── TarotCard/
    └── Major-Arcana/
        ├── 00_Fool.webp
        ├── 01_Magician.webp
        ├── 02_High_Priestess.webp
        ├── 03_Empress.webp
        ├── 04_Emperor.webp
        ├── 05_Hierophant.webp
        ├── 06_Lovers.webp
        ├── 07_Chariot.webp
        ├── 08_Strength.webp
        ├── 09_Hermit.webp
        ├── 10_Wheel_of_Fortune.webp
        ├── 11_Justice.webp
        ├── 12_Hanged_Man.webp
        ├── 13_Death.webp
        ├── 14_Temperance.webp
        ├── 15_Devil.webp
        ├── 16_Tower.webp
        ├── 17_Star.webp
        ├── 18_Moon.webp
        ├── 19_Sun.webp
        ├── 20_Judgement.webp
        └── 21_World.webp
```

## WebP 格式说明

### WebP 优势
- ✅ 现代浏览器都支持
- ✅ 文件体积小（比 PNG/JPG 小 25-35%）
- ✅ 支持透明度和动画
- ✅ 加载速度快

### 浏览器兼容性
- Chrome 23+
- Firefox 65+
- Safari 14+
- Edge 18+
- 移动端浏览器全面支持

## 验证方法

### 1. 检查文件是否存在
```bash
ls -la web/public/pic/TarotCard/Major-Arcana/
```

### 2. 启动开发服务器
```bash
npm run dev
```

### 3. 浏览器检查
打开浏览器开发者工具（F12）：
- Network 标签查看图片请求
- 确认状态码为 200
- 查看图片预览

### 4. 测试图片加载
直接访问：
```
http://localhost:3000/pic/TarotCard/Major-Arcana/00_Fool.webp
http://localhost:3000/pic/card-back.svg
```

## 常见问题

### Q: 图片还是显示不出来？
A: 检查以下几点：
1. 确认文件已复制到 `web/public/pic/`
2. 重启开发服务器 `npm run dev`
3. 清除浏览器缓存（Ctrl+Shift+R）
4. 检查路径是否以 `/` 开头

### Q: 构建后图片丢失？
A: `web/public/` 下的文件会自动复制到构建输出，无需担心

### Q: 可以用其他图片格式吗？
A: 可以，支持 jpg、png、svg、webp 等所有常见格式

## 最佳实践

### 1. 静态资源组织
```
web/public/
├── pic/              # 图片资源
├── fonts/            # 字体文件
├── audio/            # 音频文件
└── favicon.ico       # 网站图标
```

### 2. 图片命名规范
- 使用小写字母和下划线
- 避免空格和特殊字符
- 有意义的文件名

### 3. 性能优化
- 使用 WebP 格式减小体积
- 适当压缩图片质量
- 考虑使用 CDN

---

**现在所有图片都能正常加载了！** 🎉
