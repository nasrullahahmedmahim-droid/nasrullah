// 40 Different Outcomes Array
const outcomes = [
    { range: "10,000 - 25,000 BDT", text: "Is value really measured like this?" },
    { range: "25,000 - 40,000 BDT", text: "Income shouldn't define human worth." },
    { range: "40,000 - 60,000 BDT", text: "Tradition or pressure? You decide." },
    { range: "60,000 - 80,000 BDT", text: "Numbers don't measure love." },
    { range: "80,000 - 100,000 BDT", text: "Social constructs create invisible chains." },
    { range: "100,000 - 125,000 BDT", text: "Does this calculation feel right?" },
    { range: "125,000 - 150,000 BDT", text: "Financial status is not emotional value." },
    { range: "150,000 - 180,000 BDT", text: "Traditions evolve when questioned." },
    { range: "180,000 - 210,000 BDT", text: "Is this how we measure humans?" },
    { range: "210,000 - 240,000 BDT", text: "Social systems often normalize inequality." },
    { range: "240,000 - 270,000 BDT", text: "Love knows no price tags." },
    { range: "270,000 - 300,000 BDT", text: "Cultural practices need critical thought." },
    { range: "300,000 - 340,000 BDT", text: "Human dignity cannot be quantified." },
    { range: "340,000 - 380,000 BDT", text: "Are we progressing or regressing?" },
    { range: "380,000 - 420,000 BDT", text: "Financial metrics miss human metrics." },
    { range: "420,000 - 460,000 BDT", text: "Tradition without reflection is dangerous." },
    { range: "460,000 - 500,000 BDT", text: "Values vs. value - which matters more?" },
    { range: "500,000 - 550,000 BDT", text: "Social pressure creates invisible costs." },
    { range: "550,000 - 600,000 BDT", text: "Is this tradition worth preserving?" },
    { range: "600,000 - 650,000 BDT", text: "Human connections transcend calculations." },
    { range: "650,000 - 700,000 BDT", text: "Cultural evolution starts with questions." },
    { range: "700,000 - 750,000 BDT", text: "Financial worth vs. human worth." },
    { range: "750,000 - 800,000 BDT", text: "Some traditions need rethinking." },
    { range: "800,000 - 850,000 BDT", text: "Social norms aren't always normal." },
    { range: "850,000 - 900,000 BDT", text: "Progress requires uncomfortable questions." },
    { range: "900,000 - 950,000 BDT", text: "Tradition should serve humanity, not vice versa." },
    { range: "950,000 - 1,000,000 BDT", text: "Cultural practices need modern ethics." },
    { range: "1,000,000 - 1,100,000 BDT", text: "Human value cannot be calculated." },
    { range: "1,100,000 - 1,200,000 BDT", text: "Social change begins with awareness." },
    { range: "1,200,000 - 1,300,000 BDT", text: "Tradition without ethics is just habit." },
    { range: "1,300,000 - 1,400,000 BDT", text: "Financial metrics miss human connection." },
    { range: "1,400,000 - 1,500,000 BDT", text: "Cultural practices need moral evaluation." },
    { range: "1,500,000 - 1,600,000 BDT", text: "Human dignity has no price point." },
    { range: "1,600,000 - 1,700,000 BDT", text: "Social evolution requires courage." },
    { range: "1,700,000 - 1,800,000 BDT", text: "Tradition should enhance, not diminish." },
    { range: "1,800,000 - 1,900,000 BDT", text: "Financial status is temporary, human value is eternal." },
    { range: "1,900,000 - 2,000,000 BDT", text: "Cultural progress needs critical thinkers." },
    { range: "2,000,000 - 2,200,000 BDT", text: "Some traditions are worth breaking." },
    { range: "2,200,000 - 2,500,000 BDT", text: "Human connections cannot be commodified." }
];

// Random Insights Array
const randomInsights = [
    "Social systems often normalize inequality.",
    "Financial status is not emotional value.",
    "Traditions evolve when questioned.",
    "Cultural practices need modern ethics.",
    "Human dignity cannot be quantified.",
    "Social pressure creates invisible costs.",
    "Progress requires uncomfortable questions.",
    "Tradition should serve humanity, not vice versa.",
    "Cultural evolution starts with questions.",
    "Human value transcends financial metrics.",
    "Social norms aren't always normal.",
    "Change begins with awareness.",
    "Tradition without reflection is dangerous.",
    "Values vs. value - which matters more?",
    "Human connections transcend calculations.",
    "Cultural practices need moral evaluation.",
    "Social change begins with uncomfortable conversations.",
    "Financial worth vs. human worth.",
    "Some traditions need rethinking.",
    "Human dignity has no price point."
];

// DOM Elements
const introPage = document.getElementById('introPage');
const mainPage = document.getElementById('mainPage');
const enterBtn = document.getElementById('enterBtn');
const incomeInput = document.getElementById('income');
const fatherIncomeInput = document.getElementById('fatherIncome');
const calculateBtn = document.getElementById('calculateBtn');
const resultSection = document.getElementById('resultSection');
const dowryRange = document.getElementById('dowryRange');
const message = document.getElementById('message');
const insightBtn = document.getElementById('insightBtn');
const insightText = document.getElementById('insightText');

// Page Transition
enterBtn.addEventListener('click', () => {
    introPage.classList.remove('active');
    mainPage.classList.add('active');
});

// Calculator Logic
calculateBtn.addEventListener('click', calculateDowry);

function calculateDowry() {
    const income = parseFloat(incomeInput.value) || 0;
    const fatherIncome = parseFloat(fatherIncomeInput.value) || 0;
    
    if (income === 0 && fatherIncome === 0) {
        showMessage('Please enter at least one income value.');
        return;
    }
    
    // Step 2: Internal Logic
    const score = (income * 0.6) + (fatherIncome * 0.4);
    const tier = Math.floor(score / 10000);
    
    // Step 4: AI Selection
    const index = tier % 40;
    const result = outcomes[index];
    
    // Step 5: Output Display
    displayResult(result);
}

function displayResult(result) {
    dowryRange.textContent = result.range;
    message.textContent = result.text;
    
    resultSection.classList.remove('hidden');
    
    // Trigger animation
    setTimeout(() => {
        resultSection.classList.add('show');
    }, 100);
}

function showMessage(msg) {
    dowryRange.textContent = 'Error';
    message.textContent = msg;
    resultSection.classList.remove('hidden');
    setTimeout(() => {
        resultSection.classList.add('show');
    }, 100);
}

// Random Insight Generator
insightBtn.addEventListener('click', generateInsight);

function generateInsight() {
    const randomIndex = Math.floor(Math.random() * randomInsights.length);
    const insight = randomInsights[randomIndex];
    
    insightText.textContent = insight;
    insightText.classList.add('show');
    
    // Fade animation
    insightText.style.opacity = '0';
    setTimeout(() => {
        insightText.style.opacity = '1';
    }, 100);
}

// Input field animations
incomeInput.addEventListener('focus', () => {
    incomeInput.parentElement.style.transform = 'scale(1.02)';
});

incomeInput.addEventListener('blur', () => {
    incomeInput.parentElement.style.transform = 'scale(1)';
});

fatherIncomeInput.addEventListener('focus', () => {
    fatherIncomeInput.parentElement.style.transform = 'scale(1.02)';
});

fatherIncomeInput.addEventListener('blur', () => {
    fatherIncomeInput.parentElement.style.transform = 'scale(1)';
});

// Enter key support
incomeInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        fatherIncomeInput.focus();
    }
});

fatherIncomeInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        calculateDowry();
    }
});

// Button hover effects
calculateBtn.addEventListener('mouseenter', () => {
    calculateBtn.style.transform = 'translateY(-2px) scale(1.05)';
});

calculateBtn.addEventListener('mouseleave', () => {
    calculateBtn.style.transform = 'translateY(0) scale(1)';
});

enterBtn.addEventListener('mouseenter', () => {
    enterBtn.style.transform = 'translateY(-2px) scale(1.05)';
});

enterBtn.addEventListener('mouseleave', () => {
    enterBtn.style.transform = 'translateY(0) scale(1)';
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Set initial page state
    introPage.classList.add('active');
    
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
});
