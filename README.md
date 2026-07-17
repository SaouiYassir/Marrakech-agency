# Marrakech Location

Site vitrine de location de voitures à Marrakech, construit avec React, Vite et React Router.

## Développement local

```bash
npm install
npm run dev
```

## Vérification

```bash
npm run lint
npm run build
```

## Configuration du formulaire

Créer un fichier `.env.local` et renseigner les identifiants EmailJS :

```text
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

Les coordonnées publiques de l’agence se trouvent dans `src/Config/Agency.ts`.
Si EmailJS n’est pas configuré, le formulaire prépare automatiquement la demande dans WhatsApp.
