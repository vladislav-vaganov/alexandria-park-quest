# Тайны Александрии

[Начать прогулку по парку Александрия в Петергофе](https://vladislav-vaganov.github.io/alexandria-park-quest/)

Семейный квест на берегу Финского залива. Выберите вход, найдите первую остановку на карте и выполните задание. У каждой остановки есть подсказка и история с музейными источниками. За каждое отмеченное место в венке расцветает белая роза. Такой венок украшает герб Александрии.

![Акварель с дворцом Коттедж и Финским заливом](public/park.jpg)

## Как устроена прогулка

- От Фермерских, Зверинских и Никольских ворот, а также от улицы Чайковского начинаются разные кольцевые маршруты. Вход из Нижнего парка через Никольские ворота сезонный.
- Путь показан по дорожкам на карте OpenStreetMap. Он рассчитан заранее и не учитывает временные перекрытия. На месте ориентируйтесь по указателям музея. Кнопка «Где я» запрашивает геопозицию по нажатию.
- В справочнике 14 растений, птиц и зверей. Фильтр «Мои находки» показывает отмеченные виды.
- Для игры не нужны регистрация или сервер приложений. Прогресс хранится в localStorage отдельно от [павловского квеста](https://github.com/vladislav-vaganov/pavlovsk-park-quest). При смене входа общие места остаются отмеченными. Кнопка «Начать заново» очищает отметки после подтверждения.

## Разработка

React, TypeScript, Leaflet и Vite. Для сборки нужны Node.js 24 и npm.

```sh
npm ci
npm run dev
```

Команда `npm run check` проверяет данные. Команда `npm run build` запускает проверки, проверяет типы и собирает статический сайт в `dist`. Для просмотра результата используйте `npm run preview`.

[GitHub Actions](https://github.com/vladislav-vaganov/alexandria-park-quest/actions) публикует сборку на GitHub Pages при обновлении ветки main.

## Материалы

- [Музей-заповедник «Петергоф»](https://go.peterhofmuseum.ru/info/alexandria/), [схема парка](https://peterhofmuseum.ru/assets/files/karta_aleksandriya_b.jpg) и [путеводитель по дворцу Коттедж](https://en.peterhofmuseum.ru/assets/files/putevoditel_kottedzh_demonstraciya.pdf#page=7). У отдельных историй есть свои ссылки.
- [Природные сообщества парка](https://peterhofmuseum.ru/special/natural_communities) и [инвентаризация древесных растений](https://sciup.org/spisok-vidov-i-kultivarov-drevesnyh-rastenij-proizrastajushhih-na-territorii-146278237). Художественные иллюстрации для справочника использованы из семейного квеста по Павловску. Обложка создана для этого проекта.
- Карта, данные о дорожках и координаты © [участники OpenStreetMap](https://www.openstreetmap.org/copyright). Геоданные маршрутов распространяются по [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). [Территория парка на OpenStreetMap](https://www.openstreetmap.org/relation/8837884).
