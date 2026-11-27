# Центр творчества и спорта — первая версия сайта

## Технологии
- Astro 5
- Статическая сборка
- Cloudflare Pages (публикация из GitHub)
- Sitemap через `@astrojs/sitemap`

## Локальный запуск
Требуется Node.js 22 LTS.

```bash
npm install
npm run dev
```

## Проверка production-сборки

```bash
npm run build
npm run preview
```

Готовый сайт появится в `dist/`.

## Публикация на Cloudflare Pages
- Framework preset: Astro
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`

Сначала публикуйте на тестовом адресе `*.pages.dev`. Основной домен и DNS пока не подключайте.

## Где менять данные
- `src/data/directions.ts` — направления
- `src/data/schedule.ts` — расписание
- `src/data/prices.ts` — цены
- `src/data/site.ts` — контакты и навигация

## Важные ограничения первой версии
- Формы и сбор персональных данных не подключены.
- Имена педагогов, биографии и фотографии не добавлены без подтверждения.
- Раздел новостей пока пустой.
- Фото детей можно публиковать только при наличии необходимых согласий.
- Перед подключением домена нужно отдельно проверить DNS-зону REG.RU и совместимость домена .рф с SSL на Cloudflare.
