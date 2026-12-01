/* =====================================================================
   GLPI — Démos interactives : FICHIER DE CONFIGURATION
   ---------------------------------------------------------------------
   C'est le SEUL fichier à modifier pour ajouter, retirer ou réordonner
   les démos Arcade. Aucune connaissance en code n'est nécessaire :
   modifiez le texte entre guillemets et gardez les virgules.

   AJOUTER UNE ARCADE À UN EMPLACEMENT EXISTANT
   1. Dans Arcade, cliquez sur « Share » et copiez le lien de partage
      (ex. https://app.arcade.software/share/Z44FPk9y8lMZ6tIbc7Pf).
   2. Collez-le dans le champ  arcade: ""  de la démo voulue.
      Le lien complet, le lien "demo.arcade.software/..." ou l'identifiant
      seul (Z44FPk9y8lMZ6tIbc7Pf) fonctionnent tous les trois.
   3. Enregistrez et rechargez la page. Tant que  arcade  est vide,
      la tuile affiche « Bientôt disponible ».

   AJOUTER UN NOUVEL EMPLACEMENT
   Copiez un bloc { ... } complet dans la liste "demos", collez-le où
   vous voulez (l'ordre de la liste = l'ordre d'affichage) et changez
   son  id  (unique, en minuscules et tirets, sans accent).

   CHAMPS D'UNE DÉMO
   id         identifiant unique, sert aussi de lien direct (#demo-<id>)
   arcade     lien de partage Arcade (vide = emplacement réservé)
   titre      titre affiché sur la tuile et dans le lecteur
   categorie  une des valeurs de "categories" ci-dessous
   duree      durée indicative affichée ("2 min")
   image      illustration de la tuile (dossier assets/img/)
   resume     une ou deux phrases, en langage simple
   etapes     ce que l'on voit dans la démo (liste à puces du lecteur)
   mots       termes GLPI expliqués dans le lecteur (doivent exister
              dans "lexique" plus bas)
   ratio      (optionnel) hauteur/largeur de l'Arcade en %, par défaut
              "56.25%" (16:9). Reprenez la valeur du code d'intégration
              Arcade (padding-bottom: calc(XX% + 41px)) si besoin.
   ===================================================================== */

window.GLPI_DEMOS = {

  categories: [
    { id: "premiers-pas",   label: "Premiers pas" },
    { id: "assistance",     label: "Assistance" },
    { id: "parc",           label: "Parc informatique" },
    { id: "administration", label: "Administration" }
  ],

  demos: [
    {
      id: "decouvrir-interface",
      arcade: "https://app.arcade.software/share/sI8bRiItjZ8bNKrn6KBM",
      titre: "Découvrir l'interface de GLPI",
      categorie: "premiers-pas",
      duree: "2 min",
      image: "assets/img/interface.webp",
      resume: "Faites le tour de l'écran d'accueil : le menu principal, la recherche, le tableau de bord et vos préférences.",
      etapes: ["Les grandes rubriques du menu", "La recherche globale", "Le tableau de bord d'accueil", "Vos préférences personnelles"],
      mots: ["Tableau de bord", "Entité"]
    },
    {
      id: "creer-ticket",
      arcade: "https://app.arcade.software/share/oEmhKao3Trge2qrCjErQ",
      titre: "Déclarer un incident avec un ticket",
      categorie: "assistance",
      duree: "2 min",
      image: "assets/img/ticket.webp",
      resume: "Un utilisateur signale une panne en quelques clics et suit l'avancement de sa demande.",
      etapes: ["Ouvrir le formulaire de création", "Décrire le problème et joindre une capture", "Envoyer et suivre le ticket"],
      mots: ["Ticket"]
    },
    {
      id: "traiter-ticket",
      arcade: "https://app.arcade.software/share/ecdCDZQl4ofNXPdpi5Mp",
      titre: "Prendre en charge et résoudre un ticket",
      categorie: "assistance",
      duree: "3 min",
      image: "assets/img/support.webp",
      resume: "Côté technicien : s'attribuer une demande, échanger avec l'utilisateur et clôturer avec une solution.",
      etapes: ["Retrouver les tickets qui vous sont attribués", "Ajouter un suivi et une tâche", "Apporter la solution"],
      mots: ["Ticket", "Groupe"]
    },
    {
      id: "base-connaissances",
      arcade: "https://app.arcade.software/share/RCBZMrEG6mMO5I1HK0lW",
      titre: "Partager une procédure dans la base de connaissances",
      categorie: "assistance",
      duree: "2 min",
      image: "assets/img/kb.webp",
      resume: "Rédigez un article une fois, et laissez les utilisateurs trouver la réponse sans ouvrir de ticket.",
      etapes: ["Créer un article", "Choisir qui peut le lire", "Le retrouver depuis un ticket"],
      mots: ["Base de connaissances"]
    },
    {
      id: "formulaires",
      arcade: "https://app.arcade.software/share/mJ3kIHE9KLVweSMofFEl",
      titre: "Guider les demandes avec un formulaire",
      categorie: "assistance",
      duree: "3 min",
      image: "assets/img/forms.webp",
      resume: "Posez les bonnes questions dès le départ : le formulaire crée le ticket complet à la place de l'utilisateur.",
      etapes: ["Construire les questions", "Publier le formulaire", "Voir le ticket généré"],
      mots: ["Formulaire", "Ticket"]
    },
    {
      id: "sla",
      arcade: "https://app.arcade.software/share/4lMIB1jaFCbmulTX0QF4",
      titre: "Garantir les délais avec les SLA",
      categorie: "assistance",
      duree: "2 min",
      image: "assets/img/sla.webp",
      resume: "Fixez un délai de prise en charge et de résolution, GLPI le surveille et alerte avant le dépassement.",
      etapes: ["Définir un SLA", "L'appliquer aux tickets", "Suivre les échéances"],
      mots: ["SLA", "Ticket"]
    },
    {
      id: "inventaire-reseau",
      arcade: "https://app.arcade.software/share/dTRpHD3W5zET1I6cBuu9",
      titre: "Inventorier les matériels réseau avec GLPI Inventory",
      categorie: "parc",
      duree: "3 min",
      image: "assets/img/inventaire-reseau.webp",
      resume: "Le plugin GLPI Inventory repère les équipements présents sur le réseau, puis les interroge en SNMP pour remplir leur fiche automatiquement.",
      etapes: ["Découvrir les équipements présents sur le réseau", "Lancer l'inventaire SNMP des matériels trouvés", "Consulter la fiche d'un commutateur et de ses ports"],
      mots: ["Plugin", "SNMP", "Actif"]
    },
    {
      id: "inventaire-automatique",
      arcade: "https://app.arcade.software/share/fFwpGkVio4s4nDvqvATT",
      titre: "Automatiser l'inventaire avec l'agent GLPI",
      categorie: "parc",
      duree: "3 min",
      image: "assets/img/agent-robot.webp",
      resume: "L'agent installé sur les postes remonte tout seul le matériel et les logiciels : fini les tableurs à jour à la main.",
      etapes: ["Ce que remonte l'agent", "Voir un poste inventorié", "Repérer les changements"],
      mots: ["Agent GLPI", "Actif"]
    },
    {
      id: "creer-utilisateur",
      arcade: "https://app.arcade.software/share/IAOrl9BokC0iSKanXfer",
      titre: "Créer un utilisateur",
      categorie: "administration",
      duree: "2 min",
      image: "assets/img/utilisateur.webp",
      resume: "Ajoutez une personne à GLPI et donnez-lui accès à ce dont elle a besoin, ni plus ni moins.",
      etapes: ["Renseigner la fiche utilisateur", "Lui attribuer un profil", "Le rattacher à une entité"],
      mots: ["Profil", "Entité"]
    },
    {
      id: "affecter-profil-groupe",
      arcade: "https://app.arcade.software/share/Z44FPk9y8lMZ6tIbc7Pf",
      titre: "Affecter un profil à un groupe",
      categorie: "administration",
      duree: "2 min",
      image: "assets/img/groupe.webp",
      resume: "Donnez les mêmes droits à toute une équipe en une seule fois, au lieu de les régler personne par personne.",
      etapes: ["Ouvrir la fiche du groupe", "Choisir le profil à appliquer", "Vérifier les droits obtenus"],
      mots: ["Groupe", "Profil"]
    },
    {
      id: "entites",
      arcade: "https://app.arcade.software/share/xfJPJo6FiPMFBgnInxej",
      titre: "Organiser GLPI en entités",
      categorie: "administration",
      duree: "3 min",
      image: "assets/img/entites.webp",
      resume: "Séparez vos sites, filiales ou clients : chacun ne voit que ses tickets et son matériel, sans rien dupliquer.",
      etapes: ["Créer une entité pour un site", "Passer d'une entité à l'autre", "Donner à un technicien l'accès à son seul site", "Partager un élément avec tous les sites"],
      mots: ["Entité", "Profil", "Récursivité"]
    },
    {
      id: "tableau-de-bord",
      arcade: "https://app.arcade.software/share/7mBeyFvMEfGgDKgQOv1Z",
      titre: "Piloter l'activité avec les tableaux de bord",
      categorie: "premiers-pas",
      duree: "2 min",
      image: "assets/img/dashboard.webp",
      resume: "Visualisez d'un coup d'œil le volume de tickets, les délais et l'état du parc.",
      etapes: ["Lire les indicateurs clés", "Filtrer par période ou entité", "Ajouter un graphique"],
      mots: ["Tableau de bord"]
    }
  ],

  /* Démos de PLUGINS : fonctions qui ne sont pas incluses dans GLPI de base
     et qu'il faut installer en plus. Elles s'affichent dans un encart à part,
     sous les démos ci-dessus, avec la mention « Plugin ».
     Mêmes champs qu'une démo, sans « categorie ». Liste vide = encart masqué. */
  plugins: [
    {
      id: "plugin-glpi-ai",
      arcade: "https://app.arcade.software/share/y5rJcEhw2VjLoHbhJz4M",
      titre: "Un agent pour vous épauler avec GLPI AI",
      duree: "2 min",
      image: "assets/img/glpi-ai.webp",
      resume: "Le plugin GLPI AI ajoute un assistant d’intelligence artificielle qui aide le technicien à traiter les tickets plus vite.",
      etapes: ["Ouvrir un ticket", "Obtenir un résumé de la demande", "Utiliser la réponse proposée par l’assistant"],
      mots: ["Plugin", "Ticket"]
    },
    {
      id: "plugin-glpi-carbon",
      arcade: "https://app.arcade.software/share/BLe1vcEqqUlwkvV8znum",
      titre: "Mesurer l’empreinte carbone du parc avec GLPI Carbon",
      duree: "2 min",
      image: "assets/img/carbon.webp",
      resume: "Le plugin GLPI Carbon estime la consommation d’électricité et les émissions de CO₂ de vos ordinateurs et équipements.",
      etapes: ["Choisir les matériels à suivre", "Consulter l’empreinte d’un poste", "Suivre l’évolution sur le tableau de bord"],
      mots: ["Plugin", "Actif", "Tableau de bord"]
    },
    {
      id: "plugin-cancel-send",
      arcade: "https://app.arcade.software/share/c8FEl68J3J09ETRqRhwY",
      titre: "Annuler un message parti à la mauvaise personne avec Cancel Send",
      duree: "1 min",
      image: "assets/img/cancel-send.webp",
      resume: "Le plugin cancel send laisse quelques secondes pour annuler une réponse envoyée par erreur sur un ticket.",
      etapes: ["Envoyer un message sur un ticket", "Repérer l’erreur de destinataire et annuler l’envoi", "Corriger le destinataire, puis envoyer à nouveau"],
      mots: ["Plugin", "Ticket"]
    }
  ],

  /* Parcours guidés : listes d'id de démos jouées dans l'ordre. */
  parcours: [
    {
      titre: "Je découvre GLPI",
      pour: "Pour avoir une vue d'ensemble en 10 minutes.",
      demos: ["decouvrir-interface", "creer-ticket", "inventaire-automatique", "tableau-de-bord"]
    },
    {
      titre: "J'organise le support",
      pour: "Pour les responsables et techniciens du service d'assistance.",
      demos: ["creer-ticket", "traiter-ticket", "base-connaissances", "sla", "formulaires"]
    },
    {
      titre: "J'administre la plateforme",
      pour: "Pour celles et ceux qui paramètrent GLPI.",
      demos: ["creer-utilisateur", "affecter-profil-groupe", "entites", "inventaire-automatique", "inventaire-reseau"]
    }
  ],

  /* Petit lexique affiché en bas de page et dans le lecteur. */
  lexique: [
    { mot: "Actif", def: "Tout élément du parc suivi dans GLPI : ordinateur, écran, équipement réseau, imprimante, logiciel…" },
    { mot: "Agent GLPI", def: "Petit programme installé sur les postes, qui envoie automatiquement leur inventaire à GLPI." },
    { mot: "Base de connaissances", def: "Bibliothèque d'articles (procédures, FAQ) pour trouver une réponse sans ouvrir de ticket." },
    { mot: "Entité", def: "Une partie de l'organisation (site, filiale, client) dont les données et les droits sont cloisonnés." },
    { mot: "Formulaire", def: "Page de demande guidée qui pose les bonnes questions et crée le ticket automatiquement." },
    { mot: "Groupe", def: "Un ensemble d'utilisateurs, souvent une équipe ou un service, à qui l'on confie des tickets ou des droits." },
    { mot: "Plugin", def: "Une extension, à installer en plus de GLPI, qui lui ajoute des fonctions : GLPI Inventory pour l'inventaire réseau, GLPI Carbon pour l'empreinte carbone…" },
    { mot: "Profil", def: "Le jeu de droits qui définit ce qu'un utilisateur peut voir et faire (Self-Service, Technicien, Super-Admin…)." },
    { mot: "Récursivité", def: "Une option qui rend un élément ou un droit valable aussi dans toutes les sous-entités, sans le recréer pour chacune." },
    { mot: "SLA", def: "Engagement de délai (prise en charge, résolution) que GLPI applique et surveille sur les tickets." },
    { mot: "SNMP", def: "Un protocole qui permet d'interroger à distance un équipement réseau (commutateur, imprimante…) pour connaître ses caractéristiques." },
    { mot: "Tableau de bord", def: "Écran de synthèse composé d'indicateurs et de graphiques sur l'activité et le parc." },
    { mot: "Ticket", def: "Une demande ou un incident déclaré par un utilisateur, suivi jusqu'à sa résolution." }
  ],

  /* Retour automatique à l'accueil (écran de stand)
     Si plus personne ne touche l'écran, ou si l'onglet a été quitté, le site
     revient tout seul à l'accueil pour le visiteur suivant.
     inactivite    : secondes sans aucune action avant le retour.
                     0 = fonction désactivée.
     avertissement : pendant une démo ou la visite guidée, secondes de compte
                     à rebours « Vous êtes toujours là ? » avant le retour.
                     Sur l'accueil, le retour se fait sans avertissement.
     onglet        : si l'onglet ou la fenêtre reste caché plus de ce nombre
                     de secondes, le site est remis à zéro au retour. */
  retourAccueil: {
    inactivite: 120,
    avertissement: 20,
    onglet: 30
  },

  /* Bloc « Alors, conquis ? » (avant le pied de page)
     Deux cartes avec un QR code chacune, sans lien cliquable (la page sert
     d'écran de stand et ne doit jamais être quittée). « lien » rappelle
     l'adresse encodée dans le QR code ; les QR codes sont dans assets/qr/ :
     SI VOUS CHANGEZ UNE ADRESSE, REFAITES LE QR CODE (voir LISEZMOI.md).
     Pour retirer une carte, videz son « lien ». */
  conquis: {
    essai: {
      lien: "https://myaccount.glpi-network.cloud/register.php",
      qr: "assets/qr/essai-cloud.svg"
    },
    tarifs: {
      lien: "https://www.glpi-project.org/fr/pricing/",
      qr: "assets/qr/tarifs.svg"
    }
  },

  /* Newsletter (MailPoet, site WordPress glpi-project.org)
     iframe : le code « version iFrame » du formulaire MailPoet, collé tel
              quel ENTRE LES DEUX ACCENTS GRAVES ` ` (et non des guillemets,
              car le code contient lui-même des guillemets).
              WordPress > MailPoet > Formulaires > le formulaire >
              « Placement du formulaire » > « Shortcode et autres ».
     lien   : à défaut d'iFrame, adresse https:// d'une page d'inscription :
              l'encart affiche alors un simple bouton vers cette page.
     Les deux vides = encart newsletter masqué.

     EN ATTENTE : glpi-project.org refuse pour l'instant d'être affiché dans
     une autre page (réglage serveur à faire par l'administrateur). Une fois
     ce réglage fait, recollez ce code entre les accents graves de « iframe » :
     <iframe width="100%" height="100%" scrolling="no" frameborder="0" src="https://www.glpi-project.org/?mailpoet_form_iframe=1" class="mailpoet_form_iframe" id="mailpoet_form_iframe" vspace="0" tabindex="0" onload="var _this = this; window.addEventListener('message', function(e) {if(e.data.MailPoetIframeHeight){_this.style.height = e.data.MailPoetIframeHeight;}})" marginwidth="0" marginheight="0" hspace="0" allowtransparency="true"></iframe>
  */
  newsletter: {
    iframe: `<iframe width="100%" height="100%" scrolling="no" frameborder="0" src="https://www.glpi-project.org/?mailpoet_form_iframe=1" class="mailpoet_form_iframe" id="mailpoet_form_iframe" vspace="0" tabindex="0" onload="var _this = this; window.addEventListener('message', function(e) {if(e.data.MailPoetIframeHeight){_this.style.height = e.data.MailPoetIframeHeight;}})" marginwidth="0" marginheight="0" hspace="0" allowtransparency="true"></iframe>`,
    lien: ''
  }
};
