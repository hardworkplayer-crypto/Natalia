const si = document.getElementById("si");
const no = document.getElementById("no");
const musica = document.getElementById("musica");

si.addEventListener("click", () => {
  musica.play();
  confetti({
    particleCount: 200,
    spread: 100,
    origin: { y: 0.6 }
  });
  alert("¡Sabía que dirías que sí! ❤️");
});

no.addEventListener("mouseover", () => {
  no.style.position = "absolute";
  no.style.left = Math.random() * 80 + "%";
  no.style.top = Math.random() * 80 + "%";
});
