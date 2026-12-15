# Výzva ekonomů

Zdrojový kód jednostránkového statického webu [vyzvaekonomu.cz](https://vyzvaekonomu.cz) – ekonomického protějšku [vyzvaklimatologu.cz](https://vyzvaklimatologu.cz) v design systému [Dekonstrukce státu](https://www.dekonstrukcestatu.cz).

## Připojení podpisu a připomínky

- **Přidat podpis:** napište na [podpis@vyzvaekonomu.cz](mailto:podpis@vyzvaekonomu.cz) a přiložte odkaz na svou práci.
- **Věcné připomínky / opravy:** otevřete [GitHub Issue](https://github.com/steida/vyzvaekonomu/issues).

## Lokální vývoj

Požadavky: **Node.js 24** a **pnpm** (`pnpm@11.27.1`).

```bash
pnpm install     # instalace závislostí
pnpm dev         # lokální vývojový server (Next.js)
pnpm build       # statický export do out/
pnpm typecheck   # kontrola typů (tsc --noEmit)
```

## Nasazení

Statický export (`output: "export"` → `out/`) běží na **Cloudflare Workers Static Assets** ([`wrangler.jsonc`](wrangler.jsonc)) a nasazuje se přes [`.github/workflows/deploy.yaml`](.github/workflows/deploy.yaml).
