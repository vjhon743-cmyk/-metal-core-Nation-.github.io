
// Puedes agregar efectos dinámicos aquí si lo deseas
console.log("Bandas Recomendadas cargadas con estilo ");

 const btn = document.getElementById("play-btn");
    const audio = document.getElementById("bg-music");
    const mensaje = document.getElementById("mensaje");

    btn.addEventListener("click", () => {
      audio.volume = 1.0;
      audio.play().then(() => {
        mensaje.textContent = "🎶 Estás escuchando: Mi Canción Metalcore";
      }).catch(err => console.error("Error:", err));
    });

    audio.addEventListener("pause", () => {
      mensaje.textContent = "⏸ Música en pausa";
    });

    audio.addEventListener("ended", () => {
      mensaje.textContent = "✅ Canción terminada";
    });
