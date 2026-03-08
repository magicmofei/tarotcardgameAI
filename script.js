// 游戏状态
let gameState = {
    currentSpread: null,
    selectedCards: [],
    shuffledDeck: [],
    cardsNeeded: 0
};

// 牌阵配置
const SPREADS = {
    cosmic: {
        name: '宇宙回响',
        subtitle: '今日能量',
        cards: 1,
        positions: ['今日主旋律'],
        layout: 'single',
        description: '探索今日的能量流动，获取行动指南'
    },
    career: {
        name: '职场外挂',
        subtitle: '副本攻略',
        cards: 3,
        positions: ['当前装备（核心优势）', '关卡障碍（目前卡点）', '通关掉落（预期收益）'],
        layout: 'pyramid',
        description: '像打游戏一样攻略职场，找到你的通关秘籍'
    },
    love: {
        name: '恋爱盲盒',
        subtitle: '缘分雷达',
        cards: 3,
        positions: ['我（恋爱磁场）', 'Ta（潜在特质）', '连接点（火花建议）'],
        layout: 'v-shape',
        description: '探测你与Ta之间的化学反应'
    },
    emotion: {
        name: '精神内耗',
        subtitle: '情绪止痛',
        cards: 2,
        positions: ['暗面（焦虑源）', '明面（自愈力量）'],
        layout: 'shadow-light',
        description: '照亮内心的阴影，找到自愈的光芒',
        healingQuote: '每一次内耗，都是灵魂在寻找出口'
    },
    escape: {
        name: '逃离计划',
        subtitle: '灵感方向',
        cards: 4,
        positions: ['Plan A', 'Plan B', 'Plan C', '灵魂归处（最终建议）'],
        layout: 'compass',
        description: '当你想要改变，宇宙会为你指引方向'
    },
    style: {
        name: '穿搭玄学',
        subtitle: 'OOTD指南',
        cards: 2,
        positions: ['里（内在气场）', '外（外在风格）'],
        layout: 'mirror',
        description: '让你的穿搭与灵魂共振',
        styleGuide: true
    },
    persona: {
        name: '剧本杀',
        subtitle: '人格侧写',
        cards: 3,
        positions: ['底色（他人眼中的我）', '真相（真实的我）', '高我（进化方向）'],
        layout: 'triangle',
        description: '揭开面具，看见真实的自己'
    },
    timeline: {
        name: '时间胶囊',
        subtitle: '季度复盘',
        cards: 3,
        positions: ['过去（教训）', '现在（立足点）', '未来（转机）'],
        layout: 'timeline',
        description: '回顾过去，把握现在，展望未来'
    }
};

// 初始化游戏
function initGame() {
    const spreadBtns = document.querySelectorAll('.spread-btn');
    const resetBtn = document.getElementById('resetBtn');
    const resetBtn2 = document.getElementById('resetBtn2');
    
    spreadBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const spreadType = btn.dataset.spread;
            startSpread(spreadType);
        });
    });
    
    resetBtn.addEventListener('click', resetGame);
    resetBtn2.addEventListener('click', resetGame);
}

// 开始占卜
function startSpread(spreadType) {
    gameState.currentSpread = spreadType;
    gameState.selectedCards = [];
    gameState.cardsNeeded = SPREADS[spreadType].cards;
    gameState.shuffledDeck = shuffleDeck();
    
    // 切换界面
    document.getElementById('startScreen').classList.add('hidden');
    document.getElementById('drawScreen').classList.remove('hidden');
    
    // 更新提示
    document.getElementById('cardCount').textContent = gameState.cardsNeeded;
    
    // 生成卡牌
    generateCards();
}

// 洗牌
function shuffleDeck() {
    const deck = [...TAROT_CARDS];
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
}

// 生成卡牌
function generateCards() {
    const container = document.getElementById('cardsContainer');
    container.innerHTML = '';
    
    // 显示10张牌供选择
    const cardsToShow = gameState.shuffledDeck.slice(0, 10);
    
    cardsToShow.forEach((card, index) => {
        const cardElement = document.createElement('div');
        cardElement.className = 'card';
        cardElement.dataset.cardId = card.id;
        
        // 随机决定是否逆位
        const isReversed = Math.random() > 0.5;
        cardElement.dataset.reversed = isReversed;
        
        cardElement.innerHTML = `
            <div class="card-back">🔮</div>
            <div class="card-front">
                <img src="${card.image}" alt="${card.name}" style="${isReversed ? 'transform: rotate(180deg);' : ''}">
            </div>
        `;
        
        cardElement.addEventListener('click', () => selectCard(cardElement, card, isReversed));
        container.appendChild(cardElement);
    });
}

// 选择卡牌
function selectCard(cardElement, card, isReversed) {
    if (cardElement.classList.contains('selected')) return;
    if (gameState.selectedCards.length >= gameState.cardsNeeded) return;
    
    cardElement.classList.add('selected');
    gameState.selectedCards.push({
        card: card,
        reversed: isReversed,
        element: cardElement
    });
    
    // 如果选够了牌，显示结果
    if (gameState.selectedCards.length === gameState.cardsNeeded) {
        setTimeout(() => {
            showResults();
        }, 1000);
    }
}

// 显示结果
function showResults() {
    const spread = SPREADS[gameState.currentSpread];
    
    // 切换界面
    document.getElementById('drawScreen').classList.add('hidden');
    document.getElementById('resultScreen').classList.remove('hidden');
    
    // 显示选中的牌
    const resultCardsContainer = document.getElementById('resultCards');
    resultCardsContainer.innerHTML = '';
    
    gameState.selectedCards.forEach((selected, index) => {
        const resultCard = document.createElement('div');
        resultCard.className = 'result-card';
        
        const position = spread.positions[index];
        const card = selected.card;
        const isReversed = selected.reversed;
        
        resultCard.innerHTML = `
            <div class="result-card-image">
                <img src="${card.image}" alt="${card.name}" style="${isReversed ? 'transform: rotate(180deg);' : ''}">
            </div>
            <div class="result-card-position">${position}</div>
            <div class="result-card-name">${card.name}${isReversed ? ' (逆位)' : ''}</div>
        `;
        
        resultCardsContainer.appendChild(resultCard);
    });
    
    // 生成解读
    generateInterpretation();
}

// 生成解读
function generateInterpretation() {
    const interpretationContainer = document.getElementById('interpretation');
    interpretationContainer.innerHTML = '';
    
    const spread = SPREADS[gameState.currentSpread];
    
    // 添加牌阵描述
    const descSection = document.createElement('div');
    descSection.className = 'interpretation-section spread-description';
    descSection.innerHTML = `
        <h3>${spread.name} · ${spread.subtitle}</h3>
        <p style="font-style: italic; color: var(--text-dim);">${spread.description}</p>
    `;
    interpretationContainer.appendChild(descSection);
    
    // 如果是情绪牌阵，添加治愈金句
    if (spread.healingQuote) {
        const quoteSection = document.createElement('div');
        quoteSection.className = 'healing-quote';
        quoteSection.innerHTML = `<p>"${spread.healingQuote}"</p>`;
        interpretationContainer.appendChild(quoteSection);
    }
    
    // 为每张牌生成解读
    gameState.selectedCards.forEach((selected, index) => {
        const card = selected.card;
        const isReversed = selected.reversed;
        const position = spread.positions[index];
        const meaning = isReversed ? card.reversed : card.upright;
        
        const section = document.createElement('div');
        section.className = 'interpretation-section';
        
        // 根据牌阵类型选择显示的内容
        let contentHTML = `
            <h3>${position}</h3>
            <h4>${card.name}${isReversed ? ' (逆位)' : ''}</h4>
            <p><strong>关键词：</strong>${card.keywords.join('、')}</p>
            <p>${meaning.general}</p>
        `;
        
        // 特定牌阵显示特定内容
        if (gameState.currentSpread === 'career' && meaning.career) {
            contentHTML += `<p><strong>职场启示：</strong>${meaning.career}</p>`;
        } else if (gameState.currentSpread === 'love' && meaning.love) {
            contentHTML += `<p><strong>爱情指引：</strong>${meaning.love}</p>`;
        } else if (gameState.currentSpread === 'style' && spread.styleGuide) {
            contentHTML += `<p><strong>风格建议：</strong>${getStyleSuggestion(card, isReversed)}</p>`;
        }
        
        if (meaning.advice) {
            contentHTML += `<p><strong>建议：</strong>${meaning.advice}</p>`;
        }
        
        section.innerHTML = contentHTML;
        interpretationContainer.appendChild(section);
    });
    
    // 添加综合解读
    const summarySection = document.createElement('div');
    summarySection.className = 'interpretation-section summary-section';
    summarySection.innerHTML = `
        <h3>✦ 综合解读</h3>
        <p>${generateSummary()}</p>
    `;
    interpretationContainer.appendChild(summarySection);
}

// 获取穿搭风格建议
function getStyleSuggestion(card, isReversed) {
    const styleMap = {
        0: { color: '明亮色系、白色', style: '休闲随性、街头风' },
        1: { color: '撞色、亮色系', style: '利落剪裁、现代感' },
        2: { color: '神秘蓝、银色', style: '优雅知性、轻奢风' },
        3: { color: '大地色、粉色系', style: '温柔浪漫、田园风' },
        4: { color: '深色系、红色', style: '正式挺括、权威感' },
        5: { color: '经典色、米色', style: '传统优雅、学院风' },
        6: { color: '粉色、玫瑰金', style: '甜美浪漫、约会装' },
        7: { color: '黑白配、金属色', style: '帅气利落、运动风' },
        8: { color: '暖色调、橙色', style: '温暖柔和、舒适风' },
        9: { color: '灰色、深蓝', style: '低调内敛、极简风' },
        10: { color: '彩虹色、金色', style: '大胆混搭、个性风' },
        11: { color: '黑白、对称设计', style: '简约利落、职业装' },
        12: { color: '反转色、特殊剪裁', style: '前卫实验、艺术感' },
        13: { color: '黑色、深色系', style: '酷感十足、暗黑风' },
        14: { color: '渐变色、中性色', style: '平衡和谐、通勤风' },
        15: { color: '深红、黑色', style: '性感魅惑、派对装' },
        16: { color: '破洞、撞色', style: '叛逆不羁、朋克风' },
        17: { color: '浅蓝、白色', style: '清新自然、仙气飘飘' },
        18: { color: '紫色、银色', style: '神秘梦幻、夜店风' },
        19: { color: '黄色、亮色', style: '活力四射、度假风' },
        20: { color: '纯白、光感面料', style: '纯净高级、仪式感' },
        21: { color: '全色系、华丽装饰', style: '完美搭配、盛装出席' }
    };
    
    const suggestion = styleMap[card.id] || { color: '跟随直觉', style: '做自己' };
    return `色彩：${suggestion.color}；风格：${suggestion.style}${isReversed ? '（可以尝试反向搭配或低调处理）' : ''}`;
}

// 生成综合解读
function generateSummary() {
    const spread = SPREADS[gameState.currentSpread];
    const cards = gameState.selectedCards;
    
    const summaries = {
        cosmic: `${cards[0].card.name}为你揭示了今日的能量主旋律。让这股能量引导你的行动，相信宇宙的安排。`,
        
        career: `在职场这个副本中，${cards[0].card.name}是你的核心装备，${cards[1].card.name}揭示了当前的关卡障碍，而${cards[2].card.name}预示着通关后的收益。像玩游戏一样，找准策略，你就能顺利通关。`,
        
        love: `在爱情的雷达上，${cards[0].card.name}代表你的磁场能量，${cards[1].card.name}反映Ta的特质，而${cards[2].card.name}则是你们之间的连接点。理解这些信息，让缘分自然发生。`,
        
        emotion: `${cards[0].card.name}照亮了你内心的阴影面，而${cards[1].card.name}则是你自愈的力量源泉。${spread.healingQuote || '接纳阴影，拥抱光明，你就能找到内心的平静。'}`,
        
        escape: `宇宙为你展示了多个可能性：${cards[0].card.name}、${cards[1].card.name}、${cards[2].card.name}，而${cards[3].card.name}指向你灵魂真正渴望的方向。倾听内心，做出选择。`,
        
        style: `今天，${cards[0].card.name}代表你的内在气场，${cards[1].card.name}建议你的外在风格。让穿搭成为表达自我的方式，内外合一才是最美的状态。`,
        
        persona: `${cards[0].card.name}是他人眼中的你，${cards[1].card.name}揭示了真实的你，而${cards[2].card.name}指向你进化的方向。认识自己，是一切改变的开始。`,
        
        timeline: `回顾这段时光，${cards[0].card.name}是过去的教训，${cards[1].card.name}是现在的立足点，${cards[2].card.name}预示着未来的转机。时间是最好的老师，每一步都算数。`
    };
    
    return summaries[gameState.currentSpread] || '';
}

// 重置游戏
function resetGame() {
    gameState = {
        currentSpread: null,
        selectedCards: [],
        shuffledDeck: [],
        cardsNeeded: 0
    };
    
    document.getElementById('startScreen').classList.remove('hidden');
    document.getElementById('drawScreen').classList.add('hidden');
    document.getElementById('resultScreen').classList.add('hidden');
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', initGame);
