// JavaScript Document/* スライドショー */
let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide() {
  slides.forEach(s => s.classList.remove("active"));
  slides[index].classList.add("active");
  index = (index + 1) % slides.length;
}

setInterval(showSlide, 6000); // 4秒ごとに切り替え


/* ハンバーガーメニュー */
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");
const overlay = document.getElementById("overlay");

hamburger.addEventListener("click", () => {
  menu.classList.toggle("active");
  overlay.classList.toggle("active");
});

overlay.addEventListener("click", () => {
  menu.classList.remove("active");
  overlay.classList.remove("active");
});

const titleBox = document.getElementById("product-title");
const descBox = document.getElementById("product-description");
const cards = document.querySelectorAll(".product-card");

// デフォルト
const defaultTitle = "モクレン（マグノリア）";
const defaultDesc = " モクレンは、春の訪れを静かに告げるように咲く花木です。その香りは、華やかさよりも“清らかさ”が際立つ特別な存在。古くから「高潔」「気高さ」の象徴とされ、日常に寄り添いながらも、心をすっと整えてくれるような存在感が、モクレンという花が持つ唯一無二の魅力です。";

cards.forEach(card => {
  card.addEventListener("mouseenter", () => {
    const newTitle = card.dataset.title;
    const newDesc = card.dataset.desc;

    // フェードアウト
    titleBox.classList.add("fade-out");
    descBox.classList.add("fade-out");

    setTimeout(() => {
      // 内容切り替え
      titleBox.textContent = newTitle;
      descBox.textContent = newDesc;

      // フェードイン
      titleBox.classList.remove("fade-out");
      descBox.classList.remove("fade-out");
    }, 200);
  });

  card.addEventListener("mouseleave", () => {
    titleBox.classList.add("fade-out");
    descBox.classList.add("fade-out");

    setTimeout(() => {
      titleBox.textContent = defaultTitle;
      descBox.textContent = defaultDesc;

      titleBox.classList.remove("fade-out");
      descBox.classList.remove("fade-out");
    }, 200);
  });
});