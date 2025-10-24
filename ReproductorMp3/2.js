// --- Datos de las canciones ---
const songs = [
  "./music/Tom Jones - Feels Like Music (Junkie XL Remix) (HQ).mp3",
  "./music/Survivor  I Will Survive.mp3",
  "./music/2hollis - poster boy (Slowed Reverb).mp3"
];

const titles = [
  "Feels Like Music (Junkie XL Remix) (HQ)",
  "Survivor x I Will Survive",
  "Poster Boy (Slowed Reverb)"
];

const artists = [
  "Tom Jones",
  "Glee Cast",
  "2hollis"
];

const pictures = [
  "./images/tom-jones.jpg",
  "./images/glee-cast.jpg",
  "./images/2hollis.jpg"
];
// Crear los tres botones (Retroceder, Reproducir, Adelantar)
const controlsContainer = document.createElement("div");
controlsContainer.className = "controls";

["Retroceder", "Reproducir", "Adelantar"].forEach((label) => {
  const btn = document.createElement("button");
  btn.className = "button";
  btn.type = "button";
  btn.textContent = label;
  controlsContainer.appendChild(btn);
});

document.body.appendChild(controlsContainer);
// --- Elementos del DOM ---
const img = document.getElementById("pictures");
const title = document.getElementById("titles");
const artist = document.getElementById("artists");
const audio = document.querySelector("audio");

const buttons = document.querySelectorAll(".button");

let position = 0;

// --- Función para cambiar de canción ---
function changeSong() {
  audio.src = songs[position];
  img.src = pictures[position];
  title.textContent = titles[position];
  artist.textContent = artists[position];
  audio.play();
}

// --- Funciones de control ---
function nextSong() {
  position++;
  if (position >= songs.length) position = 0;
  changeSong();
}

function previousSong() {
  position--;
  if (position < 0) position = songs.length - 1;
  changeSong();
}

function togglePlay() {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
}

// --- Asignar acciones a los botones ---
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const action = btn.textContent.toLowerCase();
    if (action.includes("retroceder")) previousSong();
    else if (action.includes("adelantar")) nextSong();
    else if (action.includes("reproducir")) togglePlay();
  });
});

// --- Inicializar primera canción ---
changeSong();
