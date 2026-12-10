// ============================================================
//  НАСТРОЙКИ. Тут меняешь вопросы, название и ключи Firebase.
// ============================================================

export const CONFIG = {
  // Заголовок на дэшборде и в форме
  title: 'Сабаққа кері байланыс',
  // Тема лекции (можно оставить пустым '')
  topic: '',

  // Идентификатор занятия. Для новой лекции поменяй (или открой сайт с ?s=лекция2) —
  // данные начнутся с нуля.
  session: 'lecture-1',

  // Показывать текстовые пікірлер на доске (клавиша C на дэшборде переключает)
  showComments: true,

  // tone: great / good / mid / bad — цвет полоски
  questions: [
    {
      id: 'self',
      text: 'Бүгінгі сабақта өзіңізді қалай бағалайсыз?',
      short: 'Өзін-өзі бағалау',
      options: [
        { e: '🤩', t: 'Өте жақсы', tone: 'great' },
        { e: '🙂', t: 'Жақсы', tone: 'good' },
        { e: '😐', t: 'Орташа', tone: 'mid' },
        { e: '😕', t: 'Нашар', tone: 'bad' },
      ],
    },
    {
      id: 'understand',
      text: 'Сабақ материалы қаншалықты түсінікті болды?',
      short: 'Түсінікті болды ма',
      options: [
        { e: '💡', t: 'Толық түсіндім', tone: 'great' },
        { e: '👍', t: 'Көбін түсіндім', tone: 'good' },
        { e: '🤔', t: 'Жартысын түсіндім', tone: 'mid' },
        { e: '😶', t: 'Түсінбедім', tone: 'bad' },
      ],
    },
    {
      id: 'like',
      text: 'Сабақ сізге ұнады ма?',
      short: 'Сабақ ұнады ма',
      options: [
        { e: '❤️', t: 'Өте ұнады', tone: 'great' },
        { e: '😊', t: 'Ұнады', tone: 'good' },
        { e: '😐', t: 'Орташа', tone: 'mid' },
        { e: '👎', t: 'Ұнамады', tone: 'bad' },
      ],
    },
    {
      id: 'pace',
      text: 'Сабақтың қарқыны қандай болды?',
      short: 'Сабақ қарқыны',
      options: [
        { e: '🐇', t: 'Тым жылдам', tone: 'mid' },
        { e: '✅', t: 'Қалыпты', tone: 'great' },
        { e: '🐢', t: 'Тым баяу', tone: 'mid' },
      ],
    },
  ],

  // Ключи Firebase (Realtime Database). Пока пусто — сайт работает в ДЕМО-режиме
  // (только в одном браузере, для проверки). Как получить — см. README.md
  firebase: {
    apiKey: 'AIzaSyDK0TnSGsHOsgcws06ZNvrncRS9f3bu4k8',
    authDomain: 'kaz-rev.firebaseapp.com',
    databaseURL: 'https://kaz-rev-default-rtdb.europe-west1.firebasedatabase.app',
    projectId: 'kaz-rev',
    appId: '1:348746890324:web:c0cf18c49bb06c10e981c1',
  },
};
