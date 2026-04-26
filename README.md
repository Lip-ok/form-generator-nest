# Backend генератора форм

Небольшой NestJS API, который отдает JSON-конфигурации форм для фронтенд-генератора.

## Что умеет API

- Отдает список всех доступных форм
- Отдает форму по `formId`
- Поддерживает отдельные endpoint'ы для популярных форм

Сейчас в проекте есть 3 готовые формы:
- `user-registration`
- `feedback-form`
- `order-request`

## Установка и запуск

```bash
npm install
npm run start:dev
```

По умолчанию сервер запускается на `http://localhost:3000`.

## Эндпоинты

### Получить все формы

`GET /forms`

Пример:

```bash
curl http://localhost:3000/forms
```

### Получить форму регистрации

`GET /forms/user-registration`

Пример:

```bash
curl http://localhost:3000/forms/user-registration
```

### Получить форму обратной связи

`GET /forms/feedback`

Пример:

```bash
curl http://localhost:3000/forms/feedback
```

### Получить форму заявки

`GET /forms/order-request`

Пример:

```bash
curl http://localhost:3000/forms/order-request
```

### Получить форму по id

`GET /forms/:formId`

Примеры:

```bash
curl http://localhost:3000/forms/user-registration
curl http://localhost:3000/forms/feedback-form
curl http://localhost:3000/forms/order-request
```

Если форма не найдена, API вернет `404`:

```json
{
  "message": "Form with id \"unknown-form\" not found",
  "error": "Not Found",
  "statusCode": 404
}
```

## Формат ответа

Каждый ответ с формой соответствует структуре:

```json
{
  "formId": "string",
  "title": "string",
  "submitText": "string",
  "fields": [
    {
      "name": "string",
      "label": "string",
      "type": "text|email|password|number|select|checkbox|textarea|date",
      "component": "Input|Select|Checkbox|Textarea",
      "required": true,
      "placeholder": "string",
      "min": 0,
      "max": 100,
      "rows": 4,
      "options": [
        { "label": "string", "value": "string" }
      ],
      "validation": {
        "pattern": "regex",
        "minLength": 6,
        "maxLength": 64,
        "message": "string"
      }
    }
  ]
}
```

## Пример реального ответа

`GET /forms/user-registration`

```json
{
  "formId": "user-registration",
  "title": "Регистрация пользователя",
  "submitText": "Отправить",
  "fields": [
    {
      "name": "firstName",
      "label": "Имя",
      "type": "text",
      "component": "Input",
      "placeholder": "Введите имя",
      "required": true
    },
    {
      "name": "email",
      "label": "Email",
      "type": "email",
      "component": "Input",
      "placeholder": "example@mail.com",
      "required": true,
      "validation": {
        "pattern": "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
        "message": "Введите корректный email"
      }
    }
  ]
}
```

## Проверка

```bash
npm run test
npm run lint
```
