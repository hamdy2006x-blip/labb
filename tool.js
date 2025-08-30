const lessons = [
  "https://www.youtube.com/embed/VIDEO_ID1", // replace with actual from playlist 9
  "https://www.youtube.com/embed/J4RqCSD--Dg", // What is AI? 10
  "https://www.youtube.com/embed/Yq0QkCxoTHM", // Google's AI Course 11
  "https://www.youtube.com/embed/d4yCWBGFCEs", // Gen AI Tutorial 12
  "https://www.youtube.com/embed/l1VIu0mqozk", // Free AI Resources 13
  "https://www.youtube.com/embed/nVyD6THcvDQ", // Beginners don't know 14
  "https://www.youtube.com/embed/JMUxmLyrhSk", // Edureka course 15
  "https://www.youtube.com/embed/T0r3hhFaA1k" // Full AI course 16
];

const titles = [
  "Introduction to AI (Absolute Beginners)",
  "What is AI? – AI Basics",
  "Google's AI Course for Beginners (10 min)",
  "Gen AI Tutorial for Beginners",
  "Top Free AI Resources for Parents & Kids",
  "99% of Beginners Don't Know AI Basics",
  "AI Full Course Tutorial – Edureka",
  "AI Full Course 2024 – Overview"
];

const iframe = document.getElementById("lessonFrame");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const lessonTitle = document.getElementById("lessonTitle");
const lessonButtons = document.querySelectorAll(".lesson-btn");

let current = -1;

lessonButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    current = parseInt(btn.dataset.index);
    loadLesson(current);
  });
});

function loadLesson(idx) {
  iframe.src = lessons[idx] + "?autoplay=1";
  lessonTitle.textContent = 'Now Playing: Lesson ${idx + 1} – ${titles[idx]}';
  prevBtn.disabled = idx <= 0;
  nextBtn.disabled = true;
  iframe.onload = () => {
    // enable next only after video ends can't detect embed ending reliably
    setTimeout(() => { nextBtn.disabled = false; }, 30000); // approx min watch time
  };
}

prevBtn.addEventListener("click", () => {
  if (current > 0) loadLesson(current - 1);
});

nextBtn.addEventListener("click", () => {
  if (current < lessons.length - 1) loadLesson(current + 1);
});