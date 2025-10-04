document.addEventListener("DOMContentLoaded", () => {
  const starsContainer = document.querySelector(".stars");
  const asteroidContainer = document.querySelector(".asteroids");

  // Generate stars
  for (let i = 0; i < 100; i++) {
    const star = document.createElement("span");
    const size = Math.random() * 3 + 1;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.top = `${Math.random() * 100}vh`;
    star.style.left = `${Math.random() * 100}vw`;
    star.style.animationDuration = `${Math.random() * 3 + 1}s`;
    starsContainer.appendChild(star);
  }

  // Generate asteroids
  for (let i = 0; i < 4; i++) {
    const asteroid = document.createElement("div");
    asteroid.classList.add("asteroid");
    asteroid.style.top = `${Math.random() * 80 + 10}vh`;
    asteroid.style.width = `${40 + Math.random() * 40}px`;
    asteroid.style.height = asteroid.style.width;
    asteroid.style.animationDuration = `${15 + Math.random() * 10}s`;
    asteroid.style.animationDelay = `${Math.random() * 10}s`;
    asteroidContainer.appendChild(asteroid);
  }

  // Heart button click
  document.querySelector(".heart-btn").addEventListener("click", () => {
    alert("🌌 Surprise! Welcome to the Galaxy!");
  });
});
