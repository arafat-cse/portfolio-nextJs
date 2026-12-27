# Deploy

| | |
|---|---|
| Live site | https://farjana-easmin-mim.vercel.app |
| Vercel team | `md-arafat-rahman` |
| Vercel project | `farjana-easmin-mim` |
| Upload hoy | shudhu `frontend/` folder |

GitHub connect kora nei, tai **code bodlale nije theke live hoy na**. Nicher step chalate hobe.

## Change korle deploy

```bash
cd frontend

# 1. Local e dekhe nin
npm run dev            # http://localhost:3000

# 2. Error ache kina
npm run lint
npm run build

# 3. Live korun
npx vercel@latest deploy --prod --scope md-arafat-rahman
```

Sheshe `Production URL` dekhabe. Browser-e `Ctrl + Shift + R` diye dekhun.

## Login shesh hoye gele

```bash
npx vercel@latest login
```

Je link ashbe seta khule **Approve** korun.

## Notun computer-e prothombar

```bash
cd frontend
npm install
npx vercel@latest link --scope md-arafat-rahman --project farjana-easmin-mim
```

## Kothay ki bodlaben

| Ki | File |
|---|---|
| Naam, phone, service, client, review | `frontend/src/content.ts` |
| Blog post | `frontend/src/posts.ts` |
| Chobi | `frontend/public/` |
| Client logo | `frontend/public/clients/` |
| Color | `frontend/src/app/globals.css` |

## Ager version-e fire jete

```bash
npx vercel@latest rollback --scope md-arafat-rahman
```

## Notun address jog kora

```bash
npx vercel@latest domains add NAAM.vercel.app farjana-easmin-mim --scope md-arafat-rahman
npx vercel@latest deploy --prod --scope md-arafat-rahman
```

`NAAM.vercel.app` onno kew age niye thakle pawa jabe na.
