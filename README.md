## Tested Environment

- debian - bookworm
- nodejs - v22.14.0
- npm - 11.2.0

## npm commands

| Command                | Action                                             |
| :--------------------- | :------------------------------------------------- |
| `npm install`          | Installs dependencies                              |
| `npm run dev`          | Starts local dev server at `localhost:3000`        |
| `npm run build`        | `rm -rf .next && next build`                       |
| `npm run start`        | `next start`                                       |
| `npm run lint`         | `next lint`                                        |

# Commandes pour lancer le projet

cp .env.example .env
npm install
npx prisma generate
npx prisma migrate deploy
npm run build
npm start
