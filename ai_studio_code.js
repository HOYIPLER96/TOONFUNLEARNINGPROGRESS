let currentLang = 'cn';
const stars = { cn: 5, en: 5, math: 5 };

const i18n = {
    cn: {
        title: "年终学习成长报告",
        labelStudent: "学生姓名",
        labelDate: "日期",
        labelSummary: "✨ 学习表现与评价汇总",
        quote: "“稳稳前进，就是最好的成长。加油！”"
    },
    en: {
        title: "Year-End Progress Report",
        labelStudent: "Student Name",
        labelDate: "Date",
        labelSummary: "✨ Learning Journey & Highlights",
        quote: "“Consistent effort leads to meaningful progress! Keep it up!”"
    }
};

function setLang(lang) {
    currentLang = lang;
    document.getElementById('btnCN').classList.toggle('btn-active', lang === 'cn');
    document.getElementById('btnEN').classList.toggle('btn-active', lang === 'en');
    update();
}

function setStar(sub, val) {
    stars[sub] = val;
    let sStr = "";
    for(let i=0; i<val; i++) sStr += "⭐";
    const outId = 'outStar' + (sub === 'math' ? 'Math' : sub.toUpperCase());
    document.getElementById(outId).innerText = sStr;
}

function update() {
    const data = i18n[currentLang];
    
    // 更新固定文本
    document.getElementById('titleReport').innerText = data.title;
    document.getElementById('labelStudent').innerText = data.labelStudent;
    document.getElementById('labelDate').innerText = data.labelDate;
    document.getElementById('labelSummary').innerText = data.labelSummary;
    document.getElementById('footerQuote').innerText = data.quote;
    document.getElementById('curDate').innerText = new Date().toLocaleDateString();

    // 更新个人资料
    document.getElementById('outName').innerText = document.getElementById('inName').value || (currentLang === 'cn' ? "学生姓名" : "Student Name");
    document.getElementById('outYear').innerText = document.getElementById('inYear').value;
    
    // 核心逻辑：自动隐藏空栏目
    const subjects = ['CN', 'EN', 'Math'];
    subjects.forEach(sub => {
        const inputVal = document.getElementById('cmt' + sub).value.trim();
        const section = document.getElementById('sec-' + sub.toLowerCase());
        const outputText = document.getElementById('outCmt' + sub);

        if (inputVal === "") {
            section.classList.add('hidden-section');
        } else {
            section.classList.remove('hidden-section');
            outputText.innerText = inputVal;
            outputText.style.fontStyle = (currentLang === 'en') ? 'italic' : 'normal';
        }
    });
}

// 初始化日期和视图
document.addEventListener('DOMContentLoaded', update);