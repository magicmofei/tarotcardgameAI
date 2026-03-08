import axios from 'axios'

// 解析AI响应，提取结构化内容
const parseAIResponse = (content) => {
  // 移除所有星号和特殊符号
  content = content.replace(/\*/g, '').replace(/_/g, '')
  
  // 提取各个部分
  const sections = {
    energy: '',
    analysis: '',
    insight: '',
    advice: ''
  }
  
  const energyMatch = content.match(/【整体能量】\s*([\s\S]*?)(?=【|$)/)
  const analysisMatch = content.match(/【牌面解析】\s*([\s\S]*?)(?=【|$)/)
  const insightMatch = content.match(/【深层洞察】\s*([\s\S]*?)(?=【|$)/)
  const adviceMatch = content.match(/【行动建议】\s*([\s\S]*?)(?=【|$)/)
  
  if (energyMatch) sections.energy = energyMatch[1].trim()
  if (analysisMatch) sections.analysis = analysisMatch[1].trim()
  if (insightMatch) sections.insight = insightMatch[1].trim()
  if (adviceMatch) sections.advice = adviceMatch[1].trim()
  
  return sections
}

// DeepSeek API 配置
const DEEPSEEK_API_KEY = import.meta.env.VITE_DEEPSEEK_API_KEY || 'your-api-key-here'
const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/chat/completions'

// 创建 DeepSeek 客户端
const deepseekClient = axios.create({
  baseURL: DEEPSEEK_API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
  }
})

// 获取AI深度解读
export const getDeepInterpretation = async (cards, spreadType, spreadName) => {
  try {
    // 构建提示词
    const cardDescriptions = cards.map((card, index) => {
      return `第${index + 1}张牌：${card.name}\n关键词：${card.keywords.join('、')}\n含义：${card.upright.general}`
    }).join('\n\n')

    const prompt = `你是一位专业的塔罗占卜师，请根据以下信息为用户提供深度解读：

牌阵类型：${spreadName}
抽取的牌：
${cardDescriptions}

请严格按照以下格式回复，不要使用任何星号(*)或特殊符号：

【整体能量】
用2-3句话描述当前的整体能量状态

【牌面解析】
用2-3句话分析各张牌之间的关联

【深层洞察】
用2-3句话提供对当前情况的洞察

【行动建议】
用2-3句话给出具体可行的建议

要求：
- 每个部分用【】标记
- 语言温暖专业
- 总字数控制在200-300字
- 不使用星号、下划线等特殊符号
- 语句简洁有力`

    const response = await deepseekClient.post('', {
      model: 'deepseek-chat',
      messages: [
        {
          role: 'system',
          content: '你是一位经验丰富、充满智慧的塔罗占卜师，擅长通过塔罗牌为人们提供深刻的洞察和指引。'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.8,
      max_tokens: 1000
    })

    const rawContent = response.data.choices[0].message.content
    const parsedContent = parseAIResponse(rawContent)
    
    return {
      interpretation: parsedContent,
      success: true
    }
  } catch (error) {
    console.error('DeepSeek API Error:', error)
    
    // 如果API调用失败，返回备用解读
    const cardNames = cards.map(c => c.name).join('、')
    return {
      interpretation: {
        energy: `您抽取的${cardNames}显示出一种深刻的转变正在发生。当前的能量流动提示您正处于一个重要的转折点。`,
        analysis: `${cards[0].name}作为核心能量，与其他牌形成了独特的互动关系。这些牌的组合暗示着内在与外在的平衡正在调整。`,
        insight: `这个牌阵揭示了您内心深处的真实需求。虽然前方的道路充满未知，但您已经具备了应对的智慧和力量。`,
        advice: `建议您在接下来的时间里，多关注自己的内心感受，相信直觉的指引。保持开放的心态，勇敢地迈出下一步。`
      },
      success: false,
      error: error.message
    }
  }
}

// AI对话功能（用于AI Chat页面）
export const chatWithAI = async (message, history = []) => {
  try {
    const messages = [
      {
        role: 'system',
        content: '你是一位温暖、智慧的塔罗占卜师，通过对话帮助用户探索内心，提供指引和建议。'
      },
      ...history,
      {
        role: 'user',
        content: message
      }
    ]

    const response = await deepseekClient.post('', {
      model: 'deepseek-chat',
      messages: messages,
      temperature: 0.7,
      max_tokens: 800
    })

    return {
      content: response.data.choices[0].message.content,
      success: true
    }
  } catch (error) {
    console.error('AI Chat Error:', error)
    throw error
  }
}
