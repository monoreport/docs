export type SimulationLocale = 'en' | 'ru';

export type SimulationMessages = {
  title: string;
  badge: string;
  jsonLabel: string;
  jsonHint: string;
  reset: string;
  invalidJson: string;
  templateFieldsLabel: string;
  previewLabel: string;
  previewPaused: string;
  invoiceNumber: string;
  date: string;
  billTo: string;
  description: string;
  amount: string;
  noItems: string;
  total: string;
  footnoteBefore: string;
  playgroundLink: string;
  footnoteAfter: string;
  sampleJson: string;
};

const enSample = {
  Invoice: {
    Number: 'INV-2026-001',
    Date: '2026-11-07',
  },
  Customer: {
    Name: 'Acme Corporation',
  },
  Items: [
    {Description: 'Website design', Amount: 1200},
    {Description: 'Hosting', Amount: 150},
  ],
  Total: 1350,
};

const ruSample = {
  Invoice: {
    Number: 'СЧ-2026-001',
    Date: '07.11.2026',
  },
  Customer: {
    Name: 'ООО «Северный ветер»',
  },
  Items: [
    {Description: 'Дизайн сайта', Amount: 1200},
    {Description: 'Хостинг', Amount: 150},
  ],
  Total: 1350,
};

export const SIMULATION_MESSAGES: Record<SimulationLocale, SimulationMessages> = {
  en: {
    title: 'Template field substitution',
    badge: 'Illustrative simulation — not MonoReport rendering',
    jsonLabel: 'Input JSON data',
    jsonHint: 'Edit values in the JSON data to update the document preview instantly.',
    reset: 'Reset',
    invalidJson: 'Invalid JSON. Check commas, quotes, and brackets.',
    templateFieldsLabel: 'Template fields used',
    previewLabel: 'Document preview',
    previewPaused: 'Preview paused until the JSON is valid.',
    invoiceNumber: 'Invoice no.',
    date: 'Date',
    billTo: 'Bill to',
    description: 'Description',
    amount: 'Amount',
    noItems: 'No line items',
    total: 'Total',
    footnoteBefore:
      'This simplified preview substitutes fields in your browser and does not generate DOCX or XLSX files. To render real documents, open the ',
    playgroundLink: 'MonoReport Playground',
    footnoteAfter: '.',
    sampleJson: JSON.stringify(enSample, null, 2),
  },
  ru: {
    title: 'Подстановка полей шаблона',
    badge: 'Наглядная симуляция — не рендеринг MonoReport',
    jsonLabel: 'Входные данные JSON',
    jsonHint: 'Измените значения в JSON, чтобы сразу обновить просмотр документа.',
    reset: 'Сбросить',
    invalidJson: 'Некорректный JSON. Проверьте запятые, кавычки и скобки.',
    templateFieldsLabel: 'Используемые поля шаблона',
    previewLabel: 'Просмотр документа',
    previewPaused: 'Просмотр приостановлен до исправления JSON.',
    invoiceNumber: 'Номер счёта',
    date: 'Дата',
    billTo: 'Покупатель',
    description: 'Описание',
    amount: 'Сумма',
    noItems: 'Нет позиций',
    total: 'Итого',
    footnoteBefore:
      'Это упрощённый просмотр: он подставляет поля прямо в браузере и не создаёт файлы DOCX или XLSX. Чтобы сформировать настоящие документы, откройте ',
    playgroundLink: 'Playground MonoReport',
    footnoteAfter: '.',
    sampleJson: JSON.stringify(ruSample, null, 2),
  },
};
