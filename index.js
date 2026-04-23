const uploader = document.querySelector(".uploader");
const playlist = [];
let currentTrack = 0;

uploader.addEventListener("dragover", (e) => {
  e.preventDefault();
});

uploader.addEventListener("drop", (e) => {
  e.preventDefault();
  const files = e.dataTransfer.files;
  handleFiles(files);
});

uploader.addEventListener("click", () => {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "audio/*";
  input.multiple = true;
  input.click();

  input.addEventListener("change", () => {
    handleFiles(input.files);
  });
});

const audio = document.createElement("audio");
audio.controls = true;
audio.classList.add("real-player");
document.body.appendChild(audio);

const playlistEl = document.createElement("ul");
document.body.appendChild(playlistEl);

function handleFiles(files) {
  [...files].forEach((file, index) => {
    const url = URL.createObjectURL(file);
    const fileName = file.name;
    playlist.push({ name: fileName, url });

    const li = document.createElement("li");
    li.innerText = fileName;
    li.addEventListener("click", () => {
      playTrack(playlist.length - files.length + index);
    });
    playlistEl.appendChild(li);
  });

  if (playlist.length === files.length) playTrack(0);
}

const prevBtn = document.createElement("button");
prevBtn.innerText = "⏮";
document.body.appendChild(prevBtn);

const nextBtn = document.createElement("button");
nextBtn.innerText = "⏭";
document.body.appendChild(nextBtn);

prevBtn.addEventListener("click", () => {
  if (currentTrack > 0) {
    currentTrack--;
    playTrack(currentTrack);
  }
});

nextBtn.addEventListener("click", () => {
  if (currentTrack < playlist.length - 1) {
    currentTrack++;
    playTrack(currentTrack);
  }
});

function playTrack(index) {
  currentTrack = index;
  audio.src = playlist[index].url;

  const items = playlistEl.querySelectorAll("li");
  items.forEach((item) => item.classList.remove("active"));
  items[index].classList.add("active");
  //audio.play();
}

audio.addEventListener("ended", () => {
  currentTrack++;
  if (currentTrack < playlist.length) playTrack(currentTrack);
});
