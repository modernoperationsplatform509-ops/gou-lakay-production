# Gou Lakay Production — fondation technique

Ce dépôt contient la première fondation du projet : application web mobile-first, multilingue (FR/HT/EN), catalogue initial, navigation et première migration PostgreSQL/Supabase.

## Important
Cette fondation n'est pas encore une plateforme de production. Les paiements, WhatsApp automatisé, comptes sécurisés, commandes réelles, commissions, administration complète, sauvegardes et transporteurs nécessitent des développements, clés privées et tests supplémentaires.

## Démarrage local
1. Installer Node.js 20 ou supérieur.
2. `npm install`
3. Copier `.env.example` vers `.env.local` et renseigner les variables Supabase seulement après création du projet.
4. `npm run dev`

## Déploiement prévu
- Frontend : Cloudflare Pages
- Authentification, stockage et PostgreSQL : Supabase
- Code : GitHub

Ne jamais placer une clé `service_role`, un mot de passe ou un secret dans le frontend.
