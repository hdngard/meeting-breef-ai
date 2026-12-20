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

Клиент отправляет JSON `{ "transcript": "..." }` в Route Handler `/api/summarize`. Сервер добавляет системные правила, отправляет запрос в OpenRouter и проверяет форму ответа перед отправкой в браузер.

Максимальная длина расшифровки — 50 000 символов. История встреч и база данных пока не нужны для основного сценария.

## Команды

```bash
npm run dev      # локальная разработка
npm run lint     # проверка ESLint
npm run build    # production-сборка
npm start        # запуск production-сборки
```

Подробный план дальнейшей разработки находится в [DEVELOPMENT_PLAN.md](./DEVELOPMENT_PLAN.md).
