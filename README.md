# Travel Explorer

Демо travel-продукту на **Webpack 5 + Vue 3 + TypeScript**. Показує пошук напрямків
із завантаженням даних із REST API, перемикання мови та адаптивний інтерфейс.

## Стек

- **Vue 3** — Composition API, `<script setup lang="ts">`
- **TypeScript** — скрізь (компоненти, composables, сервіси)
- **Webpack 5** — vue-loader, ts-loader, sass-loader, dev-server з HMR, code splitting
- **SASS** — архітектура з токенами та міксинами, нейминг за методологією **BEM** (`block__element--modifier`)
- **vue-i18n** — локалі `uk` / `en`, перемикач мови
- **@vueuse/core** — `watchDebounced` для пошуку по мірі вводу
- **Vitest + @vue/test-utils** — юніт-тести

## Вимоги

- Node.js 20+
- Yarn 1.x

## Запуск

```bash
yarn install      # встановити залежності
yarn dev          # dev-server на http://localhost:8080 з HMR
```

> Якщо `npm install` падає з `EACCES` у `~/.npm/_cacache` — частина кешу npm
> належить root. Використовуйте yarn або полагодьте права:
> `sudo chown -R $(whoami) ~/.npm`.

## Скрипти

| Команда | Опис |
|---|---|
| `yarn dev` | Dev-server з HMR (порт 8080) |
| `yarn build` | Production-білд у `dist/` |
| `yarn preview` | Перегляд production-збірки через dev-server |
| `yarn typecheck` | Перевірка типів через `vue-tsc` |
| `yarn test` | Юніт-тести (одноразово) |
| `yarn test:watch` | Юніт-тести у watch-режимі |

## Структура

```
src/
├── App.vue                  # кореневий компонент
├── main.ts                  # точка входу
├── env.d.ts                 # декларації типів для *.vue / *.scss
├── components/
│   ├── SearchBar.vue        # пошук з debounce
│   ├── I18nSelector.vue     # перемикач мови
│   ├── DestinationList.vue  # адаптивна сітка карток
│   ├── DestinationCard.vue  # картка напрямку
│   └── DestinationDetails.vue # модалка (lazy-loaded, окремий чанк)
├── composables/
│   └── destinations.ts      # useDestinations — стан і завантаження
├── services/
│   └── api.ts               # REST-клієнт (REST Countries API)
├── i18n/
│   ├── index.ts             # createI18n
│   └── locales/             # en.ts, uk.ts
└── styles/
    ├── _variables.scss      # дизайн-токени
    ├── _mixins.scss         # respond(), line-clamp()
    └── main.scss            # глобальні базові стилі
```

## Конвенції

- **Аліас `@`** → `src/`. Усі внутрішні імпорти йдуть через `@`
  (наприклад `import SearchBar from '@/components/SearchBar.vue'`).
  Налаштований у `webpack.config.js`, `tsconfig.json` та `vitest.config.js`.
- **BEM** для CSS: блок = ім'я компонента в kebab-case (root-клас),
  елементи через `__`, модифікатори через `--`.
- **i18n**: усі рядки інтерфейсу через `t()` з `useI18n`.
- **Тести**: цільові елементи позначені `data-testid`.

## Дані

Напрямки беруться з публічного [REST Countries API](https://restcountries.com)
(без ключа). За замовчуванням показується регіон Europe; пошук фільтрує за назвою країни.
