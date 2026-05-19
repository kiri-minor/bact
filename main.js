
  document.addEventListener("DOMContentLoaded", function() {
            
            // 0. ПРЕЛОАДЕР
            const preloader = document.querySelector('.js-preloader');
            setTimeout(() => {
                preloader.classList.add('preloader--hidden');
                document.body.style.overflow = 'auto'; // Разблокируем скролл
            }, 1200); // Имитация загрузки роскошного сайта

            // 1. АНИМАЦИЯ ПОЯВЛЕНИЯ ПРИ СКРОЛЛЕ
            const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) entry.target.classList.add('visible');
                });
            }, observerOptions);
            document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

            // 2. ИНТЕРАКТИВНЫЙ КУРСОР-ОРЕОЛ
            const cursor = document.querySelector('.js-custom-cursor');
            let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
            let cursorX = mouseX, cursorY = mouseY;
            let isHovering = false;

            // Проверка на устройство с мышью
            if (window.matchMedia("(pointer: fine)").matches) {
                document.addEventListener('mousemove', (e) => {
                    mouseX = e.clientX; mouseY = e.clientY;
                    cursor.style.opacity = '1';
                });

                function animateCursor() {
                    const ease = 0.15;
                    cursorX += (mouseX - cursorX) * ease;
                    cursorY += (mouseY - cursorY) * ease;
                    cursor.style.left = `${cursorX}px`;
                    cursor.style.top = `${cursorY}px`;
                    requestAnimationFrame(animateCursor);
                }
                animateCursor();

                const hoverTargets = document.querySelectorAll('.js-hover-target, .card, .faq__question');
                hoverTargets.forEach(target => {
                    target.addEventListener('mouseenter', () => cursor.classList.add('custom-cursor--hover'));
                    target.addEventListener('mouseleave', () => cursor.classList.remove('custom-cursor--hover'));
                });
            }

            // 3. МАГНИТНЫЕ КНОПКИ (Улучшенная физика)
            const magneticBtns = document.querySelectorAll('.js-magnetic');
            magneticBtns.forEach(btn => {
                btn.addEventListener('mousemove', function(e) {
                    const rect = this.getBoundingClientRect();
                    const h = rect.width / 2;
                    const v = rect.height / 2;
                    const x = e.clientX - rect.left - h;
                    const y = e.clientY - rect.top - v;
                    // Легкий сдвиг элемента к мыши
                    this.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
                });
                btn.addEventListener('mouseleave', function() {
                    this.style.transform = `translate(0px, 0px)`;
                });
            });

            // 4. 3D TILT ЭФФЕКТ ДЛЯ КАРТОЧЕК
            const tiltElements = document.querySelectorAll('.js-tilt');
            tiltElements.forEach(el => {
                el.addEventListener('mousemove', function(e) {
                    const rect = this.getBoundingClientRect();
                    const x = e.clientX - rect.left; // x position within the element
                    const y = e.clientY - rect.top;  // y position within the element
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    
                    const rotateX = ((y - centerY) / centerY) * -10; // Max rotation deg
                    const rotateY = ((x - centerX) / centerX) * 10;

                    this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
                });
                el.addEventListener('mouseleave', function() {
                    this.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
                });
            });

            // 5. ПАРАЛЛАКС ДЕКОРАТИВНЫХ ЭЛЕМЕНТОВ
            const parallaxElements = document.querySelectorAll('.js-parallax');
            document.addEventListener('mousemove', (e) => {
                const x = (window.innerWidth / 2 - e.clientX) / 70;
                const y = (window.innerHeight / 2 - e.clientY) / 70;
                parallaxElements.forEach(el => {
                    const speed = parseFloat(el.getAttribute('data-speed')) || 1;
                    el.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
                });
            });

            // 6. СТИПКИ HEADER ПРИ СКРОЛЛЕ
            const header = document.querySelector('.js-header');
            window.addEventListener('scroll', () => {
                if (window.scrollY > 100) header.classList.add('header--sticky');
                else header.classList.remove('header--sticky');
            });

            // 7. МОБИЛЬНОЕ МЕНЮ
            const burgerBtn = document.querySelector('.js-burger-btn');
            const mobileMenu = document.querySelector('.js-mobile-menu');
            const mobileLinks = document.querySelectorAll('.js-mobile-link');

            function toggleMenu() {
                const isExpanded = burgerBtn.getAttribute('aria-expanded') === 'true';
                burgerBtn.setAttribute('aria-expanded', !isExpanded);
                burgerBtn.classList.toggle('burger-btn--active');
                mobileMenu.classList.toggle('mobile-menu--open');
                document.body.style.overflow = isExpanded ? 'auto' : 'hidden';
            }

            burgerBtn.addEventListener('click', toggleMenu);
            mobileLinks.forEach(link => link.addEventListener('click', toggleMenu));
        });