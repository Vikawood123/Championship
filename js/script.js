class BestGamesApp {
    constructor() {
        this.currentTheme = 'dark';
        this.currentSlide = 0;
        this.slides = [];
        this.games = [];
        this.init();
    }

    init() {
        this.initTheme();
        this.initSlider();
        this.initBurger();
        this.loadGames();
        this.loadSlides();
    }

    // Инициализация темы
    initTheme() {
        const themeToggle = document.getElementById('themeToggle');
        const savedTheme = localStorage.getItem('theme') || 'dark';
        
        this.setTheme(savedTheme);
        
        themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });
    }

    setTheme(theme) {
        document.body.className = `${theme}-theme`;
        this.currentTheme = theme;
        localStorage.setItem('theme', theme);
        
        // Обновляем иконку темы
        const themeIcon = document.querySelector('.theme-toggle__icon');
        themeIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
    }

    toggleTheme() {
        const newTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(newTheme);
    }

    // Инициализация слайдера
    initSlider() {
        const track = document.getElementById('sliderTrack');
        const indicators = document.getElementById('sliderIndicators');
        const prevBtn = document.getElementById('sliderPrev');
        const nextBtn = document.getElementById('sliderNext');

        // Загружаем слайды
        this.loadSlides();

        // Создаем индикаторы
        this.slides.forEach((_, index) => {
            const indicator = document.createElement('button');
            indicator.className = `slider__indicator ${index === 0 ? 'active' : ''}`;
            indicator.addEventListener('click', () => this.goToSlide(index));
            indicators.appendChild(indicator);
        });

        // Навигационные кнопки
        prevBtn.addEventListener('click', () => this.prevSlide());
        nextBtn.addEventListener('click', () => this.nextSlide());

        // Автопрокрутка
        this.startAutoSlide();
    }

    loadSlides() {
        this.slides = [
            {
                title: 'Cyberpunk 2077',
                price: '1999 ₽',
                link: 'catalog.html?game=cyberpunk',
                color: '#ff6b35'
            },
            {
                title: 'The Witcher 3: Wild Hunt',
                price: '1499 ₽',
                link: 'catalog.html?game=witcher',
                color: '#4ecdc4'
            },
            {
                title: 'Elden Ring',
                price: '2499 ₽',
                link: 'catalog.html?game=elden-ring',
                color: '#45b7d1'
            },
            {
                title: 'Red Dead Redemption 2',
                price: '1799 ₽',
                link: 'catalog.html?game=rdr2',
                color: '#96ceb4'
            }
        ];

        const track = document.getElementById('sliderTrack');
        track.innerHTML = '';

        this.slides.forEach((slide, index) => {
            const slideElement = this.createSlide(slide, index);
            track.appendChild(slideElement);
        });

        this.updateSlider();
    }

    createSlide(slideData, index) {
        const slide = document.createElement('div');
        slide.className = 'slide';
        slide.style.background = `linear-gradient(45deg, ${slideData.color}, #2d2d2d)`;
        slide.innerHTML = `
            <div class="slide__content">
                <h3 class="slide__title">${slideData.title}</h3>
                <p class="slide__price">${slideData.price}</p>
                <a href="${slideData.link}" class="slide__button">Подробнее</a>
            </div>
        `;
        return slide;
    }

    goToSlide(index) {
        this.currentSlide = index;
        this.updateSlider();
    }

    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.slides.length;
        this.updateSlider();
    }

    prevSlide() {
        this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
        this.updateSlider();
    }

    updateSlider() {
        const track = document.getElementById('sliderTrack');
        const indicators = document.querySelectorAll('.slider__indicator');
        
        // Перемещаем трек
        track.style.transform = `translateX(-${this.currentSlide * 100}%)`;
        
        // Обновляем индикаторы
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === this.currentSlide);
        });
    }

    startAutoSlide() {
        setInterval(() => {
            this.nextSlide();
        }, 5000); // Смена каждые 5 секунд
    }

    // Бургер-меню
    initBurger() {
        const burger = document.getElementById('burger');
        const navList = document.querySelector('.nav__list');

        burger.addEventListener('click', () => {
            navList.classList.toggle('active');
            burger.classList.toggle('active');
        });

        // Закрываем меню при клике на ссылку
        document.querySelectorAll('.nav__link').forEach(link => {
            link.addEventListener('click', () => {
                navList.classList.remove('active');
                burger.classList.remove('active');
            });
        });
    }

    // Загрузка игр
    loadGames() {
        this.games = [
            {
                id: 1,
                title: "The Witcher 3: Wild Hunt",
                genre: "RPG",
                developer: "CD Projekt Red",
                rating: 5,
                price: "1499 ₽",
                color: "#4ecdc4"
            },
            {
                id: 2,
                title: "Cyberpunk 2077",
                genre: "RPG",
                developer: "CD Projekt Red", 
                rating: 4,
                price: "1999 ₽",
                color: "#ff6b35"
            },
            {
                id: 3,
                title: "Elden Ring",
                genre: "RPG",
                developer: "FromSoftware",
                rating: 5,
                price: "2499 ₽",
                color: "#45b7d1"
            },
            {
                id: 4,
                title: "Red Dead Redemption 2",
                genre: "Action",
                developer: "Rockstar Games",
                rating: 5,
                price: "1799 ₽",
                color: "#96ceb4"
            },
            {
                id: 5,
                title: "Grand Theft Auto V",
                genre: "Action",
                developer: "Rockstar Games",
                rating: 4,
                price: "1299 ₽",
                color: "#feca57"
            },
            {
                id: 6,
                title: "The Last of Us Part II",
                genre: "Action",
                developer: "Naughty Dog",
                rating: 5,
                price: "2999 ₽",
                color: "#ff9ff3"
            }
        ];

        const gamesGrid = document.getElementById('popularGames');
        gamesGrid.innerHTML = '';

        this.games.forEach(game => {
            const gameCard = this.createGameCard(game);
            gamesGrid.appendChild(gameCard);
        });
    }

    createGameCard(game) {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.innerHTML = `
            <div class="game-card__image" style="background: linear-gradient(45deg, ${game.color}, #2d2d2d)">
                ${game.title}
            </div>
            <div class="game-card__content">
                <h3 class="game-card__title">${game.title}</h3>
                <p class="game-card__genre">${game.genre}</p>
                <p class="game-card__developer">${game.developer}</p>
                <div class="game-card__rating">
                    <span class="game-card__stars">${this.generateStars(game.rating)}</span>
                </div>
                <p class="game-card__price">${game.price}</p>
                <a href="catalog.html?game=${game.id}" class="game-card__link">Подробнее</a>
            </div>
        `;
        return card;
    }

    generateStars(rating) {
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            stars += i <= rating ? '★' : '☆';
        }
        return stars;
    }
}

// Инициализация приложения при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    new BestGamesApp();
});

// Анимации при скролле
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Наблюдаем за элементами для анимации
document.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = document.querySelectorAll('.advantage, .game-card');
    elementsToAnimate.forEach(el => observer.observe(el));
});