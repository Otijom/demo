*/* =====================================================================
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
   ...._en    VERSION ANGLAISE (sélecteur FR / EN du site) : titre_en,
              resume_en, etapes_en, et arcade_en pour une Arcade enregistrée
              en anglais. Un champ _en vide ou absent = le texte français
              s'affiche à la place. Même principe pour label_en (catégories),
              titre_en / pour_en (parcours) et mot_en / def_en (lexique).
   ratio      (optionnel) hauteur/largeur de l'Arcade en %, par défaut
              "56.25%" (16:9). Reprenez la valeur du code d'intégration
              Arcade (padding-bottom: calc(XX% + 41px)) si besoin.
   ===================================================================== */

window.GLPI_DEMOS = {

  categories: [
    { id: "premiers-pas",   label: "Premiers pas", label_en: "Getting started" },
    { id: "assistance",     label: "Assistance", label_en: "Service desk" },
    { id: "parc",           label: "Parc informatique", label_en: "IT assets" },
    { id: "administration", label: "Administration", label_en: "Administration" }
  ],

  demos: [
    {
      id: "decouvrir-interface",
      arcade: "https://app.arcade.software/share/sI8bRiItjZ8bNKrn6KBM",
      arcade_en: "https://app.arcade.software/share/vZgKR59tRRzabtjZ9Xsv",
      titre: "Découvrir l'interface de GLPI",
      titre_en: "Discover the GLPI interface",
      categorie: "premiers-pas",
      duree: "2 min",
      image: "assets/img/interface.webp",
      resume: "Faites le tour de l'écran d'accueil : le menu principal, la recherche, le tableau de bord et vos préférences.",
      resume_en: "Take a tour of the home screen: the main menu, search, the dashboard and your preferences.",
      etapes: ["Les grandes rubriques du menu", "La recherche globale", "Le tableau de bord d'accueil", "Vos préférences personnelles"],
      etapes_en: ["The main menu sections", "Global search", "The home dashboard", "Your personal preferences"],
      mots: ["Tableau de bord", "Entité"]
    },
    {
      id: "creer-ticket",
      arcade: "https://app.arcade.software/share/oEmhKao3Trge2qrCjErQ",
      arcade_en: "https://app.arcade.software/share/Z2SE68M1xGvYGL5HvLW0",
      titre: "Déclarer un incident avec un ticket",
      titre_en: "Report an incident with a ticket",
      categorie: "assistance",
      duree: "2 min",
      image: "assets/img/ticket.webp",
      resume: "Un utilisateur signale une panne en quelques clics et suit l'avancement de sa demande.",
      resume_en: "A user reports a breakdown in a few clicks and follows the progress of their request.",
      etapes: ["Ouvrir le formulaire de création", "Décrire le problème et joindre une capture", "Envoyer et suivre le ticket"],
      etapes_en: ["Open the creation form", "Describe the problem and attach a screenshot", "Submit and follow the ticket"],
      mots: ["Ticket"]
    },
    {
      id: "traiter-ticket",
      arcade: "https://app.arcade.software/share/ecdCDZQl4ofNXPdpi5Mp",
      arcade_en: "https://app.arcade.software/share/4QxUctSbUOGDRtqwikAz",
      titre: "Prendre en charge et résoudre un ticket",
      titre_en: "Take charge of and solve a ticket",
      categorie: "assistance",
      duree: "3 min",
      image: "assets/img/support.webp",
      resume: "Côté technicien : s'attribuer une demande, échanger avec l'utilisateur et clôturer avec une solution.",
      resume_en: "On the technician side: assign a request to yourself, talk with the user and close it with a solution.",
      etapes: ["Retrouver les tickets qui vous sont attribués", "Ajouter un suivi et une tâche", "Apporter la solution"],
      etapes_en: ["Find the tickets assigned to you", "Add a follow-up and a task", "Provide the solution"],
      mots: ["Ticket", "Groupe"]
    },
    {
      id: "base-connaissances",
      arcade: "https://app.arcade.software/share/RCBZMrEG6mMO5I1HK0lW",
      arcade_en: "https://app.arcade.software/share/ok9GBQc4wKfbQ7n7W2b5",
      titre: "Partager une procédure dans la base de connaissances",
      titre_en: "Share a procedure in the knowledge base",
      categorie: "assistance",
      duree: "2 min",
      image: "assets/img/kb.webp",
      resume: "Rédigez un article une fois, et laissez les utilisateurs trouver la réponse sans ouvrir de ticket.",
      resume_en: "Write an article once, and let users find the answer without opening a ticket.",
      etapes: ["Créer un article", "Choisir qui peut le lire", "Le retrouver depuis un ticket"],
      etapes_en: ["Create an article", "Choose who can read it", "Find it from a ticket"],
      mots: ["Base de connaissances"]
    },
    {
      id: "formulaires",
      arcade: "https://app.arcade.software/share/mJ3kIHE9KLVweSMofFEl",
      arcade_en: "https://app.arcade.software/share/8Ex6GACEGwDO1BF0tjTe",
      titre: "Guider les demandes avec un formulaire",
      titre_en: "Guide requests with a form",
      categorie: "assistance",
      duree: "3 min",
      image: "assets/img/forms.webp",
      resume: "Posez les bonnes questions dès le départ : le formulaire crée le ticket complet à la place de l'utilisateur.",
      resume_en: "Ask the right questions from the start: the form creates the complete ticket on the user’s behalf.",
      etapes: ["Construire les questions", "Publier le formulaire", "Voir le ticket généré"],
      etapes_en: ["Build the questions", "Publish the form", "See the generated ticket"],
      mots: ["Formulaire", "Ticket"]
    },
    {
      id: "sla",
      arcade: "https://app.arcade.software/share/4lMIB1jaFCbmulTX0QF4",
      arcade_en: "https://app.arcade.software/share/C7cqImYyxmUHfhCNSMWo",
      titre: "Garantir les délais avec les SLA",
      titre_en: "Guarantee response times with SLAs",
      categorie: "assistance",
      duree: "2 min",
      image: "assets/img/sla.webp",
      resume: "Fixez un délai de prise en charge et de résolution, GLPI le surveille et alerte avant le dépassement.",
      resume_en: "Set a time to take charge of and resolve requests: GLPI monitors it and warns you before the deadline is missed.",
      etapes: ["Définir un SLA", "L'appliquer aux tickets", "Suivre les échéances"],
      etapes_en: ["Define an SLA", "Apply it to tickets", "Track the deadlines"],
      mots: ["SLA", "Ticket"]
    },
    {
      id: "inventaire-reseau",
      arcade: "https://app.arcade.software/share/dTRpHD3W5zET1I6cBuu9",
      arcade_en: "https://app.arcade.software/share/Zaj2zNXWd2U40ng4nwID",
      titre: "Inventorier les matériels réseau avec GLPI Inventory",
      titre_en: "Inventory network devices with GLPI Inventory",
      categorie: "parc",
      duree: "3 min",
      image: "assets/img/inventaire-reseau.webp",
      resume: "Le plugin GLPI Inventory repère les équipements présents sur le réseau, puis les interroge en SNMP pour remplir leur fiche automatiquement.",
      resume_en: "The GLPI Inventory plugin finds the devices on the network, then queries them over SNMP to fill in their record automatically.",
      etapes: ["Découvrir les équipements présents sur le réseau", "Lancer l'inventaire SNMP des matériels trouvés", "Consulter la fiche d'un commutateur et de ses ports"],
      etapes_en: ["Discover the devices on the network", "Run the SNMP inventory of the devices found", "View a switch and its ports"],
      mots: ["Plugin", "SNMP", "Actif"]
    },
    {
      id: "inventaire-automatique",
      arcade: "https://app.arcade.software/share/fFwpGkVio4s4nDvqvATT",
      arcade_en: "https://app.arcade.software/share/xg8sPp5DF09HprA0UafJ",
      titre: "Automatiser l'inventaire avec l'agent GLPI",
      titre_en: "Automate inventory with the GLPI Agent",
      categorie: "parc",
      duree: "3 min",
      image: "assets/img/agent-robot.webp",
      resume: "L'agent installé sur les postes remonte tout seul le matériel et les logiciels : fini les tableurs à jour à la main.",
      resume_en: "The agent installed on computers reports hardware and software on its own: no more spreadsheets updated by hand.",
      etapes: ["Ce que remonte l'agent", "Voir un poste inventorié", "Repérer les changements"],
      etapes_en: ["What the agent reports", "View an inventoried computer", "Spot the changes"],
      mots: ["Agent GLPI", "Actif"]
    },
    {
      id: "creer-utilisateur",
      arcade: "https://app.arcade.software/share/IAOrl9BokC0iSKanXfer",
      arcade_en: "https://app.arcade.software/share/KTSBDje2exCWX1tphEMl",
      titre: "Créer un utilisateur",
      titre_en: "Create a user",
      categorie: "administration",
      duree: "2 min",
      image: "assets/img/utilisateur.webp",
      resume: "Ajoutez une personne à GLPI et donnez-lui accès à ce dont elle a besoin, ni plus ni moins.",
      resume_en: "Add a person to GLPI and give them access to what they need, no more, no less.",
      etapes: ["Renseigner la fiche utilisateur", "Lui attribuer un profil", "Le rattacher à une entité"],
      etapes_en: ["Fill in the user record", "Assign them a profile", "Attach them to an entity"],
      mots: ["Profil", "Entité"]
    },
    {
      id: "affecter-profil-groupe",
      arcade: "https://app.arcade.software/share/Z44FPk9y8lMZ6tIbc7Pf",
      arcade_en: "https://app.arcade.software/share/oJvEAUX9gi3wHE1asNgl",
      titre: "Affecter un profil à un groupe",
      titre_en: "Assign a profile to a group",
      categorie: "administration",
      duree: "2 min",
      image: "assets/img/groupe.webp",
      resume: "Donnez les mêmes droits à toute une équipe en une seule fois, au lieu de les régler personne par personne.",
      resume_en: "Give a whole team the same rights at once, instead of setting them person by person.",
      etapes: ["Ouvrir la fiche du groupe", "Choisir le profil à appliquer", "Vérifier les droits obtenus"],
      etapes_en: ["Open the group record", "Choose the profile to apply", "Check the resulting rights"],
      mots: ["Groupe", "Profil"]
    },
    {
      id: "entites",
      arcade: "https://app.arcade.software/share/xfJPJo6FiPMFBgnInxej",
      arcade_en: "https://app.arcade.software/share/08OLXnWKegNr4vlX0FDC",
      titre: "Organiser GLPI en entités",
      titre_en: "Organize GLPI into entities",
      categorie: "administration",
      duree: "3 min",
      image: "assets/img/entites.webp",
      resume: "Séparez vos sites, filiales ou clients : chacun ne voit que ses tickets et son matériel, sans rien dupliquer.",
      resume_en: "Separate your sites, subsidiaries or customers: each one only sees its own tickets and equipment, with nothing duplicated.",
      etapes: ["Créer une entité pour un site", "Passer d'une entité à l'autre", "Donner à un technicien l'accès à son seul site", "Partager un élément avec tous les sites"],
      etapes_en: ["Create an entity for a site", "Switch from one entity to another", "Give a technician access to their site only", "Share an item with all sites"],
      mots: ["Entité", "Profil", "Récursivité"]
    },
    {
      id: "tableau-de-bord",
      arcade: "https://app.arcade.software/share/7mBeyFvMEfGgDKgQOv1Z",
      arcade_en: "https://app.arcade.software/share/mp53j7jg2Mi2dtPFILOh",
      titre: "Piloter l'activité avec les tableaux de bord",
      titre_en: "Monitor activity with dashboards",
      categorie: "premiers-pas",
      duree: "2 min",
      image: "assets/img/dashboard.webp",
      resume: "Visualisez d'un coup d'œil le volume de tickets, les délais et l'état du parc.",
      resume_en: "See ticket volume, response times and the state of your assets at a glance.",
      etapes: ["Lire les indicateurs clés", "Filtrer par période ou entité", "Ajouter un graphique"],
      etapes_en: ["Read the key indicators", "Filter by period or entity", "Add a chart"],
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
      arcade_en: "https://app.arcade.software/share/UgR0DnjZHmRdhTPzAIVt",
      titre: "Un agent pour vous épauler avec GLPI AI",
      titre_en: "Get help from an AI agent with GLPI AI",
      duree: "2 min",
      image: "assets/img/glpi-ai.webp",
      resume: "Le plugin GLPI AI ajoute un assistant d’intelligence artificielle qui aide le technicien à traiter les tickets plus vite.",
      resume_en: "The GLPI AI plugin adds an artificial intelligence assistant that helps technicians handle tickets faster.",
      etapes: ["Ouvrir un ticket", "Obtenir un résumé de la demande", "Utiliser la réponse proposée par l’assistant"],
      etapes_en: ["Open a ticket", "Get a summary of the request", "Use the reply suggested by the assistant"],
      mots: ["Plugin", "Ticket"]
    },
    {
      id: "plugin-glpi-carbon",
      arcade: "https://app.arcade.software/share/BLe1vcEqqUlwkvV8znum",
      arcade_en: "https://app.arcade.software/share/dJoPywJ401iT57NE1uWQ",
      titre: "Mesurer l’empreinte carbone du parc avec GLPI Carbon",
      titre_en: "Measure your assets’ carbon footprint with GLPI Carbon",
      duree: "2 min",
      image: "assets/img/carbon.webp",
      resume: "Le plugin GLPI Carbon estime la consommation d’électricité et les émissions de CO₂ de vos ordinateurs et équipements.",
      resume_en: "The GLPI Carbon plugin estimates the electricity consumption and CO₂ emissions of your computers and devices.",
      etapes: ["Choisir les matériels à suivre", "Consulter l’empreinte d’un poste", "Suivre l’évolution sur le tableau de bord"],
      etapes_en: ["Choose the assets to track", "View a computer’s footprint", "Follow the trend on the dashboard"],
      mots: ["Plugin", "Actif", "Tableau de bord"]
    },
    {
      id: "plugin-cancel-send",
      arcade: "https://app.arcade.software/share/c8FEl68J3J09ETRqRhwY",
      arcade_en: "https://app.arcade.software/share/MCDN1W8UYvB6di0EwLgn",
      titre: "Annuler un message parti à la mauvaise personne avec Cancel Send",
      titre_en: "Cancel a message sent to the wrong person with Cancel Send",
      duree: "1 min",
      image: "assets/img/cancel-send.webp",
      resume: "Le plugin cancel send laisse quelques secondes pour annuler une réponse envoyée par erreur sur un ticket.",
      resume_en: "The Cancel Send plugin gives you a few seconds to cancel a reply sent by mistake on a ticket.",
      etapes: ["Envoyer un message sur un ticket", "Repérer l’erreur de destinataire et annuler l’envoi", "Corriger le destinataire, puis envoyer à nouveau"],
      etapes_en: ["Send a message on a ticket", "Spot the wrong recipient and cancel sending", "Fix the recipient, then send again"],
      mots: ["Plugin", "Ticket"]
    }
  ],

  /* Parcours guidés : listes d'id de démos jouées dans l'ordre. */
  parcours: [
    {
      titre: "Je découvre GLPI",
      titre_en: "I’m discovering GLPI",
      pour: "Pour avoir une vue d'ensemble en 10 minutes.",
      pour_en: "For an overview in 10 minutes.",
      demos: ["decouvrir-interface", "creer-ticket", "inventaire-automatique", "tableau-de-bord"]
    },
    {
      titre: "J'organise le support",
      titre_en: "I run the service desk",
      pour: "Pour les responsables et techniciens du service d'assistance.",
      pour_en: "For service desk managers and technicians.",
      demos: ["creer-ticket", "traiter-ticket", "base-connaissances", "sla", "formulaires"]
    },
    {
      titre: "J'administre la plateforme",
      titre_en: "I administer the platform",
      pour: "Pour celles et ceux qui paramètrent GLPI.",
      pour_en: "For those who configure GLPI.",
      demos: ["creer-utilisateur", "affecter-profil-groupe", "entites", "inventaire-automatique", "inventaire-reseau"]
    }
  ],

  /* Petit lexique affiché en bas de page et dans le lecteur.
     « mot » (en français) sert de référence dans les « mots » des démos :
     ne le traduisez pas, traduisez mot_en. */
  lexique: [
    { mot: "Actif", def: "Tout élément du parc suivi dans GLPI : ordinateur, écran, équipement réseau, imprimante, logiciel…",
      mot_en: "Asset", def_en: "Any item tracked in GLPI: computer, monitor, network device, printer, software…" },
    { mot: "Agent GLPI", def: "Petit programme installé sur les postes, qui envoie automatiquement leur inventaire à GLPI.",
      mot_en: "GLPI Agent", def_en: "A small program installed on computers that automatically sends their inventory to GLPI." },
    { mot: "Base de connaissances", def: "Bibliothèque d'articles (procédures, FAQ) pour trouver une réponse sans ouvrir de ticket.",
      mot_en: "Knowledge base", def_en: "A library of articles (procedures, FAQs) to find an answer without opening a ticket." },
    { mot: "Entité", def: "Une partie de l'organisation (site, filiale, client) dont les données et les droits sont cloisonnés.",
      mot_en: "Entity", def_en: "A part of the organization (site, subsidiary, customer) whose data and rights are kept separate." },
    { mot: "Formulaire", def: "Page de demande guidée qui pose les bonnes questions et crée le ticket automatiquement.",
      mot_en: "Form", def_en: "A guided request page that asks the right questions and creates the ticket automatically." },
    { mot: "Groupe", def: "Un ensemble d'utilisateurs, souvent une équipe ou un service, à qui l'on confie des tickets ou des droits.",
      mot_en: "Group", def_en: "A set of users, often a team or department, who can be assigned tickets or rights." },
    { mot: "Plugin", def: "Une extension, à installer en plus de GLPI, qui lui ajoute des fonctions : GLPI Inventory pour l'inventaire réseau, GLPI Carbon pour l'empreinte carbone…",
      mot_en: "Plugin", def_en: "An extension, installed on top of GLPI, that adds features: GLPI Inventory for network inventory, GLPI Carbon for the carbon footprint…" },
    { mot: "Profil", def: "Le jeu de droits qui définit ce qu'un utilisateur peut voir et faire (Self-Service, Technicien, Super-Admin…).",
      mot_en: "Profile", def_en: "The set of rights that defines what a user can see and do (Self-Service, Technician, Super-Admin…)." },
    { mot: "Récursivité", def: "Une option qui rend un élément ou un droit valable aussi dans toutes les sous-entités, sans le recréer pour chacune.",
      mot_en: "Recursive", def_en: "An option that makes an item or a right also valid in all child entities, without recreating it for each one." },
    { mot: "SLA", def: "Engagement de délai (prise en charge, résolution) que GLPI applique et surveille sur les tickets.",
      mot_en: "SLA", def_en: "A time commitment (taking charge, resolution) that GLPI applies to tickets and monitors." },
    { mot: "SNMP", def: "Un protocole qui permet d'interroger à distance un équipement réseau (commutateur, imprimante…) pour connaître ses caractéristiques.",
      mot_en: "SNMP", def_en: "A protocol used to query a network device (switch, printer…) remotely to find out its characteristics." },
    { mot: "Tableau de bord", def: "Écran de synthèse composé d'indicateurs et de graphiques sur l'activité et le parc.",
      mot_en: "Dashboard", def_en: "A summary screen made of indicators and charts about activity and assets." },
    { mot: "Ticket", def: "Une demande ou un incident déclaré par un utilisateur, suivi jusqu'à sa résolution.",
      mot_en: "Ticket", def_en: "A request or incident reported by a user, tracked until it is solved." }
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
     Pour retirer une carte, videz son « lien ».
     lien_en / qr_en (facultatifs) : adresse et QR code utilisés quand le site
     est en anglais (sinon, ceux en français). */
  conquis: {
    essai: {
      lien: "https://myaccount.glpi-network.cloud/register.php",
      qr: "assets/qr/essai-cloud.svg"
    },
    tarifs: {
      lien: "https://www.glpi-project.org/fr/pricing/",
      qr: "assets/qr/tarifs.svg",
      lien_en: "https://glpi-project.org/pricing",
      qr_en: "assets/qr/tarifs-en.svg"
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
