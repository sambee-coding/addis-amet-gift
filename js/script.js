// 🎉 Typewriter Effect
const text = "✨ Happy New Year 2018 ✨";
let i = 0;
function typeWriter() {
  if (i < text.length) {
    document.getElementById("typewriter").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, 120);
  }
}
window.onload = typeWriter;

// 🎊 Floating Particles (inside container only)
function createParticle() {
  const particle = document.createElement("div");
  particle.classList.add("particle");

  const container = document.querySelector(".contianer");
  const containerRect = container.getBoundingClientRect();

  // random X position inside container
  particle.style.left = Math.random() * containerRect.width + "px";

  container.appendChild(particle);

  setTimeout(() => {
    particle.remove();
  }, 4000);
}

setInterval(createParticle, 400);

// 🎁 Gift Button Logic
const btn = document.getElementById("giftBtn");
const afterBox = document.getElementById("afterBox");
btn.addEventListener("click", () => {
  const name = document.querySelector(".name").value || "Dear";
  const relation = document.querySelector(".relation").value || "Friend";
  afterBox.querySelector("p").innerText =
    `💌 Happy New Year ${name}!\nYou are my special ${relation} and I wish you a joyful, blessed, and successful 2018!`;
  afterBox.style.visibility = "visible";
});
