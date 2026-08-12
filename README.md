# MagStand Maroc

Landing page prête pour GitHub et Netlify.

## Déploiement Netlify

1. Ajoutez ce dossier dans un dépôt GitHub puis importez-le dans Netlify.
2. Dans **Site configuration → Environment variables**, créez :
   - `RESEND_API_KEY` : votre clé API Resend.
   - `RESEND_FROM` : expéditeur validé dans Resend, ex. `Commandes <commandes@votredomaine.com>`.
   - `RESEND_REPLY_TO` (optionnel) : email pour les réponses.
3. Redéployez le site. Chaque commande sera envoyée à `nizarbks59@gmail.com`.

> Important : Resend demande un domaine expéditeur vérifié pour envoyer en production. Ne mettez jamais la clé API dans `index.html` ou GitHub.

## Test local

Installez Node.js, puis lancez `npm install` et `npx netlify dev`.
