# Meeting Brief

Небольшое fullstack-приложение для превращения расшифровки встречи в краткое резюме и список задач.

## Стек

- Next.js 16 с App Router
- TypeScript
- Tailwind CSS 4
- OpenRouter API
- Vercel — предполагаемая платформа деплоя

## Локальный запуск

Требуется Node.js 20+.

```bash
npm install
```

Создайте `.env.local` на основе `.env.example`:

```env
OPENROUTER_API_KEY=your_openrouter_key
OPENROUTER_MODEL=openai/gpt-4o-mini
OPENROUTER_SITE_URL=http://localhost:3000
```

Запустите dev-сервер:

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

## Деплой на Vercel

1. Импортируйте репозиторий в Vercel. Framework Preset определится как `Next.js`, а Build Command — `npm run build`.
2. В Project Settings → Environment Variables добавьте:

```env
OPENROUTER_API_KEY=ваш_ключ_openrouter
OPENROUTER_MODEL=openai/gpt-4o-mini
OPENROUTER_SITE_URL=https://ваш-домен.vercel.app
```

Добавьте переменные для Production (и Preview, если нужны preview-деплои). `OPENROUTER_API_KEY` не должен иметь префикс `NEXT_PUBLIC_` и не должен попадать в репозиторий.
3. Нажмите Deploy. Отдельный `vercel.json` не требуется: проект использует стандартный адаптер Next.js для Vercel.

## Реализовано

- Responsive-интерфейс для desktop и mobile.
- Клиентская проверка пустой расшифровки без запроса на сервер.
- Индикатор загрузки и блокировка повторной отправки.
- Понятные сообщения об ошибках с сохранением введённого текста.
- `POST /api/summarize` с серверной проверкой текста.
- OpenRouter вызывается только с сервера, API-ключ не попадает в браузер.
- Структурированный ответ модели с полями `summary` и `tasks`.
- Ответственный и срок возвращаются как `null`, если они явно не названы.

## Архитектура

Сценарий Meeting Summary изолирован в `features/meeting-summary`:

- `components` отвечают только за отображение и пользовательские события.
- `hooks/use-meeting-summary.ts` владеет состоянием формы, загрузкой и ошибками.
- `api` содержит клиентский адаптер для `/api/summarize`.
- `server/openrouter.ts` содержит серверную интеграцию с OpenRouter и проверку ответа модели.
- `types.ts` и `constants.ts` — единый контракт feature для клиента и сервера.

Клиент отправляет JSON `{ "transcript": "..." }` в Route Handler `/api/summarize`. Route Handler валидирует вход, вызывает серверный адаптер feature и возвращает безопасное сообщение об ошибке.

Максимальная длина расшифровки — 50 000 символов. История встреч и база данных пока не нужны для основного сценария.

## Команды

```bash
npm run dev      # локальная разработка
npm run lint     # проверка ESLint
npm run build    # production-сборка
npm start        # запуск production-сборки
```

Подробный план дальнейшей разработки находится в [DEVELOPMENT_PLAN.md](./DEVELOPMENT_PLAN.md).

## Возможное дальнейшее развитие

Текущая версия намеренно сфокусирована на основном сценарии: вставить готовую расшифровку и получить summary с action items. В ней пока нет постоянного хранения, пользователей, команд и истории встреч. Следующим этапом можно добавить PostgreSQL (например, Neon или Supabase) через Prisma/Drizzle и хранить:

- пользователей и команды;
- встречи, расшифровки и summaries;
- action items, ответственных и сроки;
- историю изменений;
- настройки промптов;
- статусы обработки;
- ссылки на исходные файлы.

После подключения БД стоит добавить полноценную авторизацию и роли, список встреч с поиском, фильтрацию action items по ответственному/сроку/статусу, ручное редактирование задач и аудит изменений. Для долгих AI-запросов полезны очередь фоновой обработки, повторные попытки, rate limit, наблюдаемость и статусы `queued`, `processing`, `completed`, `failed`. Также можно добавить загрузку аудио и файлов, отдельный speech-to-text слой, импорт из календаря и интеграционные/e2e-тесты.

Хорошее прикладное расширение — интеграция с Kanban-доской (Jira, Linear, Trello или GitHub Projects): после подтверждения пользователем action item можно автоматически превращать в карточку, передавая описание, ответственного, срок и ссылку на встречу.

При усложнении сценариев и взаимодействия с ии смотреть в сторону отдельного бэкенд сервиса на Python/Node.js с RAG, Langraph, pgvector.