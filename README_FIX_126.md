# Fix Vercel 126 — Permission denied em node_modules/.bin/vite

**Inclui:**
- `.gitattributes` forçando `LF`
- `scripts/build.mjs` rodando Vite via Node
- `package.json.snippet.json` com o trecho para colar

## Passos

1) Copie **.gitattributes** e **scripts/** para a raiz do seu projeto.
2) Abra o **package.json** e ajuste:
```json
{
  "scripts": {
    "dev": "vite",
    "build": "node scripts/build.mjs",
    "preview": "vite preview"
  },
  "engines": { "node": ">=18" }
}
```
3) Garanta que **node_modules** não está versionado:
```bash
echo "node_modules" >> .gitignore
git rm -r --cached node_modules
```
4) Normalize as quebras de linha (Windows):
```bash
git add .gitattributes
git commit -m "chore: enforce LF via .gitattributes"
git add --renormalize .
git commit -m "chore: renormalize line endings"
```
5) Commit e push:
```bash
git add scripts/build.mjs package.json .gitattributes
git commit -m "build: use Node entry for Vite + LF"
git push
```
6) **Vercel** → Project Settings:
- Build Command: `node scripts/build.mjs`
- Output Directory: `dist`
- Node.js Version: 18 ou 20
- Clique em **Redeploy** → **Clear build cache**.
