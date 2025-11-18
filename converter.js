// Japanese Character Width Converter
// Converts between half-width (半角) and full-width (全角) characters

class CharacterWidthConverter {
    constructor() {
        // Half-width to Full-width Katakana mapping
        this.halfToFullKana = {
            'ｦ': 'ヲ', 'ｧ': 'ァ', 'ｨ': 'ィ', 'ｩ': 'ゥ', 'ｪ': 'ェ', 'ｫ': 'ォ',
            'ｬ': 'ャ', 'ｭ': 'ュ', 'ｮ': 'ョ', 'ｯ': 'ッ', 'ｰ': 'ー',
            'ｱ': 'ア', 'ｲ': 'イ', 'ｳ': 'ウ', 'ｴ': 'エ', 'ｵ': 'オ',
            'ｶ': 'カ', 'ｷ': 'キ', 'ｸ': 'ク', 'ｹ': 'ケ', 'ｺ': 'コ',
            'ｻ': 'サ', 'ｼ': 'シ', 'ｽ': 'ス', 'ｾ': 'セ', 'ｿ': 'ソ',
            'ﾀ': 'タ', 'ﾁ': 'チ', 'ﾂ': 'ツ', 'ﾃ': 'テ', 'ﾄ': 'ト',
            'ﾅ': 'ナ', 'ﾆ': 'ニ', 'ﾇ': 'ヌ', 'ﾈ': 'ネ', 'ﾉ': 'ノ',
            'ﾊ': 'ハ', 'ﾋ': 'ヒ', 'ﾌ': 'フ', 'ﾍ': 'ヘ', 'ﾎ': 'ホ',
            'ﾏ': 'マ', 'ﾐ': 'ミ', 'ﾑ': 'ム', 'ﾒ': 'メ', 'ﾓ': 'モ',
            'ﾔ': 'ヤ', 'ﾕ': 'ユ', 'ﾖ': 'ヨ',
            'ﾗ': 'ラ', 'ﾘ': 'リ', 'ﾙ': 'ル', 'ﾚ': 'レ', 'ﾛ': 'ロ',
            'ﾜ': 'ワ', 'ﾝ': 'ン', 'ﾞ': '゛', 'ﾟ': '゜',
            '｡': '。', '｢': '「', '｣': '」', '､': '、', '･': '・'
        };

        // Dakuten and Handakuten combinations for half-width
        this.dakutenMap = {
            'ｶ': 'ガ', 'ｷ': 'ギ', 'ｸ': 'グ', 'ｹ': 'ゲ', 'ｺ': 'ゴ',
            'ｻ': 'ザ', 'ｼ': 'ジ', 'ｽ': 'ズ', 'ｾ': 'ゼ', 'ｿ': 'ゾ',
            'ﾀ': 'ダ', 'ﾁ': 'ヂ', 'ﾂ': 'ヅ', 'ﾃ': 'デ', 'ﾄ': 'ド',
            'ﾊ': 'バ', 'ﾋ': 'ビ', 'ﾌ': 'ブ', 'ﾍ': 'ベ', 'ﾎ': 'ボ',
            'ｳ': 'ヴ'
        };

        this.handakutenMap = {
            'ﾊ': 'パ', 'ﾋ': 'ピ', 'ﾌ': 'プ', 'ﾍ': 'ペ', 'ﾎ': 'ポ'
        };

        // Create reverse mappings
        this.fullToHalfKana = {};
        Object.entries(this.halfToFullKana).forEach(([half, full]) => {
            this.fullToHalfKana[full] = half;
        });

        // Add dakuten/handakuten reverse mappings
        Object.entries(this.dakutenMap).forEach(([base, voiced]) => {
            this.fullToHalfKana[voiced] = base + 'ﾞ';
        });
        Object.entries(this.handakutenMap).forEach(([base, semiVoiced]) => {
            this.fullToHalfKana[semiVoiced] = base + 'ﾟ';
        });
    }

    /**
     * Convert character to full-width
     */
    toFullWidth(text) {
        if (!text) return '';

        let result = '';
        let i = 0;

        while (i < text.length) {
            const char = text[i];
            const nextChar = text[i + 1];

            // Check for half-width katakana with dakuten/handakuten
            if (nextChar === 'ﾞ' && this.dakutenMap[char]) {
                result += this.dakutenMap[char];
                i += 2;
                continue;
            }
            if (nextChar === 'ﾟ' && this.handakutenMap[char]) {
                result += this.handakutenMap[char];
                i += 2;
                continue;
            }

            // Half-width katakana to full-width
            if (this.halfToFullKana[char]) {
                result += this.halfToFullKana[char];
                i++;
                continue;
            }

            const code = char.charCodeAt(0);

            // Half-width ASCII alphanumeric and symbols (0x21-0x7E) to full-width
            if (code >= 0x21 && code <= 0x7E) {
                result += String.fromCharCode(code + 0xFEE0);
                i++;
                continue;
            }

            // Half-width space to full-width space
            if (char === ' ') {
                result += '\u3000'; // Full-width space
                i++;
                continue;
            }

            // Keep character as-is if no conversion rule
            result += char;
            i++;
        }

        return result;
    }

    /**
     * Convert character to half-width
     */
    toHalfWidth(text) {
        if (!text) return '';

        let result = '';

        for (let i = 0; i < text.length; i++) {
            const char = text[i];
            const code = char.charCodeAt(0);

            // Full-width katakana to half-width (with dakuten/handakuten)
            if (this.fullToHalfKana[char]) {
                result += this.fullToHalfKana[char];
                continue;
            }

            // Full-width ASCII alphanumeric and symbols (0xFF01-0xFF5E) to half-width
            if (code >= 0xFF01 && code <= 0xFF5E) {
                result += String.fromCharCode(code - 0xFEE0);
                continue;
            }

            // Full-width space to half-width space
            if (char === '\u3000') {
                result += ' ';
                continue;
            }

            // Keep character as-is if no conversion rule (e.g., Hiragana, Kanji)
            result += char;
        }

        return result;
    }
}

// Initialize converter
const converter = new CharacterWidthConverter();

// DOM elements
const inputText = document.getElementById('inputText');
const halfWidthOutput = document.getElementById('halfWidthOutput');
const fullWidthOutput = document.getElementById('fullWidthOutput');
const charCount = document.getElementById('charCount');
const copyHalfWidth = document.getElementById('copyHalfWidth');
const copyFullWidth = document.getElementById('copyFullWidth');
const notification = document.getElementById('notification');

// Update outputs when input changes
function updateOutputs() {
    const input = inputText.value;

    // Update character count
    const count = input.length;
    charCount.textContent = `${count} character${count !== 1 ? 's' : ''}`;

    // Convert and display
    halfWidthOutput.value = converter.toHalfWidth(input);
    fullWidthOutput.value = converter.toFullWidth(input);
}

// Copy to clipboard function
async function copyToClipboard(text, button) {
    try {
        await navigator.clipboard.writeText(text);

        // Visual feedback
        const originalText = button.innerHTML;
        button.classList.add('copied');
        button.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z"/>
            </svg>
            Copied!
        `;

        // Show notification
        showNotification();

        // Reset button after delay
        setTimeout(() => {
            button.classList.remove('copied');
            button.innerHTML = originalText;
        }, 2000);
    } catch (err) {
        console.error('Failed to copy:', err);
        alert('Failed to copy to clipboard. Please try again.');
    }
}

// Show notification
function showNotification() {
    notification.classList.add('show');
    setTimeout(() => {
        notification.classList.remove('show');
    }, 2000);
}

// Event listeners
inputText.addEventListener('input', updateOutputs);

copyHalfWidth.addEventListener('click', () => {
    copyToClipboard(halfWidthOutput.value, copyHalfWidth);
});

copyFullWidth.addEventListener('click', () => {
    copyToClipboard(fullWidthOutput.value, copyFullWidth);
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Set initial example text
    const exampleText = 'ｶﾀｶﾅ カタカナ ABC ＡＢＣ 123 １２３';
    inputText.value = exampleText;
    updateOutputs();
});
