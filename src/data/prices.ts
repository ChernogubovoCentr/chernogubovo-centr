export const childrenPrices = [
  { title: 'Театральная студия', trial: '200 ₽', single: '500 ₽', pass: '3 300 ₽', detail: 'Абонемент на 8 занятий · 412,5 ₽ за занятие' },
  { title: 'Танцевальная студия', trial: '200 ₽', single: '500 ₽', pass: '3 300 ₽', detail: 'Абонемент на 8 занятий · 412,5 ₽ за занятие' },
  { title: 'Изостудия', trial: '600 ₽', single: '800 ₽', pass: '2 400 ₽', detail: 'Абонемент на 4 занятия · 600 ₽ за занятие' }
];

export type ChildPrice = typeof childrenPrices[number];

export const childrenPricesGroups = [
  {
    title: 'Театральная и танцевальная студии',
    items: childrenPrices.filter((item) => item.title !== 'Изостудия'),
    rows: [
      { label: 'Пробное занятие', field: 'trial' as const },
      { label: 'Разовое занятие', field: 'single' as const },
      { label: 'Абонемент на 8 занятий', field: 'pass' as const }
    ]
  },
  {
    title: 'Изостудия',
    items: childrenPrices.filter((item) => item.title === 'Изостудия'),
    rows: [
      { label: 'Пробное занятие', field: 'trial' as const },
      { label: 'Разовое занятие', field: 'single' as const },
      { label: 'Абонемент на 4 занятия', field: 'pass' as const }
    ]
  }
];

export const adultPrices = [
  { title: 'Пробное занятие', price: '300 ₽' },
  { title: 'Разовое занятие', price: '700 ₽' },
  { title: 'Абонемент на 4 занятия', price: '2 200 ₽', detail: '550 ₽ за занятие' },
  { title: 'Абонемент на 8 занятий', price: '3 800 ₽', detail: '475 ₽ за занятие' },
  { title: 'Абонемент на 12 занятий', price: '4 600 ₽', detail: '383 ₽ за занятие' }
];

export const passValidity = 'Срок действия абонемента — 1 месяц (30 дней).';
