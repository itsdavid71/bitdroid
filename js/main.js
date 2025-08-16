document.addEventListener('DOMContentLoaded', function () {
    const burger = document.querySelector('.header__burger');
    const nav = document.querySelector('.header__nav');
    const body = document.body;

    // Создаем overlay для затемнения фона
    const overlay = document.createElement('div');
    overlay.className = 'header__overlay';
    document.querySelector('.header__inner').appendChild(overlay);

    // Обработчик клика по бургеру
    burger.addEventListener('click', function () {
        this.classList.toggle('active');
        nav.classList.toggle('active');
        overlay.classList.toggle('active');
        body.classList.toggle('lock');
    });

    // Закрытие меню при клике на overlay
    overlay.addEventListener('click', function () {
        burger.classList.remove('active');
        nav.classList.remove('active');
        this.classList.remove('active');
        body.classList.remove('lock');
    });

    // Закрытие меню при клике на пункт меню (если нужно)
    const navItems = document.querySelectorAll('.nav__item a');
    navItems.forEach(item => {
        item.addEventListener('click', function () {
            if (window.innerWidth <= 992) {
                burger.classList.remove('active');
                nav.classList.remove('active');
                overlay.classList.remove('active');
                body.classList.remove('lock');
            }
        });
    });

    // Закрытие меню при изменении размера окна
    window.addEventListener('resize', function () {
        if (window.innerWidth > 992) {
            burger.classList.remove('active');
            nav.classList.remove('active');
            overlay.classList.remove('active');
            body.classList.remove('lock');
        }
    });


    // Обработчики пагинации
    const paginations = document.querySelectorAll('.pagination');

    paginations.forEach(pagination => {
        // Обработка кликов по номерам страниц
        pagination.addEventListener('click', function (e) {
            if (e.target.classList.contains('pagination__link')) {
                e.preventDefault();

                // Удаляем активный класс у всех ссылок
                const links = this.querySelectorAll('.pagination__link');
                links.forEach(link => link.classList.remove('active'));

                // Добавляем активный класс текущей ссылке
                e.target.classList.add('active');

                // Здесь можно добавить AJAX-запрос для загрузки новой страницы
                // или просто анимацию перехода
                animatePageTransition();
            }

            // Обработка кнопок "предыдущая" и "следующая"
            if (e.target.classList.contains('pagination-btn')) {
                e.preventDefault();

                const activeLink = this.querySelector('.pagination__link.active');
                let nextPage;

                if (e.target.classList.contains('pagination-btn--prev')) {
                    nextPage = activeLink ? activeLink.previousElementSibling : null;
                } else {
                    nextPage = activeLink ? activeLink.nextElementSibling :
                        this.querySelector('.pagination__link');
                }

                if (nextPage && nextPage.classList.contains('pagination__link')) {
                    links.forEach(link => link.classList.remove('active'));
                    nextPage.classList.add('active');
                    animatePageTransition();
                }
            }
        });
    });

    // Анимация перехода между страницами
    function animatePageTransition() {
        const content = document.querySelector('.event-list, .news__list, .recommended__list');
        if (!content) return;

        content.style.opacity = '0';
        content.style.transition = 'opacity 0.3s ease';

        setTimeout(() => {
            // Здесь должна быть загрузка нового контента
            // Для демонстрации просто возвращаем opacity
            content.style.opacity = '1';
        }, 300);
    }

    // Переключение между вкладками новостей
    const newsTabs = document.querySelectorAll('.news__tab');
    const newsLists = document.querySelectorAll('.news__list');
    const newsTitle = document.querySelector('.news__title');

    if (newsTabs.length && newsLists.length) {
        const tabContents = {
            'Новости': 'Новости',
            'Авторские статьи': 'Авторские статьи',
            'Меры поддержки': 'Меры поддержки'
        };

        newsTabs.forEach(tab => {
            tab.addEventListener('click', function () {
                // Удаляем активный класс у всех вкладок
                newsTabs.forEach(t => t.classList.remove('active'));

                // Добавляем активный класс текущей вкладке
                this.classList.add('active');

                // Меняем заголовок
                if (newsTitle) {
                    newsTitle.textContent = tabContents[this.textContent] || 'Новости';
                }

                // Анимация переключения контента
                animateTabSwitch(this.textContent);
            });
        });
    }

    // Анимация переключения между вкладками
    function animateTabSwitch(tabName) {
        const newsList = document.querySelector('.news__list');
        if (!newsList) return;

        newsList.style.opacity = '0';
        newsList.style.transform = 'translateY(20px)';
        newsList.style.transition = 'all 0.3s ease';

        setTimeout(() => {
            // Здесь должна быть загрузка соответствующего контента
            // Для демонстрации просто возвращаем стили
            newsList.style.opacity = '1';
            newsList.style.transform = 'translateY(0)';
        }, 300);
    }

    // Элементы DOM
    const monthSelect = document.querySelector('.filters__month-select');
    const yearSelect = document.querySelector('.filters__year-select');
    const daysBody = document.querySelector('.filter__days-body');
    const daysHeader = document.querySelector('.filter__days-header');

    // Названия месяцев
    const months = [
        'Январь', 'Февраль', 'Март', 'Апрель',
        'Май', 'Июнь', 'Июль', 'Август',
        'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
    ];

    // Текущая дата
    const currentDate = new Date();
    let currentMonth = currentDate.getMonth();
    let currentYear = currentDate.getFullYear();

    // Переменные для выбора диапазона
    let startDate = null;
    let endDate = null;
    let isSelecting = false;

    // Инициализация выпадающих списков
    function initDropdowns() {
        // Заполняем месяцы
        monthSelect.innerHTML = '';
        months.forEach((month, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = month;
            if (index === currentMonth) {
                option.selected = true;
            }
            monthSelect.appendChild(option);
        });

        // Заполняем годы (10 лет назад и 10 лет вперед)
        yearSelect.innerHTML = '';
        for (let year = currentYear - 10; year <= currentYear + 10; year++) {
            const option = document.createElement('option');
            option.value = year;
            option.textContent = year;
            if (year === currentYear) {
                option.selected = true;
            }
            yearSelect.appendChild(option);
        }
    }

    // Проверка, находится ли дата в выбранном диапазоне
    function isDateInRange(date, start, end) {
        if (!start || !end) return false;

        const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        const s = new Date(start.getFullYear(), start.getMonth(), start.getDate());
        const e = new Date(end.getFullYear(), end.getMonth(), end.getDate());

        return d >= s && d <= e;
    }

    // Генерация заголовков дней недели
    function generateWeekdaysHeader() {
        const weekdays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
        daysHeader.innerHTML = '';

        weekdays.forEach((day, index) => {
            const dayElement = document.createElement('div');
            dayElement.className = 'filter__days-item';
            dayElement.textContent = day;

            if (index >= 5) { // Суббота и воскресенье
                dayElement.classList.add('weekend');
            }

            daysHeader.appendChild(dayElement);
        });
    }

    // Генерация календаря
    function generateCalendar(month, year) {
        daysBody.innerHTML = '';
        generateWeekdaysHeader();

        // Первый день месяца и день недели
        const firstDay = new Date(year, month, 1);
        const firstDayWeekday = firstDay.getDay() || 7; // 1-7 (Пн-Вс)

        // Последний день месяца
        const lastDay = new Date(year, month + 1, 0);
        const lastDate = lastDay.getDate();

        // Последний день предыдущего месяца
        const prevLastDay = new Date(year, month, 0);
        const prevLastDate = prevLastDay.getDate();

        // Добавляем дни предыдущего месяца
        for (let i = firstDayWeekday - 1; i > 0; i--) {
            const day = prevLastDate - i + 1;
            const date = new Date(year, month - 1, day);
            const dayOfWeek = date.getDay();

            const dayElement = document.createElement('div');
            dayElement.className = 'filter__days-item prev-month';
            dayElement.textContent = day;
            dayElement.dataset.date = date.toISOString();

            if (dayOfWeek === 0 || dayOfWeek === 6) {
                dayElement.classList.add('weekend');
            }

            if (isDateInRange(date, startDate, endDate)) {
                dayElement.classList.add('in-range');
            }

            daysBody.appendChild(dayElement);
        }

        // Добавляем дни текущего месяца
        for (let i = 1; i <= lastDate; i++) {
            const date = new Date(year, month, i);
            const dayOfWeek = date.getDay();

            const dayElement = document.createElement('div');
            dayElement.className = 'filter__days-item current-month';
            dayElement.textContent = i;
            dayElement.dataset.date = date.toISOString();

            if (dayOfWeek === 0 || dayOfWeek === 6) {
                dayElement.classList.add('weekend');
            }

            if (i === currentDate.getDate() && month === currentDate.getMonth() && year === currentDate.getFullYear()) {
                dayElement.classList.add('today');
            }

            if (isDateInRange(date, startDate, endDate)) {
                dayElement.classList.add('in-range');

                if (startDate && date.getTime() === new Date(startDate).setHours(0, 0, 0, 0)) {
                    dayElement.classList.add('range-start');
                }
                if (endDate && date.getTime() === new Date(endDate).setHours(0, 0, 0, 0)) {
                    dayElement.classList.add('range-end');
                }
            }

            daysBody.appendChild(dayElement);
        }

        // Добавляем дни следующего месяца
        const totalDays = Math.ceil((firstDayWeekday - 1 + lastDate) / 7) * 7;
        const nextDays = totalDays - (firstDayWeekday - 1 + lastDate);

        for (let i = 1; i <= nextDays; i++) {
            const date = new Date(year, month + 1, i);
            const dayOfWeek = date.getDay();

            const dayElement = document.createElement('div');
            dayElement.className = 'filter__days-item next-month';
            dayElement.textContent = i;
            dayElement.dataset.date = date.toISOString();

            if (dayOfWeek === 0 || dayOfWeek === 6) {
                dayElement.classList.add('weekend');
            }

            if (isDateInRange(date, startDate, endDate)) {
                dayElement.classList.add('in-range');
            }

            daysBody.appendChild(dayElement);
        }

        addDayEventListeners();
    }

    // Обработка клика по дню
    function handleDayClick(event) {
        const dayElement = event.target.closest('.filter__days-item');
        if (!dayElement) return;

        const date = new Date(dayElement.dataset.date);

        if (!isSelecting) {
            startDate = date;
            endDate = null;
            isSelecting = true;
        } else {
            endDate = date;
            isSelecting = false;

            if (startDate > endDate) {
                [startDate, endDate] = [endDate, startDate];
            }
        }

        generateCalendar(currentMonth, currentYear);
    }

    // Добавляем обработчики событий для дней
    function addDayEventListeners() {
        const dayElements = document.querySelectorAll('.filter__days-item');
        dayElements.forEach(day => {
            day.addEventListener('click', handleDayClick);
        });
    }

    // Обработчики событий для выпадающих списков
    monthSelect.addEventListener('change', function () {
        currentMonth = parseInt(this.value);
        generateCalendar(currentMonth, currentYear);
    });

    yearSelect.addEventListener('change', function () {
        currentYear = parseInt(this.value);
        generateCalendar(currentMonth, currentYear);
    });

    // Инициализация
    initDropdowns();
    generateCalendar(currentMonth, currentYear);
});