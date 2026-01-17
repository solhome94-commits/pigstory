/* =========================================
   1. RDF Graph Visualization Logic (vis.js)
   ========================================= */
document.addEventListener("DOMContentLoaded", function () {
    // 노드 데이터
    const nodes = new vis.DataSet([
        { id: 1, label: '엄마 돼지', group: 'family', shape: 'circularImage', image: 'icon_pig.png' },
        { id: 2, label: '첫째 돼지', group: 'family', shape: 'circularImage', image: 'icon_pig.png' },
        { id: 3, label: '둘째 돼지', group: 'family', shape: 'circularImage', image: 'icon_pig.png' },
        { id: 4, label: '셋째 돼지', group: 'family', shape: 'circularImage', image: 'icon_pig.png' },
        { id: 5, label: '늑대', group: 'enemy', shape: 'circularImage', image: 'icon_wolf.png' },

        { id: 6, label: '짚 집', group: 'house' },
        { id: 7, label: '나무 집', group: 'house' },
        { id: 8, label: '벽돌 집', group: 'house' },

        { id: 9, label: '독립 선언', group: 'event' },
        { id: 10, label: '집 짓기', group: 'event' },
        { id: 11, label: '늑대의 공격', group: 'event' },
        { id: 12, label: '방어/승리', group: 'event' },

        { id: 13, label: '성실함', group: 'theme' },
        { id: 14, label: '지혜', group: 'theme' }
    ]);

    // 엣지 데이터
    const edges = new vis.DataSet([
        { from: 1, to: 2, label: '가족', arrows: 'to' },
        { from: 1, to: 3, label: '가족', arrows: 'to' },
        { from: 1, to: 4, label: '가족', arrows: 'to' },
        { from: 1, to: 9, label: '조언함', arrows: 'to' },

        { from: 2, to: 6, label: '지음', arrows: 'to' },
        { from: 3, to: 7, label: '지음', arrows: 'to' },
        { from: 4, to: 8, label: '지음', arrows: 'to' },

        { from: 2, to: 10, label: '참여' },
        { from: 3, to: 10, label: '참여' },
        { from: 4, to: 10, label: '참여' },

        { from: 5, to: 2, label: '공격', arrows: 'to', color: { color: 'red' } },
        { from: 5, to: 3, label: '공격', arrows: 'to', color: { color: 'red' } },
        { from: 5, to: 4, label: '공격', arrows: 'to', color: { color: 'red' } },

        { from: 6, to: 11, label: '무너짐', dashes: true },
        { from: 7, to: 11, label: '무너짐', dashes: true },
        { from: 8, to: 11, label: '버텨냄', width: 3 },

        { from: 4, to: 12, label: '성공', arrows: 'to' },
        { from: 4, to: 13, label: '가지고 있음' },
        { from: 4, to: 14, label: '가지고 있음' },

        { from: 8, to: 12, label: '도움이 됨' }
    ]);

    const container = document.getElementById('mynetwork');
    if (container) {
        const data = { nodes: nodes, edges: edges };
        const options = {
            nodes: {
                font: { face: 'Jua', size: 16 },
                borderWidth: 2,
                shadow: true
            },
            groups: {
                family: { color: { background: '#ffb7b2', border: '#ff6b6b' } },
                enemy: { color: { background: '#a9a9a9', border: '#555' }, font: { color: 'white' } },
                house: { color: { background: '#fff7bc', border: '#ffe66d' }, shape: 'database' },
                event: { color: { background: '#b5eaea', border: '#4ecdc4' }, shape: 'box' },
                theme: { color: { background: '#e2f0cb', border: '#88b04b' }, shape: 'diamond' }
            },
            edges: {
                font: { face: 'Jua', align: 'middle' },
                color: { color: '#848484', highlight: '#848484', hover: '#848484', inherit: 'from', opacity: 1.0 },
                smooth: true
            },
            physics: {
                stabilization: false,
                barnesHut: { springLength: 200 }
            },
            manipulation: {
                enabled: true,
                addNode: function (nodeData, callback) {
                    nodeData.label = prompt("새로운 캐릭터나 사건의 이름을 입력하세요:");
                    if (nodeData.label) {
                        nodeData.group = 'event'; // 기본값
                        callback(nodeData);
                    } else {
                        callback(null);
                    }
                },
                addEdge: function (edgeData, callback) {
                    edgeData.label = prompt("두 관계의 이름은 무엇인가요? (예: 친구, 가족)");
                    if (edgeData.label) {
                        edgeData.arrows = 'to';
                        callback(edgeData);
                    } else {
                        callback(null);
                    }
                }
            }
        };
        new vis.Network(container, data, options);
    }
});


/* =========================================
   2. Chatbot Logic
   ========================================= */
const chatKB = [
    {
        keywords: ["셋째", "왜", "이긴", "이유", "벽돌", "튼튼", "계획", "성실", "지혜"],
        answer: "셋째 돼지는 시간을 들여 벽돌로 튼튼한 집을 지었고, 공격을 예측하며 침착하게 대응했기 때문에 늑대의 공격을 막을 수 있었어! 🧱"
    },
    {
        keywords: ["교훈", "주제", "배울", "얻는", "가르침"],
        answer: "이 이야기의 교훈은 '성실하게 준비하면 위험을 막을 수 있다'는 거야. 지혜롭게 생각하는 것도 중요해! 💡"
    },
    {
        keywords: ["등장인물", "누가", "인물", "캐릭터"],
        answer: "엄마 돼지, 첫째(짚 집), 둘째(나무 집), 셋째(벽돌 집), 그리고 무서운 늑대가 나와! 🐷🐺"
    },
    {
        keywords: ["결말", "마지막", "끝", "어떻게 끝", "마무리"],
        answer: "마지막에는 삼형제가 셋째의 벽돌 집에서 안전하고 행복하게 살았단다! 🎉"
    },
    {
        keywords: ["늑대", "왜", "공격", "이유", "배고", "먹", "잡아먹"],
        answer: "늑대는 배가 고파서 아기돼지들을 잡아먹으려고 했어. 🍖"
    }
];

const chatWindow = document.getElementById("chat-window");
const chatInput = document.getElementById("chat-input");
const chatSend = document.getElementById("chat-send");

function addMessage(text, type) {
    if (!chatWindow) return;
    const div = document.createElement("div");
    div.className = "message " + type;
    div.innerHTML = text;
    chatWindow.appendChild(div);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

function processChat() {
    if (!chatInput) return;
    const text = chatInput.value.trim();
    if (!text) return;

    // User Message
    addMessage(text, "user");
    chatInput.value = "";

    // Bot Response Logic
    setTimeout(() => {
        let response = "음, 그건 잘 모르겠어. 😅 <br><b>'교훈', '누가 나와?', '결말'</b> 같은 걸 물어봐 줘!";
        let maxScore = 0;

        // Remove spaces for better matching
        const cleanText = text.replace(/\s+/g, "");

        chatKB.forEach(item => {
            let score = 0;
            item.keywords.forEach(k => {
                if (cleanText.includes(k)) score++;
            });
            if (score > maxScore) {
                maxScore = score;
                response = item.answer;
            }
        });

        addMessage(response, "bot");
    }, 500);
}

if (chatSend) {
    chatSend.addEventListener("click", processChat);
    chatInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") processChat();
    });
}
