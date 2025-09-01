# Ecommerce Try-On Backend

This is a Node.js + TypeScript + Express backend for the Ecommerce Try-On project. It uses Prisma ORM and PostgreSQL. The schema is designed to match the product structure from the frontend React template.

## Setup

1. Install dependencies:
   ```powershell
   npm install
   ```
2. Configure your PostgreSQL connection in `prisma/.env`.
3. Define your models in `prisma/schema.prisma`.
4. Run migrations:
   ```powershell
   npx prisma migrate dev --name init
   ```
5. Start the development server:
   ```powershell
   npx ts-node-dev src/index.ts
   ```

## Project Structure

- `src/` - Express app source code
- `prisma/` - Prisma schema and migrations
- `.github/` - Copilot instructions

## Next Steps

- Implement API endpoints for products, categories, cart, etc.
- Expand the Prisma schema as needed.
