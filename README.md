# Анна Морозова — персональный грумер

Макет сайта персонального грумера для собак и кошек. Чистый HTML + CSS + JavaScript, без сборки.

## О проекте

Сайт от лица Анны Морозовой, грумера с 12-летним опытом. Она принимает питомцев в студии на Большой Дмитровке в Москве.

## Страницы

- `index.html` — главная
- `services.html` — услуги
- `service-bath.html` — мытьё и сушка
- `service-dog-grooming.html` — стрижка собак
- `service-cat-grooming.html` — стрижка кошек
- `service-brushing.html` — вычёсывание и удаление колтунов
- `service-nails.html` — уход за когтями
- `service-hygiene.html` — гигиенический комплекс
- `prices.html` — цены
- `gallery.html` — галерея до и после
- `about.html` — обо мне
- `reviews.html` — отзывы
- `booking.html` — форма записи
- `contacts.html` — контакты и карта

Меню слева есть на каждой странице, текущая страница подсвечена. На мобильных меню сворачивается в бургер.

## Запуск

```bash
cd pet-grooming
python3 -m http.server 8080
```

Откройте `http://localhost:8080`.

## Структура

```
pet-grooming/
├── index.html
├── services.html
├── service-*.html
├── prices.html
├── gallery.html
├── about.html
├── reviews.html
├── booking.html
├── contacts.html
├── styles.css
├── script.js
├── images/
└── vendor/          # Leaflet для карты
```

## Изображения

Фотографии собак взяты с `place.dog`, кошек с `cataas.com`, портрет Анны с `randomuser.me`. При переносе на продакшен замените их на собственные или лицензированные материалы, сохранив имена файлов.

## Форма записи

Форма отправляет POST-запрос на `/api/booking` в формате JSON. Если сервер недоступен, заявка не отправляется, но данные выводятся в консоль для отладки.
