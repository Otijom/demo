# GLPI — Démos interactives

Portail de démonstration aux couleurs de GLPI (charte 2025 et son complément), conçu pour des personnes qui ne connaissent pas GLPI. Chaque tuile ouvre une démo Arcade dans un lecteur.

## Contenu du dossier

```
index.html          la page (mise en page, styles, fonctionnement) : rien à modifier
demos.js            LA LISTE DES DÉMOS : le seul fichier à modifier
assets/img/         illustrations des tuiles (issues du kit GLPI)
assets/brush/       coups de pinceau de la charte
assets/qr/          QR codes du bloc « Alors, conquis ? »
assets/logo-*.svg   logos GLPI (bleu et blanc)
newsletter-mailpoet.css   style à coller dans MailPoet pour habiller le formulaire newsletter
```

## Ajouter une Arcade dans un emplacement

1. Dans Arcade, ouvrez la démo, cliquez sur **Share** et copiez le lien
   (ex. `https://app.arcade.software/share/Z44FPk9y8lMZ6tIbc7Pf`).
2. Ouvrez `demos.js` avec un éditeur de texte (Bloc-notes, VS Code…).
3. Trouvez la démo voulue et collez le lien entre les guillemets :
   ```js
   arcade: "https://app.arcade.software/share/Z44FPk9y8lMZ6tIbc7Pf",
   ```
   Le lien de partage, le lien `demo.arcade.software/...` ou l'identifiant seul fonctionnent.
4. Enregistrez, rechargez la page. Le badge « Bientôt disponible » disparaît.

12 emplacements sont prévus. Un seul est rempli : « Affecter un profil à un groupe ».

## Ajouter, retirer ou réordonner des démos

- **Ajouter** : copiez un bloc `{ ... },` entier dans `demos`, collez-le où vous voulez, changez son `id` (unique, minuscules et tirets, sans accent), son titre, son résumé, etc.
- **Réordonner** : l'ordre des blocs dans `demos` est l'ordre des tuiles.
- **Retirer** : supprimez le bloc (et son `id` dans `parcours` s'il y figure).
- **Changer l'illustration** : déposez une image dans `assets/img/` et indiquez son chemin dans `image`.
- **Parcours** : listes d'`id` dans `parcours`. Les boutons Précédente / Suivante du lecteur suivent cet ordre.
- **Lexique** : les `mots` d'une démo doivent exister dans `lexique` pour s'afficher dans le lecteur.
- **Format de l'Arcade** : si une démo apparaît avec des bandes, ajoutez `ratio: "XX%"` en reprenant la valeur du code d'intégration Arcade (`padding-bottom: calc(XX% + 41px)`).

## Démos de plugins

Sous les démos, un encart à part présente des **plugins** : des fonctions qui ne sont pas incluses dans GLPI de base et qu'il faut installer en plus (GLPI AI, GLPI Carbon, Cancel Send). L'encart le dit clairement, chaque tuile porte la mention « Plugin » et le lecteur affiche un rappel.

- Les démos de plugins se trouvent dans `demos.js`, rubrique `plugins` : mêmes champs qu'une démo, sans `categorie`. Le lien Arcade se colle dans `arcade` comme pour les autres.
- Dans le lecteur, Précédente / Suivante passent d'un plugin à l'autre.
- Liste vide : l'encart, le lien « Plugins » du menu et l'étape de la visite guidée sont masqués.

## Bloc « Alors, conquis ? »

Juste avant le pied de page, deux cartes invitent à passer à l'action : l'essai gratuit de 45 jours sur une instance GLPI Cloud, et la page des tarifs. Chaque carte n'affiche qu'un QR code, sans bouton ni lien, sur ordinateur comme sur téléphone : le visiteur scanne avec son téléphone et l'écran ne quitte jamais l'espace démo (utile sur un stand).

- Les adresses se changent dans `demos.js`, rubrique `conquis` (`essai.lien` et `tarifs.lien`).
- **Si vous changez une adresse, refaites le QR code correspondant**, sinon il continuera de pointer vers l'ancienne. N'importe quel générateur de QR code fait l'affaire : exportez en SVG (ou PNG), déposez le fichier dans `assets/qr/` et indiquez son chemin dans `qr`. Scannez-le avec un téléphone pour vérifier avant de publier.
- `lien` sert de mémo de l'adresse encodée dans le QR code (il n'est pas cliquable). Pour retirer une carte, videz son `lien` ou son `qr`. Les deux vides : le bloc et son étape dans la visite guidée sont masqués.
- Les textes des cartes se modifient dans `index.html` (cherchez « Alors, conquis »).

## Newsletter (MailPoet)

**Actuellement masquée** : glpi-project.org refuse pour l'instant d'être affiché dans une autre page. Le code iFrame est conservé dans `demos.js`, en commentaire juste au-dessus de `newsletter` : une fois le réglage fait par l'administrateur (voir la fin de cette section), recollez-le entre les accents graves de `iframe`.

Le formulaire MailPoet du site WordPress s'affiche dans l'encart newsletter, en version iFrame. Les inscrits arrivent directement dans MailPoet.

1. WordPress > MailPoet > Formulaires > le formulaire > « Placement du formulaire » > « Shortcode et autres » : copiez le code de la version iFrame.
2. Collez-le dans `demos.js`, champ `newsletter.iframe`, **entre les deux accents graves** `` ` `` (pas entre guillemets : le code contient lui-même des guillemets, ce qui casserait le fichier).
3. Le cadre prend automatiquement la hauteur du formulaire.
4. Pour l'habiller aux couleurs du portail, collez le contenu de `newsletter-mailpoet.css` dans le « CSS personnalisé » du formulaire MailPoet.

Sans iFrame, `newsletter.lien` peut recevoir l'adresse d'une page d'inscription : l'encart affiche alors un simple bouton. Attention, ce bouton ouvre le site glpi-project.org : à éviter sur l'écran du stand. Les deux champs vides : l'encart, son lien dans le menu et l'étape de la visite guidée sont masqués.

Si le formulaire reste vide une fois en ligne, le site WordPress refuse peut-être l'affichage dans un autre site (réglage de sécurité X-Frame-Options ou frame-ancestors) : l'administrateur du WordPress doit autoriser l'adresse du portail.

## Visite guidée « Comment ça fonctionne ? »

Le bouton en haut à droite (et le lien sous les boutons de l'accueil) lance une visite guidée interactive en 14 étapes (15 avec la newsletter). Chaque étape met en lumière le vrai élément de la page ou du lecteur : filtres, tuile à cliquer, démo, bouton plein écran, infos de la démo, plugins, parcours, lexique, bloc « Alors, conquis ? », newsletter si elle est activée.
Aux étapes « Lancez une démo » et « Commencez un parcours », le visiteur clique lui-même sur l'élément (ou sur « Le faire pour moi »).
Les textes se modifient dans `index.html`, dans la liste `VISITE` (cherchez « Visite guidée interactive »).
Lien direct pour lancer la visite : `…/glpi-demos/#aide`.

Pour attirer l'œil des nouveaux venus, le bouton « Comment ça fonctionne ? » fait un petit mouvement 3 secondes après l'arrivée, puis toutes les minutes. Il s'arrête dès que le visiteur a lancé la visite une fois, et ne recommence pas à ses visites suivantes (mémorisé dans son navigateur).
Pour changer le rythme, modifiez `ATTENTION_INTERVALLE` dans `index.html` (en millisecondes : 60000 = 1 minute).

## Retour automatique à l'accueil

L'espace démo sert d'écran de stand : quand un visiteur s'en va en pleine démo, le site revient tout seul à l'accueil pour le suivant.

- **Pendant une démo ou la visite guidée** : après 2 minutes sans aucune action, une fenêtre « Vous êtes toujours là ? » affiche un compte à rebours de 20 secondes. « Je continue » (ou un clic sur la fenêtre, ou Échap) reprend la démo ; sinon, retour à l'accueil.
- **Sur l'accueil** : après 2 minutes sans action, la page remonte en haut, les filtres et la recherche sont remis à zéro, sans avertissement.
- **Onglet ou fenêtre quitté** : si l'onglet reste caché plus de 30 secondes, le site est remis à zéro dès qu'on y revient.
- À chaque retour, le bouton « Comment ça fonctionne ? » se remet à bouger toutes les minutes pour le visiteur suivant.

Les durées se règlent dans `demos.js`, rubrique `retourAccueil` (en secondes). `inactivite: 0` désactive la fonction.

Bon à savoir : les clics faits à l'intérieur d'une démo Arcade sont bien comptés comme des actions. Un visiteur qui lit longtemps une étape sans cliquer ni bouger la souris verra le compte à rebours, et un clic suffit pour continuer.

## Version anglaise (sélecteur FR / EN)

Un sélecteur **FR / EN** se trouve en haut à droite, à côté de « Comment ça fonctionne ? ». Le site s'ouvre dans la langue du navigateur (français si le navigateur est en français, anglais sinon) ; le choix du visiteur est ensuite mémorisé. Lors d'un retour automatique à l'accueil, le site reprend la langue par défaut pour le visiteur suivant.

- **Contenu des démos** (`demos.js`) : chaque texte a sa version anglaise juste en dessous, avec `_en` à la fin du nom : `titre_en`, `resume_en`, `etapes_en` pour les tuiles et les plugins, `label_en` pour les catégories, `titre_en` et `pour_en` pour les parcours, `mot_en` et `def_en` pour le lexique. Un champ `_en` vide ou absent : le texte français s'affiche.
- **Arcade en anglais** : si vous enregistrez une version anglaise d'une démo, collez son lien dans `arcade_en`. Vide : l'Arcade française est jouée aussi en anglais.
- **Lexique** : ne traduisez pas `mot` (c'est la référence utilisée dans les `mots` des démos), traduisez `mot_en`.
- **Textes fixes de la page** (titres, boutons…) : en français dans `index.html` ; en anglais dans le dictionnaire `EN` au début du script (repérés par `data-i18n="…"` dans la page). Les textes produits par le script (visite guidée, compte à rebours…) sont dans `TXT`, sous la forme `[français, anglais]`, et les étapes de la visite dans `VISITE` (`titre_en`, `texte_en`).
- **Tarifs** : en anglais, le QR code mène à la page des tarifs en anglais (`conquis.tarifs.lien_en` et `qr_en`, fichier `assets/qr/tarifs-en.svg`).
- **Liens directs** : `index.html#en` ouvre le site en anglais, `index.html#fr` en français.

## Lien direct vers une démo

`https://votre-site/index.html#demo-affecter-profil-groupe` ouvre directement le lecteur sur cette démo (pratique dans un mail ou une présentation).

## Mise en ligne

Copiez le dossier complet sur n'importe quel hébergement web statique (serveur interne, GitHub Pages, Netlify…). Aucun serveur applicatif ni base de données n'est nécessaire.
Le fichier s'ouvre aussi en double-cliquant sur `index.html`, mais certains navigateurs bloquent les Arcades hors connexion web : testez de préférence depuis un hébergement.

## Bon à savoir

- Les polices Poppins (titres) et Open Sans (textes) sont chargées depuis Google Fonts.
- L'espace démo sert aussi d'écran de stand : il ne contient volontairement aucun lien qui fasse quitter la page (pied de page sans lien externe, pas de lien « ouvrir dans un nouvel onglet » sous les démos, QR codes sans bouton).
