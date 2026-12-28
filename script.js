// ===== PERSONAL SETTINGS =====
const PASSCODE = "1312"; // Change to your own 4-digit code.

// Put 17 images in the photos folder, named photo1.jpg through photo17.jpg.
// For PNG files, change each .jpg below to .png.
const photos = Array.from({ length: 17 }, (_, i) => `photos/photo${i + 1}.jpg`);

const captions = [
  "Aarvi baby, if cuteness were a superpower, you would have the whole world completely distracted. There is something about your smile that makes an ordinary moment feel special, and I hope you never forget how lovely you are.",
  "I was going to write something clever here, but then I remembered that your smile already steals every word from me. You have this effortless way of making my day brighter, and honestly, it is a little unfair how adorable you can be.",
  "Look at you, being this pretty without even trying. If I could save one little moment to replay whenever I needed a smile, it would be a moment just like this. You deserve compliments today, tomorrow, and on all the random days in between.",
  "A tiny reminder that you are more than a pretty picture. Your laugh, your kindness, your little expressions, and the way you make simple things memorable are all reasons you are so special to me.",
  "Not to be dramatic, but this picture deserves its own fan club. And yes, I would absolutely be the president. You have a way of making my heart go all soft, even when I am trying to act cool.",
  "If I had a rupee for every time you crossed my mind, I would probably be rich by now. But I would still choose to spend my favourite moments making you smile, because that is worth more than anything.",
  "Your smile should come with a warning: may cause sudden happiness, silly grinning, and repeated photo checking. I hope this little paragraph makes you smile as much as you make me smile.",
  "There is pretty, and then there is Aarvi-pretty: the kind that makes a person pause, smile at their phone, and forget what they were doing. You really are one of a kind, baby.",
  "I love the little details that make you you: your expressions, your humour, your way of talking, and all those tiny things you might not even notice about yourself. They make you wonderfully unforgettable.",
  "If this slideshow had a favourite photo, it would change its mind every three seconds because every picture has its own magic. Just like you, each moment has something lovely worth noticing.",
  "A little cheeky confession: I may be trying to look at the photo, but my attention keeps going straight to your smile. It is honestly the most distracting and delightful thing in the frame.",
  "You do not have to do anything extra to be special. Just being yourself is already enough to make a moment brighter. I hope you see even a little of the loveliness that I see in you.",
  "Some people collect pretty things; I collect little memories that make me smile. This one is going straight into my favourites, right beside all the reasons I feel lucky to know you.",
  "If compliments were flowers, I would need a whole garden for you. You are beautiful in your own way, and your warmth makes that beauty even more memorable. Keep being your lovely self.",
  "This picture is proof that my camera roll has excellent taste. But the best part is not the photo itself; it is the person in it, who somehow makes even a simple snapshot feel precious.",
  "I hope life gives you a hundred reasons to smile today. And if the day gets a little difficult, remember that you are appreciated, you are important, and you deserve gentleness and happiness.",
  "And here is my final little reminder, Aarvi baby: you are lovely, you are appreciated, and you never need to be anyone other than yourself. Thank you for being part of these memories. ❤️"
];

const storyPages = [
  { emoji: "🧸", heading: "You Mean Everything", message: "You matter to me more than I sometimes manage to express. I never want you to feel ignored or unimportant." },
  { emoji: "🐰", heading: "I Know I Hurt You", message: "I messed up, and I'm genuinely sorry. I should have listened and communicated better." },
  { emoji: "🐱", heading: "Please Hear Me Out", message: "I don't expect one apology to fix everything. I want to understand how you felt and take responsibility." },
  { emoji: "💗", heading: "I'll Do Better", message: "I want my actions to show more patience, honesty and care. You deserve that consistently." }
];

const $ = id => document.getElementById(id);
const screens = [...document.querySelectorAll(".screen")];
let entered = "";
let storyIndex = 0;
let slideIndex = 0;
let slideTimer = null;
let touchStartX = 0;

function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startMusic() {
  const audio = $("bgMusic");
  audio.volume = 0.42;
  audio.play().then(() => $("musicToggle").textContent = "♫").catch(() => {
    $("musicToggle").textContent = "♪";
  });
}

$("musicToggle").addEventListener("click", () => {
  const audio = $("bgMusic");
  if (audio.paused) audio.play().then(() => $("musicToggle").textContent = "♫").catch(() => {});
  else { audio.pause(); $("musicToggle").textContent = "♪"; }
});

$("startBtn").addEventListener("click", () => {
  startMusic(); // User tap allows music playback on most mobile browsers.
  showScreen("passcode");
});

document.querySelectorAll("[data-back]").forEach(button => {
  button.addEventListener("click", () => showScreen(button.dataset.back));
});

function renderPassDots() {
  [...$("passDots").children].forEach((dot, index) => dot.classList.toggle("filled", index < entered.length));
}

$("keypad").addEventListener("click", event => {
  const key = event.target.closest("button")?.dataset.key;
  if (!key) return;
  if (key === "delete") entered = entered.slice(0, -1);
  else if (entered.length < 4) entered += key;
  renderPassDots();

  if (entered.length === 4) {
    if (entered === PASSCODE) {
      $("passMessage").textContent = "Unlocked with love 💗";
      setTimeout(() => {
        entered = "";
        renderPassDots();
        showScreen("envelope");
      }, 400);
    } else {
      $("passMessage").textContent = "Not quite! Try again 💕";
      setTimeout(() => {
        entered = "";
        renderPassDots();
        $("passMessage").textContent = "Something special is waiting for you";
      }, 800);
    }
  }
});

function openEnvelope() {
  $("envelopeTap").querySelector(".envelope-shape").classList.add("open");
  setTimeout(() => { storyIndex = 0; renderStory(); showScreen("story"); }, 650);
}
$("envelopeTap").addEventListener("click", openEnvelope);
$("envelopeTap").addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openEnvelope(); }
});

function renderStory() {
  const page = storyPages[storyIndex];
  $("storyEmoji").textContent = page.emoji;
  $("storyHeading").textContent = page.heading;
  $("storyMessage").textContent = page.message;
  $("progressBar").style.width = `${((storyIndex + 1) / storyPages.length) * 100}%`;
  $("storyBack").style.visibility = storyIndex === 0 ? "hidden" : "visible";
  $("storyNext").textContent = storyIndex === storyPages.length - 1 ? "Read my letter →" : "Next →";
}
$("storyBack").addEventListener("click", () => { if (storyIndex > 0) { storyIndex--; renderStory(); } });
$("storyNext").addEventListener("click", () => {
  if (storyIndex < storyPages.length - 1) { storyIndex++; renderStory(); }
  else showScreen("letter");
});

$("toMemories").addEventListener("click", () => {
  showScreen("memories");
  startSlideshow();
});

function showHeartPop() {
  const heart = $("heartBurst");
  heart.classList.remove("pop");
  void heart.offsetWidth; // Restart the CSS animation on every photo change.
  heart.classList.add("pop");
}

function renderSlide(withHeart = false) {
  const image = $("slideImage");
  const placeholder = $("photoPlaceholder");
  $("photoCount").textContent = `${slideIndex + 1} / ${photos.length}`;

  image.classList.remove("visible", "entering");
  image.onload = () => {
    placeholder.style.display = "none";
    image.classList.add("visible", "entering");
  };
  image.onerror = () => {
    image.classList.remove("visible", "entering");
    placeholder.style.display = "flex";
  };
  image.src = photos[slideIndex];

  $("memoryCaption").textContent = captions[slideIndex] || captions[0];
  $("slideDots").innerHTML = "";
  photos.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.className = index === slideIndex ? "active" : "";
    dot.setAttribute("aria-label", `Go to photo ${index + 1}`);
    dot.addEventListener("click", () => {
      if (index !== slideIndex) { slideIndex = index; renderSlide(true); resetSlideshowTimer(); }
    });
    $("slideDots").appendChild(dot);
  });

  if (withHeart) showHeartPop();
}

function nextPhoto(direction) {
  slideIndex = (slideIndex + direction + photos.length) % photos.length;
  renderSlide(true);
}
function resetSlideshowTimer() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => nextPhoto(1), 3500);
}
function startSlideshow() {
  slideIndex = 0;
  renderSlide(false);
  resetSlideshowTimer();
}
$("prevSlide").addEventListener("click", () => { nextPhoto(-1); resetSlideshowTimer(); });
$("nextSlide").addEventListener("click", () => { nextPhoto(1); resetSlideshowTimer(); });

$("photoStage").addEventListener("touchstart", event => {
  touchStartX = event.changedTouches[0].screenX;
}, { passive: true });
$("photoStage").addEventListener("touchend", event => {
  const delta = event.changedTouches[0].screenX - touchStartX;
  if (Math.abs(delta) > 45) { nextPhoto(delta < 0 ? 1 : -1); resetSlideshowTimer(); }
}, { passive: true });

$("finishBtn").addEventListener("click", () => {
  clearInterval(slideTimer);
  showScreen("final");
});
$("restartBtn").addEventListener("click", () => {
  $("envelopeTap").querySelector(".envelope-shape").classList.remove("open");
  entered = "";
  renderPassDots();
  showScreen("welcome");
});
