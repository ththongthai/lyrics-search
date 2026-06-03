const form = document.getElementById("form");
const search = document.getElementById("search");
const result = document.getElementById("result");

const apiURL = "https://api.lyrics.ovh";

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const songtxt = search.value.trim();

  if (!songtxt) {
    showAlert("Please check your information and try again.");
  } else {
    searchLyrics(songtxt);
  }
});

async function searchLyrics(song) {
  const res = await fetch(`${apiURL}/suggest/${song}`);
  const data = await res.json();

  result.innerHTML = data.data
    .slice(0, 5)
    .map(
      (song) => `
      <div class="song-result">
      <div class="song-info">
        <h3>${song.title}</h3>
        <p>${song.artist.name}</p>
        </div>

        <button onclick="getLyrics('${song.artist.name}', '${song.title}')">
          View Lyrics
        </button>
      </div>
    `,
    )
    .join("");
}

async function getLyrics(artist, title) {
  const res = await fetch(`${apiURL}/v1/${artist}/${title}`);

  const data = await res.json();

  if (!data.lyrics) {
    showAlert("Lyrics not found.");
    return;
  }

  result.innerHTML = `
    <h2>${title}</h2>
    <h3>${artist}</h3>
    <pre>${data.lyrics}</pre>
  `;
}

function showAlert(message) {
  const alertBox = document.getElementById("customAlert");

  alertBox.textContent = message;

  alertBox.classList.add("show");

  setTimeout(() => {
    alertBox.classList.remove("show");
  }, 3000);
}
