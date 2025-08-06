// API 키 저장 및 불러오기
const apiKeyInput = document.getElementById('api-key');
const saveApiKeyBtn = document.getElementById('save-api-key');
const apiKeyStatus = document.getElementById('api-key-status');

// 저장된 API 키 불러오기
window.addEventListener('DOMContentLoaded', () => {
    const savedKey = localStorage.getItem('gemini_api_key');
    if (savedKey) {
        apiKeyInput.value = savedKey;
        apiKeyStatus.textContent = '저장됨';
    }
});

saveApiKeyBtn.addEventListener('click', () => {
    const key = apiKeyInput.value.trim();
    if (key) {
        localStorage.setItem('gemini_api_key', key);
        apiKeyStatus.textContent = '저장됨';
    } else {
        apiKeyStatus.textContent = 'API 키를 입력하세요';
    }
});

// 가사 생성
const topicInput = document.getElementById('topic');
const generateBtn = document.getElementById('generate-lyrics');
const outputBox = document.getElementById('lyrics-output');
const copyBtn = document.getElementById('copy-output');
const copySuccess = document.getElementById('copy-success');

function getPrompt(topic) {
    return `다음 주제에 맞는 노래 가사와 스타일을 SUNO AI 양식에 맞게 추천해줘.\n\n주제: ${topic}\n\n[출력 예시]\n가사:\n(여기에 가사)\n\n스타일:\n(여기에 스타일, 예: 밝고 신나는 K-POP, 몽환적인 발라드 등)`;
}

generateBtn.addEventListener('click', async () => {
    const apiKey = apiKeyInput.value.trim();
    const topic = topicInput.value.trim();
    outputBox.textContent = '';
    copySuccess.textContent = '';
    if (!apiKey) {
        apiKeyStatus.textContent = 'API 키를 입력하세요';
        return;
    }
    if (!topic) {
        outputBox.textContent = '주제를 입력하세요.';
        return;
    }
    outputBox.textContent = '가사를 생성 중입니다...';
    try {
        // Gemini API 호출 (실제 API 연동 필요)
        const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=' + apiKey, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: getPrompt(topic) }] }]
            })
        });
        const data = await response.json();
        // 실제 응답 구조에 따라 가사/스타일 추출 필요
        let result = '';
        if (data.candidates && data.candidates[0]?.content?.parts[0]?.text) {
            result = data.candidates[0].content.parts[0].text;
        } else {
            result = '가사 생성에 실패했습니다. API 키와 사용량을 확인하세요.';
        }
        outputBox.textContent = result;
    } catch (e) {
        outputBox.textContent = '오류가 발생했습니다. 네트워크 또는 API 키를 확인하세요.';
    }
});

copyBtn.addEventListener('click', () => {
    const text = outputBox.textContent;
    if (text) {
        navigator.clipboard.writeText(text).then(() => {
            copySuccess.textContent = '복사 완료!';
            setTimeout(() => copySuccess.textContent = '', 1500);
        });
    }
});