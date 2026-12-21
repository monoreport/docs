---
id: installation
title: Установка
sidebar_label: Установка
description: Запуск MonoReport в Docker с официальным образом контейнера и базой данных PostgreSQL.
---

# Установка

Запустите MonoReport в Docker с официальным образом `ghcr.io/monoreport/monoreport:latest`. Контейнер включает HTTP API и веб-интерфейс MonoReport.

## Требования

1. Установленный и запущенный Docker.
2. База данных PostgreSQL 19 с кодировкой UTF-8, доступная из контейнера. MonoReport автоматически применяет миграции базы данных при запуске.
3. Строка подключения к PostgreSQL с доступом к нужной базе данных.

## Установка и запуск

1. Запустите контейнер MonoReport, заменив строку подключения на свои параметры PostgreSQL:

   ```bash
   docker run -d --name monoreport -p 127.0.0.1:8080:8080 \
     -e ConnectionStrings__Default="Host=postgres;Port=5432;Database=monoreport;Username=monoreport;Password=change-me" \
     ghcr.io/monoreport/monoreport:latest
   ```

2. Убедитесь, что контейнер запущен и база данных доступна:

   ```bash
   curl http://localhost:8080/health
   ```

3. Откройте веб-интерфейс MonoReport по адресу `http://localhost:8080`. Playground и Библиотека шаблонов работают в том же контейнере, а документация API доступна по адресу `http://localhost:8080/docs`.

## Примечания по эксплуатации

1. Опубликованный порт привязан к `127.0.0.1`, поэтому по умолчанию MonoReport доступен только на локальной машине. Перед открытием доступа для других клиентов разместите его за обратным прокси с TLS и настройте необходимый контроль доступа.
2. Шаблоны, версии и наборы данных хранятся в настроенной базе данных PostgreSQL. Настройте резервное копирование этой базы данных в соответствии с принятыми в вашей организации правилами.
3. Чтобы сформировать первый документ по шагам, перейдите к разделу [Быстрый старт](./quick-start.mdx). Для знакомства без установки используйте публичный [Playground MonoReport](https://demo.monoreport.net/?lang=ru).
