# Contexte projet AURA pour Claude Code

Ce fichier donne le contexte produit et les contraintes à garder en tête pour toute modification de ce dépôt. Lire aussi `AGENTS.md` avant de modifier le code.

## Source de vérité

- Le site s’appelle **AURA** (sans `++`). Il s’agit d’une agence numérique basée à Madagascar, portée par des ingénieurs en informatique expérimentés.
- Le fichier `context.md` est un ancien brief de conception AURA++ : sa palette sombre, son identité AURA++ et ses demandes d’objets logo 3D ne décrivent plus la direction actuelle. Le considérer comme historique quand il contredit ce fichier, les demandes récentes de l’utilisateur ou le code actuel.
- Le projet est lié à Lovable. Ne jamais réécrire l’historique déjà publié : pas de force push, rebase, amend ni squash de commits publiés. Les commits sur `main` synchronisent Lovable et lancent le déploiement Vercel.
- Ne pousse pas de changements sur `main` et ne publie pas sans demande explicite de l’utilisateur. Garde chaque commit utilisable.

## Identité et contenu

- Positionnement : studio/entreprise tech offrant des services numériques variés aux entreprises, de la stratégie à la réalisation et au suivi.
- Ton : professionnel, clair, concret, francophone par défaut, adapté à une entreprise technologique. Le site prend aussi en charge l’anglais : maintenir les deux traductions à jour.
- Palette actuelle : papier clair `#F7F6F0`, vert profond `#1D2B27`, terracotta `#E87552`, avec accents sauge/cyan. Les variables principales sont dans `src/styles.css`.
- Logo : mot-symbole **AURA** et monogramme personnalisé « A » ouvert, avec accent terracotta. Réutiliser `src/components/aura/AuraLogo.tsx` et `public/aura-mark.svg`. Ne pas inventer un logo générique ou réintroduire AURA++.
- Typographies : Manrope et DM Mono, définies dans `src/styles.css`.
- Ne pas parler d’étudiants ni annoncer « 7 membres ». Décrire l’équipe comme des ingénieurs expérimentés. Ne pas inventer de clients, de résultats, de métriques ou de réalisations vérifiables : les cartes de projets actuelles sont présentées comme des exemples de solutions.
- Contacts publics : `aura30072026@gmail.com`, WhatsApp `+261 38 64 234 49`, site `https://aura-plus.site`.
- Membres et liens à préserver :
  - ANDRIANIAINA Nambinina Hery Fandresena — `https://aina-fandresena.aura-plus.site/`
  - ANDRIARILALA Herizo Niaina — `https://herizo-niaina.aura-plus.site/`
  - RAKOTONARIVO Dylan Mickaël — `https://dylanrakotonarivo.com/`

## Direction visuelle et expérience

- Le site doit rester une expérience soignée et immersive, avec une vraie progression animée entre les sections. Préserver le parcours de dix scènes et ses animations au lieu de le transformer en landing page classique.
- La référence [Jiro Build — Lunix](https://jiro.build/templates/agency/creative-design-agency-website-lunix) inspire le rythme, les transitions et la qualité du mouvement ; ne pas copier sa marque ou ses composants à l’identique.
- La navigation est une capsule flottante fixe (`src/components/hud/HudNav.tsx`), avec un indicateur de progression en haut (`ProgressBar`) et une navigation orbitale de scène (`OrbitNav`). Maintenir leurs liens/ancres et le comportement mobile.
- Le robot/avatar a été retiré de la scène Hero à la demande de l’utilisateur. Ne pas le réintroduire dans le Hero ni afficher `team-landmark`.
- L’utilisateur a explicitement demandé de privilégier les **modèles 3D réels déjà présents**, pas des captures, des rendus image ou des maquettes raster. Pour les sections visuelles, réutiliser en priorité les GLB existants.
- Respecter le responsive, `prefers-reduced-motion`, le thème clair/sombre et les appareils peu puissants.

## Architecture actuelle

- Stack : React 19, TypeScript, TanStack Start/Router, Vite 8, Tailwind CSS 4, Three.js, React Three Fiber/Drei, Lenis et postprocessing.
- Entrée de la page : `src/routes/index.tsx`. Les sections après Hero sont chargées avec `React.lazy`/`Suspense`.
- La scène 3D unique, persistante et plein écran est chargée côté client par `src/components/3d/Scene3D.tsx`, puis assemblée dans `src/scenes/SceneManager.tsx`.
- Le parcours est défini dans `src/config/scenes.ts` et coordonné par `src/hooks/useSceneProgress.ts`, `useSmoothScroll.ts`, `CameraRig.tsx` et `useLazyMount.ts`.
- Ordre des dix scènes : Hero → Vision → Universe → Sanctuary → Projects → Technology → Process → Team → Timeline → Contact. Les textes/labels français et anglais sont dans `src/i18n/locales/fr.ts` et `en.ts`.
- Garder un Canvas partagé. Ne pas créer un Canvas par carte ou section sans raison forte.
- `WorldProp` (`src/components/3d/WorldProp.tsx`) ajuste les GLB au cadrage et anime leur opacité selon le focus de scène. Il clone la scène et ses matériaux par instance : préserver cette séparation si le même GLB sert dans plusieurs scènes.

## Modèles et médias

Les modèles actifs sont sous `public/3D/` :

- `landscape_of_an_alien_planet_skybox.glb` — horizon de la scène Vision.
- `little_planet_earth.glb` — planète des scènes Universe et Timeline.
- `ibizone_basic_setup_vers.02.glb` — île/sanctuaire, scènes Sanctuary et Team.
- `magic_book_set.glb` — grimoire, scènes Projects, Technology et Contact.
- `cyberpunk_city_-_1.glb` — ville, scènes Projects et Process.

Les GLB lourds doivent rester montés à la demande via `LazyLandmark`/`useLazyMount`; éviter de charger toutes les ressources au premier écran. Vérifier la licence avant d’activer tout asset archivé ou nouveau.

`public/aura-mark-email.png` est une version PNG claire du monogramme, destinée à la signature Gmail. `AURA-signature.html` est un outil de prévisualisation/copie, pas une page du site. Ne pas la substituer au logo web SVG/React.

## Déploiement et dépendances

- Dépôt : `https://github.com/i-Fandresena/site-aura`, branche `main`.
- Production : `https://aura-plus.site`, hébergée sur Vercel. Un push sur la branche connectée déclenche un déploiement et une synchronisation Lovable.
- Une précédente installation Vercel a bloqué des versions TanStack Start vulnérables. Garder les dépendances et le lockfile synchronisés ; ne jamais contourner le blocage avec `DANGEROUSLY_DEPLOY_VULNERABLE_TANSTACK_START_XSS`.
- Les scripts disponibles sont ceux de `package.json` : `npm run dev`, `npm run build`, `npm run lint`, `npm run preview`, `npm run optimize-assets`. Ne pas supposer qu’un script absent tel que `optimize-3d` existe. `optimize-assets` peut modifier les fichiers médias : examiner le script et préserver les originaux avant de l’utiliser.

## Façon de travailler

1. Lire `AGENTS.md`, vérifier `git status` et inspecter les composants concernés avant édition. Ne pas écraser des changements locaux existants.
2. Faire des changements ciblés qui respectent l’identité, le parcours et les composants déjà en place ; éviter les réécritures globales.
3. Garder le texte français et anglais cohérent, les liens externes exacts et les contacts exacts.
4. Après un changement applicatif, vérifier au minimum TypeScript (`npx tsc --noEmit`) et le build (`npm run build`) lorsque l’environnement le permet. Rapporter les limites ou avertissements pertinents.
5. Ne pas committer ni pousser sauf demande explicite. Avant toute publication, rappeler que `main` met à jour Lovable et déclenche Vercel.
