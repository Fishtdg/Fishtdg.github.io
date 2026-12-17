/* The drawings shown on project cases and on the Experience page.
   In content.js, a project picks one with   diagram: "name".
   To make your own, copy a block and change the positions and names.

   size:  width and height of the drawing
   zones: [x, y, width, height, "name", name height]  coloured areas (the last number is optional)
   nodes: key: [x, y, "picture", "name"]             picture: router, switch, wall, cloud, server, pc, wifi, gear, eye, site
   links: ["key key", ...]                           lines between nodes
   Names can be "text" or { en: "...", fr: "..." }                          */
const DIAGRAMS = {
  headquarters: {
    size: [400, 210],
    zones: [[10, 12, 218, 186, { en: "Headquarters", fr: "Siège" }], [312, 12, 80, 186, { en: "Remote", fr: "Distant" }]],
    nodes: {
      servers: [44, 72, "server", { en: "Servers", fr: "Serveurs" }], users: [44, 146, "pc", { en: "Users", fr: "Postes" }],
      core: [112, 109, "switch", { en: "Switches", fr: "Switchs" }], wall: [191, 109, "wall", "OPNsense"],
      net: [270, 109, "cloud", "Internet"], remote: [352, 109, "site", "Site"]
    },
    links: ["servers core", "users core", "core wall", "wall net", "net remote"]
  },
  industrial: {
    size: [400, 210],
    nodes: {
      scada: [60, 52, "pc", "SCADA"], plc: [60, 146, "gear", { en: "Controller", fr: "Automate" }],
      wall: [200, 99, "wall", { en: "Firewall", fr: "Pare-feu" }],
      cold: [340, 146, "server", { en: "Cold room", fr: "Chambre froide" }], siem: [340, 52, "eye", { en: "Wazuh (SIEM)", fr: "Wazuh (SIEM)" }]
    },
    links: ["scada wall", "plc wall", "cold wall", "siem wall"]
  },
  hospital: {
    size: [400, 210],
    nodes: {
      r1: [150, 38, "router", "VRRP"], r2: [250, 38, "router", "VRRP"], core: [200, 98, "switch", ""],
      a: [42, 160, "pc", { en: "Managers", fr: "Direction" }], b: [121, 160, "pc", "Admin"], c: [200, 160, "pc", { en: "Medical", fr: "Médical" }],
      d: [279, 160, "wifi", "Wi-Fi"], e: [358, 160, "server", { en: "Servers", fr: "Serveurs" }]
    },
    links: ["r1 core", "r2 core", "core a", "core b", "core c", "core d", "core e"]
  },
  multisite: {
    size: [400, 210],
    nodes: {
      a: [56, 52, "site", "Site A"], b: [56, 146, "site", "Site B"], core: [186, 99, "cloud", "MPLS L3"],
      dc: [320, 99, "server", { en: "Private cloud", fr: "Cloud privé" }]
    },
    links: ["a core", "b core", "core dc"]
  },
  virtual: {
    size: [400, 210],
    zones: [[126, 12, 262, 186, { en: "One physical server", fr: "Un seul serveur physique" }]],
    nodes: {
      admin: [54, 105, "pc", "Bash"], a: [180, 105, "server", "VM 1"], b: [257, 105, "server", "VM 2"], c: [334, 105, "server", "VM 3"]
    },
    links: ["admin a", "a b", "b c"]
  },
  office: {
    size: [400, 210],
    nodes: {
      net: [52, 99, "cloud", "Internet"], r: [142, 99, "router", { en: "Router", fr: "Routeur" }], s: [236, 99, "switch", "Switch"],
      pc: [346, 30, "pc", { en: "Computers", fr: "Postes" }], w: [346, 98, "wifi", "Wi-Fi"], srv: [346, 166, "server", "Web, DNS, mail"]
    },
    links: ["net r", "r s", "s pc", "s w", "s srv"]
  },
  fabric: {
    size: [760, 330],
    zones: [[14, 124, 354, 92, "MLAG", 50], [392, 124, 354, 92, "MLAG", 50]],
    nodes: {
      s1: [270, 42, "router", "Spine 1"], s2: [490, 42, "router", "Spine 2"],
      l1: [104, 164, "switch", "Leaf 1"], l2: [278, 164, "switch", "Leaf 2"], l3: [482, 164, "switch", "Leaf 3"], l4: [656, 164, "switch", "Leaf 4"],
      a: [191, 276, "server", { en: "Servers", fr: "Serveurs" }], b: [569, 276, "server", { en: "Servers", fr: "Serveurs" }]
    },
    links: ["s1 l1", "s1 l2", "s1 l3", "s1 l4", "s2 l1", "s2 l2", "s2 l3", "s2 l4", "l1 a", "l2 a", "l3 b", "l4 b"]
  }
};
