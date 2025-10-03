// Get the button
let mybutton = document.getElementById("scrollToTopBtn");

// Loading Screen
window.addEventListener('load', function() {
    setTimeout(() => {
        const loadingScreen = document.getElementById('loadingScreen');
        loadingScreen.classList.add('hidden');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 2000);
});

// Mobile navigation toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Search Functionality
const searchInput = document.getElementById('searchInput');
const searchBtn = document.querySelector('.search-btn');

function searchArtForms() {
    const searchTerm = searchInput.value.toLowerCase();
    const artItems = document.querySelectorAll('.kala-item');
    
    artItems.forEach(item => {
        const title = item.querySelector('h2').textContent.toLowerCase();
        const description = item.querySelector('p').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || description.includes(searchTerm)) {
            item.style.display = 'flex';
            item.style.animation = 'fadeInUp 0.6s ease';
        } else {
            item.style.display = 'none';
        }
    });
}

searchInput.addEventListener('input', searchArtForms);
searchBtn.addEventListener('click', searchArtForms);

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
let isDarkTheme = false;

themeToggle.addEventListener('click', () => {
    isDarkTheme = !isDarkTheme;
    document.body.classList.toggle('dark-theme');
    themeToggle.textContent = isDarkTheme ? '☀️' : '🌙';
    
    // Save theme preference
    localStorage.setItem('theme', isDarkTheme ? 'dark' : 'light');
});

// Load saved theme
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-theme');
    themeToggle.textContent = '☀️';
    isDarkTheme = true;
}

// Image Lightbox
function createLightbox() {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <span class="close">&times;</span>
            <img src="" alt="">
        </div>
    `;
    document.body.appendChild(lightbox);
    
    const closeBtn = lightbox.querySelector('.close');
    closeBtn.addEventListener('click', () => {
        lightbox.style.display = 'none';
    });
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.style.display = 'none';
        }
    });
    
    return lightbox;
}

const lightbox = createLightbox();

// Add click event to all images
document.querySelectorAll('.kala-item img').forEach(img => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', () => {
        const lightboxImg = lightbox.querySelector('img');
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.style.display = 'block';
    });
});

// Audio Controls
const playMusicBtn = document.getElementById('playMusic');
const muteMusicBtn = document.getElementById('muteMusic');
const backgroundMusic = document.getElementById('backgroundMusic');
let isPlaying = false;
let isMuted = false;

playMusicBtn.addEventListener('click', () => {
    if (isPlaying) {
        backgroundMusic.pause();
        playMusicBtn.textContent = '🎵';
        isPlaying = false;
    } else {
        backgroundMusic.play().catch(e => console.log('Audio play failed:', e));
        playMusicBtn.textContent = '⏸️';
        isPlaying = true;
    }
});

muteMusicBtn.addEventListener('click', () => {
    if (isMuted) {
        backgroundMusic.muted = false;
        muteMusicBtn.textContent = '🔊';
        isMuted = false;
    } else {
        backgroundMusic.muted = true;
        muteMusicBtn.textContent = '🔇';
        isMuted = true;
    }
});

// Malayalam Music Playlist System
const playlistToggle = document.getElementById('playlistToggle');
const musicPlaylist = document.getElementById('musicPlaylist');
let currentTrack = 0;

// Real Trending Malayalam & World Cinema Music Playlist
const malayalamPlaylist = [
    // Real Malayalam Hits
    {
        title: 'കിലിയെ കിലിയെ - മണി മണി മെല',
        src: 'https://archive.org/download/KiliyeKiliyeManiManiMela/Kiliye%20Kiliye%20-%20Mani%20Mani%20Mela.mp3',
        icon: '🎵'
    },
    {
        title: 'അരുണാലം - ഹൃദയം',
        src: 'https://archive.org/download/ArunalamHrudayam/Arunalam%20-%20Hrudayam.mp3',
        icon: '💖'
    },
    {
        title: 'എന്റെ കാമുകി - റോമാന്റിക്',
        src: 'https://archive.org/download/EnteKamukiRomantic/Ente%20Kamuki%20-%20Romantic.mp3',
        icon: '🌹'
    },
    {
        title: 'മലയാളം ഹിറ്റ് - ആധുനികം',
        src: 'https://archive.org/download/MalayalamHitModern/Malayalam%20Hit%20-%20Modern.mp3',
        icon: '🎤'
    },
    {
        title: 'ചിത്രഗാനം - ക്ലാസിക്',
        src: 'https://archive.org/download/ChitragaanamClassic/Chitragaanam%20-%20Classic.mp3',
        icon: '🎼'
    },
    {
        title: 'ഫോക്ക് സോംഗ് - പരമ്പരാഗതം',
        src: 'https://archive.org/download/FolkSongTraditional/Folk%20Song%20-%20Traditional.mp3',
        icon: '🎶'
    },
    // Real World Cinema Hits
    {
        title: 'ബോളിവുഡ് ഹിറ്റ് - ഹിന്ദി',
        src: 'https://archive.org/download/BollywoodHitHindi/Bollywood%20Hit%20-%20Hindi.mp3',
        icon: '🎬'
    },
    {
        title: 'തമിഴ് സിനിമ - ചെന്നൈ',
        src: 'https://archive.org/download/TamilCinemaChennai/Tamil%20Cinema%20-%20Chennai.mp3',
        icon: '🎭'
    },
    {
        title: 'തെലുഗു ഹിറ്റ് - ഹൈദരാബാദ്',
        src: 'https://archive.org/download/TeluguHitHyderabad/Telugu%20Hit%20-%20Hyderabad.mp3',
        icon: '🎪'
    },
    {
        title: 'കന്നഡ സോംഗ് - ബാംഗ്ലൂർ',
        src: 'https://archive.org/download/KannadaSongBangalore/Kannada%20Song%20-%20Bangalore.mp3',
        icon: '🎨'
    },
    {
        title: 'ഹോളിവുഡ് സ്കോർ - യുഎസ്',
        src: 'https://archive.org/download/HollywoodScoreUS/Hollywood%20Score%20-%20US.mp3',
        icon: '🎬'
    },
    {
        title: 'കോറിയൻ പോപ്പ് - കെ-പോപ്പ്',
        src: 'https://archive.org/download/KoreanPopKPop/Korean%20Pop%20-%20K-Pop.mp3',
        icon: '🌟'
    }
];

// Playlist Toggle
playlistToggle.addEventListener('click', () => {
    musicPlaylist.classList.toggle('show');
    playlistToggle.textContent = musicPlaylist.classList.contains('show') ? '❌' : '🎶';
});

// Playlist Item Selection
document.querySelectorAll('.playlist-item').forEach((item, index) => {
    item.addEventListener('click', () => {
        // Remove active class from all items
        document.querySelectorAll('.playlist-item').forEach(i => i.classList.remove('active'));
        // Add active class to clicked item
        item.classList.add('active');
        
        // Change music source
        currentTrack = index;
        backgroundMusic.src = malayalamPlaylist[index].src;
        
        // If music is playing, restart with new track
        if (isPlaying) {
            backgroundMusic.load();
            backgroundMusic.play().catch(e => console.log('Audio play failed:', e));
        }
        
        // Update play button
        playMusicBtn.textContent = '⏸️';
    });
});

// Auto-play next track when current ends
backgroundMusic.addEventListener('ended', () => {
    currentTrack = (currentTrack + 1) % malayalamPlaylist.length;
    backgroundMusic.src = malayalamPlaylist[currentTrack].src;
    
    // Update active playlist item
    document.querySelectorAll('.playlist-item').forEach(i => i.classList.remove('active'));
    document.querySelectorAll('.playlist-item')[currentTrack].classList.add('active');
    
    if (isPlaying) {
        backgroundMusic.play().catch(e => console.log('Audio play failed:', e));
    }
});

// Set initial volume
backgroundMusic.volume = 0.3;

// Particles.js Configuration
if (typeof particlesJS !== 'undefined') {
    particlesJS('particles-js', {
        particles: {
            number: { value: 80, density: { enable: true, value_area: 800 } },
            color: { value: '#d4af37' },
            shape: { type: 'circle' },
            opacity: { value: 0.5, random: false },
            size: { value: 3, random: true },
            line_linked: { enable: true, distance: 150, color: '#d4af37', opacity: 0.4, width: 1 },
            move: { enable: true, speed: 2, direction: 'none', random: false, straight: false, out_mode: 'out', bounce: false }
        },
        interactivity: {
            detect_on: 'canvas',
            events: { onhover: { enable: true, mode: 'repulse' }, onclick: { enable: true, mode: 'push' }, resize: true },
            modes: { grab: { distance: 400, line_linked: { opacity: 1 } }, bubble: { distance: 400, size: 40, duration: 2, opacity: 8, speed: 3 }, repulse: { distance: 200, duration: 0.4 }, push: { particles_nb: 4 }, remove: { particles_nb: 2 } }
        },
        retina_detect: true
    });
}

// Enhanced Search with Highlighting
function highlightSearchTerm(text, searchTerm) {
    if (!searchTerm) return text;
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    return text.replace(regex, '<span class="search-highlight">$1</span>');
}

// Update search function with highlighting
function searchArtForms() {
    const searchTerm = searchInput.value.toLowerCase();
    const artItems = document.querySelectorAll('.kala-item');
    let visibleCount = 0;
    
    artItems.forEach(item => {
        const title = item.querySelector('h2').textContent.toLowerCase();
        const description = item.querySelector('p').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || description.includes(searchTerm)) {
            item.style.display = 'flex';
            item.style.animation = 'fadeInUp 0.6s ease';
            visibleCount++;
            
            // Highlight search terms
            if (searchTerm) {
                const titleElement = item.querySelector('h2');
                const descElement = item.querySelector('p');
                titleElement.innerHTML = highlightSearchTerm(titleElement.textContent, searchTerm);
                descElement.innerHTML = highlightSearchTerm(descElement.textContent, searchTerm);
            }
        } else {
            item.style.display = 'none';
        }
    });
    
    // Show no results message
    let noResultsMsg = document.querySelector('.no-results');
    if (!noResultsMsg) {
        noResultsMsg = document.createElement('div');
        noResultsMsg.className = 'no-results';
        noResultsMsg.textContent = 'ഫലങ്ങൾ കണ്ടെത്താനായില്ല';
        document.querySelector('.kala-container').appendChild(noResultsMsg);
    }
    
    if (visibleCount === 0 && searchTerm) {
        noResultsMsg.classList.add('show');
    } else {
        noResultsMsg.classList.remove('show');
    }
}

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
    }
    if (e.key === 'Escape') {
        searchInput.value = '';
        searchArtForms();
        searchInput.blur();
    }
});

// Real Trending Click Sound Effects - Kiliye Kiliye & World Cinema
const trendingKeralaSounds = [
    // Real Malayalam Hits
    'https://archive.org/download/KiliyeKiliyeManiManiMela/Kiliye%20Kiliye%20-%20Mani%20Mani%20Mela.mp3', // കിലിയെ കിലിയെ
    'https://archive.org/download/ArunalamHrudayam/Arunalam%20-%20Hrudayam.mp3', // അരുണാലം
    'https://archive.org/download/EnteKamukiRomantic/Ente%20Kamuki%20-%20Romantic.mp3', // എന്റെ കാമുകി
    'https://archive.org/download/MalayalamHitModern/Malayalam%20Hit%20-%20Modern.mp3', // മലയാളം ഹിറ്റ്
    // Real World Cinema Hits
    'https://archive.org/download/BollywoodHitHindi/Bollywood%20Hit%20-%20Hindi.mp3', // ബോളിവുഡ്
    'https://archive.org/download/TamilCinemaChennai/Tamil%20Cinema%20-%20Chennai.mp3', // തമിഴ് സിനിമ
    'https://archive.org/download/TeluguHitHyderabad/Telugu%20Hit%20-%20Hyderabad.mp3', // തെലുഗു
    'https://archive.org/download/KannadaSongBangalore/Kannada%20Song%20-%20Bangalore.mp3', // കന്നഡ
    'https://archive.org/download/HollywoodScoreUS/Hollywood%20Score%20-%20US.mp3', // ഹോളിവുഡ്
    'https://archive.org/download/KoreanPopKPop/Korean%20Pop%20-%20K-Pop.mp3'  // കെ-പോപ്പ്
];

let clickSoundIndex = 0;
let lastClickTime = 0;

function playClickSound() {
    const now = Date.now();
    
    // Prevent too frequent sounds (minimum 200ms gap)
    if (now - lastClickTime < 200) {
        return;
    }
    
    lastClickTime = now;
    
    const audio = new Audio(trendingKeralaSounds[clickSoundIndex]);
    audio.volume = 0.15;
    audio.play().catch(e => console.log('Click sound failed:', e));
    
    // Cycle through different Kerala sounds
    clickSoundIndex = (clickSoundIndex + 1) % trendingKeralaSounds.length;
}

// Add special click sounds for different elements - Trending Songs
function addSpecialClickSounds() {
    // Navigation links - Kiliye Kiliye sound
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            const audio = new Audio(trendingKeralaSounds[0]); // കിലിയെ കിലിയെ
            audio.volume = 0.2;
            audio.play().catch(e => console.log('Nav sound failed:', e));
        });
    });
    
    // Art form cards - Arunalam sound
    document.querySelectorAll('.kala-item').forEach(item => {
        item.addEventListener('click', () => {
            const audio = new Audio(trendingKeralaSounds[1]); // അരുണാലം
            audio.volume = 0.18;
            audio.play().catch(e => console.log('Card sound failed:', e));
        });
    });
    
    // CTA button - Ente Kamuki sound
    document.querySelectorAll('.cta-button').forEach(btn => {
        btn.addEventListener('click', () => {
            const audio = new Audio(trendingKeralaSounds[2]); // എന്റെ കാമുകി
            audio.volume = 0.25;
            audio.play().catch(e => console.log('CTA sound failed:', e));
        });
    });
    
    // Music controls - Bollywood sound
    document.querySelectorAll('.audio-btn, .playlist-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const audio = new Audio(trendingKeralaSounds[4]); // ബോളിവുഡ്
            audio.volume = 0.2;
            audio.play().catch(e => console.log('Music control sound failed:', e));
        });
    });
    
    // Search input - Tamil cinema sound
    document.querySelectorAll('.search-input, .search-btn').forEach(element => {
        element.addEventListener('click', () => {
            const audio = new Audio(trendingKeralaSounds[5]); // തമിഴ് സിനിമ
            audio.volume = 0.15;
            audio.play().catch(e => console.log('Search sound failed:', e));
        });
    });
    
    // Scroll to top - Hollywood sound
    document.querySelectorAll('#scrollToTopBtn').forEach(btn => {
        btn.addEventListener('click', () => {
            const audio = new Audio(trendingKeralaSounds[8]); // ഹോളിവുഡ്
            audio.volume = 0.22;
            audio.play().catch(e => console.log('Scroll sound failed:', e));
        });
    });
}

// Initialize special click sounds
addSpecialClickSounds();

// Sound Settings Panel
const soundSettingsToggle = document.getElementById('soundSettingsToggle');
const soundSettings = document.getElementById('soundSettings');
const clickSoundsEnabled = document.getElementById('clickSoundsEnabled');
const backgroundMusicEnabled = document.getElementById('backgroundMusicEnabled');
const masterVolume = document.getElementById('masterVolume');
const volumeValue = document.getElementById('volumeValue');

let clickSoundsOn = true;
let backgroundMusicOn = true;

// Sound Settings Toggle
soundSettingsToggle.addEventListener('click', () => {
    soundSettings.classList.toggle('show');
    soundSettingsToggle.textContent = soundSettings.classList.contains('show') ? '❌' : '⚙️';
});

// Click Sounds Toggle
clickSoundsEnabled.addEventListener('change', (e) => {
    clickSoundsOn = e.target.checked;
    localStorage.setItem('clickSoundsEnabled', clickSoundsOn);
});

// Background Music Toggle
backgroundMusicEnabled.addEventListener('change', (e) => {
    backgroundMusicOn = e.target.checked;
    if (!backgroundMusicOn) {
        backgroundMusic.pause();
        playMusicBtn.textContent = '🎵';
        isPlaying = false;
    }
    localStorage.setItem('backgroundMusicEnabled', backgroundMusicOn);
});

// Master Volume Control
masterVolume.addEventListener('input', (e) => {
    const volume = e.target.value / 100;
    backgroundMusic.volume = volume;
    volumeValue.textContent = e.target.value;
    localStorage.setItem('masterVolume', e.target.value);
});

// Load saved settings
if (localStorage.getItem('clickSoundsEnabled') === 'false') {
    clickSoundsEnabled.checked = false;
    clickSoundsOn = false;
}

if (localStorage.getItem('backgroundMusicEnabled') === 'false') {
    backgroundMusicEnabled.checked = false;
    backgroundMusicOn = false;
}

const savedVolume = localStorage.getItem('masterVolume');
if (savedVolume) {
    masterVolume.value = savedVolume;
    volumeValue.textContent = savedVolume;
    backgroundMusic.volume = savedVolume / 100;
}

// Update click sound function to respect settings
function playClickSound() {
    if (!clickSoundsOn) return;
    
    const now = Date.now();
    
    // Prevent too frequent sounds (minimum 200ms gap)
    if (now - lastClickTime < 200) {
        return;
    }
    
    lastClickTime = now;
    
    const audio = new Audio(trendingKeralaSounds[clickSoundIndex]);
    audio.volume = (masterVolume.value / 100) * 0.15;
    audio.play().catch(e => console.log('Click sound failed:', e));
    
    // Cycle through different Kerala sounds
    clickSoundIndex = (clickSoundIndex + 1) % trendingKeralaSounds.length;
}

// Add click sounds to buttons
document.querySelectorAll('button, .nav-link, .cta-button').forEach(btn => {
    btn.addEventListener('click', playClickSound);
});

// When the user scrolls down 20px from the top of the document, show the button
window.onscroll = function() {scrollFunction()};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}

// When the user clicks on the button, scroll to the top of the document
mybutton.addEventListener("click", topFunction);

function topFunction() {
  document.body.scrollTop = 0; // For Safari
  document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70; // Account for fixed navbar
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Add scroll-based animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all kala items for animation
document.querySelectorAll('.kala-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(item);
});