# sunday launch — prototype de dashboard d'onboarding

Prototype cliquable et haut de gamme du futur dashboard d'onboarding sunday pour les
comptes T3 en France. Construit avec React + TypeScript + Tailwind CSS (v4) + React Router,
sans backend : toutes les données sont fictives et la persistance est simulée en local.

> Aucune fonctionnalité présentée ici n'existe aujourd'hui chez sunday. C'est une vision
> cible, pas une description du produit actuel.
>
> Note : ce dépôt ne contenait pas de fichier de brand guidelines à la racine. Les règles
> de marque appliquées ici (couleurs, typographie, ton, microcopy) viennent intégralement
> de la spécification transmise dans la demande. Si un fichier de guidelines officiel
> existe par ailleurs, il vaut mieux me le fournir pour un passage de calibrage.

## Lancer le projet

```bash
npm install
npm run dev       # démarre le serveur de développement (Vite)
npm run build     # build de production (tsc -b && vite build)
npm run lint      # lint (oxlint)
```

Il n'y a pas de suite de tests automatisés dans ce prototype (aucun framework de test
n'était présent dans le dépôt d'origine). `lint`, le typecheck (`tsc -b`) et le `build`
passent tous sans erreur.

## Routes

- `/onboarding` — vue restaurateur, écran d'accueil (« Sunday Launch »)
- `/onboarding/configure` — sélection des modules qui correspondent au restaurant
- `/onboarding/admin` — informations légales, documents
- `/onboarding/menu` — import et vérification du menu
- `/onboarding/brand` — identité visuelle et aperçu client
- `/onboarding/tpe` — terminaux de paiement
- `/onboarding/pos` — connexion POS (L'Addition)
- `/onboarding/tips` — configuration des pourboires
- `/ops` — vue interne Onboarding Specialist (comptes T3/T2/T1, filtres, détail de compte)

Un lien discret permet de passer d'une vue à l'autre (menu du compte en haut à droite côté
restaurateur, lien « Voir la vue restaurateur » côté `/ops`) — c'est uniquement pour la
démonstration, pas une fonctionnalité de production.

## Ce qui est interactif

- **Navigation complète** entre les 4 étapes (Admin, Form, TPE, Configuration) avec
  progression calculée dynamiquement à partir de tâches réelles (pas un compteur factice).
- **Scène du restaurant** (`RestaurantScene`) : zones cliquables (Salle, Terrasse, Comptoir,
  POS, TPE, Tips, Menu, Équipe) qui n'apparaissent que si le module correspondant a été
  sélectionné à l'étape de configuration — démonstration de la logique conditionnelle.
- **Sélection de modules** conditionnelle : cocher « Terrasse », « POS », « TPE », « Tips »,
  « QR codes », « Plusieurs sites »... fait apparaître des questions dédiées et met à jour
  les tâches et la progression.
- **Documents** : glisser-déposer ou sélection de fichier simulent un envoi avec les
  statuts Reçu → En vérification → Validé, avec message d'erreur non culpabilisant pour un
  document refusé.
- **Import de menu** : état de chargement simulé (« Lecture de votre menu »), puis édition
  des plats/prix/descriptions, aperçu façon écran client.
- **Identité visuelle** : logo (vrai upload local via `FileReader`), couleurs, style de
  bouton, aperçu mobile/desktop en temps réel de l'écran de paiement du restaurant fictif.
- **TPE** : timeline Commandé → Prêt, séparation actions client / actions sunday, simulation
  de test de terminal.
- **POS** : instructions pas-à-pas pour L'Addition, statut « Connexion en attente » puis
  simulation de « Connexion confirmée ».
- **Tips** : activation, équipe, règles de répartition, aperçu de l'écran « Ajouter un
  pourboire ? » (5 % / 10 % / 15 % / Montant libre / Pas maintenant).
- **Sauvegarde automatique simulée** : indicateur « Enregistrement... / Enregistré il y a
  quelques secondes / Modification non enregistrée / Hors ligne / Reconnecté » (réagit
  réellement aux événements navigateur `online`/`offline`). Persistance dans
  `localStorage` — fermer l'onglet et revenir restaure tout l'état.
- **Centre de notifications** contextualisées (RIB manquant, menu à vérifier, POS en
  attente, TPE prêt à tester, date de lancement qui approche).
- **Vue `/ops`** : KPIs, navigation par section, filtres (Tier, étape, bloqués, go-live
  proche, prêts à lancer, live), tableau (cartes sur mobile), panneau de détail de compte
  avec actions (Contacter, Demander un document, Marquer comme vérifié, Escalader, Marquer
  comme bloqué / prêt) qui modifient réellement l'état affiché et l'historique.

## Architecture

```
src/
  types/index.ts            types partagés (Restaurant, Account, Status, TPE, POS, ...)
  data/                      données mockées (restaurant, comptes, menu, modules, statuts)
  store/onboardingStore.tsx  état global (Context + reducer) + persistance localStorage
                             + calcul de progression par étape / global
  lib/format.ts              formatage dates/heures en français
  components/
    ui/                      Button, StatusBadge, ProgressBar, SaveIndicator, States...
    onboarding/               OnboardingHeader, StepCard, RestaurantScene, StepShell,
                              DocumentUploader, DeviceCard, TaskTimeline, POSSetupCard,
                              NotificationCenter, OnboardingLayout
    ops/                      OpsTable, AccountDetailPanel
  pages/
    onboarding/               Home, ConfigureStep, AdminStep, MenuStep, BrandStep,
                              TPEStep, POSStep, TipsStep
    ops/Ops.tsx                vue interne complète
```

## Données mockées

- Restaurant principal : **La Table du Canal** (Paris, T3, Tips + TPE, POS L'Addition,
  1 site, 2 TPE, lancement visé le 15 septembre 2026).
- 10 comptes au total dans `/ops` : 6 T3, 2 T2, 2 T1, avec des statuts et blocages variés
  (bloqué par un document, en attente du POS, en attente du TPE, prêt à lancer, live...).

## Limites du prototype

- Aucun backend : tout est local (localStorage) et se réinitialise si vous videz le
  stockage du navigateur ou changez de navigateur.
- Les comptes `/ops` sont modifiés en mémoire (state React) mais ne persistent pas au
  rechargement de la page — seul l'espace restaurateur (`/onboarding`) est sauvegardé.
- L'extraction automatique de menu, la lecture de documents et la connexion POS sont
  entièrement simulées (délais artificiels, pas de vrai OCR ni de vraie API).
- Pas d'authentification, pas de multi-utilisateur réel, pas de vrais paiements ou données
  bancaires.
- Pas de suite de tests automatisés (aucun framework n'était en place dans le dépôt).

## Intégrations futures nécessaires (hors périmètre du prototype)

- Connexion réelle à Salesforce / CRM pour préremplir les informations connues.
- Vérification d'identité et de documents réelle (KYC, lecture automatique de KBIS/RIB).
- Vraie extraction de menu (OCR / parsing PDF-Excel) et vraie intégration POS
  (L'Addition et autres).
- Vraie API de provisioning TPE et de suivi logistique (commande → livraison).
- Vrai moteur de notifications (email/SMS/push) et vraie authentification restaurateur.
- Synchronisation temps réel entre la vue restaurateur et la vue interne (aujourd'hui deux
  états séparés dans le prototype).
