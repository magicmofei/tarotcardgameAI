// 塔罗牌数据 - 共享给网页版和小程序版
export const TAROT_CARDS = [
    {
        id: 0,
        name: "愚者",
        image: "/pic/TarotCard/Major-Arcana/00_Fool.webp",
        keywords: ["新开始", "冒险", "自由", "天真"],
        upright: {
            general: "愚者代表新的开始和无限的可能性。这是一个充满冒险精神的时刻，你准备踏上一段新的旅程。保持开放的心态，相信直觉，勇敢地迈出第一步。",
            love: "在爱情中，愚者暗示着一段新关系的开始，或是在现有关系中注入新的活力。保持真诚和开放的态度。",
            career: "事业上可能会有新的机会出现，不要害怕尝试新事物。这是学习和成长的好时机。",
            advice: "相信你的直觉，勇敢地追随你的梦想。不要让恐惧阻止你前进。"
        },
        reversed: {
            general: "逆位的愚者可能表示鲁莽、缺乏计划或过度冒险。需要更加谨慎地评估风险。",
            love: "在感情中可能表现得过于冲动或不负责任。需要更多的思考和承诺。",
            career: "工作中可能因为准备不足而遇到困难。建议在行动前做好充分的计划。",
            advice: "在采取行动之前，花时间思考和计划。避免不必要的风险。"
        }
    },
    {
        id: 1,
        name: "魔术师",
        image: "/pic/TarotCard/Major-Arcana/01_Magician.webp",
        keywords: ["创造力", "技能", "意志力", "资源"],
        upright: {
            general: "魔术师象征着创造力和实现目标的能力。你拥有所需的所有工具和资源，现在是将想法转化为现实的时候。",
            love: "在爱情中，魔术师代表吸引力和沟通能力。你有能力创造理想的关系。",
            career: "事业上，你具备实现目标所需的技能和资源。这是展示才华的好时机。",
            advice: "相信自己的能力，充分利用手中的资源。专注于你的目标，你有能力实现它。"
        },
        reversed: {
            general: "逆位的魔术师可能表示操纵、欺骗或滥用权力。也可能意味着缺乏自信或浪费才能。",
            love: "在感情中可能存在不诚实或操纵行为。需要建立更真诚的沟通。",
            career: "工作中可能没有充分发挥自己的潜力，或者使用不当的手段。",
            advice: "诚实地面对自己和他人。不要低估自己的能力，也不要滥用它们。"
        }
    },
    {
        id: 2,
        name: "女祭司",
        image: "/pic/TarotCard/Major-Arcana/02_High_Priestess.webp",
        keywords: ["直觉", "神秘", "潜意识", "智慧"],
        upright: {
            general: "女祭司代表内在智慧和直觉。现在是倾听内心声音的时候，答案就在你的内心深处。",
            love: "在爱情中，女祭司建议你相信自己的直觉。可能有一些未说出口的感受需要探索。",
            career: "事业上，依靠你的直觉和内在知识。可能需要更多的研究和学习。",
            advice: "静下心来，倾听你的内在声音。答案会在安静中显现。"
        },
        reversed: {
            general: "逆位的女祭司可能表示忽视直觉、秘密或缺乏内在联系。",
            love: "在感情中可能存在隐藏的真相或缺乏情感深度。",
            career: "工作中可能忽视了重要的信息或直觉。",
            advice: "重新连接你的内在智慧。不要忽视你的直觉告诉你的事情。"
        }
    }
    // ... 其他牌的数据可以从原tarot-data.js复制
]

// 牌阵配置
export const SPREADS = {
    cosmic: {
        name: '宇宙回响',
        subtitle: '今日能量',
        cards: 1,
        positions: ['今日主旋律'],
        description: '探索今日的能量流动，获取行动指南'
    },
    career: {
        name: '职场外挂',
        subtitle: '副本攻略',
        cards: 3,
        positions: ['当前装备（核心优势）', '关卡障碍（目前卡点）', '通关掉落（预期收益）'],
        description: '像打游戏一样攻略职场，找到你的通关秘籍'
    },
    love: {
        name: '恋爱盲盒',
        subtitle: '缘分雷达',
        cards: 3,
        positions: ['我（恋爱磁场）', 'Ta（潜在特质）', '连接点（火花建议）'],
        description: '探测你与Ta之间的化学反应'
    },
    emotion: {
        name: '精神内耗',
        subtitle: '情绪止痛',
        cards: 2,
        positions: ['暗面（焦虑源）', '明面（自愈力量）'],
        description: '照亮内心的阴影，找到自愈的光芒'
    },
    escape: {
        name: '逃离计划',
        subtitle: '灵感方向',
        cards: 4,
        positions: ['Plan A', 'Plan B', 'Plan C', '灵魂归处（最终建议）'],
        description: '当你想要改变，宇宙会为你指引方向'
    },
    style: {
        name: '穿搭玄学',
        subtitle: 'OOTD指南',
        cards: 2,
        positions: ['里（内在气场）', '外（外在风格）'],
        description: '让你的穿搭与灵魂共振'
    },
    persona: {
        name: '剧本杀',
        subtitle: '人格侧写',
        cards: 3,
        positions: ['底色（他人眼中的我）', '真相（真实的我）', '高我（进化方向）'],
        description: '揭开面具，看见真实的自己'
    },
    timeline: {
        name: '时间胶囊',
        subtitle: '季度复盘',
        cards: 3,
        positions: ['过去（教训）', '现在（立足点）', '未来（转机）'],
        description: '回顾过去，把握现在，展望未来'
    }
}
