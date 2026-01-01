
        // Countdown Timer
        function updateCountdown() {
            const newYear = new Date('2026-01-01T00:00:00').getTime();
            const now = new Date().getTime();
            const distance = newYear - now;

            if (distance < 0) {
                document.getElementById('countdown').innerHTML = '<div style="font-size: 1.5rem; color: #d4af37;">🎉 HAPPY NEW YEAR 2026! 🎉</div>';
                createMassiveFireworks();
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            document.getElementById('days').textContent = String(days).padStart(2, '0');
            document.getElementById('hours').textContent = String(hours).padStart(2, '0');
            document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
            document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
        }

        setInterval(updateCountdown, 1000);
        updateCountdown();

        // Stars Background
        function createStars() {
            const container = document.getElementById('starsContainer');
            for (let i = 0; i < 150; i++) {
                const star = document.createElement('div');
                star.className = 'star';
                star.style.width = Math.random() * 2 + 0.5 + 'px';
                star.style.height = star.style.width;
                star.style.left = Math.random() * 100 + '%';
                star.style.top = Math.random() * 100 + '%';
                star.style.animationDelay = Math.random() * 3 + 's';
                container.appendChild(star);
            }
        }

        createStars();

        // Sparkle effect removed for cleaner experience

        function createFirework(x, y) {
            const colors = ['#d4af37', '#f4e5b0', '#b8941f', '#ffd700', '#ffed4e'];
            const firework = document.createElement('div');
            firework.className = 'firework';
            firework.style.left = x + 'px';
            firework.style.top = y + 'px';
            document.body.appendChild(firework);

            for (let i = 0; i < 25; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                const angle = (Math.PI * 2 * i) / 25;
                const velocity = 80 + Math.random() * 40;
                particle.style.setProperty('--tx', Math.cos(angle) * velocity + 'px');
                particle.style.setProperty('--ty', Math.sin(angle) * velocity + 'px');
                particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                firework.appendChild(particle);
            }

            setTimeout(() => firework.remove(), 1000);
        }

        function createConfetti(x, y) {
            const colors = ['#d4af37', '#f4e5b0', '#b8941f', '#ffd700'];
            for (let i = 0; i < 20; i++) {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.left = x + (Math.random() - 0.5) * 200 + 'px';
                confetti.style.top = y + 'px';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDelay = Math.random() * 0.2 + 's';
                confetti.style.width = (8 + Math.random() * 8) + 'px';
                confetti.style.height = confetti.style.width;
                document.body.appendChild(confetti);
                setTimeout(() => confetti.remove(), 3000);
            }
        }

        // Hero Buttons
        document.getElementById('celebrateBtn').addEventListener('click', () => {
            createMassiveCelebration();
        });

        document.getElementById('makeWishBtn').addEventListener('click', () => {
            document.getElementById('wishSection').scrollIntoView({ behavior: 'smooth' });
        });

        function createMassiveCelebration() {
            // Only create fireworks, no confetti
            for (let i = 0; i < 8; i++) {
                setTimeout(() => {
                    createFirework(
                        Math.random() * window.innerWidth,
                        Math.random() * window.innerHeight * 0.6
                    );
                }, i * 200);
            }
        }

        // Wish Wall
        const wishes = [];
        document.getElementById('submitWish').addEventListener('click', () => {
            const input = document.getElementById('wishInput');
            const wish = input.value.trim();
            
            if (wish) {
                wishes.push(wish);
                displayWish(wish);
                input.value = '';
                
                // Small celebration for wish submission
                createFirework(window.innerWidth / 2, 200);
            }
        });

        function displayWish(wish) {
            const container = document.getElementById('wishesDisplay');
            const card = document.createElement('div');
            card.className = 'wish-card';
            card.textContent = '✨ ' + wish;
            card.style.animationDelay = container.children.length * 0.1 + 's';
            container.insertBefore(card, container.firstChild);
        }

        // Resolution Generator
        const resolutions = [
            "Learn a new skill that challenges you! 🚀",
            "Travel to a place you've never been before 🌍",
            "Read 24 books this year - 2 per month! 📚",
            "Start a daily meditation practice 🧘",
            "Learn to cook 12 new recipes 👨‍🍳",
            "Exercise 3 times a week consistently 💪",
            "Save 20% of your income 💰",
            "Make time for creative hobbies 🎨",
            "Connect with an old friend each month 📞",
            "Volunteer for a cause you care about ❤️",
            "Start a side project or business 💡",
            "Learn a new language 🗣️",
            "Practice gratitude daily 🙏",
            "Reduce screen time and be more present 📵",
            "Take care of your mental health first 🌸"
        ];

        document.getElementById('generateBtn').addEventListener('click', () => {
            const resolutionText = document.getElementById('resolutionText');
            const btn = document.getElementById('generateBtn');
            
            btn.disabled = true;
            resolutionText.style.opacity = '0';
            
            setTimeout(() => {
                const randomResolution = resolutions[Math.floor(Math.random() * resolutions.length)];
                resolutionText.textContent = randomResolution;
                resolutionText.style.opacity = '1';
                btn.disabled = false;
                
                createFirework(window.innerWidth / 2, resolutionText.offsetTop);
            }, 300);
        });

        // Fortune Cookie
        const fortunes = [
            "2026 will bring unexpected joys and wonderful surprises! 🌟",
            "Your creativity will reach new heights this year! 🎨",
            "An exciting opportunity will knock on your door soon! 🚪",
            "You will make meaningful connections that last a lifetime! 🤝",
            "Your hard work will finally pay off in amazing ways! 💎",
            "Adventure and discovery await you in 2026! 🗺️",
            "You will find balance and peace in your life! ☯️",
            "Success is closer than you think - keep going! 🏆",
            "Love and happiness will fill your days! 💖",
            "Your dreams are within reach - believe in yourself! ⭐",
            "A new friendship will blossom into something beautiful! 🌺",
            "Your kindness will come back to you tenfold! 🌈",
            "You will discover a hidden talent this year! 🎭",
            "Financial abundance is heading your way! 💸",
            "A long-awaited dream will finally come true! 🌠"
        ];

        document.getElementById('fortuneCookie').addEventListener('click', () => {
            const fortuneText = document.getElementById('fortuneText');
            const cookie = document.getElementById('fortuneCookie');
            const randomFortune = fortunes[Math.floor(Math.random() * fortunes.length)];
            
            // Reset animation
            fortuneText.style.display = 'none';
            fortuneText.style.animation = 'none';
            
            setTimeout(() => {
                fortuneText.textContent = randomFortune;
                fortuneText.style.display = 'block';
                fortuneText.style.animation = 'revealFortune 0.6s ease forwards';
            }, 50);
            
            // Animate cookie
            cookie.style.transform = 'scale(1.2) rotate(' + (Math.random() * 30 - 15) + 'deg)';
            setTimeout(() => {
                cookie.style.transform = 'scale(1) rotate(0deg)';
            }, 200);
            
            createMassiveCelebration();
        });

        function createMassiveFireworks() {
            for (let i = 0; i < 8; i++) {
                setTimeout(() => {
                    createFirework(
                        Math.random() * window.innerWidth,
                        Math.random() * window.innerHeight * 0.7
                    );
                }, i * 200);
            }
        }

        // Title interaction
        document.getElementById('mainTitle').addEventListener('click', () => {
            createMassiveCelebration();
        });

        // Music Player
        const audio = document.getElementById('audioPlayer');
        const playBtn = document.getElementById('playBtn');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const progressBar = document.getElementById('progressBar');
        const progressFill = document.getElementById('progressFill');
        const currentTimeEl = document.getElementById('currentTime');
        const totalTimeEl = document.getElementById('totalTime');
        const volumeSlider = document.getElementById('volumeSlider');
        const volumeFill = document.getElementById('volumeFill');
        const minimizeBtn = document.getElementById('minimizeBtn');
        const playerContent = document.getElementById('playerContent');
        const musicPlayer = document.getElementById('musicPlayer');

        let isPlaying = false;
        let isMinimized = false;

        // Play/Pause
        playBtn.addEventListener('click', () => {
            if (isPlaying) {
                audio.pause();
                playBtn.textContent = '▶';
                isPlaying = false;
            } else {
                audio.play();
                playBtn.textContent = '⏸';
                isPlaying = true;
            }
        });

        // Update progress bar
        audio.addEventListener('timeupdate', () => {
            const progress = (audio.currentTime / audio.duration) * 100;
            progressFill.style.width = progress + '%';
            currentTimeEl.textContent = formatTime(audio.currentTime);
        });

        // Load metadata
        audio.addEventListener('loadedmetadata', () => {
            totalTimeEl.textContent = formatTime(audio.duration);
        });

        // Seek functionality
        progressBar.addEventListener('click', (e) => {
            const rect = progressBar.getBoundingClientRect();
            const percent = (e.clientX - rect.left) / rect.width;
            audio.currentTime = percent * audio.duration;
        });

        // Volume control
        volumeSlider.addEventListener('click', (e) => {
            const rect = volumeSlider.getBoundingClientRect();
            const percent = (e.clientX - rect.left) / rect.width;
            audio.volume = percent;
            volumeFill.style.width = (percent * 100) + '%';
        });

        // Previous/Next (restart for demo)
        prevBtn.addEventListener('click', () => {
            audio.currentTime = 0;
        });

        nextBtn.addEventListener('click', () => {
            audio.currentTime = 0;
        });

        // Minimize/Maximize
        minimizeBtn.addEventListener('click', () => {
            isMinimized = !isMinimized;
            if (isMinimized) {
                playerContent.style.display = 'none';
                musicPlayer.classList.add('minimized');
                minimizeBtn.textContent = '+';
            } else {
                playerContent.style.display = 'block';
                musicPlayer.classList.remove('minimized');
                minimizeBtn.textContent = '−';
            }
        });

        // Format time helper
        function formatTime(seconds) {
            if (isNaN(seconds)) return '0:00';
            const mins = Math.floor(seconds / 60);
            const secs = Math.floor(seconds % 60);
            return `${mins}:${secs.toString().padStart(2, '0')}`;
        }

        // Auto-play on celebrate
        document.getElementById('celebrateBtn').addEventListener('click', () => {
            if (!isPlaying) {
                audio.play();
                playBtn.textContent = '⏸';
                isPlaying = true;
            }
        });
    