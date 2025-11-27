# bipbip — Site vitrine (Prototype)

Prototype statique d'un site vitrine pour un produit médical.

## Structure

-- `index.html` — page principale
- `about.html` — page À propos
- `contact.html` — page contact
- `css/style.css` — styles
- `js/main.js` — scripts légers

## Lancer en local

Ouvrir `index.html` dans un navigateur ou utiliser un serveur local (recommandé) :

PowerShell (Windows) :
```powershell
Start-Process -FilePath "index.html"
# Ou, pour servir via Python (si installé):
python -m http.server 8000
# Puis ouvrir http://localhost:8000
```

## Idées d'amélioration

- Ajouter un formulaire de contact backend (ex: Formspree, netlify forms, ou un endpoint serveur)
- Ajouter ressources telles que PDF techniques, brochures et images produit
- Intégrer un CMS (ex: Netlify CMS) ou un générateur statique (ex: Next.js / Vite + React)
- Déployer (ex: GitHub Pages, Netlify, Vercel)

## Notes importantes (réglementaire)

 - Assurez-vous que le contenu respecte la réglementation locale pour la communication d'un dispositif d'aide au rappel médicamenteux. Mentionnez l'usage prévu, le marquage règlementaire applicable et fournissez des notices selon les exigences.

