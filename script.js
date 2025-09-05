// ===== Carousel =====
const carousel = document.querySelector('.carousel-images');
const images = document.querySelectorAll('.carousel img');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let index = 0;

function showSlide(i) {
  index = (i + images.length) % images.length;
  carousel.style.transform = `translateX(-${index * 100}%)`;
}

prevBtn.addEventListener('click', () => showSlide(index - 1));
nextBtn.addEventListener('click', () => showSlide(index + 1));

// Auto slide
setInterval(() => {
  showSlide(index + 1);
}, 4000);

// ===== Fetch API =====
const jokeBtn = document.getElementById("fetchJoke");
const jokeText = document.getElementById("jokeText");

jokeBtn.addEventListener("click", async () => {
  jokeText.textContent = "Loading...";
  try {
    const res = await fetch("https://official-joke-api.appspot.com/random_joke");
    const data = await res.json();
    jokeText.textContent = `${data.setup} - ${data.punchline}`;
  } catch (error) {
    jokeText.textContent = "Failed to fetch joke!";
  }
});
