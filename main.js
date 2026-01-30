class GuardianSpiritCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        const name = this.getAttribute('name');
        const origin = this.getAttribute('origin');
        const description = this.getAttribute('description');
        const imageUrl = this.getAttribute('image-url');

        this.shadowRoot.innerHTML = `
            <style>
                .card {
                    background-color: #2a2a3e;
                    border: 2px solid #f0a500;
                    border-radius: 15px;
                    padding: 2rem;
                    text-align: center;
                    box-shadow: 0 0 20px rgba(240, 165, 0, 0.5);
                    animation: fadeIn 1s ease-in-out;
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                img {
                    max-width: 150px;
                    border-radius: 10px;
                    border: 3px solid #f0a500;
                    margin-bottom: 1rem;
                }
                h2 {
                    color: #f0a500;
                    font-size: 2rem;
                    margin: 0.5rem 0;
                }
                h3 {
                    color: #aaa;
                    font-size: 1rem;
                    font-weight: normal;
                    margin: 0 0 1rem 0;
                    font-style: italic;
                }
                p {
                    font-size: 1.1rem;
                    margin-top: 0.5rem;
                    line-height: 1.6;
                }
            </style>
            <div class="card">
                <img src="${imageUrl}" alt="${name}">
                <h2>${name}</h2>
                <h3>[${origin}]</h3>
                <p>${description}</p>
            </div>
        `;
    }
}

customElements.define('guardian-spirit-card', GuardianSpiritCard);

document.getElementById('find-guardian').addEventListener('click', () => {
    const country = document.getElementById('country').value;
    const birthdate = document.getElementById('birthdate').value;
    if (!birthdate) {
        alert('생년월일을 입력해주세요.');
        return;
    }

    const date = new Date(birthdate);
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();

    const guardian = getGuardianSpirit(country, year, month, day);

    const resultContainer = document.getElementById('result-container');
    resultContainer.innerHTML = ''; 

    const card = document.createElement('guardian-spirit-card');
    card.setAttribute('name', guardian.name);
    card.setAttribute('origin', guardian.origin);
    card.setAttribute('description', guardian.description);
    card.setAttribute('image-url', guardian.imageUrl);

    resultContainer.appendChild(card);
});

function getGuardianSpirit(country, year, month, day) {
    const deities = {
        korea: [
            { name: '바리공주', origin: '한국 무속신앙', description: '죽음과 삶의 경계를 넘나드는 강인한 의지의 소유자. 당신은 어떤 역경도 헤쳐나갈 힘을 가졌습니다.', imageUrl: 'https://picsum.photos/seed/bari/200' },
            { name: '대별왕', origin: '한국 신화', description: '이승을 다스리는 정의와 질서의 신. 당신은 뛰어난 리더십과 판단력으로 주변을 이끌어갑니다.', imageUrl: 'https://picsum.photos/seed/daebyul/200' },
            { name: '오늘이', origin: '한국 신화', description: '운명에 맞서 자신의 길을 개척하는 지혜와 용기의 여신. 당신은 주어진 운명을 뛰어넘는 강한 힘을 지녔습니다.', imageUrl: 'https://picsum.photos/seed/oneul/200' },
            { name: '구미호', origin: '한국 민담', description: '천 년을 기다려 인간이 되기를 갈망하는 매혹적이지만 위험한 존재. 당신 안에는 강렬한 욕망과 지울 수 없는 상처가 공존합니다.', imageUrl: 'https://picsum.photos/seed/gumiho/200' },
            { name: '강림도령', origin: '한국 신화', description: '저승의 차사로서, 죽은 자의 영혼을 인도하는 냉철한 임무 수행자. 당신은 삶과 죽음의 경계를 꿰뚫어 보는 깊은 통찰력을 가졌습니다.', imageUrl: 'https://picsum.photos/seed/ganglim/200' },
        ],
        greece: [
            { name: '아테나', origin: '그리스 신화', description: '지혜와 전쟁의 여신. 당신은 뛰어난 전략가이며, 이성적인 판단력으로 항상 승리를 쟁취합니다.', imageUrl: 'https://picsum.photos/seed/athena/200' },
            { name: '아폴론', origin: '그리스 신화', description: '태양과 예술, 예언의 신. 당신은 빛나는 재능과 미래를 꿰뚫는 통찰력을 지녔습니다.', imageUrl: 'https://picsum.photos/seed/apollo/200' },
            { name: '아르테미스', origin: '그리스 신화', description: '달과 사냥의 여신. 당신은 독립적이고 자유로운 영혼의 소유자이며, 자신의 목표를 향해 거침없이 나아갑니다.', imageUrl: 'https://picsum.photos/seed/artemis/200' },
            { name: '하데스', origin: '그리스 신화', description: '지하 세계의 왕. 당신은 겉으로 드러나지 않는 막대한 부와 힘을 가졌지만, 그만큼의 고독과 책임감을 짊어지고 있습니다.', imageUrl: 'https://picsum.photos/seed/hades/200' },
            { name: '디오니소스', origin: '그리스 신화', description: '광기와 축제의 신. 당신 안에는 모든 규칙을 파괴하려는 충동과 창조적인 황홀경이 함께 존재합니다.', imageUrl: 'https://picsum.photos/seed/dionysus/200' },
        ],
        norse: [
            { name: '오딘', origin: '북유럽 신화', description: '지혜와 마법, 전쟁의 신. 당신은 지식을 얻기 위해 어떤 희생도 감수하는 위대한 탐구자입니다.', imageUrl: 'https://picsum.photos/seed/odin/200' },
            { name: '프레이야', origin: '북유럽 신화', description: '사랑과 아름다움, 풍요의 여신. 당신은 강인함과 아름다움을 동시에 지닌 매력적인 존재입니다.', imageUrl: 'https://picsum.photos/seed/freyja/200' },
            { name: '토르', origin: '북유럽 신화', description: '천둥과 번개의 신. 당신은 강력한 힘으로 불의에 맞서 싸우는 용맹한 수호자입니다.', imageUrl: 'https://picsum.photos/seed/thor/200' },
            { name: '로키', origin: '북유럽 신화', description: '장난과 혼돈의 신. 당신은 기존의 질서를 뒤흔드는 예측 불가능한 변화의 씨앗이며, 누구도 당신의 다음 행동을 예측할 수 없습니다.', imageUrl: 'https://picsum.photos/seed/loki/200' },
            { name: '헬', origin: '북유럽 신화', description: '죽은 자들의 영역을 다스리는 여왕. 당신은 삶과 죽음의 경계를 이해하며, 그 누구도 거역할 수 없는 냉엄한 법칙을 상징합니다.', imageUrl: 'https://picsum.photos/seed/hel/200' },
        ],
        egypt: [
            { name: '라', origin: '이집트 신화', description: '태양신이자 창조의 신. 당신은 세상을 밝히는 강력한 생명력과 리더십을 지녔습니다.', imageUrl: 'https://picsum.photos/seed/ra/200' },
            { name: '이시스', origin: '이집트 신화', description: '모성과 치유, 마법의 여신. 당신은 지혜와 자비로움으로 주변을 돌보고 치유하는 힘을 가졌습니다.', imageUrl: 'https://picsum.photos/seed/isis/200' },
            { name: '아누비스', origin: '이집트 신화', description: '죽음과 내세의 안내자. 당신은 삶의 비밀을 꿰뚫어 보는 깊은 통찰력과 지혜를 지녔습니다.', imageUrl: 'https://picsum.photos/seed/anubis/200' },
            { name: '세트', origin: '이집트 신화', description: '혼돈과 사막, 폭풍의 신. 당신은 기존의 질서를 파괴하는 강력한 힘을 가졌으며, 당신의 분노는 누구도 막을 수 없습니다.', imageUrl: 'https://picsum.photos/seed/set/200' },
            { name: '세크메트', origin: '이집트 신화', description: '전쟁과 복수의 여신. 당신의 불같은 열정은 모든 것을 창조할 수도, 파괴할 수도 있는 강력한 양날의 검입니다.', imageUrl: 'https://picsum.photos/seed/sekhmet/200' },
        ],
        roman: [
            { name: '유피테르', origin: '로마 신화', description: '하늘과 천둥의 왕. 당신은 강력한 권위와 책임감으로 자신의 영역을 다스리는 위대한 통치자입니다.', imageUrl: 'https://picsum.photos/seed/jupiter/200' },
            { name: '미네르바', origin: '로마 신화', description: '지혜와 기술, 전략의 여신. 당신은 창의적인 재능과 이성적인 사고를 겸비한 발명가이자 전략가입니다.', imageUrl: 'https://picsum.photos/seed/minerva/200' },
            { name: '넵투누스', origin: '로마 신화', description: '바다와 지진의 신. 당신의 감정은 깊고 강력하지만, 그 힘을 다스릴 때 위대한 힘을 발휘합니다.', imageUrl: 'https://picsum.photos/seed/neptune/200' },
            { name: '플루토', origin: '로마 신화', description: '부와 지하 세계의 지배자. 당신은 보이지 않는 곳에서 막대한 영향력을 행사하며, 진정한 가치를 꿰뚫어 보는 눈을 가졌습니다.', imageUrl: 'https.picsum.photos/seed/pluto/200' },
            { name: '바쿠스', origin: '로마 신화', description: '포도주와 광기의 신. 당신은 일상의 속박에서 벗어나, 본능적인 자유와 창조적 열정을 추구하는 영혼입니다.', imageUrl: 'https://picsum.photos/seed/bacchus/200' },
        ]
    };

    let deityPool;

    if (country === 'all') {
        deityPool = Object.values(deities).flat();
    } else {
        deityPool = deities[country] || [];
    }

    if (deityPool.length === 0) {
        return { name: '미지의 존재', origin: '알 수 없음', description: '선택한 신화에 대한 데이터가 아직 준비되지 않았습니다. 다른 신화를 선택해보세요.', imageUrl: 'https://picsum.photos/seed/unknown/200' };
    }

    const seed = year + month * 31 + day * 12;
    const index = seed % deityPool.length;

    return deityPool[index];
}
