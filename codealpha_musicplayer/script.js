const songs = [
    {
        title: "Raja Raja kula",
        artist: "Abhay Jodhpurkar",
        src: "Raja Raja Kula - Nota.mp3",
        cover: "raja raja kula.jpg"
    },
    {
        title: "Channa Mereya",
        artist: "Arjit Singh",
        src: "Channa Mereya.mp3",
        cover: "chenna.jpg"
    },
    {
        title: "Without me",
        artist: "Eminem",
        src: "Without me-Eminem.mp3",
        cover: "eminem.jpg"
    }
];

const player = document.querySelector(".player");
const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const visualizer = document.getElementById("visualizer");

const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const shuffleBtn = document.getElementById("shuffle");
const loopBtn = document.getElementById("loop");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const volumeIcon = document.getElementById("volume-icon");

const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const playlist = document.getElementById("playlist");

let currentSong = 0;
let isShuffle = false;
let isLoop = false;
let playlistItems = [];

// Initialize Player
audio.volume = volume.value;
loadSong(currentSong);
createPlaylist();
updatePlaylistUI();

// Update slider track gradient fill
function updateSliderFill(slider) {
    const percentage = ((slider.value - slider.min) / (slider.max - slider.min)) * 100;
    slider.style.background = `linear-gradient(to right, var(--primary) ${percentage}%, var(--slider-empty) ${percentage}%)`;
}

function loadSong(index) {
    // Add transition classes for smooth fade out
    cover.classList.add("changing");
    title.classList.add("changing");
    artist.classList.add("changing");

    // Wait for transition duration, then change content and fade in
    setTimeout(() => {
        title.textContent = songs[index].title;
        artist.textContent = songs[index].artist;
        audio.src = songs[index].src;
        cover.src = songs[index].cover;
        
        // Remove classes to trigger fade-in transition
        cover.classList.remove("changing");
        title.classList.remove("changing");
        artist.classList.remove("changing");
    }, 250);
}

function playSong() {
    audio.play();
    player.classList.add("playing");
    visualizer.classList.remove("paused");
    playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
}

function pauseSong() {
    audio.pause();
    player.classList.remove("playing");
    visualizer.classList.add("paused");
    playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
}

playBtn.addEventListener("click", () => {
    if (audio.paused) {
        playSong();
    } else {
        pauseSong();
    }
});

// Update slider when metadata loads (show duration immediately)
audio.addEventListener("loadedmetadata", () => {
    progress.max = audio.duration;
    progress.value = 0;
    updateSliderFill(progress);
    durationEl.textContent = formatTime(audio.duration);
    currentTimeEl.textContent = "0:00";
});

// Update progress during playback
audio.addEventListener("timeupdate", () => {
    if (!isNaN(audio.duration)) {
        progress.value = audio.currentTime;
        updateSliderFill(progress);
    }
    currentTimeEl.textContent = formatTime(audio.currentTime);
});

// Update audio time when slider is adjusted
progress.addEventListener("input", () => {
    audio.currentTime = progress.value;
    updateSliderFill(progress);
});

// Volume icon update based on volume levels
function updateVolumeIcon(val) {
    if (val === 0) {
        volumeIcon.className = "fa-solid fa-volume-xmark";
    } else if (val < 0.4) {
        volumeIcon.className = "fa-solid fa-volume-low";
    } else {
        volumeIcon.className = "fa-solid fa-volume-high";
    }
}

// Volume input slider
volume.addEventListener("input", () => {
    audio.volume = volume.value;
    updateVolumeIcon(parseFloat(volume.value));
    updateSliderFill(volume);
});

// Initialize volume slider fill
updateSliderFill(volume);
updateVolumeIcon(parseFloat(volume.value));

function formatTime(time) {
    if (isNaN(time)) return "0:00";
    let minutes = Math.floor(time / 60);
    let seconds = Math.floor(time % 60);
    if (seconds < 10) seconds = "0" + seconds;
    return `${minutes}:${seconds}`;
}

// Play next song
function nextSong() {
    if (isShuffle) {
        playRandomSong();
    } else {
        currentSong++;
        if (currentSong >= songs.length) {
            currentSong = 0;
        }
        loadSong(currentSong);
        playSong();
        updatePlaylistUI();
    }
}

// Play previous song
function prevSong() {
    if (isShuffle) {
        playRandomSong();
    } else {
        currentSong--;
        if (currentSong < 0) {
            currentSong = songs.length - 1;
        }
        loadSong(currentSong);
        playSong();
        updatePlaylistUI();
    }
}

function playRandomSong() {
    let randomIndex;
    if (songs.length <= 1) {
        randomIndex = 0;
    } else {
        do {
            randomIndex = Math.floor(Math.random() * songs.length);
        } while (randomIndex === currentSong);
    }
    currentSong = randomIndex;
    loadSong(currentSong);
    playSong();
    updatePlaylistUI();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// Shuffle toggle
shuffleBtn.addEventListener("click", () => {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle("active", isShuffle);
});

// Loop toggle
loopBtn.addEventListener("click", () => {
    isLoop = !isLoop;
    loopBtn.classList.toggle("active", isLoop);
});

// Track finished playback
audio.addEventListener("ended", () => {
    if (isLoop) {
        audio.currentTime = 0;
        playSong();
    } else {
        nextSong();
    }
});

// Render dynamic playlist items
function createPlaylist() {
    playlist.innerHTML = "";
    playlistItems = [];
    
    songs.forEach((song, index) => {
        const li = document.createElement("li");
        
        li.innerHTML = `
            <span>${song.title}</span>
            <span style="font-size: 0.75rem; opacity: 0.6;">${song.artist}</span>
        `;
        
        li.addEventListener("click", () => {
            if (currentSong !== index) {
                currentSong = index;
                loadSong(index);
                playSong();
                updatePlaylistUI();
            } else if (audio.paused) {
                playSong();
            } else {
                pauseSong();
            }
        });
        
        playlist.appendChild(li);
        playlistItems.push(li);
    });
}

function updatePlaylistUI() {
    playlistItems.forEach((li, index) => {
        if (index === currentSong) {
            li.classList.add("active");
        } else {
            li.classList.remove("active");
        }
    });
}