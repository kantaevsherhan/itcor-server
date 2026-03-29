# ITCorKZ - Vue 3 + Nest.js + PostgreSQL + Nginx + Docker

Это пример проекта, в котором одновременно запускаются **Vue 3** и **Nest js** с помощью **Docker Compose**.

## Установка и запуск проекта

1. Установите [Docker](https://www.docker.com/get-started) и [Docker Compose](https://docs.docker.com/compose/install/).
2. Склонируйте репозиторий:

```bash
git clone <URL_репозитория>
cd <имя_папки_проекта>
```

3. Создайте файл `.env` с портами.
4. Поднимите контейнеры:

```bash
docker compose -p itcor-server up --build
```

## Доступ к приложениям

- **Сайт**: `http://localhost`
- **База данных**: `http://localhost:9642`

## Остановка контейнеров

```bash
docker compose down
```
