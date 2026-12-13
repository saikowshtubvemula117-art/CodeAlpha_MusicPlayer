const songs = [
    { title: 'Alaakaa Loova', artist: 'Sai Abhyankkar', file: 'music/song1.mp3', cover: 'images/cover1.jpg' },
    { title: 'Namaste', artist: 'Anirudh', file: 'music/song2.mp3', cover: 'images/cover2.jpg' },
    { title: 'Massa Massa ', artist: 'Vishal Mishra ', file: 'music/song3.mp3', cover: 'images/cover3.jpg' }
];
const player = document.querySelector('.player');
const coverEl = document.getElementById('cover');
const titleEl = document.getElementById('title');
const artistEl = document.getElementById('artist');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const volume = document.getElementById('volume');
const autoplayBox = document.getElementById('autoplay');
const playlistEl = document.getElementById('playlist');

const audio = new Audio();
let index = 0;
let isPlaying = false;

function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60).toString().padStart(2, '0');
    return m + ':' + s;
}

function setFill(percent) {
    progress.style.setProperty('--fill', percent + '%');
}

function loadSong(i) {
    index = i;
    const song = songs[index];
    audio.src = song.file;
    titleEl.textContent = song.title;
    artistEl.textContent = song.artist;
    coverEl.src = song.cover;

    progress.value = 0;
    setFill(0);
    currentTimeEl.textContent = '0:00';
    durationEl.textContent = '0:00';   // real value arrives from "loadedmetadata"
    highlightPlaylist();
}

function playSong() {
    audio.play()
        .then(() => {
            isPlaying = true;
            playBtn.innerHTML = '&#10074;&#10074;';
            playBtn.setAttribute('aria-label', 'Pause');
            player.classList.add('playing');
        })
        .catch(err => console.log('Playback blocked or file missing:', err));
}

function pauseSong() {
    audio.pause();
    isPlaying = false;
    playBtn.innerHTML = '&#9654;';
    playBtn.setAttribute('aria-label', 'Play');
    player.classList.remove('playing');
}

playBtn.addEventListener('click', () => (isPlaying ? pauseSong() : playSong()));

function nextSong() {
    loadSong((index + 1) % songs.length);
    playSong();
}

function prevSong() {
    // if more than 3 seconds in, restart the song instead
    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }
    loadSong((index - 1 + songs.length) % songs.length);
    playSong();
}

nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);

audio.addEventListener('loadedmetadata', () => {
    durationEl.textContent = formatTime(audio.duration);
});

audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    const percent = (audio.currentTime / audio.duration) * 100;
    progress.value = percent;
    setFill(percent);
    currentTimeEl.textContent = formatTime(audio.currentTime);
});

// drag the bar to seek
progress.addEventListener('input', () => {
    if (!audio.duration) return;
    audio.currentTime = (progress.value / 100) * audio.duration;
    setFill(progress.value);
});

audio.volume = volume.value;
volume.style.setProperty('--fill', volume.value * 100 + '%');

volume.addEventListener('input', () => {
    audio.volume = volume.value;
    volume.style.setProperty('--fill', volume.value * 100 + '%');
});

function buildPlaylist() {
    songs.forEach((song, i) => {
        const li = document.createElement('li');
        li.innerHTML = song.title + '<small>' + song.artist + '</small>';
        li.addEventListener('click', () => {
            loadSong(i);
            playSong();
        });
        playlistEl.appendChild(li);
    });
}

function highlightPlaylist() {
    playlistEl.querySelectorAll('li').forEach((li, i) => {
        li.classList.toggle('active', i === index);
    });
}

audio.addEventListener('ended', () => {
    if (autoplayBox.checked) {
        nextSong();
    } else {
        pauseSong();
        audio.currentTime = 0;
    }
});

document.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'BUTTON') return;
    if (e.code === 'Space') { e.preventDefault(); isPlaying ? pauseSong() : playSong(); }
    if (e.key === 'ArrowRight') nextSong();
    if (e.key === 'ArrowLeft') prevSong();
});

buildPlaylist();
loadSong(0);