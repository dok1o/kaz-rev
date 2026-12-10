# Живой отзыв к лекции (на казахском)

- `index.html` — форма для студентов (открывают с телефона по QR)
- `dashboard.html` — экран для доски: только результаты, QR-код и счётчик, без полей ввода
- `config.js` — вопросы, название, тема, ключи Firebase

GitHub Pages умеет только статику, поэтому ответы хранятся в **Firebase Realtime Database** (бесплатно).
Пока ключей нет, сайт работает в **ДЕМО-режиме**: данные только в одном браузере, для проверки внешнего вида.

## 1. Firebase (≈5 минут)

1. https://console.firebase.google.com → **Add project** (Google Analytics можно выключить).
2. Слева **Build → Realtime Database → Create database** → регион любой (например `europe-west1`) → **Start in locked mode**.
3. Вкладка **Rules** → вставь содержимое `database.rules.json` → **Publish**.
4. ⚙️ **Project settings → General → Your apps → значок `</>` (Web)** → любое имя → **Register app**.
   Скопируй из показанного `firebaseConfig` поля `apiKey`, `authDomain`, `databaseURL`, `projectId`, `appId` в `config.js`.
   Если `databaseURL` нет в списке — возьми адрес сверху страницы Realtime Database (`https://...firebasedatabase.app`).

Эти ключи не секретные, их нормально держать в публичном репозитории.

## 2. GitHub Pages

Залить папку в репозиторий → **Settings → Pages → Deploy from a branch → `main` / root**.
Через минуту:

- форма: `https://<логин>.github.io/<репо>/`
- доска: `https://<логин>.github.io/<репо>/dashboard.html`

## На лекции

Открой `dashboard.html` на проекторе:

| Клавиша | Что делает |
|---|---|
| **F** | полный экран |
| **C** | скрыть / показать текстовые пікірлер |
| **Q** | скрыть / показать QR |
| **R** | обнулить счётчик — удалить все ответы этой сессии (спросит подтверждение) |
| **T** | тестовый ответ (только в демо) |

- Один телефон = один ответ (повторная отправка заменяет его, можно «Жауапты өзгерту»).
- Новая лекция с нуля: поменяй `session` в `config.js` или открой `dashboard.html?s=lecture-2` — QR сам поведёт на нужную сессию.
- Удалить ответы: Firebase Console → Realtime Database → `sessions` → удалить узел.
- Проверка до лекции: открой форму на телефоне, отправь ответ — он должен появиться на доске за секунду.

Локальный запуск: `python -m http.server 5173` → http://localhost:5173
