# AROC AGRI SARL

Site vitrine d’AROC AGRI SARL, une entreprise marocaine dédiée aux solutions agricoles et à l’énergie solaire. Le site présente les produits et services de l’entreprise et permet aux visiteurs de demander des informations via un formulaire de contact.

![Vue d’ensemble d’une exploitation agricole marocaine](src/assets/images/hero_moroccan_farm_1796747698780.jpg)

## Présentation du projet

L’application est une expérience web responsive, conçue pour les agriculteurs et les professionnels du secteur agricole au Maroc. Son contenu est disponible en **français**, en **arabe** et en **anglais**. La mise en page s’adapte automatiquement à l’écriture de droite à gauche pour l’arabe.

### Principales sections

- **Accueil** : présente AROC AGRI et met en avant ses engagements.
- **À propos** : explique la mission, la vision et les valeurs de l’entreprise.
- **Produits agricoles** : présente les engrais, semences, produits phytosanitaires, équipements et solutions d’irrigation. Des filtres et des fiches détaillées facilitent la navigation dans le catalogue.
- **Énergie solaire** : met en avant les solutions solaires, notamment le pompage agricole.
- **Engagements** : résume les points forts de l’offre.
- **Contact** : permet de préparer une demande de renseignements et d’afficher les coordonnées de l’entreprise.

## Aperçu visuel

### Produits agricoles

![Engrais agricoles](src/assets/images/product_fertilizers_1796747698524.jpg)

### Irrigation et énergie solaire

![Station de pompage solaire](src/assets/images/solar_pumping_station_1796747698718.jpg)

### Semences

![Semences agricoles](src/assets/images/product_seeds_1796747699518.jpg)

## Technologies utilisées

- **React 19** et **TypeScript** pour l’interface utilisateur.
- **Vite** pour le développement et la compilation.
- **Tailwind CSS 4** pour les styles responsive.
- **Express** pour le serveur et l’API de contact.
- **Lucide React** et **Motion** pour les icônes et les animations.

## Lancer le projet en local

### Prérequis

- Node.js compatible avec les versions installées dans le projet.
- npm.

### Installation et démarrage

```bash
npm install
npm run dev
```

Le serveur de développement démarre par défaut sur le port **3000**. L’adresse exacte s’affiche dans le terminal.

### Commandes disponibles

| Commande | Description |
| --- | --- |
| `npm run dev` | Lance le serveur Express avec Vite en mode développement. |
| `npm run build` | Compile l’application pour la production dans `dist/`. |
| `npm start` | Démarre le serveur en mode production (après la compilation). |
| `npm run preview` | Lance l’aperçu de production de Vite. |
| `npm run lint` | Vérifie les types TypeScript avec `tsc --noEmit`. |

Pour tester le mode production :

```bash
npm run build
npm start
```

## API de contact

- `GET /api/health` vérifie que le serveur répond.
- `POST /api/contact` valide le nom, le téléphone, l’adresse e-mail, le sujet et le message, puis renvoie une référence de demande.

**À noter :** l’API actuelle valide les demandes mais ne les enregistre pas et ne les envoie pas par e-mail. Une intégration de stockage ou de messagerie est nécessaire avant une mise en production réelle.

## Configuration de l’entreprise

Les coordonnées et liens de l’entreprise sont centralisés dans `src/config/company.ts`. Les valeurs de téléphone, d’e-mail, d’adresse, de réseaux sociaux et de carte sont actuellement des exemples ou des champs à compléter. Remplacez-les par des informations vérifiées avant la mise en ligne.

Les textes traduits et le catalogue sont définis dans `src/data/translations.ts`.

## Structure principale

```text
src/
├── App.tsx                 # Assemblage des sections et gestion de la langue
├── components/             # Sections de la page et composants d’interface
├── config/company.ts       # Coordonnées et paramètres de l’entreprise
├── data/translations.ts    # Traductions et contenu du catalogue
└── assets/images/          # Photographies utilisées sur le site
server.ts                   # Serveur Express et API de contact
```
