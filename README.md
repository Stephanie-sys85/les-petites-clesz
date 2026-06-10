# Les Petites Clés de Stéphanie — Site web

## Déploiement sur Vercel (méthode recommandée)

### Option A — Via GitHub (la plus simple)

1. Crée un compte gratuit sur [github.com](https://github.com)
2. Crée un nouveau repository (bouton "New" ou "+")
3. Uploade tous ces fichiers dans le repo (glisser-déposer)
4. Crée un compte gratuit sur [vercel.com](https://vercel.com)
5. Clique "Add New Project" → importe ton repo GitHub
6. Vercel détecte Vite automatiquement → clique "Deploy"
7. Ton site est en ligne en ~1 minute 🎉

### Option B — Via Vercel CLI (en local)

```bash
npm install
npm run dev        # tester en local sur http://localhost:5173
npm install -g vercel
vercel             # déployer directement
```

## Structure du projet

```
les-petites-cles/
├── index.html          # point d'entrée HTML
├── package.json        # dépendances
├── vite.config.js      # config Vite
├── vercel.json         # config déploiement
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx        # point d'entrée React
    └── App.jsx         # le site complet
```

## Personnalisations restantes

Dans `src/App.jsx`, chercher et remplacer :
- Zone d'intervention (section contact)
- Ajouter le logo image si disponible
