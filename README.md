# FSD Structure

Базовый шаблон React-приложения с архитектурой [Feature-Sliced Design](https://feature-sliced.design/): React, TypeScript, Vite, React Router, SCSS. Границы слоёв проверяет ESLint.

## Запуск

Нужен Node.js 22.22.2+, 24.15+ или 26+.

```bash
npm install
npm run dev
```

| Команда           | Что делает                        |
| ----------------- | --------------------------------- |
| `npm run dev`     | Запускает дев-сервер              |
| `npm run build`   | Проверяет типы и собирает проект  |
| `npm run preview` | Показывает собранный проект       |
| `npm run lint`    | Проверяет код, границы FSD, стили |
| `npm run format`  | Форматирует код через Prettier    |

## Слои

![Слои FSD: app, pages, widgets, features, entities, shared. Импорты идут только сверху вниз](docs/fsd-layers.svg)

| Слой       | Что здесь лежит                                                   | Можно импортировать                                  | Нельзя импортировать                   |
| ---------- | ----------------------------------------------------------------- | ---------------------------------------------------- | -------------------------------------- |
| `app`      | Точка входа, роутер, лейауты, провайдеры, глобальные стили        | `pages`, `widgets`, `features`, `entities`, `shared` | —                                      |
| `pages`    | UI страниц. Логика — в фичах, даже если фича нужна одной странице | `widgets`, `features`, `entities`, `shared`          | `app`, другие страницы                 |
| `widgets`  | Крупные блоки, которые соединяют фичи и сущности                  | `features`, `entities`, `shared`                     | `app`, `pages`, другие виджеты         |
| `features` | Действия пользователя: лайк, вход, добавление в корзину           | `entities`, `shared`                                 | `app`, `pages`, `widgets`, другие фичи |
| `entities` | Бизнес-сущности: типы, данные, карточки                           | `shared`                                             | Все слои выше, другие сущности         |
| `shared`   | UI-кит, хуки, утилиты, маршруты. Ничего не знает о бизнесе        | Другие сегменты `shared`                             | Все слои выше                          |

### Кто кого может импортировать

Строка — кто импортирует, столбец — что импортирует.

|                | `app` | `pages` | `widgets` | `features` | `entities` | `shared` |
| -------------- | :---: | :-----: | :-------: | :--------: | :--------: | :------: |
| **`app`**      |  ✅   |   ✅    |    ✅     |     ✅     |     ✅     |    ✅    |
| **`pages`**    |  ❌   |   🔸    |    ✅     |     ✅     |     ✅     |    ✅    |
| **`widgets`**  |  ❌   |   ❌    |    🔸     |     ✅     |     ✅     |    ✅    |
| **`features`** |  ❌   |   ❌    |    ❌     |     🔸     |     ✅     |    ✅    |
| **`entities`** |  ❌   |   ❌    |    ❌     |     ❌     |     🔸     |    ✅    |
| **`shared`**   |  ❌   |   ❌    |    ❌     |     ❌     |     ❌     |    ✅    |

✅ можно, ❌ нельзя, 🔸 только внутри своего слайса.

`app` и `shared` не делятся на слайсы, поэтому их части могут импортировать друг друга.

## Правила импортов

**1. Только вниз.** Это касается и типов: `import type` из верхнего слоя тоже запрещён.

```ts
// src/entities/post/…
import { Button } from '@shared/ui'; // ✅
import { LikePostButton } from '@features/like-post'; // ❌ фича выше сущности
```

**2. Только через публичный API.** Снаружи слайса доступно лишь то, что экспортирует его `index.ts`.

```ts
// src/widgets/post-list/…
import { PostCard } from '@entities/post'; // ✅
import { PostCard } from '@entities/post/ui/post-card'; // ❌ в обход index.ts
```

**3. Слайсы одного слоя не знают друг о друге.** Если их нужно соединить, это делает слой выше.

```tsx
// src/widgets/post-list/ui/post-list.tsx
<PostCard post={post} action={<LikePostButton />} />
```

`PostCard` принимает кнопку через слот `action` и не знает о фиче, а виджет соединяет их.

**4. Внутри слайса — относительные пути, между слоями — алиасы** (`@entities/post`, `@shared/ui`). Импорт собственного `index.ts` изнутри слайса создаёт циклическую зависимость.

Правила 1–3 проверяет `npm run lint`. Они описаны в `eslint.config.js` через `eslint-plugin-boundaries`. Правило 4 остаётся договорённостью.

## Как это работает в шаблоне

Стрелка означает «импортирует». Импорты из `shared` не показаны: они есть почти везде.

```mermaid
flowchart TD
  subgraph app
    router
    layout[main-layout]
  end
  subgraph pages
    home
    notFound[not-found]
  end
  subgraph widgets
    header
    postList[post-list]
  end
  subgraph features
    likePost[like-post]
  end
  subgraph entities
    post
  end

  router --> layout
  router --> home
  router --> notFound
  layout --> header
  home --> postList
  postList --> likePost
  postList --> post
```

## Структура

```text
src/
├── app/                  # без слайсов
│   ├── layouts/
│   ├── router/
│   ├── styles/           # CSS-переменные и сброс стилей
│   └── index.tsx         # точка входа
├── pages/
│   ├── home/
│   └── not-found/
├── widgets/
│   ├── header/
│   └── post-list/
├── features/
│   └── like-post/
├── entities/
│   └── post/
└── shared/               # без слайсов
    ├── hooks/            # общие React-хуки
    ├── lib/              # функции без React
    ├── routes/           # пути приложения
    ├── styles/           # SCSS-миксины text и responsive
    └── ui/               # UI-кит
```

### Сегменты слайса

| Сегмент  | Что здесь лежит                        |
| -------- | -------------------------------------- |
| `ui/`    | Компоненты и их стили                  |
| `model/` | Типы, константы, состояние, хуки       |
| `lib/`   | Вспомогательные функции слайса         |
| `api/`   | Запросы к серверу (в шаблоне пока нет) |

Создавайте только те сегменты, которые нужны. Внутри `model` и `lib` файлы разложены по папкам `types/`, `constants/`, `hooks/`, `utils/`.

```text
features/like-post/
├── lib/
│   ├── utils/
│   └── index.ts          # export * — для использования внутри слайса
├── model/
│   ├── constants/
│   ├── hooks/
│   └── index.ts
├── ui/
│   ├── like-post-button/
│   └── index.ts
└── index.ts              # публичный API: явный список экспортов
```

## Куда положить новый код

Идите по списку сверху вниз и остановитесь на первом «да»:

1. Код не связан с бизнесом и пригодится где угодно? → `shared`
2. Это бизнес-объект: его тип, данные или отображение? → `entities`
3. Это действие пользователя? → `features`
4. Это крупный блок, который соединяет фичи и сущности? → `widgets`
5. Это экран со своим адресом? → `pages`
6. Это нужно для запуска всего приложения? → `app`

Чтобы добавить слайс, создайте папку в нужном слое, внутри неё сегменты и `index.ts` с явным списком экспортов. Настраивать алиасы и линтер не нужно.
