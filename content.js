/* =====================================================================
   ALL THE TEXT OF THE SITE IS IN THIS FILE. It is the only one you need
   to edit to make the site yours.

   HOW IT WORKS
   - Text in two languages:      { en: "Hello", fr: "Bonjour" }
   - Same text in both:          "Cisco"
   - Add an item:                copy a { ... } block, paste it below, keep the comma
   - Remove an item:             delete its whole { ... } block
   - Hide a whole page:          delete its block in "discs"
   - Hide a link or button:      leave it empty, e.g.  linkedin: "",
   - Quotes inside a text:       write \"  instead of  "
   Disc colours are just below. The other colours are at the top of style.css.
   ===================================================================== */

const SITE = {

  /* ---------- 0. THE DISCS ----------
     One { ... } block per disc, in menu order. Move a block to reorder the
     menu, delete a block to remove that disc and its page.
     figures: the three highlights at the top of the page.
     light / dark: the colours of its page and of the glow in the menu.
     The picture printed on a disc is img/disc-<page>.webp.               */
  discs: [
    { page: "about",      light: "#8ab8ff", dark: "#1533d6", hint: { en: "Who I am, in one minute", fr: "Qui je suis, en une minute" },
      figures: [
        [{ en: "3rd year", fr: "3e année" }, { en: "of a BUT, cybersecurity track", fr: "de BUT, parcours Cybersécurité" }],
        ["3", { en: "languages: English, French, Arabic", fr: "langues : anglais, français, arabe" }],
        ["12", { en: "countries visited", fr: "pays visités" }]
      ] },
    { page: "experience", light: "#5cf0ea", dark: "#087a9c", hint: { en: "8 weeks inside an operator's core network", fr: "8 semaines au cœur du réseau d'un opérateur" },
      figures: [
        [{ en: "8 weeks", fr: "8 semaines" }, { en: "in Transatel's Core IP team", fr: "dans l'équipe Core IP de Transatel" }],
        ["2", { en: "Cisco routers set up for a new datacenter room", fr: "routeurs Cisco configurés pour une nouvelle salle datacenter" }],
        [{ en: "Multi-site", fr: "Multi-sites" }, { en: "hands-on work in datacenters", fr: "interventions en datacenter" }]
      ] },
    { page: "projects",   light: "#b3a6ff", dark: "#3d22c4", hint: { en: "Networks I have designed, built and audited", fr: "Les réseaux que j'ai conçus, montés et audités" },
      figures: [
        ["6", { en: "university projects since 2024", fr: "projets universitaires depuis 2024" }],
        [{ en: "8 days", fr: "8 jours" }, { en: "to build the headquarters network as a team", fr: "pour monter le réseau du siège en équipe" }],
        ["OT + IT", { en: "industrial and office networks", fr: "réseaux industriels et d'entreprise" }]
      ] },
    { page: "skills",     light: "#c9ff57", dark: "#2f8f1c", hint: { en: "What I can do, in plain words", fr: "Ce que je sais faire, en mots simples" },
      figures: [
        ["11", { en: "network technologies", fr: "technologies réseau" }],
        ["6", { en: "cybersecurity skills", fr: "compétences en cybersécurité" }],
        ["4", { en: "systems and hypervisors", fr: "systèmes et hyperviseurs" }]
      ] },
    { page: "background", light: "#e3efff", dark: "#5f83bd", hint: { en: "Degree, certificates, CTFs and interests", fr: "Diplôme, certificats, CTF et centres d'intérêt" },
      figures: [
        ["CCNA", "Switching, Routing and Wireless (SRWE)"],
        ["4", { en: "certificates", fr: "certificats" }],
        ["4", { en: "CTF competitions entered", fr: "participations à des CTF" }]
      ] },
    { page: "future",     light: "#ffa8ee", dark: "#7a2bd0", hint: { en: "Where I want to go next", fr: "Là où je veux aller ensuite" },
      figures: [
        [{ en: "4 months", fr: "4 mois" }, { en: "internship, my next step", fr: "de stage, ma prochaine étape" }],
        [{ en: "Master's", fr: "Master" }, { en: "degree after the BUT", fr: "après le BUT" }],
        [{ en: "Engineer", fr: "Ingénieur" }, { en: "in networks and security", fr: "en réseaux et sécurité" }]
      ] },
    { page: "contact",    light: "#74e0ff", dark: "#0a62d8", hint: { en: "Let's talk about your internship", fr: "Parlons de votre stage" },
      figures: [
        [{ en: "4 months", fr: "4 mois" }, { en: "internship wanted", fr: "de stage recherché" }],
        ["EN / FR", { en: "I work in both languages", fr: "je travaille dans les deux langues" }],
        ["Mobile", { en: "Île-de-France, Vannes, Belfort and large cities", fr: "Île-de-France, Vannes, Belfort et grandes villes" }]
      ] }
  ],

  cursor: 2,    // hand cursor: 2 = normal size, 3 = large, 0 = the computer's own cursor

  /* ---------- 1. WHO YOU ARE ---------- */
  name: "Yousef Hamdi",
  initials: "YH",
  role:   { en: "Networking and cybersecurity student", fr: "Étudiant en réseaux et cybersécurité" },
  status: { en: "Looking for a 4-month internship",     fr: "À la recherche d'un stage de 4 mois" },
  intro:  {
    en: "Third-year BUT Networks & Telecommunications student. I have already spent 8 weeks with a telecom operator's core network team, and I work in English and French.",
    fr: "Étudiant en 3e année de BUT Réseaux & Télécommunications. J'ai déjà passé 8 semaines dans l'équipe cœur de réseau d'un opérateur télécom, et je travaille en français comme en anglais."
  },

  /* ---------- 2. CONTACT (leave "" to hide) ---------- */
  email:    "yousefhamdi1804@gmail.com",
  phone:    "",
  linkedin: "",          // full address, e.g. "https://www.linkedin.com/in/..."
  github:   "",          // full address, e.g. "https://github.com/..."
  cv:       { en: "", fr: "" },   // put the PDF next to index.html, then write its name, e.g. "cv-fr.pdf"

  /* ---------- 3. ABOUT ---------- */
  about: {
    text: [
      {
        en: "I am in the third and final year of a BUT in Networks & Telecommunications, cybersecurity track, at IUT Nord Franche-Comté in Montbéliard.",
        fr: "Je suis en troisième et dernière année de BUT Réseaux & Télécommunications, parcours Cybersécurité, à l'IUT Nord Franche-Comté de Montbéliard."
      },
      {
        en: "I learn best with my hands on the equipment: cabling a rack, rebuilding a datacenter fabric in EVE-NG, or capturing packets until a problem makes sense. My university projects and my internship at Transatel gave me practice in both network and system administration.",
        fr: "J'apprends surtout les mains sur le matériel : câbler une baie, reproduire une architecture datacenter sous EVE-NG, ou capturer des paquets jusqu'à comprendre un problème. Mes projets universitaires et mon stage chez Transatel m'ont fait pratiquer l'administration réseau et système."
      },
      {
        en: "I went to school abroad in the English-speaking system until 2021, so international teams and English documentation feel natural to me.",
        fr: "J'ai été scolarisé à l'étranger dans le système anglophone jusqu'en 2021 : les équipes internationales et la documentation en anglais me sont naturelles."
      }
    ],
    /* soft skills: icon (team, adapt, idea, flag or any icon of the skills list), title,
       text: what it means in the way you work, example: a short proof ("" to hide it) */
    softSkills: [
      { icon: "team",  title: { en: "Teamwork", fr: "Travail d'équipe" },
        text: { en: "I work well with others. For me, that means sharing the work clearly, listening to everyone's ideas and helping when someone is stuck, so we all move forward together.",
                fr: "Je travaille bien avec les autres. Pour moi, cela veut dire répartir clairement les tâches, écouter les idées de chacun et aider quand quelqu'un est bloqué, pour avancer tous ensemble." },
        example: { en: "a full headquarters network built as a team in 8 days.", fr: "un réseau de siège complet monté en équipe en 8 jours." } },
      { icon: "adapt", title: { en: "Adaptability", fr: "Adaptabilité" },
        text: { en: "I settle quickly into new situations. A new country, team or tool doesn't throw me: I observe, ask questions and adjust the way I work.",
                fr: "Je trouve vite ma place dans une situation nouvelle. Un nouveau pays, une nouvelle équipe ou un nouvel outil ne me déstabilise pas : j'observe, je pose des questions et j'adapte ma façon de travailler." },
        example: { en: "from English-speaking schools abroad to a degree in France.", fr: "d'une scolarité anglophone à l'étranger à un BUT en France." } },
      { icon: "idea",  title: { en: "Creativity", fr: "Créativité" },
        text: { en: "I love learning new things, and not only in IT. Right now I'm learning to make music, and photography is my main hobby. Both teach me to experiment, pay attention to detail and look at a problem from another angle.",
                fr: "J'aime apprendre de nouvelles choses, et pas seulement en informatique. En ce moment, j'apprends à composer de la musique, et la photo est mon principal loisir. Les deux m'apprennent à expérimenter, à soigner les détails et à voir un problème sous un autre angle." },
        example: { en: "this portfolio, imagined as a games console.", fr: "ce portfolio, imaginé comme une console de jeux." } },
      { icon: "flag",  title: { en: "Initiative", fr: "Initiative" },
        text: { en: "I don't wait to be told everything. I like to prepare ahead, try things on my own and arrive with a first solution, then improve it with the team.",
                fr: "Je n'attends pas qu'on me dise tout. J'aime préparer en amont, essayer par moi-même et arriver avec une première solution, puis l'améliorer avec l'équipe." },
        example: { en: "a network simulated at home before the project even started.", fr: "un réseau simulé chez moi avant même le début du projet." } }
    ],
    facts: [
      { label: { en: "Looking for", fr: "Recherche" },  value: { en: "4-month internship", fr: "Stage de 4 mois" } },
      { label: { en: "Field", fr: "Domaine" },          value: { en: "Networks, systems, security", fr: "Réseaux, systèmes, sécurité" } },
      { label: { en: "Based in", fr: "Basé à" },        value: "Belfort, France" },
      { label: { en: "Open to", fr: "Mobilité" },       value: { en: "Île-de-France, Vannes, Belfort-Montbéliard and any large city with public transport", fr: "Île-de-France, Vannes, Belfort-Montbéliard et toute grande ville desservie par les transports" } },
      { label: { en: "Languages", fr: "Langues" },      value: { en: "English (native), French (bilingual), Arabic (fluent)", fr: "Anglais (langue maternelle), français (bilingue), arabe (courant)" } }
    ]
  },

  /* ---------- 4. EXPERIENCE ---------- */
  experience: [
    {
      title:   { en: "Network engineer intern, Core IP team", fr: "Stagiaire ingénieur réseau, équipe Core IP" },
      company: "Transatel",
      place:   "Paris",
      dates:   { en: "4 May to 26 June 2026", fr: "Du 4 mai au 26 juin 2026" },
      diagram: "fabric",       // a drawing from diagrams.js, or "" for none
      diagramText: {
        en: "Simplified view of this kind of datacenter network. Every leaf switch reaches every spine, so one failure never cuts the traffic. MLAG pairs the switches that serve the same servers.",
        fr: "Vue simplifiée de ce type de réseau datacenter. Chaque commutateur leaf est relié à chaque spine : une panne ne coupe jamais le trafic. Le MLAG associe les commutateurs qui desservent les mêmes serveurs."
      },
      points: [
        { title: { en: "Datacenter modelling", fr: "Modélisation datacenter" },
          text:  { en: "Reproduced the operator's datacenter architecture (VXLAN, EVPN, MLAG) in the EVE-NG simulator, on Arista EOS.",
                   fr: "Reproduction de l'architecture datacenter de l'opérateur (VXLAN, EVPN, MLAG) dans le simulateur EVE-NG, sous Arista EOS." } },
        { title: { en: "Backup access", fr: "Accès de secours" },
          text:  { en: "Designed the out-of-band network of a new datacenter room and configured its 2 Cisco routers.",
                   fr: "Conception du réseau out-of-band d'une nouvelle salle datacenter et configuration de ses 2 routeurs Cisco." } },
        { title: { en: "Equipment setup", fr: "Mise en service" },
          text:  { en: "Configured Cisco routers (OOB, SAML, SSL VPN), Arista switches and IPMI switches (firmware, config injection, 2×4 stack).",
                   fr: "Configuration de routeurs Cisco (OOB, SAML, VPN SSL), de commutateurs Arista et de commutateurs IPMI (firmware, injection de configuration, stack 2×4)." } },
        { title: { en: "On-site work", fr: "Interventions sur site" },
          text:  { en: "Cabled, labelled and moved Arista equipment across several sites during a room migration.",
                   fr: "Câblage, étiquetage et transfert d'équipements Arista sur plusieurs sites lors d'une migration de salle." } }
      ],
      tags: ["VXLAN", "EVPN", "MLAG", "Arista EOS", "Cisco", "EVE-NG"]
    }
  ],

  /* ---------- 5. PROJECTS ----------
     diagram: a drawing from diagrams.js, or "" to show a disc instead
     link:    optional web address                                     */
  projects: [
    {
      date: "2026", link: "",
      diagram: "headquarters",
      title: { en: "Headquarters and remote site network", fr: "Réseau siège et site distant" },
      text:  { en: "WorldSkills-style infrastructure built by a team in 8 days on real Cisco routers and switches, with virtual machines on Proxmox and ESXi and an OPNsense firewall. I simulated switching and routing beforehand.",
               fr: "Infrastructure de type WorldSkills montée en équipe en 8 jours sur de vrais routeurs et commutateurs Cisco, avec des machines virtuelles sous Proxmox et ESXi et un pare-feu OPNsense. J'ai simulé la commutation et le routage en amont." },
      tags: ["Cisco", "OPNsense", "ESXi", "GNS3"]
    },
    {
      date: "2026", link: "",
      diagram: "industrial",
      title: { en: "Security audit of an industrial cold chain", fr: "Audit de sécurité d'une chaîne du froid" },
      text:  { en: "Team of 3. Black-box audit of a simulated industrial platform (SCADA, OpenPLC), then a target architecture split into security zones behind a firewall, with a SIEM.",
               fr: "Équipe de 3. Audit en boîte noire d'une plateforme industrielle simulée (SCADA, OpenPLC), puis architecture cible découpée en zones de sécurité derrière un pare-feu, avec un SIEM." },
      tags: ["OT", "Wazuh", "OPNsense", "IDS/IPS"]
    },
    {
      date: "2026", link: "",
      diagram: "hospital",
      title: { en: "Secure hospital network", fr: "Réseau hospitalier sécurisé" },
      text:  { en: "A clinic's network with separate VLANs for management, administration, medical staff, Wi-Fi and servers, a redundant gateway and Debian servers on Proxmox.",
               fr: "Réseau d'une clinique avec des VLAN séparés pour la direction, l'administration, le médical, le Wi-Fi et les serveurs, une passerelle redondante et des serveurs Debian sous Proxmox." },
      tags: ["VLAN", "VRRP", "OSPF", "Proxmox"]
    },
    {
      date: "2026", link: "",
      diagram: "multisite",
      title: { en: "Multi-site network and private cloud", fr: "Réseau multisite et cloud privé" },
      text:  { en: "Remote sites linked through an MPLS L3 VPN core with fault tolerance. A private cloud hosts Active Directory, DNS, DHCP, Asterisk telephony, mail and Nextcloud. Wi-Fi is protected by a captive portal and RADIUS.",
               fr: "Sites distants reliés par un cœur VPN MPLS L3 tolérant aux pannes. Un cloud privé héberge Active Directory, DNS, DHCP, téléphonie Asterisk, messagerie et Nextcloud. Le Wi-Fi est protégé par un portail captif et RADIUS." },
      tags: ["MPLS L3", "MP-BGP", "VMware", "pfSense", "Kanban"]
    },
    {
      date: "2025", link: "",
      diagram: "virtual",
      title: { en: "System administration and virtualisation", fr: "Administration système et virtualisation" },
      text:  { en: "Virtual environments that keep services isolated, Bash scripts that automate administration tasks, and managed user rights and system access.",
               fr: "Environnements virtualisés pour isoler les services, scripts Bash pour automatiser l'administration, gestion des droits utilisateurs et sécurisation des accès." },
      tags: ["Linux", "Bash", { en: "Virtualisation", fr: "Virtualisation" }]
    },
    {
      date: "2024", link: "",
      diagram: "office",
      title: { en: "Company network from scratch", fr: "Installation d'un réseau d'entreprise" },
      text:  { en: "Addressing plan and full deployment of switches, routers and Wi-Fi access points, plus web, DNS and mail servers. Delivered with technical documentation and an acceptance file.",
               fr: "Plan d'adressage et déploiement complet de commutateurs, routeurs et bornes Wi-Fi, avec serveurs web, DNS et mail. Livré avec la documentation technique et le dossier de recette." },
      tags: ["Switching", "Wi-Fi", "DNS", { en: "Documentation", fr: "Documentation" }]
    }
  ],

  /* ---------- 6. SKILLS ----------
     name: the skill      text: what it is, in plain words
     icon:  network, shield, server, tools, code, degree, medal, flag, star, briefcase or mail
     where: where you used it (leave "" if you prefer not to say)      */
  skills: [
    {
      icon:  "network",
      title: { en: "Networks", fr: "Réseaux" },
      text:  { en: "How traffic finds its way, stays separated and keeps flowing when a device fails. This is the core of my training and of my internship.", fr: "Comment le trafic trouve son chemin, reste cloisonné et continue de passer quand un équipement tombe. C'est le cœur de ma formation et de mon stage." },
      items: [
        { name: "BGP",
          text: { en: "The protocol that exchanges routes between large networks, and across the Internet.", fr: "Le protocole qui échange les routes entre grands réseaux, et sur tout Internet." },
          where: { en: "Transatel internship, multi-site project", fr: "stage Transatel, projet multisite" } },
        { name: "OSPF",
          text: { en: "Lets routers inside one organisation work out the best path by themselves.", fr: "Permet aux routeurs d'une même organisation de calculer seuls le meilleur chemin." },
          where: { en: "multi-site project, hospital project", fr: "projet multisite, projet hospitalier" } },
        { name: "VXLAN",
          text: { en: "Stretches a local network across a whole datacenter, over IP.", fr: "Étend un réseau local à tout un datacenter, par-dessus IP." },
          where: { en: "Transatel internship", fr: "stage Transatel" } },
        { name: "EVPN",
          text: { en: "Tells each switch where every machine is in a VXLAN network.", fr: "Indique à chaque commutateur où se trouve chaque machine dans un réseau VXLAN." },
          where: { en: "Transatel internship", fr: "stage Transatel" } },
        { name: "MLAG",
          text: { en: "Two switches act as one, so a server stays connected if one fails.", fr: "Deux commutateurs n'en font qu'un : le serveur reste connecté si l'un tombe." },
          where: { en: "Transatel internship", fr: "stage Transatel" } },
        { name: "MPLS L3",
          text: { en: "Links a company's sites privately through an operator's network.", fr: "Relie les sites d'une entreprise de façon privée via le réseau d'un opérateur." },
          where: { en: "multi-site project", fr: "projet multisite" } },
        { name: "VRF",
          text: { en: "Keeps several separate routing tables on one router.", fr: "Garde plusieurs tables de routage séparées sur un même routeur." },
          where: "" },
        { name: "VPN IPsec / GRE",
          text: { en: "Encrypted tunnels that connect distant sites over the Internet.", fr: "Des tunnels chiffrés qui relient des sites distants via Internet." },
          where: { en: "Transatel internship", fr: "stage Transatel" } },
        { name: "VLAN",
          text: { en: "Splits one physical network into separate groups.", fr: "Découpe un réseau physique en groupes séparés." },
          where: { en: "multi-site project, hospital project", fr: "projet multisite, projet hospitalier" } },
        { name: "STP",
          text: { en: "Prevents loops when switches are linked twice for safety.", fr: "Évite les boucles quand les commutateurs sont reliés en double par sécurité." },
          where: { en: "multi-site project, hospital project", fr: "projet multisite, projet hospitalier" } },
        { name: "VRRP",
          text: { en: "A backup router takes over at once if the main one fails.", fr: "Un routeur de secours prend le relais si le principal tombe." },
          where: { en: "multi-site project, hospital project", fr: "projet multisite, projet hospitalier" } }
      ]
    },
    {
      icon:  "shield",
      title: { en: "Cybersecurity", fr: "Cybersécurité" },
      text:  { en: "Controlling who gets in, watching what goes through, and testing defences the way an attacker would.", fr: "Contrôler qui entre, surveiller ce qui passe, et tester les défenses comme le ferait un attaquant." },
      items: [
        { name: "Fortinet FortiGate",
          text: { en: "Firewalls that filter traffic and carry VPNs.", fr: "Des pare-feu qui filtrent le trafic et portent les VPN." },
          where: { en: "Transatel internship", fr: "stage Transatel" } },
        { name: "Stormshield",
          text: { en: "French firewalls, common in public bodies.", fr: "Des pare-feu français, répandus dans le secteur public." },
          where: "" },
        { name: "RADIUS",
          text: { en: "Checks each user's identity before giving network access.", fr: "Vérifie l'identité de chaque utilisateur avant d'ouvrir l'accès au réseau." },
          where: { en: "multi-site project", fr: "projet multisite" } },
        { name: { en: "Pentesting (CTF)", fr: "Pentest (CTF)" },
          text: { en: "Finding and using weaknesses, in legal competitions.", fr: "Trouver et exploiter des failles, dans des compétitions légales." },
          where: { en: "SecuRT, RhineTech and Mars@Hack CTFs", fr: "CTF SecuRT, RhineTech et Mars@Hack" } },
        { name: { en: "PCAP analysis", fr: "Analyse PCAP" },
          text: { en: "Reading captured traffic to understand a fault or an attack.", fr: "Lire du trafic capturé pour comprendre une panne ou une attaque." },
          where: "" },
        { name: { en: "Out-of-band management", fr: "Gestion out-of-band" },
          text: { en: "A separate access path to equipment when the main network is down.", fr: "Un accès séparé aux équipements quand le réseau principal est coupé." },
          where: { en: "Transatel internship", fr: "stage Transatel" } }
      ]
    },
    {
      icon:  "server",
      title: { en: "Systems", fr: "Systèmes" },
      text:  { en: "The servers and virtual machines that run on top of the network.", fr: "Les serveurs et machines virtuelles qui tournent sur le réseau." },
      items: [
        { name: "Linux",
          text: { en: "Installing, securing and scripting servers.", fr: "Installation, sécurisation et automatisation de serveurs." },
          where: { en: "system administration project, hospital project", fr: "projet d'administration système, projet hospitalier" } },
        { name: "Windows Server",
          text: { en: "Accounts, DNS and DHCP through Active Directory.", fr: "Comptes, DNS et DHCP avec Active Directory." },
          where: { en: "multi-site project", fr: "projet multisite" } },
        { name: "VMware",
          text: { en: "Runs many virtual servers on one machine (ESXi).", fr: "Fait tourner de nombreux serveurs virtuels sur une machine (ESXi)." },
          where: { en: "multi-site project, headquarters project", fr: "projet multisite, projet siège et site distant" } },
        { name: "Proxmox",
          text: { en: "An open-source alternative to VMware.", fr: "Une alternative open source à VMware." },
          where: { en: "hospital project, headquarters project", fr: "projet hospitalier, projet siège et site distant" } }
      ]
    },
    {
      icon:  "tools",
      title: { en: "Tools", fr: "Outils" },
      text:  { en: "What I use to build, test and fix a network before touching the real one.", fr: "Ce que j'utilise pour monter, tester et dépanner un réseau avant de toucher au vrai." },
      items: [
        { name: "EVE-NG",
          text: { en: "Simulates full datacenters with real vendor software.", fr: "Simule des datacenters complets avec les vrais logiciels des constructeurs." },
          where: { en: "Transatel internship", fr: "stage Transatel" } },
        { name: "GNS3",
          text: { en: "Simulates routers to test a design before installing it.", fr: "Simule des routeurs pour tester une architecture avant l'installation." },
          where: { en: "headquarters project", fr: "projet siège et site distant" } },
        { name: "Packet Tracer",
          text: { en: "Cisco's simulator, quick for checking a switching plan.", fr: "Le simulateur de Cisco, rapide pour valider un plan de commutation." },
          where: { en: "headquarters project", fr: "projet siège et site distant" } },
        { name: "Wireshark",
          text: { en: "Shows what really travels on the cable.", fr: "Montre ce qui circule vraiment sur le câble." },
          where: "" },
        { name: "Nmap",
          text: { en: "Lists the machines and open services on a network.", fr: "Recense les machines et services ouverts d'un réseau." },
          where: "" },
        { name: "Git",
          text: { en: "Keeps the history of every change to code and configurations.", fr: "Garde l'historique de chaque modification du code et des configurations." },
          where: "" },
        { name: "SSH",
          text: { en: "Secure remote control of servers and network equipment.", fr: "Contrôle à distance sécurisé des serveurs et équipements réseau." },
          where: "" }
      ]
    },
    {
      icon:  "code",
      title: { en: "Programming", fr: "Programmation" },
      text:  { en: "Enough code to automate repetitive work and build small tools.", fr: "Assez de code pour automatiser les tâches répétitives et créer de petits outils." },
      items: [
        { name: "Python",
          text: { en: "Scripts and automation.", fr: "Scripts et automatisation." },
          where: "" },
        { name: "C++",
          text: { en: "Compiled programs, close to the machine.", fr: "Programmes compilés, proches de la machine." },
          where: "" },
        { name: "SQL",
          text: { en: "Querying and organising databases.", fr: "Interroger et organiser des bases de données." },
          where: "" }
      ]
    }
  ],

  /* ---------- 7. EDUCATION, CERTIFICATES, CHALLENGES, INTERESTS ---------- */
  education: [
    { title: { en: "BUT Networks & Telecommunications, cybersecurity track", fr: "BUT Réseaux & Télécommunications, parcours Cybersécurité" },
      detail: { en: "IUT Nord Franche-Comté, 2023 to present", fr: "IUT Nord Franche-Comté, depuis 2023" } },
    { title: { en: "General baccalauréat, maths and computer science", fr: "Baccalauréat général, maths et NSI" }, detail: "2023" },
    { title: { en: "Schooling abroad, English-speaking system", fr: "Scolarité à l'étranger, système anglophone" },
      detail: { en: "2005 to 2021", fr: "De 2005 à 2021" } }
  ],
  certificates: [
    { title: "CCNA: Switching, Routing, and Wireless Essentials", detail: "Cisco" },
    { title: "Networking Essentials", detail: "Cisco" },
    { title: "Introduction to Cybersecurity", detail: "Cisco" },
    { title: "MOOC SecNum", detail: { en: "Online cybersecurity course", fr: "Formation en ligne à la cybersécurité" } }
  ],
  challenges: [
    { title: "Mars@Hack 2026", detail: { en: "Remote, team of 4", fr: "En distanciel, équipe de 4" } },
    { title: "SecuRT CTF 2025 & 2026", detail: { en: "Montbéliard, solo", fr: "Montbéliard, en solo" } },
    { title: "RhineTech CTF 2025", detail: { en: "Mulhouse, team of 3", fr: "Mulhouse, équipe de 3" } },
    { title: "WorldSkills 2025", detail: { en: "Dijon, ambassador presenting the degree and networking careers to high-school students", fr: "Dijon, ambassadeur du BUT R&T auprès de lycéens" } }
  ],
  interests: [
    { title: { en: "Photography", fr: "Photographie" }, detail: { en: "My main hobby", fr: "Mon principal loisir" }, gallery: true },
    { title: { en: "Music", fr: "Musique" }, detail: { en: "Learning music production", fr: "J'apprends la production musicale" } },
    { title: { en: "Motorsport and football", fr: "Sport auto et football" }, detail: "F1, WEC" },
    { title: { en: "Travel", fr: "Voyages" }, detail: { en: "12 countries visited", fr: "12 pays visités" } },
    { title: { en: "Network simulation", fr: "Simulation réseau" }, detail: "Packet Tracer, GNS3" }
  ],

  /* ---------- PHOTO GALLERY ----------
     Opened by the interest that has  gallery: true.  Empty the list to hide the gallery.
     file: the same name in photos/small (about 560 px high) and photos/large (about 1800 px wide)
     size: width and height of the large one.  alt: a short description for blind visitors       */
  photos: [
    { file: "01.webp", size: [1800, 1013], alt: { en: "Race car at night with glowing rear lights", fr: "Voiture de course de nuit, feux arrière allumés" } },
    { file: "02.webp", size: [1800, 1200], alt: { en: "Mountains at sunset under a blue sky", fr: "Montagnes au coucher du soleil sous un ciel bleu" } },
    { file: "03.webp", size: [841, 1500], alt: { en: "The pyramids seen through a modern building", fr: "Les pyramides vues depuis un bâtiment moderne" } },
    { file: "04.webp", size: [1000, 1500], alt: { en: "Golden wheel of a yellow classic car", fr: "Jante dorée d'une voiture ancienne jaune" } },
    { file: "05.webp", size: [1800, 1013], alt: { en: "Race car leaving a dark garage", fr: "Voiture de course sortant d'un garage sombre" } },
    { file: "06.webp", size: [841, 1500], alt: { en: "Narrow street lit by restaurants at dusk", fr: "Ruelle éclairée par les restaurants au crépuscule" } },
    { file: "07.webp", size: [1800, 1013], alt: { en: "Turquoise prototype race car at full speed", fr: "Prototype turquoise à pleine vitesse" } },
    { file: "08.webp", size: [841, 1500], alt: { en: "Golden Egyptian sarcophagus on black", fr: "Sarcophage égyptien doré sur fond noir" } },
    { file: "09.webp", size: [1800, 1013], alt: { en: "Orange and white race car crossing the line", fr: "Voiture de course orange et blanche sur la ligne" } },
    { file: "10.webp", size: [844, 1500], alt: { en: "Skier facing a sunny mountain range", fr: "Skieur face aux montagnes ensoleillées" } },
    { file: "11.webp", size: [1800, 1200], alt: { en: "Two parachutists carrying a large flag", fr: "Deux parachutistes portant un grand drapeau" } },
    { file: "12.webp", size: [844, 1500], alt: { en: "Wooden boat in front of the Dubai skyline", fr: "Bateau en bois devant les tours de Dubaï" } },
    { file: "13.webp", size: [1800, 1200], alt: { en: "Green race car sweeping past", fr: "Voiture de course verte en plein passage" } },
    { file: "14.webp", size: [752, 1360], alt: { en: "Black and white silhouette of a skier", fr: "Silhouette d'un skieur en noir et blanc" } },
    { file: "15.webp", size: [1000, 1500], alt: { en: "Front wheel and bodywork of a black car", fr: "Roue avant et carrosserie d'une voiture noire" } },
    { file: "16.webp", size: [1800, 1013], alt: { en: "Silver race car and its crew on the grid", fr: "Voiture de course argentée et son équipe sur la grille" } }
  ],

  /* ---------- 8. MY FUTURE ---------- */
  future: {
    text: {
      en: "I want to become a network engineer who can both build a large network and defend it. My internship showed me how an operator's core network runs. Cybersecurity is the other half of what I want to master.",
      fr: "Je veux devenir ingénieur réseau, capable de construire un grand réseau et aussi de le défendre. Mon stage m'a montré comment vit le cœur de réseau d'un opérateur. La cybersécurité est l'autre moitié de ce que je veux maîtriser."
    },
    steps: [   // works best with 3 or 4 steps
      { icon: "degree", when: { en: "Now", fr: "Aujourd'hui" },  title: { en: "Finish my BUT", fr: "Terminer mon BUT" },
        text: { en: "Third year, cybersecurity track.", fr: "Troisième année, parcours Cybersécurité." } },
      { icon: "briefcase", when: { en: "Next", fr: "Ensuite" },     title: { en: "A 4-month internship", fr: "Un stage de 4 mois" },
        text: { en: "Join a network or security team and take on real responsibilities.", fr: "Rejoindre une équipe réseau ou sécurité et prendre de vraies responsabilités." } },
      { icon: "medal", when: { en: "Then", fr: "Puis" },        title: { en: "A master's degree", fr: "Un master" },
        text: { en: "Go deeper into network architecture and security.", fr: "Approfondir l'architecture réseau et la sécurité." } },
      { icon: "network", when: { en: "Later", fr: "Plus tard" },  title: { en: "Network engineer", fr: "Ingénieur réseau" },
        text: { en: "Design, run and secure large-scale networks, in an international team.", fr: "Concevoir, exploiter et sécuriser de grands réseaux, dans une équipe internationale." } }
    ]
  },

  /* ---------- 9. TITLES AND BUTTONS ---------- */
  labels: {
    about:        { en: "About", fr: "À propos" },
    experience:   { en: "Experience", fr: "Expérience" },
    projects:     { en: "Projects", fr: "Projets" },
    skills:       { en: "Skills", fr: "Compétences" },
    background:   { en: "Education and more", fr: "Formation et plus" },
    education:    { en: "Education", fr: "Formation" },
    certificates: { en: "Certificates", fr: "Certificats" },
    challenges:   { en: "Challenges and events", fr: "Challenges et engagements" },
    interests:    { en: "Interests", fr: "Centres d'intérêt" },
    future:       { en: "My future", fr: "Mon avenir" },
    contact:      { en: "Contact", fr: "Contact" },
    contactText:  { en: "Do you have a 4-month internship in networks, systems or security? I would be glad to hear about it.",
                    fr: "Vous proposez un stage de 4 mois en réseaux, systèmes ou sécurité ? Je serais ravi d'en parler avec vous." },
    downloadCv:   { en: "My CV (PDF)", fr: "Mon CV (PDF)" },
    copy:         { en: "Copy email", fr: "Copier l'e-mail" },
    copied:       { en: "Copied", fr: "Copié" },
    softSkills:   { en: "Soft skills", fr: "Savoir-être" },
    example:      { en: "Example:", fr: "Exemple :" },
    photos:       { en: "My photos", fr: "Mes photos" },
    photosHint:   { en: "Motorsport, travel and a lot of light", fr: "Sport auto, voyages et beaucoup de lumière" },
    seePhotos:    { en: "See my photos", fr: "Voir mes photos" },
    previousPhoto:{ en: "Previous photo", fr: "Photo précédente" },
    nextPhoto:    { en: "Next photo", fr: "Photo suivante" },
    close:        { en: "Close", fr: "Fermer" },
    usedIn:       { en: "Used in:", fr: "Mis en pratique :" },
    toolsUsed:    { en: "Tools", fr: "Outils" },
    nextPage:     { en: "Next:", fr: "Suite :" },
    step:         { en: "Disc", fr: "Disque" },
    visit:        { en: "View project", fr: "Voir le projet" },
    load:         { en: "Load disc", fr: "Lancer le disque" },
    reading:      { en: "Reading disc", fr: "Lecture du disque" },
    eject:        { en: "Eject", fr: "Éjecter" },
    all:          { en: "Read on one page", fr: "Tout lire sur une page" },
    controls:     { en: "Drag, scroll or use the arrow keys to spin", fr: "Glissez, défilez ou utilisez les flèches pour tourner" },
    previous:     { en: "Previous disc", fr: "Disque précédent" },
    next:         { en: "Next disc", fr: "Disque suivant" },
    profile:      { en: "Profile", fr: "Profil" },
    playlist:     { en: "Contents", fr: "Sommaire" },
    preview:      { en: "On this disc", fr: "Sur ce disque" },
    sound:        { en: "Sound", fr: "Son" },
    menu:         { en: "Disc menu", fr: "Menu des disques" }
  }
};
