---
title: ShopHub, a store builder for Sri Lankan merchants
result: A multi-tenant store builder where a merchant signs up, picks one of twenty storefront designs, edits pages, adds products and takes cash-on-delivery orders.
summary: A pnpm monorepo with an Express and Prisma API, a Next.js merchant dashboard and a Next.js storefront, sharing money, template and page-section logic in one core package.
category: cloud
period: 2026
role: Voxel Labs team project
stack: [TypeScript, Next.js, Express, Prisma, PostgreSQL, Docker]
metrics:
  - value: '20'
    label: editable storefront designs
  - value: '3'
    label: apps, API, dashboard and storefront, on one shared core
repo: https://github.com/voxel-labs-codebase/Ecommerce-shophub
cover: ../../assets/p/shophub-circuit.png
coverAlt: The Circuit storefront design, a technology shop with a search bar, a laptop hero image and category tiles for laptops, phones and audio.
order: 18
---

## Architecture

| Path | Role |
| --- | --- |
| `apps/api` | Express and Prisma REST API |
| `apps/dashboard` | Next.js merchant admin |
| `apps/storefront` | Next.js customer storefront |
| `packages/core` | Shared money, feature-module, template and page-section logic |
| `packages/database` | Prisma schema, migrations and seed data |

## Features

- Twenty starter designs, filtered by shop type and visual style, with standalone previews that run without the API or database.
- A shared page builder: hero compositions (full-width, split, editorial, poster) and category tile layouts. Applying a new design keeps page content unless the merchant chooses to replace it.
- Google sign-in for customer purchases and cash-on-delivery checkout. Card payments and automatic custom domains are planned.
