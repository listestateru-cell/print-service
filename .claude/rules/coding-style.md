# Правила написания кода — Принт-Сервис

## CSS

- Используй CSS-переменные из `:root` для цветов, отступов, шрифтов
- BEM-нейминг: `.catalog__card--featured`
- Mobile-first медиазапросы: `@media (min-width: 768px)`
- Анимации только через `transform` и `opacity` (не `top/left` — медленно)

## JavaScript

- ES6+: `const`, `let`, стрелочные функции, template literals
- Никакого jQuery
- Анимации появления: `IntersectionObserver`
- Формы: валидация на клиенте перед отправкой
- Мобильное меню: toggle класса `is-open` на `<nav>`

## HTML

- Семантические теги: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`
- Все изображения: `loading="lazy"`, `alt` на русском
- Кликабельный телефон: `<a href="tel:+73452500303">`
- WhatsApp: `<a href="https://wa.me/73452500303">`

## SEO

- H1 на каждой странице — один, содержит ключевой запрос
- Title: `[Название] | Принт-Сервис Тюмень`
- Meta description: 150–160 символов
- Schema.org LocalBusiness в `index.html`
