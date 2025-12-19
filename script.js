const galleryItems = [
  {
    src: '브로콜리의 탄생.png',
    title: '브로콜리의 탄생',
    text: '신성한 사랑과 정신적 고귀함은 창시자를 통해 만들어졌다.'
  },
  {
    src: '성탄.png',
    title: '성탄',
    text: '편식하는 아이들을 위해, 성스러운 복음을 전할 신이 태어난 사건을 다루었다.'
  },
  {
    src: '브로콜리와 브로콜리.png',
    title: '브로와 콜리',
    text: '최초의 생명은 사람이 아니라 하나의 브로콜리였다.'
  },
  {
    src: '브로리자.png',
    title: '브로리자',
    text: '더 아름답지도, 덜 아름답지도 않다. 브로콜리는 자연 그 자체일 뿐이다.'
  },
  {
    src: '월하정인.png',
    title: '달빛아래 두 브로콜리',
    text: '아름답지도, 추하지도 않다. 그저 그때 그 자리에 있었던 자연스러운 브로콜리의 모습이다.'
  },
  {
    src: '윤회의 브로콜리.png',
    title: '윤회의 브로콜리',
    text: '깨달음을 찾지 마라. 브로콜리는 대답하지 않는다.'
  },
  {
    src: '최후의 만찬.png',
    title: '최후의 만찬',
    text: '배신은 인간만이 하는 일이다. 인간만이 침묵 속에서 답을 찾으려한다.'
  },
  {
    src: '민중을 이끄는 자유의 브로콜리.png',
    title: '민중을 이끄는 자유의 브로콜리',
    text: '브로콜리는 그 자리에 있었고, 혁명은 인간의 일이었다. 브로콜리는 치울 뿐이다.'
  },
{
    src: '고흐의 브로콜리.png',
    title: '화분 속 브로콜리',
    text: '해바라기는 시들고, 브로콜리는 단지 자라났다.'
  },
  {
    src: '채소 위의 금발.png',
    title: '먼로콜리',
    text: '소비된 것은 인간의 이미지였다. 브로콜리는 여전히 남아있다. '
  },
];

let currentImageIndex = 0;

document.addEventListener('DOMContentLoaded', () => {
  const image = document.querySelector('.artwork-image');
  const titleEl = document.querySelector('.caption-title');
  const textEl = document.querySelector('.caption-text');

  if (!image) return;

  image.style.cursor = '브로콜리.png';

  image.addEventListener('click', () => {
    image.classList.add('fade-out');

    setTimeout(() => {
      currentImageIndex =
        (currentImageIndex + 1) % galleryItems.length;

      const item = galleryItems[currentImageIndex];

      image.src = item.src;
      titleEl.textContent = item.title;
      textEl.textContent = item.text;

      image.classList.remove('fade-out');
    }, 250);
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    const image = document.querySelector('.artwork-image');
    if (image) image.click();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const bgm = document.getElementById('bgm');
  if (!bgm) return;

  bgm.volume = 0.4;

  // 무음 자동재생은 성공 확률이 높음
  bgm.play().catch(() => {});

  const unmute = () => {
    bgm.muted = false;
    bgm.play().catch(() => {});
    document.removeEventListener('click', unmute);
    document.removeEventListener('keydown', unmute);
    document.removeEventListener('touchstart', unmute);
  };

  document.addEventListener('click', unmute, { once: true });
  document.addEventListener('keydown', unmute, { once: true });
  document.addEventListener('touchstart', unmute, { once: true });
});
