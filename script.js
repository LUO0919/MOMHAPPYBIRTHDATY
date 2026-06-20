const legacyDefaultMovies = ["周末电影夜", "妈妈喜欢的电视剧", "一家人一起看"];
const giftBox = document.querySelector("#giftBox");
const openGift = document.querySelector("#openGift");
const giftPanel = document.querySelector("#giftPanel");
const blessAgain = document.querySelector("#blessAgain");
const printPage = document.querySelector("#printPage");
const toast = document.querySelector("#toast");
const movieInput = document.querySelector("#movieInput");
const addMovie = document.querySelector("#addMovie");
const movieList = document.querySelector("#movieList");
const toggleMusic = document.querySelector("#toggleMusic");
const hotGrid = document.querySelector("#hotGrid");
const hotUpdated = document.querySelector("#hotUpdated");
const hotNote = document.querySelector("#hotNote");
const hotTabs = document.querySelectorAll(".hot-tab");
const detailModal = document.querySelector("#detailModal");
const detailClose = document.querySelector("#detailClose");
const detailTag = document.querySelector("#detailTag");
const detailTitle = document.querySelector("#detailTitle");
const detailMeta = document.querySelector("#detailMeta");
const detailText = document.querySelector("#detailText");
const detailAdd = document.querySelector("#detailAdd");
const wishes = document.querySelectorAll(".wish");
const canvas = document.querySelector("#confetti");
const ctx = canvas.getContext("2d");

let particles = [];
let animationFrame = null;
let audioContext = null;
let musicTimer = null;
let birthdayStep = 0;
let hotData = { updatedAt: "", items: [] };
let activeHotType = "tv";
let activeDetailItem = null;

const defaultHotData = {
  updatedAt: "2026-06-21",
  items: [
    ["tv", "翘楚", "优酷", "古装", "6月待播/热度关注", "陈都灵、周翊然主演，适合喜欢古装故事的观众。"],
    ["tv", "破悬案", "优酷", "悬疑", "6月待播/热度关注", "黄觉、王传君等主演，适合想看推理和案件故事的时候。"],
    ["tv", "月明千里", "腾讯视频 / 爱奇艺", "古装", "近期热度关注", "腾讯视频会员可以重点留意，适合晚饭后慢慢追。"],
    ["tv", "太平年", "央视一套 / 爱奇艺 / 芒果TV / 腾讯视频", "历史", "2026年热播历史剧", "历史题材、阵容稳，适合喜欢厚重剧情的妈妈。"],
    ["movie", "爱是愤怒", "院线", "爱情 / 犯罪", "6月19日上映", "王安宇、王玉雯主演，适合想看新片的时候留意。"],
    ["movie", "我的妈耶", "院线 / 后续视频平台", "家庭喜剧", "2026年家庭题材关注片", "母子亲情主题，和生日礼物网页的氛围很搭。"],
    ["movie", "飞驰人生3", "院线 / 后续视频平台", "运动喜剧", "2026春节档热门", "轻松热闹，适合一家人一起看。"],
    ["movie", "镖人：风起大漠", "院线 / 后续视频平台", "武侠动作", "2026春节档热门", "武侠阵容强，适合想看大场面的时候。"]
  ].map(([type, title, platform, tag, status, reason]) => ({ type, title, platform, tag, status, reason }))
};

const birthdaySong = [
  [392, 0.32],
  [392, 0.32],
  [440, 0.64],
  [392, 0.64],
  [523, 0.64],
  [494, 1],
  [392, 0.32],
  [392, 0.32],
  [440, 0.64],
  [392, 0.64],
  [587, 0.64],
  [523, 1],
  [392, 0.32],
  [392, 0.32],
  [784, 0.64],
  [659, 0.64],
  [523, 0.64],
  [494, 0.64],
  [440, 1],
  [698, 0.32],
  [698, 0.32],
  [659, 0.64],
  [523, 0.64],
  [587, 0.64],
  [523, 1.15]
];

function openPresent() {
  giftBox.classList.add("open");
  giftPanel.classList.add("visible");
  giftPanel.scrollIntoView({ behavior: "smooth", block: "center" });
  launchConfetti();
  showToast("生日礼物打开啦，妈妈请查收。");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function launchConfetti() {
  const colors = ["#d9a441", "#df6f61", "#2f8f9d", "#7d5579", "#fff0b8"];
  const count = window.innerWidth < 760 ? 90 : 150;

  particles = Array.from({ length: count }, () => ({
    x: window.innerWidth / 2 + (Math.random() - 0.5) * 120,
    y: window.innerHeight * 0.28 + (Math.random() - 0.5) * 80,
    vx: (Math.random() - 0.5) * 9,
    vy: Math.random() * -8 - 3,
    size: Math.random() * 8 + 5,
    rotation: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 0.22,
    color: colors[Math.floor(Math.random() * colors.length)],
    life: 100 + Math.random() * 50
  }));

  if (!animationFrame) {
    animateConfetti();
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles = particles.filter((piece) => piece.life > 0);

  for (const piece of particles) {
    piece.x += piece.vx;
    piece.y += piece.vy;
    piece.vy += 0.18;
    piece.rotation += piece.spin;
    piece.life -= 1;

    ctx.save();
    ctx.translate(piece.x, piece.y);
    ctx.rotate(piece.rotation);
    ctx.fillStyle = piece.color;
    ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.62);
    ctx.restore();
  }

  if (particles.length) {
    animationFrame = requestAnimationFrame(animateConfetti);
  } else {
    animationFrame = null;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

function getMovies() {
  try {
    const saved = JSON.parse(localStorage.getItem("momsMovieList"));
    if (!Array.isArray(saved)) return [];
    if (saved.length === legacyDefaultMovies.length && saved.every((item, index) => item === legacyDefaultMovies[index])) {
      localStorage.removeItem("momsMovieList");
      return [];
    }
    const cleaned = saved.filter((item) => !legacyDefaultMovies.includes(item));
    if (cleaned.length !== saved.length) {
      saveMovies(cleaned);
    }
    return cleaned;
  } catch {
    return [];
  }
}

function saveMovies(items) {
  localStorage.setItem("momsMovieList", JSON.stringify(items));
}

function renderMovies() {
  const items = getMovies();
  movieList.innerHTML = "";

  items.forEach((item, index) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    const button = document.createElement("button");

    span.textContent = item;
    button.type = "button";
    button.textContent = "✓";
    button.setAttribute("aria-label", `完成 ${item}`);
    button.addEventListener("click", () => {
      const next = getMovies().filter((_, itemIndex) => itemIndex !== index);
      saveMovies(next);
      renderMovies();
      showToast("清单更新好了。");
    });

    li.append(span, button);
    movieList.append(li);
  });
}

function addMovieItem() {
  const value = movieInput.value.trim();
  if (!value) {
    showToast("先写一个妈妈想看的片名吧。");
    return;
  }

  const next = [value, ...getMovies()].slice(0, 9);
  saveMovies(next);
  movieInput.value = "";
  renderMovies();
  showToast("已经加入妈妈的观影清单。");
}

function addHotPickToList(title) {
  const next = [title, ...getMovies().filter((item) => item !== title)].slice(0, 9);
  saveMovies(next);
  renderMovies();
  showToast(`已把「${title}」加入观影清单。`);
}

function playTone(frequency, start, duration, gainValue) {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(gainValue, start + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain).connect(audioContext.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.05);
}

function playBirthdaySongStep() {
  const [frequency, beats] = birthdaySong[birthdayStep % birthdaySong.length];
  const now = audioContext.currentTime;
  playTone(frequency, now, beats * 0.42, 0.06);
  birthdayStep += 1;
  return beats * 430;
}

function startBirthdaySong() {
  const delay = playBirthdaySongStep();
  musicTimer = window.setTimeout(startBirthdaySong, delay);
}

function toggleBirthdaySong() {
  if (musicTimer) {
    window.clearTimeout(musicTimer);
    musicTimer = null;
    toggleMusic.textContent = "生日快乐歌";
    toggleMusic.setAttribute("aria-pressed", "false");
    showToast("生日快乐歌已暂停。");
    return;
  }

  const AudioEngine = window.AudioContext || window.webkitAudioContext;
  if (!AudioEngine) {
    showToast("这个浏览器暂不支持网页音乐。");
    return;
  }

  audioContext = audioContext || new AudioEngine();
  birthdayStep = 0;
  startBirthdaySong();
  toggleMusic.textContent = "暂停音乐";
  toggleMusic.setAttribute("aria-pressed", "true");
  showToast("生日快乐歌开始啦。");
}

function getWeekKey(date = new Date()) {
  const firstDay = new Date(date.getFullYear(), 0, 1);
  const dayOfYear = Math.floor((date - firstDay) / 86400000) + 1;
  const week = Math.ceil((dayOfYear + firstDay.getDay()) / 7);
  return `${date.getFullYear()}-W${String(week).padStart(2, "0")}`;
}

function renderHotPicks() {
  const items = hotData.items.filter((item) => item.type === activeHotType);
  hotGrid.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("article");
    const top = document.createElement("div");
    const title = document.createElement("h4");
    const tag = document.createElement("span");
    const meta = document.createElement("p");
    const reason = document.createElement("p");
    const button = document.createElement("button");

    card.className = "hot-card";
    top.className = "hot-card-top";
    tag.className = "hot-tag";
    meta.className = "hot-meta";
    reason.className = "hot-reason";

    title.textContent = item.title;
    tag.textContent = item.tag;
    meta.textContent = `${item.platform} · ${item.status}`;
    reason.textContent = item.reason;
    button.type = "button";
    button.textContent = "加入观影清单";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `查看${item.title}简介`);
    card.addEventListener("click", () => openHotDetail(item));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openHotDetail(item);
      }
    });
    button.addEventListener("click", () => addHotPickToList(item.title));
    button.addEventListener("click", (event) => event.stopPropagation());

    top.append(title, tag);
    card.append(top, meta, reason, button);
    hotGrid.append(card);
  });

  hotUpdated.textContent = hotData.updatedAt ? `${hotData.updatedAt} 更新` : "本周更新";
  hotNote.textContent = `网页按自然周检查数据，本周标记：${getWeekKey()}。`;
}

async function loadHotPicks() {
  const weekKey = getWeekKey();
  const cached = localStorage.getItem("weeklyHotPicks");
  const cachedWeek = localStorage.getItem("weeklyHotPicksWeek");

  if (cached && cachedWeek === weekKey) {
    try {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed.items) && parsed.items.length > 3) {
        hotData = parsed;
        hotData.items = hotData.items.filter((item) => item.type !== "platform");
        renderHotPicks();
        return;
      }
    } catch {
      localStorage.removeItem("weeklyHotPicks");
    }
  }

  try {
    const response = await fetch(`./hot-picks.json?week=${encodeURIComponent(weekKey)}`, { cache: "no-store" });
    hotData = await response.json();
    hotData.items = hotData.items.filter((item) => item.type !== "platform");
    localStorage.setItem("weeklyHotPicks", JSON.stringify(hotData));
    localStorage.setItem("weeklyHotPicksWeek", weekKey);
  } catch {
    hotData = defaultHotData;
  }

  renderHotPicks();
}

function openHotDetail(item) {
  activeDetailItem = item;
  detailTag.textContent = item.tag;
  detailTitle.textContent = item.title;
  detailMeta.textContent = `${item.platform} · ${item.status}`;
  detailText.textContent = item.reason;
  detailModal.classList.add("visible");
  detailModal.setAttribute("aria-hidden", "false");
  detailClose.focus();
}

function closeHotDetail() {
  detailModal.classList.remove("visible");
  detailModal.setAttribute("aria-hidden", "true");
  activeDetailItem = null;
}

openGift.addEventListener("click", openPresent);
giftBox.addEventListener("click", openPresent);
blessAgain.addEventListener("click", launchConfetti);
printPage.addEventListener("click", () => window.print());
addMovie.addEventListener("click", addMovieItem);
movieInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addMovieItem();
});
toggleMusic.addEventListener("click", toggleBirthdaySong);

hotTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    hotTabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    activeHotType = tab.dataset.hotType;
    renderHotPicks();
  });
});

detailClose.addEventListener("click", closeHotDetail);
detailModal.addEventListener("click", (event) => {
  if (event.target === detailModal) closeHotDetail();
});
detailAdd.addEventListener("click", () => {
  if (activeDetailItem) {
    addHotPickToList(activeDetailItem.title);
  }
});
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && detailModal.classList.contains("visible")) {
    closeHotDetail();
  }
});

wishes.forEach((wish) => {
  wish.addEventListener("click", () => {
    wishes.forEach((item) => item.classList.remove("active"));
    wish.classList.add("active");
    showToast(`今天就安排：${wish.textContent}`);
  });
});

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
renderMovies();
loadHotPicks();
