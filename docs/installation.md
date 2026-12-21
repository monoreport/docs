---
id: installation
title: Installation
sidebar_label: Installation
description: Run MonoReport in Docker using the official container image and a PostgreSQL database.
---

# Installation

Run MonoReport as a Docker container using the official image `ghcr.io/monoreport/monoreport:latest`. The container includes the HTTP API and the MonoReport web interface.

## Prerequisites

1. Docker installed and running.
2. A PostgreSQL 19 database with UTF-8 encoding that is reachable from the container. MonoReport applies its database migrations automatically at startup.
3. A PostgreSQL connection string with access to the target database.

## Install and Run

1. Start the MonoReport container, replacing the connection string with your PostgreSQL credentials:

   ```bash
   docker run -d --name monoreport -p 127.0.0.1:8080:8080 \
     -e ConnectionStrings__Default="Host=postgres;Port=5432;Database=monoreport;Username=monoreport;Password=change-me" \
     ghcr.io/monoreport/monoreport:latest
   ```

2. Verify that the container is running and the database is reachable:

   ```bash
   curl http://localhost:8080/health
   ```

3. Open the MonoReport web interface at `http://localhost:8080`. The Playground and Template Library are served from the same container, and the API reference is available at `http://localhost:8080/docs`.

## Operations Notes

1. The published port is bound to `127.0.0.1`, so MonoReport is available only on the local machine by default. Before exposing it to other clients, place it behind a TLS-terminating reverse proxy and configure appropriate access controls.
2. Templates, versions, and datasets are stored in the configured PostgreSQL database. Back up that database according to your normal operations policy.
3. For a step-by-step first document, continue to [Quick Start](./quick-start.mdx). To explore without installing anything, use the public [MonoReport Playground](https://demo.monoreport.net/).
