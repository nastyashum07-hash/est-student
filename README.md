# ЕСТЬ

Две визуальные концепции сервиса студенческого питания. Оба сайта работают как статические страницы и используют локальные шрифты. На каждом можно выбрать рецепт под свой бюджет, время и доступную кухню, пересчитать продукты и сохранить блюдо.

[Сравнить концепции](https://nastyashum07-hash.github.io/est-student/)

| Концепция | Сайт | Правила и графика | Компоненты |
| --- | --- | --- | --- |
| Расписание-плита | [Главная](https://nastyashum07-hash.github.io/est-student/egg/) | [Стайлгайд](https://nastyashum07-hash.github.io/est-student/egg/styleguide.html) | [UI Kit](https://nastyashum07-hash.github.io/est-student/egg/styleguide.html#ui) |
| Звериная тень | [Главная](https://nastyashum07-hash.github.io/est-student/shadow/) | [Стайлгайд](https://nastyashum07-hash.github.io/est-student/shadow/styleguide.html) | [UI Kit](https://nastyashum07-hash.github.io/est-student/shadow/styleguide.html#kit) |

## Как устроен проект

В папках [egg](egg/) и [shadow](shadow/) находятся два самостоятельных проекта. На каждом сайте 11 страниц. Сборка не требует установки пакетов. Для разработки нужен Node.js 20 или новее. Иллюстрации и фотомокапы созданы для учебного проекта с помощью генеративной графики.

Из корня репозитория запустите

```sh
node build.mjs
python3 -m http.server 8000 --directory public
```

Сборка проверяет обе версии, формирует каталог `public` для GitHub Pages и сохраняет независимость путей и хранилищ. Подробные инструкции по каждому сайту находятся в его README.

## Публикация

Исходный код хранится в `main`. GitHub Pages обслуживает корень ветки `gh-pages`. Для обновления опубликованной версии выполните `node build.mjs`, затем перенесите содержимое `public` в отдельную рабочую копию ветки `gh-pages`, проверьте изменения и отправьте коммит в эту ветку.

