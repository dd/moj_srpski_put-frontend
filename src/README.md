# Sources

## Structure 

Придерживаемся [Feature-Sliced Design](https://feature-sliced.design/), подход при котором структура формируется не по типам файлов, а по бизнес-сущностям и пользовательским действиям (что бы это не значило).

```
src/
├── app/               # Инициализация и провайдеры (i18n, router и др.)
│   ├── App.vue
│   └── providers/
│       ├── router/
│       └── i18n/
│
├── shared/            # Переиспользуемые утилиты, компоненты, конфиги, стили
│   ├── ui/            # Базовые UI-компоненты (Button, Input и т.д.)
│   ├── lib/           # Тех. утилиты и инфраструктура (директивы, классы)
│   ├── config/        # Глобальные настройки (языки, темы и т.д.)
│   ├── model/         # Глобальный store (например, auth)
│   ├── styles/        # Глобальные стили (variables, reset)
│   └── assets/        # Общие изображения, иконки, звуки и т.п.
│
├── entities/          # Бизнес-сущности (User, Word, Lesson и т.п.)
│   └── word/
│       ├── model/
│       ├── ui/
│       └── lib/
│
├── features/          # Фичи, объединяющие бизнес-логику и UI
│   ├── quiz/
│   │   ├── model/
│   │   ├── lib/
│   │   └── ui/
│   └── word-trainer/
│       ├── model/
│       ├── ui/
│       └── lib/
│
├── pages/             # Страницы (в том числе с роутами)
│   ├── HomePage/
│   ├── AlphabetPage/
│   └── VocabularyPage/
│
├── widgets/           # Виджеты, объединяющие несколько фич (Header, Sidebar)
│   ├── Header/
│   ├── Sidebar/
│   └── LessonNavigator/
│
└── main.js            # Точка входа
```

Хотя всё не строго и не должно спорить с простотой и прозрачностью кода
