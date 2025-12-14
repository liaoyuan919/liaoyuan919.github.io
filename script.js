const aminoAcids = [
    // (1) Non-polar, aliphatic
    { name: "Glycine", zhName: "甘氨酸", code3: "Gly", code1: "G", pI: 5.97, category: "nonpolar", desc: "最简单的氨基酸，R基团只是一个氢原子。非常灵活。", color: "#fbc2eb" },
    { name: "Alanine", zhName: "丙氨酸", code3: "Ala", code1: "A", pI: 6.00, category: "nonpolar", desc: "R基团是一个甲基 (-CH3)。非常常见。", color: "#fbc2eb" },
    { name: "Valine", zhName: "缬氨酸", code3: "Val", code1: "V", pI: 5.96, category: "nonpolar", desc: "支链氨基酸，疏水性强。", color: "#fbc2eb" },
    { name: "Leucine", zhName: "亮氨酸", code3: "Leu", code1: "L", pI: 5.98, category: "nonpolar", desc: "最常见的氨基酸之一，疏水性强。", color: "#fbc2eb" },
    { name: "Isoleucine", zhName: "异亮氨酸", code3: "Ile", code1: "I", pI: 6.02, category: "nonpolar", desc: "亮氨酸的异构体，有两个手性中心。", color: "#fbc2eb" },
    { name: "Methionine", zhName: "甲硫氨酸", code3: "Met", code1: "M", pI: 5.74, category: "nonpolar", desc: "含硫氨基酸，通常是蛋白质合成的起始氨基酸。", color: "#fbc2eb" },
    { name: "Proline", zhName: "脯氨酸", code3: "Pro", code1: "P", pI: 6.30, category: "nonpolar", desc: "唯一的亚氨基酸，侧链与主链氮原子相连形成环。", color: "#fbc2eb" },

    // (2) Aromatic
    { name: "Phenylalanine", zhName: "苯丙氨酸", code3: "Phe", code1: "F", pI: 5.48, category: "aromatic", desc: "含有苯环，疏水性强。", color: "#fa709a" },
    { name: "Tyrosine", zhName: "酪氨酸", code3: "Tyr", code1: "Y", pI: 5.66, category: "aromatic", desc: "含有酚羟基，可以被磷酸化。", color: "#fa709a" },
    { name: "Tryptophan", zhName: "色氨酸", code3: "Trp", code1: "W", pI: 5.89, category: "aromatic", desc: "含有吲哚基团，体积最大，能吸收紫外线。", color: "#fa709a" },

    // (3) Polar, uncharged
    { name: "Serine", zhName: "丝氨酸", code3: "Ser", code1: "S", pI: 5.68, category: "polar", desc: "含有羟基，极性，常出现在活性中心。", color: "#84fab0" },
    { name: "Threonine", zhName: "苏氨酸", code3: "Thr", code1: "T", pI: 5.87, category: "polar", desc: "含有羟基，有两个手性中心。", color: "#84fab0" },
    { name: "Cysteine", zhName: "半胱氨酸", code3: "Cys", code1: "C", pI: 5.07, category: "polar", desc: "含有巯基 (-SH)，能形成二硫键。", color: "#84fab0" },
    { name: "Asparagine", zhName: "天冬酰胺", code3: "Asn", code1: "N", pI: 5.41, category: "polar", desc: "天冬氨酸的酰胺衍生物。", color: "#84fab0" },
    { name: "Glutamine", zhName: "谷氨酰胺", code3: "Gln", code1: "Q", pI: 5.65, category: "polar", desc: "谷氨酸的酰胺衍生物，是血液中含量最丰富的氨基酸。", color: "#84fab0" },

    // (4) Negatively charged (Acidic)
    { name: "Aspartate", zhName: "天冬氨酸", code3: "Asp", code1: "D", pI: 2.77, category: "acidic", desc: "侧链含有羧基，生理pH下带负电。", color: "#ff9a9e" },
    { name: "Glutamate", zhName: "谷氨酸", code3: "Glu", code1: "E", pI: 3.22, category: "acidic", desc: "侧链含有羧基，是主要的中枢神经兴奋性递质。", color: "#ff9a9e" },

    // (5) Positively charged (Basic)
    { name: "Lysine", zhName: "赖氨酸", code3: "Lys", code1: "K", pI: 9.74, category: "basic", desc: "侧链含有伯胺基，带正电。", color: "#a18cd1" },
    { name: "Arginine", zhName: "精氨酸", code3: "Arg", code1: "R", pI: 10.76, category: "basic", desc: "侧链含有胍基，是碱性最强的氨基酸。", color: "#a18cd1" },
    { name: "Histidine", zhName: "组氨酸", code3: "His", code1: "H", pI: 7.59, category: "basic", desc: "侧链含有咪唑基，pKa接近生理pH，具有缓冲作用。", color: "#a18cd1" }
];

const categoryNames = {
    "nonpolar": "非极性 / 脂肪族",
    "aromatic": "芳香族",
    "polar": "极性 / 不带电",
    "acidic": "酸性 (负电荷)",
    "basic": "碱性 (正电荷)"
};

const cardGrid = document.getElementById('card-grid');
const modal = document.getElementById('modal');
const modalDetails = document.getElementById('modal-details');
const closeBtn = document.querySelector('.close-btn');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderCards(filter = 'all') {
    cardGrid.innerHTML = '';
    const filteredAAs = filter === 'all' 
        ? aminoAcids 
        : aminoAcids.filter(aa => aa.category === filter);

    filteredAAs.forEach(aa => {
        const card = document.createElement('div');
        card.className = 'card';
        card.onclick = () => showDetails(aa);

        card.innerHTML = `
            <div class="card-header">
                <div class="aa-symbol">${aa.code1}</div>
                <div class="aa-abbr">${aa.code3}</div>
            </div>
            <div class="card-body">
                <h3 class="aa-name">${aa.zhName}</h3>
                <span class="aa-category cat-${aa.category}">${categoryNames[aa.category]}</span>
                <p style="font-size: 0.8rem; color: #999;">${aa.name}</p>
            </div>
        `;
        cardGrid.appendChild(card);
    });
}

// Function to generate a simple "cartoon" structure SVG
function getStructureSVG(aa) {
    // CPK Colors (approximate for cute style)
    const C = "#555";
    const O = "#ff6b6b";
    const N = "#4ecdc4";
    const S = "#f9ca24";
    const StrokeWidth = 6;

    let sc = ""; // Side chain SVG content
    // Origin for Alpha Carbon is cx="100" cy="100"

    // Helper for atoms
    const atom = (x, y, color, label="") => 
        `<circle cx="${x}" cy="${y}" r="8" fill="${color}" />` + 
        (label ? `<text x="${x}" y="${y+4}" text-anchor="middle" fill="white" font-size="10" font-weight="bold">${label}</text>` : "");
    
    // Helper for bonds
    const bond = (x1, y1, x2, y2, color=C) => 
        `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${StrokeWidth}" stroke-linecap="round" />`;

    switch(aa.code3) {
        case 'Gly': // -H
             sc = bond(100,100, 100, 70) + atom(100, 70, "#777", "H");
             break;
        case 'Ala': // -CH3
             sc = bond(100,100, 100, 60) + atom(100, 60, C);
             break;
        case 'Val': // -CH-(CH3)2
             sc = bond(100,100, 100, 70) + bond(100,70, 80, 50) + bond(100,70, 120, 50) +
                  atom(100, 70, C) + atom(80, 50, C) + atom(120, 50, C);
             break;
        case 'Leu': // -CH2-CH-(CH3)2
             sc = bond(100,100, 100, 75) + bond(100,75, 100, 50) + bond(100,50, 80, 30) + bond(100,50, 120, 30) +
                  atom(100, 75, C) + atom(100, 50, C) + atom(80, 30, C) + atom(120, 30, C);
             break;
        case 'Ile': // -CH(CH3)-CH2-CH3
             sc = bond(100,100, 100, 70) + bond(100,70, 125, 60) + bond(100,70, 85, 50) + bond(85,50, 85, 25) +
                  atom(100, 70, C) + atom(125, 60, C) + atom(85, 50, C) + atom(85, 25, C);
             break;
        case 'Met': // -CH2-CH2-S-CH3
             sc = bond(100,100, 100, 80) + bond(100,80, 100, 60) + bond(100,60, 100, 40, S) + bond(100,40, 100, 20) +
                  atom(100, 80, C) + atom(100, 60, C) + atom(100, 40, S, "S") + atom(100, 20, C);
             break;
        case 'Phe': // -CH2-Phenyl
             sc = bond(100,100, 100, 80) + 
                  // Ring
                  bond(100,80, 80,65) + bond(80,65, 80,40) + bond(80,40, 100,25) + 
                  bond(100,25, 120,40) + bond(120,40, 120,65) + bond(120,65, 100,80) +
                  atom(100, 80, C) + atom(80, 65, C) + atom(80, 40, C) + 
                  atom(100, 25, C) + atom(120, 40, C) + atom(120, 65, C);
             break;
        case 'Tyr': // -CH2-Phenyl-OH
             sc = bond(100,100, 100, 80) + 
                  bond(100,80, 80,65) + bond(80,65, 80,40) + bond(80,40, 100,25) + 
                  bond(100,25, 120,40) + bond(120,40, 120,65) + bond(120,65, 100,80) +
                  bond(100,25, 100, 10, O) + // OH
                  atom(100, 80, C) + atom(80, 65, C) + atom(80, 40, C) + 
                  atom(100, 25, C) + atom(120, 40, C) + atom(120, 65, C) + atom(100, 10, O, "O");
             break;
        case 'Trp': // -CH2-Indole
             sc = bond(100,100, 100, 80) + 
                  // 5-ring
                  bond(100,80, 85,70) + bond(85,70, 85,50) + bond(85,50, 100,40) + bond(100,40, 115,50) + bond(115,50, 100,80) +
                  // 6-ring attached
                  bond(100,40, 100,20) + bond(100,20, 120,10) + bond(120,10, 140,25) + bond(140,25, 140,45) + bond(140,45, 115,50) +
                  atom(100, 80, C) + atom(85, 70, C) + atom(85, 50, N, "N") + atom(100, 40, C) +
                  atom(100, 20, C) + atom(120, 10, C) + atom(140, 25, C) + atom(140, 45, C) + atom(115, 50, C);
             break;
        case 'Ser': // -CH2-OH
             sc = bond(100,100, 100, 70) + bond(100,70, 120, 60, O) +
                  atom(100, 70, C) + atom(120, 60, O, "O");
             break;
        case 'Thr': // -CH(OH)-CH3
             sc = bond(100,100, 100, 70) + bond(100,70, 120, 80) + bond(100,70, 80, 60, O) +
                  atom(100, 70, C) + atom(120, 80, C) + atom(80, 60, O, "O");
             break;
        case 'Cys': // -CH2-SH
             sc = bond(100,100, 100, 70) + bond(100,70, 120, 60, S) +
                  atom(100, 70, C) + atom(120, 60, S, "S");
             break;
        case 'Asn': // -CH2-C(=O)NH2
             sc = bond(100,100, 100, 70) + bond(100,70, 100, 50) + 
                  bond(100,50, 80, 40, O) + bond(100,50, 120, 40, N) +
                  atom(100, 70, C) + atom(100, 50, C) + atom(80, 40, O, "O") + atom(120, 40, N, "N");
             break;
        case 'Gln': // -CH2-CH2-C(=O)NH2
             sc = bond(100,100, 100, 80) + bond(100,80, 100, 60) + bond(100,60, 100, 40) +
                  bond(100,40, 80, 30, O) + bond(100,40, 120, 30, N) +
                  atom(100, 80, C) + atom(100, 60, C) + atom(100, 40, C) + atom(80, 30, O, "O") + atom(120, 30, N, "N");
             break;
        case 'Asp': // -CH2-COO-
             sc = bond(100,100, 100, 70) + bond(100,70, 100, 50) + 
                  bond(100,50, 80, 40, O) + bond(100,50, 120, 40, O) +
                  atom(100, 70, C) + atom(100, 50, C) + atom(80, 40, O, "O") + atom(120, 40, O, "O");
             break;
        case 'Glu': // -CH2-CH2-COO-
             sc = bond(100,100, 100, 80) + bond(100,80, 100, 60) + bond(100,60, 100, 40) +
                  bond(100,40, 80, 30, O) + bond(100,40, 120, 30, O) +
                  atom(100, 80, C) + atom(100, 60, C) + atom(100, 40, C) + atom(80, 30, O, "O") + atom(120, 30, O, "O");
             break;
        case 'Lys': // -(CH2)4-NH3+
             sc = bond(100,100, 100, 85) + bond(100,85, 100, 70) + bond(100,70, 100, 55) + bond(100,55, 100, 40) + bond(100,40, 100, 25, N) +
                  atom(100, 85, C) + atom(100, 70, C) + atom(100, 55, C) + atom(100, 40, C) + atom(100, 25, N, "N");
             break;
        case 'Arg': // -(CH2)3-NH-C(NH2)=NH2+
             sc = bond(100,100, 100, 85) + bond(100,85, 100, 70) + bond(100,70, 100, 55) + 
                  bond(100,55, 100, 40, N) + bond(100,40, 100, 25) + 
                  bond(100,25, 85, 15, N) + bond(100,25, 115, 15, N) +
                  atom(100, 85, C) + atom(100, 70, C) + atom(100, 55, C) + 
                  atom(100, 40, N, "N") + atom(100, 25, C) + atom(85, 15, N, "N") + atom(115, 15, N, "N");
             break;
        case 'His': // -CH2-Imidazole
             sc = bond(100,100, 100, 80) + 
                  // Ring
                  bond(100,80, 85, 65) + bond(85, 65, 95, 50, N) + bond(95, 50, 115, 50) + bond(115, 50, 125, 65, N) + bond(125, 65, 100, 80) +
                  atom(100, 80, C) + atom(85, 65, C) + atom(95, 50, N, "N") + atom(115, 50, C) + atom(125, 65, N, "N");
             break;
        case 'Pro': // Cyclic
             // Connects to N(60, 130) from Alpha(100,100)
             // Alpha -> CH2 -> CH2 -> CH2 -> N
             sc = bond(100,100, 120, 110) + bond(120,110, 110, 140) + bond(110,140, 75, 140) + bond(75, 140, 60, 130) +
                  atom(120, 110, C) + atom(110, 140, C) + atom(75, 140, C);
             break;
    }

    // A generic "backbone" cartoon
    const backbone = `
        <!-- Alpha Carbon -->
        <circle cx="100" cy="100" r="12" fill="#333" />
        <text x="100" y="104" text-anchor="middle" fill="white" font-size="10" font-weight="bold">α</text>
        
        <!-- Amine Group (NH2) -->
        <line x1="100" y1="100" x2="60" y2="130" stroke="${N}" stroke-width="${StrokeWidth}" stroke-linecap="round" />
        <circle cx="60" cy="130" r="10" fill="${N}" />
        <text x="60" y="134" text-anchor="middle" fill="white" font-size="8" font-weight="bold">N</text>

        <!-- Carboxyl Group (COOH) -->
        <line x1="100" y1="100" x2="140" y2="130" stroke="${O}" stroke-width="${StrokeWidth}" stroke-linecap="round" />
        <circle cx="140" cy="130" r="10" fill="${O}" />
        <text x="140" y="134" text-anchor="middle" fill="white" font-size="8" font-weight="bold">C</text>
    `;

    return `
        <svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            ${sc}
            ${backbone}
        </svg>
    `;
}

function showDetails(aa) {
    modalDetails.innerHTML = `
        <div style="margin-bottom: 20px;">
            ${getStructureSVG(aa)}
        </div>
        <h2 style="color: ${aa.color}; margin: 0;">${aa.zhName} (${aa.name})</h2>
        <div style="font-size: 3rem; font-weight: bold; color: #555; margin: 10px 0;">
            ${aa.code1} <span style="font-size: 1.5rem; color: #999;">${aa.code3}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">分类:</span>
            <span class="detail-value">${categoryNames[aa.category]}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">等电点 (pI):</span>
            <span class="detail-value">${aa.pI}</span>
        </div>
        <div style="margin-top: 20px; text-align: left; background: #f9f9f9; padding: 15px; border-radius: 10px;">
            <strong>特征:</strong>
            <p style="margin-top: 5px; color: #666;">${aa.desc}</p>
        </div>
    `;
    modal.classList.remove('hidden');
}

closeBtn.onclick = () => {
    modal.classList.add('hidden');
};

filterBtns.forEach(btn => {
    // Skip the quiz button for filter logic
    if (btn.id === 'btn-quiz') return;

    btn.addEventListener('click', () => {
        // Remove active class from all filter buttons (but not quiz button)
        document.querySelectorAll('.filter-btn:not(#btn-quiz)').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderCards(btn.dataset.category);
    });
});

// Initial Render
renderCards();

/* --- Quiz Logic --- */

const btnQuiz = document.getElementById('btn-quiz');
const quizModal = document.getElementById('quiz-modal');
const quizContainer = document.getElementById('quiz-container');
const closeQuizBtn = document.querySelector('.close-quiz-btn');

btnQuiz.onclick = () => {
    startQuiz();
    quizModal.classList.remove('hidden');
};

closeQuizBtn.onclick = () => {
    quizModal.classList.add('hidden');
};

// Close quiz modal when clicking outside
window.onclick = (event) => {
    if (event.target === modal) {
        modal.classList.add('hidden');
    }
    if (event.target === quizModal) {
        quizModal.classList.add('hidden');
    }
};

function startQuiz() {
    generateQuestion();
}

function generateQuestion() {
    const correctAA = aminoAcids[Math.floor(Math.random() * aminoAcids.length)];
    
    let distractors = [];
    while (distractors.length < 3) {
        let randomAA = aminoAcids[Math.floor(Math.random() * aminoAcids.length)];
        if (randomAA !== correctAA && !distractors.includes(randomAA)) {
            distractors.push(randomAA);
        }
    }
    
    let options = [correctAA, ...distractors];
    options.sort(() => Math.random() - 0.5);

    // Types: 0: Name->Code3, 1: Name->Code1, 2: Code3->Name, 3: Structure->Name
    const type = Math.floor(Math.random() * 4);
    
    let questionHTML = '';
    let getOptionLabel = (aa) => aa.zhName; 

    if (type === 0) {
        questionHTML = `<div style="font-size: 2rem; margin-bottom: 10px;">${correctAA.zhName}</div>的三字母缩写是?`;
        getOptionLabel = (aa) => aa.code3;
    } else if (type === 1) {
        questionHTML = `<div style="font-size: 2rem; margin-bottom: 10px;">${correctAA.zhName}</div>的单字母缩写是?`;
        getOptionLabel = (aa) => aa.code1;
    } else if (type === 2) {
        questionHTML = `缩写 <strong style="font-size: 1.5rem;">${correctAA.code3}</strong> 代表哪个氨基酸?`;
        getOptionLabel = (aa) => aa.zhName;
    } else if (type === 3) {
        questionHTML = `下图是哪个氨基酸的结构?<br>${getStructureSVG(correctAA)}`;
        getOptionLabel = (aa) => `${aa.zhName} (${aa.code3})`;
    }

    quizContainer.innerHTML = `
        <div class="quiz-question">${questionHTML}</div>
        <div class="quiz-options">
            ${options.map((aa) => `
                <button class="quiz-option" onclick="checkAnswer(this, '${aa.name}', '${correctAA.name}')">
                    ${getOptionLabel(aa)}
                </button>
            `).join('')}
        </div>
        <div id="quiz-feedback" class="quiz-feedback"></div>
        <button id="quiz-next-btn" class="quiz-next-btn" onclick="startQuiz()">下一题 ➔</button>
    `;
}

function checkAnswer(btn, selectedName, correctName) {
    const feedback = document.getElementById('quiz-feedback');
    const nextBtn = document.getElementById('quiz-next-btn');
    const allBtns = document.querySelectorAll('.quiz-option');

    allBtns.forEach(b => b.disabled = true);

    if (selectedName === correctName) {
        btn.classList.add('correct');
        feedback.innerHTML = "🎉 回答正确！太棒了！";
        feedback.style.color = "#2ecc71";
    } else {
        btn.classList.add('wrong');
        const correctAA = aminoAcids.find(a => a.name === correctName);
        feedback.innerHTML = `❌ 哎呀，错了。<br>正确答案是: <strong>${correctAA.zhName} (${correctAA.code3})</strong>`;
        feedback.style.color = "#e74c3c";
    }
    
    nextBtn.style.display = 'inline-block';
}

window.checkAnswer = checkAnswer;
window.startQuiz = startQuiz;
