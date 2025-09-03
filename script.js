const likeBtn = document.querySelectorAll(".likebtn");

likeBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("active");
  });
});

const reset = document.getElementById("reset");

reset.addEventListener("click", () => {
  localStorage.clear();
  window.location.reload();
});

const track = document.getElementById("track");
const slide = document.querySelectorAll(".slide");
let curretnIndex = 0;
const totalSlide = slide.length;
let intervalId;

function moveCarosel() {
  curretnIndex = (curretnIndex + 1) % totalSlide;

  const offset = -curretnIndex * 100;

  track.style.transform = `translateX(${offset}%)`;
}

function startCarousel() {
  intervalId = setInterval(moveCarosel, 5000);
}

function stopCarousel() {
  clearInterval(intervalId);
}

const carousel = document.getElementById("carousel");

carousel.addEventListener("mouseenter", stopCarousel);
carousel.addEventListener("mouseleave", startCarousel);

startCarousel();

const dropArea = document.getElementById("drop");
const fileInput = document.getElementById("file");
const uploadBtn = document.querySelector(".upload");
const titleInput = document.getElementById("title");
const carouselTrack = document.getElementById("track");
const cardsPage = document.querySelector(".cards-page");

let uploadedFile = null;
let currentIndex = 0;

window.addEventListener("DOMContentLoaded", () => {
  const images = JSON.parse(localStorage.getItem("galleryImages")) || [];
  images.forEach((item, index) => {
    const cardImages = cardsPage.querySelectorAll(".card img");
    const carouselImages = carouselTrack.querySelectorAll("img");

    if (cardImages[index]) cardImages[index].src = item.src;
    const carouselIndex = index % carouselImages.length;
    if (carouselImages[carouselIndex])
      carouselImages[carouselIndex].src = item.src;

    currentIndex = index + 1;
  });
});

dropArea.addEventListener("click", () => fileInput.click());

["dragenter", "dragover", "dragleave", "drop"].forEach((eventName) => {
  dropArea.addEventListener(eventName, (e) => e.preventDefault());
});

dropArea.addEventListener("dragover", () =>
  dropArea.classList.add("highlight")
);
dropArea.addEventListener("dragleave", () =>
  dropArea.classList.remove("highlight")
);
dropArea.addEventListener("drop", () => dropArea.classList.remove("highlight"));

dropArea.addEventListener("drop", (e) => {
  e.preventDefault();
  if (e.dataTransfer.files.length > 0) {
    uploadedFile = e.dataTransfer.files[0];
    showPreview(uploadedFile);
  }
});

fileInput.addEventListener("change", (e) => {
  if (e.target.files.length > 0) {
    uploadedFile = e.target.files[0];
    showPreview(uploadedFile);
  }
});

function showPreview(file) {
  if (!file.type.startsWith("image/")) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    dropArea.innerHTML = `<img src="${e.target.result}" style="max-width:100%; max-height:200px;">`;
  };
  reader.readAsDataURL(file);
}

uploadBtn.addEventListener("click", () => {
  const title = titleInput.value.trim();

  if (!uploadedFile) {
    alert("Please select or drop a file first!");
    return;
  }

  if (!title) {
    alert("Please enter a title!");
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    const imgSrc = e.target.result;

    const cardImages = cardsPage.querySelectorAll(".card img");
    const carouselImages = carouselTrack.querySelectorAll("img");

    if (cardImages[currentIndex]) cardImages[currentIndex].src = imgSrc;

    const carouselIndex = currentIndex % carouselImages.length;
    if (carouselImages[carouselIndex])
      carouselImages[carouselIndex].src = imgSrc;

    const savedData = JSON.parse(localStorage.getItem("galleryImages")) || [];
    savedData[currentIndex] = { src: imgSrc, title: title };
    localStorage.setItem("galleryImages", JSON.stringify(savedData));

    currentIndex++;

    dropArea.innerHTML = `<div class="mute">Drag & Drop an image here or click to choose</div>`;
    titleInput.value = "";
    uploadedFile = null;
  };

  reader.readAsDataURL(uploadedFile);
});

const cardsTrack = document.querySelector(".cards-track");
const cardPages = document.querySelectorAll(".cards-page");

let pageIndex = 0;

const totalPages = cardPages.length;

let isDragging = false;
let startX = 0;
let currTrans = 0;
let preTrans = 0;

function setTrans(x) {
  cardsTrack.style.transform = `translateX(${x}%)`;
}

cardsTrack.addEventListener("mousedown", startDrag);

function startDrag(e) {
  isDragging = true;
  startX = e.pageX;
}

cardsTrack.addEventListener("mousemove", dragTracker);

function dragTracker(e) {
  if (!isDragging) return;

  const currentXaxis = e.pageX;
  const diff = currentXaxis - startX;
  const onePageWidth = cardsTrack.offsetWidth / totalPages;
  currTrans = preTrans + ( diff / onePageWidth) * 100;
  setTrans(currTrans);
}

cardsTrack.addEventListener("mouseup",finishDrag)
cardsTrack.addEventListener("mouseleave",finishDrag)

function finishDrag() {
  if (!isDragging) return;

  isDragging = false;

  const moveing = currTrans - preTrans;

  if (moveing < -25) {
    pageIndex = Math.min(pageIndex + 1, totalPages - 1);
  } else if (moveing > 25) {
    pageIndex = Math.max(pageIndex - 1, 0);
  }
  const offsetValue = -pageIndex * 100;
  setTrans(offsetValue);
  preTrans = offsetValue;
}
