let count = 0;
let target = 33;
let currentZikr = 'SubhanAllah';

const zikrs = {
    'SubhanAllah': {
        arabic: 'سُبْحَانَ اللّٰهِ',
        transliteration: 'SubhanAllah',
        meaning: 'Alloh pokdir'
    },
    'Alhamdulillah': {
        arabic: 'اَلْحَمْدُ لِلّٰهِ',
        transliteration: 'Alhamdulillah',
        meaning: 'Barcha maqtovlar Allohga'
    },
    'Allahu Akbar': {
        arabic: 'اَللّٰهُ اَكْبَرُ',
        transliteration: 'Allahu Akbar',
        meaning: 'Alloh buyukdir'
    }
};

function increment() {
    if (count < target) {
        count++;
        updateDisplay();
        playSound();
        
        if (count === target) {
            celebrate();
        }
    }
}

function updateDisplay() {
    document.getElementById('count').textContent = count;
    const progress = (count / target) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
}

function setTarget(newTarget) {
    target = newTarget;
    document.getElementById('target').textContent = target;
    updateDisplay();
}

function setZikr(zikr) {
    currentZikr = zikr;
    const zikrData = zikrs[zikr];
    document.getElementById('zikrText').innerHTML = `
        ${zikrData.arabic}<br>
        <small style="font-size: 14px; color: #999;">${zikrData.transliteration}</small>
    `;
}

function reset() {
    count = 0;
    updateDisplay();
}

function playSound() {
    // Vibration
    if ('vibrate' in navigator) {
        navigator.vibrate(50);
    }
}

function celebrate() {
    setTimeout(() => {
        alert('🎉 Tabriklaymiz! ' + target + ' marta zikr qildingiz!\n\n' + zikrs[currentZikr].meaning);
    }, 300);
}

// Init
setZikr('SubhanAllah');
updateDisplay();

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        increment();
    }
});
