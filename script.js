
const gifts = document.querySelectorAll('.gift');
const statusText = document.getElementById('status');
const result = document.getElementById('result');
const downloadBtn = document.getElementById('downloadBtn');
const escapeMessage = document.getElementById('escapeMessage');

let selected = false;
let escapeCount = 0;

// 선물 상자 선택
gifts.forEach((gift) => {
  gift.addEventListener('click', () => {
    if (selected) return;

    selected = true;

    gifts.forEach((item) => {
      item.disabled = true;
      if (item !== gift) {
        item.classList.add('not-selected');
      }
    });

    gift.classList.add('selected');
    gift.querySelector('span').textContent = '🎉';

    statusText.textContent = '선물을 개봉하는 중...';

    setTimeout(() => {
      gift.style.display = 'none';
      document.querySelector('.gifts').style.display = 'none';

      statusText.textContent = '🎄 선물 개봉 완료!';
      result.classList.remove('hidden');
    }, 1000);
  });
});

// 눈 내리기
const snow = document.getElementById('snow');

for (let i = 0; i < 65; i++) {
  const flake = document.createElement('div');
  flake.className = 'snowflake';
  flake.textContent = Math.random() > 0.5 ? '❄' : '·';

  flake.style.left = Math.random() * 100 + '%';
  flake.style.animationDuration = (5 + Math.random() * 10) + 's';
  flake.style.animationDelay = -Math.random() * 10 + 's';
  flake.style.fontSize = (8 + Math.random() * 14) + 'px';

  snow.appendChild(flake);
}

// 다운로드 버튼 도망가기
function escapeButton() {
  if (!selected) return;

  escapeCount++;

  const area = document.querySelector('.download-area');
  const buttonWidth = downloadBtn.offsetWidth;
  const buttonHeight = downloadBtn.offsetHeight;

  const maxX = Math.max(0, area.clientWidth - buttonWidth);
  const maxY = 75;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  downloadBtn.style.position = 'absolute';
  downloadBtn.style.left = x + 'px';
  downloadBtn.style.top = y + 'px';

  const messages = [
    '어? 놓쳤네요 ㅋㅋ',
    '그렇게 쉽게 줄 순 없지!',
    '잡아보시지!',
    '치킨은 소중하니까요.',
    '한 번 더 도전!',
    '버튼이 도망갔습니다.',
    '메리 크리스마스... 는 무슨!'
  ];

  escapeMessage.textContent =
    messages[Math.min(escapeCount - 1, messages.length - 1)];
}

downloadBtn.addEventListener('pointerenter', escapeButton);

downloadBtn.addEventListener('click', (event) => {
  event.preventDefault();
  escapeButton();
});

// 모바일 터치 대응
downloadBtn.addEventListener('touchstart', (event) => {
  event.preventDefault();
  escapeButton();
}, { passive: false });
