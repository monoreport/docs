---
id: getting-started
title: Getting Started
sidebar_label: Getting Started
slug: /
description: Introduction to MonoReport — generate DOCX and XLSX documents from templates and JSON data.
---

# Getting Started

MonoReport generates DOCX and XLSX documents from templates and JSON data. Create templates in Microsoft Word, Excel, or compatible editors, then let MonoReport populate them with data from your applications to produce reports, contracts, invoices, spreadsheets, and other business documents.

MonoReport does not require Microsoft Office on the server. Generated documents retain the template's supported layout, formatting, tables, styles, and formulas, so templates define appearance while JSON supplies content.

## Typical Use Cases

1. **Customer documents** — invoices, contracts, acts, and letters generated from CRM or ERP records.
2. **Operational reports** — recurring DOCX and XLSX reports assembled from accounting, warehouse, or project data.
3. **Business spreadsheets** — cost estimates, price lists, and financial workbooks based on Excel templates.
4. **Automated document flows** — batch generation from backend services, scheduled jobs, or scripts through the HTTP API, .NET library, or CLI.

## How MonoReport Works

MonoReport follows a three-step workflow:

1. **Create a template** in Word or Excel. Insert expressions enclosed in curly braces, such as `{Customer.Name}`, and use features such as repeating rows, conditions, and formatters where needed.
2. **Prepare JSON data** containing the values and collections for the document.
3. **Generate the document** through the MonoReport web interface, HTTP API, .NET library, or command-line tool.

The same template can be reused with different JSON data to produce consistent documents.

## Application Integration

MonoReport fits into existing business systems without changing how users author templates:

1. **ERP and CRM systems** can send invoice, order, customer, or contract data as JSON through the HTTP API and receive DOCX or XLSX files in response.
2. **Backend services and automation workflows** can call the REST API directly or use the .NET library to generate documents in-process.
3. **Scripts and scheduled jobs** can use the CLI to produce documents from files on disk.
4. **Browser-based exploration** is available in the [MonoReport Playground](https://demo.monoreport.net/), where you can try published examples and experiment with templates and JSON data.

After [installing MonoReport](./installation.md), an interactive API reference is available at `/docs` on your MonoReport instance, for example `http://localhost:8080/docs`.

## Next Steps

1. [Installation](./installation.md) — run MonoReport with Docker.
2. [Quick Start](./quick-start.mdx) — create a first template and generate a document, with an interactive field-substitution example.
3. [Template Library](./template-library.md) — organize templates, manage versions, and preview generated documents.

Learn more about the product on the [MonoReport website](https://monoreport.net/) or try examples in the [Playground](https://demo.monoreport.net/).
