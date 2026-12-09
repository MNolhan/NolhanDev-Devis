# NolhanDev — Générateur de devis

Outil personnel pour créer les devis de mon activité de développeur freelance.

## Contexte

Plutôt que de remplir un modèle Excel à la main pour chaque client, j'ai construit une petite application React qui génère un devis propre en quelques clics. Les informations du client, la formule choisie, les fonctionnalités en plus, les frais externes et la remise sont saisis dans un formulaire, puis le devis est mis en page au format A4 et exporté en PDF.

L'application est uniquement front-end : pas de backend ni de base de données. Les données sont gardées dans le state de l'application le temps de la saisie, comme un formulaire en plusieurs étapes.

## Fonctionnalités

- Informations client : prénom, nom, entreprise, email, téléphone et objet du devis.
- Formules : trois formules à prix fixe (Vitrine Essentiel, Vitrine Standard, Full-stack), avec leur délai estimé.
- Fonctionnalités sur mesure : ajout et suppression de fonctionnalités, chiffrées au temps passé (heures × taux horaire).
- Frais externes : hébergement et nom de domaine, refacturés au client.
- Remise : en pourcentage, avec un motif.
- Récapitulatif : total, remise, net à payer, acompte à la signature et solde à la livraison, calculés en direct.
- Aperçu : devis au format A4, avec conditions, interventions ultérieures indicatives et zone de signature.
- Export : téléchargement du devis en PDF (nommé d'après le client) ou impression.

## Stack

- React avec Vite
- React Router
- SCSS (architecture BEM)
- html2pdf.js pour l'export PDF

## Tarifs

Tous les tarifs sont regroupés dans `src/constants/tarifs.js` : taux horaire, pourcentage d'acompte, durée de validité, formules et frais externes. Pour changer un prix, il suffit de modifier ce fichier.

## Installation

Prérequis : Git et Node.js.

1. Cloner le dépôt :

```bash
git clone https://github.com/MNolhan/NolhanDev-Devis.git
cd NolhanDev-Devis/Frontend
```

2. Installer les dépendances :

```bash
npm install
```

3. Lancer le projet :

```bash
npm run dev
```

4. Ouvrir l'application sur `http://localhost:5173`.

## Arborescence

```
NolhanDev-Devis/
└── Frontend/
    ├── public/
    ├── src/
    │   ├── assets/          # logo
    │   ├── components/
    │   │   ├── icon/        # icônes SVG
    │   │   ├── layouts/     # header, footer, titre, page 404
    │   │   ├── section/     # sections du formulaire et aperçu du devis
    │   │   └── ui/          # bouton, input, cartes, loader, scroll
    │   ├── constants/
    │   │   └── tarifs.js    # taux, formules et frais
    │   ├── router/
    │   │   └── AppRouter.jsx  # routes et state du devis
    │   ├── styles/          # SCSS : variables, layouts, sections, ui
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    └── package.json
```

## Auteur

Nolhan Marteau

- Site : https://www.nolhandev.fr
- LinkedIn : https://www.linkedin.com/in/nolhan-marteau/
- GitHub : https://github.com/MNolhan
- Email : contact@nolhandev.fr

## Licence

Ce projet est sous licence **MIT**.