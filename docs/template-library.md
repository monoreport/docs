---
id: template-library
title: Template Library
sidebar_label: Template Library
description: Organize templates, versions, datasets, and schemas, and preview generated documents in the MonoReport Template Library.
---

# Template Library

The Template Library is the workspace inside MonoReport for organizing document templates together with their data, versions, and previews. It is available in a local MonoReport installation at `http://localhost:8080` and in the public [MonoReport Playground](https://demo.monoreport.net/) for browsing published examples.

## What the Library Stores

1. **Scopes** — isolated collections with a code, name, description, and Public or Private visibility. The initial installation includes a default scope. Users with administration permissions can manage scopes in Settings; public scopes are visible to Playground visitors.
2. **Folders and templates** — folders organize templates in a tree. Each template has a stable UUID, a human-readable code used by API integrations, a name, and an optional description.
3. **Versions** — a template can have one editable Draft at a time and multiple Published versions. Published versions are immutable snapshots; the active Published version is used by default when rendering by template code. The version history screen lists versions, publication state, and active state.
4. **Assets** — each version owns one or more template documents (DOCX, DOTX, DOCM, DOTM, or XLSX), zero or more JSON datasets, and an optional JSON schema. A published version requires at least one document and a single unambiguous default document.

## Template Tree

The collapsible tree on the left shows folders and templates for the selected scope. Folders appear before templates and are sorted by display name.

1. Use the search control to filter folders and templates, and the add control to create a folder or template in the selected location.
2. Rename folders and templates inline, and move them with drag-and-drop or the **Move to…** action.
3. Only empty folders can be deleted. Templates with Published versions cannot be deleted.
4. Selecting a template opens it in the workspace. The tree can be hidden to give more room to the document workspace.

## Workspace Layout

The workspace keeps template controls in a compact header and a single document area below it.

1. The header shows the scope, template name and code, version selector with Draft or Published status, and actions such as **Publish**, **Edit**, **Save**, **Discard**, **Live Reload**, and **Template Details**.
2. The main tabs are **Preview**, **Data**, **Template**, and **Schema**. **Version History** is available from the version selector. Panels can be arranged in a Split View, and layout preferences are remembered in the browser.
3. The **Template Details** and **Asset Details** inspector shows editable properties for templates and Draft assets; properties of Published assets are read-only.
4. Published versions open in view mode. Selecting **Edit** on a published version creates a new Draft from it, preserving the published snapshot.

## Preview, Data, and Analysis

1. **Preview** renders the selected version using the current document and dataset and updates automatically when inputs change. It supports DOCX and XLSX results and provides a **Download** action for the generated file.
2. The **Data** tab edits JSON datasets in a code editor. You can upload datasets, generate sample data from the template, and see validation messages immediately.
3. The **Template** tab manages template documents, runs **Analyze** to inspect required data fields and template diagnostics, and downloads the source document.
4. The **Schema** tab holds an optional JSON schema for the template.
5. The **Problems** and **Analysis** panels show diagnostics, warnings, and required JSON paths. Analysis results are advisory for semantic types and identify template requirements.

## Versions, Publishing, and Try It

1. **Publish** turns a Draft into an immutable Published version. Publishing can also set that version as active, or it can be published without changing the active version. Another Published version can be activated later from the version actions.
2. Creating a Draft from a Published version copies its assets so changes remain isolated. Drafts can be saved or deleted without modifying published snapshots.
3. **Try It** starts an experiment from a Published version. You can edit JSON, replace template files, add or remove assets in the experiment, run analysis and rendering, and download files and results. Experimental changes are not saved to the template library and disappear when you leave the experiment or reload the page. Templates and JSON data are sent to the MonoReport server for analysis and document rendering.
4. Public scopes expose only their Published versions through Playground access. Visitors can explore and download them, while Drafts and private scopes remain inaccessible.

## Live Reload

In browsers that support the File System Access API, Live Reload can watch linked local files for a Draft or an active Try It experiment.

1. Link a DOCX or XLSX template or a JSON dataset from the **Template** or **Data** tab.
2. Edit and save the linked file in Word, Excel, or a text editor. MonoReport detects the saved change, updates the working copy, and refreshes Preview.
3. Live Reload imports changes into the working copy only: it does not save them to the library automatically and does not write browser edits back to disk. In a Draft, use **Save** to persist changes. If a linked JSON file changes while the editor has unsaved edits, choose **Reload from disk** or **Keep editor version**.
4. Browser file access is not available everywhere; when native file access is unavailable, use upload and download instead.

The interface supports English and Russian. Continue to [Quick Start](./quick-start.mdx) to generate a first document, or open the [MonoReport Playground](https://demo.monoreport.net/) to explore published examples.
