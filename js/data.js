// ============================================================
// data.js — Game Data for Quantum Apocalypse: The Last Timeline
// All KGRN nodes, connections, decisions, attacks, and education
// Consistent with Gold Flag Answer 3 migration plan
// ============================================================

const GAME_CONFIG = {
  startingBudget: 55,        // $55M — enough for all optimal decisions
  startingTimeline: 100,     // 100% integrity
  startingUptime: 100,       // 100% uptime
  hndlPerTurnBase: 8,        // % data harvested per unprotected turn
  maxActs: 4,
};

// ============================================================
// KGRN Network Nodes
// ============================================================
const NETWORK_NODES = [
  {
    id: 'hq',
    name: 'Keystone Citadel HQ',
    shortName: 'HQ',
    location: 'Northbridge, New York',
    description: 'Central hub. Hosts data center, CUCM, WebEx, Cisco ISE, and core infrastructure.',
    type: 'headquarters',
    x: 0.5,   // relative canvas position
    y: 0.38,
    equipment: ['Cisco ASA Firewalls w/ FirePOWER', 'Catalyst Campus Switches', 'Nexus Data Center Switches', 'Cisco ISE', 'CUCM & WebEx', 'ISR/ASR WAN Routers'],
    status: 'vulnerable', // vulnerable | partial | secured
    protocols: ['IPSec VPN', 'MPLS', '802.1X/RADIUS', 'SSH', 'TLS'],
  },
  {
    id: 'aurora',
    name: 'Aurora Research Center',
    shortName: 'Aurora',
    location: 'Northern Europe',
    description: 'Advanced physics and materials research facility.',
    type: 'remote',
    x: 0.18,
    y: 0.22,
    equipment: ['ISR WAN Router', 'Catalyst Switches', 'ASA Firewall'],
    status: 'vulnerable',
    protocols: ['IPSec VPN', 'MPLS', '802.1X/RADIUS'],
  },
  {
    id: 'meridian',
    name: 'Meridian Quantum Lab',
    shortName: 'Meridian',
    location: 'Western Pacific',
    description: 'Quantum computing research and experimentation lab.',
    type: 'remote',
    x: 0.82,
    y: 0.2,
    equipment: ['ISR WAN Router', 'Catalyst Switches', 'ASA Firewall'],
    status: 'vulnerable',
    protocols: ['IPSec VPN', 'MPLS', '802.1X/RADIUS'],
  },
  {
    id: 'helix',
    name: 'Helix Island Genetics Center',
    shortName: 'Helix Island',
    location: 'South Pacific',
    description: 'Genetics and biotech research on a secure island facility.',
    type: 'remote',
    x: 0.8,
    y: 0.72,
    equipment: ['ISR WAN Router', 'Catalyst Switches', 'ASA Firewall'],
    status: 'vulnerable',
    protocols: ['IPSec VPN', 'MPLS', '802.1X/RADIUS'],
  },
  {
    id: 'horizon',
    name: 'Horizon Defense Monitoring',
    shortName: 'Horizon',
    location: 'Middle East',
    description: 'Defense intelligence and global monitoring center.',
    type: 'remote',
    x: 0.2,
    y: 0.7,
    equipment: ['ISR WAN Router', 'Catalyst Switches', 'ASA Firewall'],
    status: 'vulnerable',
    protocols: ['IPSec VPN', 'MPLS', '802.1X/RADIUS'],
  },
  {
    id: 'stormline',
    name: 'Stormline Mobile Command',
    shortName: 'Stormline',
    location: 'Roaming / Global',
    description: 'Mobile field command center. Connects via AnyConnect VPN over public internet.',
    type: 'mobile',
    x: 0.5,
    y: 0.82,
    equipment: ['AnyConnect VPN Client', 'Field Laptops'],
    status: 'vulnerable',
    protocols: ['AnyConnect VPN', 'TLS'],
  },
];

// ============================================================
// Network Connections
// ============================================================
const NETWORK_CONNECTIONS = [
  { from: 'hq', to: 'aurora',    type: 'wan',    label: 'MPLS + IPSec VPN',       secured: false },
  { from: 'hq', to: 'meridian',  type: 'wan',    label: 'MPLS + IPSec VPN',       secured: false },
  { from: 'hq', to: 'helix',     type: 'wan',    label: 'MPLS + IPSec VPN',       secured: false },
  { from: 'hq', to: 'horizon',   type: 'wan',    label: 'MPLS + IPSec VPN',       secured: false },
  { from: 'hq', to: 'stormline', type: 'vpn',    label: 'AnyConnect VPN (TLS)',    secured: false },
  { from: 'hq', to: 'cloud',     type: 'cloud',  label: 'Cloud Transit (TLS)',     secured: false },
];

// Cloud node (virtual, for rendering)
const CLOUD_NODE = {
  id: 'cloud',
  name: 'AWS / Azure Cloud',
  shortName: 'Cloud',
  location: 'Multi-Region',
  description: 'Early cloud environments hosting research data sync.',
  type: 'cloud',
  x: 0.5,
  y: 0.08,
  equipment: ['Cloud VPN Gateways', 'TLS Endpoints'],
  status: 'vulnerable',
  protocols: ['TLS 1.2/1.3'],
};

// ============================================================
// Director Mira Voss Dialogue
// ============================================================
const STORY_INTRO = {
  title: 'INCOMING TRANSMISSION',
  subtitle: 'Director Mira Voss — Project TimeLock-Q',
  lines: [
    'Architect, this is Director Voss. We have confirmation: The Clockbreakers have arrived from 2065.',
    'They possess Titan-Class Quantum Engines capable of breaking every piece of public-key cryptography on our network.',
    'Their plan is simple — harvest our encrypted traffic NOW, take it back to 2065, and crack it all. They call it Harvest-Now-Decrypt-Later.',
    'Your mission: redesign the KGRN network using post-quantum cryptography before they siphon enough data to alter the timeline.',
    'We have a $55M emergency budget. Use it wisely. The timeline depends on you.',
  ],
};

// ============================================================
// ACT DEFINITIONS — Matches Gold Flag Crawl/Walk/Run
// ============================================================
const ACTS = [
  // --------------------------------------------------------
  // ACT 1: DISCOVERY
  // --------------------------------------------------------
  {
    id: 1,
    title: 'Act 1: Discovery',
    phase: 'Threat Assessment',
    integrityLayer: 'All Layers',
    briefing: {
      speaker: 'Director Voss',
      text: 'Before we change a single cable, we need a full landscape risk assessment of our inherited 2015-era equipment. Identify what\'s most exposed.',
    },
    decisions: [
      {
        id: 'act1_assess',
        title: 'RISK ASSESSMENT PRIORITY',
        description: 'You\'ve completed the landscape assessment. The entire network runs on legacy RSA/ECC and classical Diffie-Hellman. Where do you focus first?',
        pqcConcept: 'Harvest-Now-Decrypt-Later (HNDL)',
        learnMore: 'HNDL is a strategy where adversaries capture encrypted traffic today, storing it until quantum computers can break the encryption. Data in transit across public networks (WAN, VPN, cloud) is the most exposed because it travels over untrusted paths where fiber taps are possible. Once harvested, the confidentiality loss is permanent — you cannot retroactively protect captured data.',
        options: [
          {
            text: 'Prioritize WAN & VPN transit links (HNDL is the #1 threat)',
            cost: 0,
            effects: { timeline: 5, uptime: 0, hndlReduction: 0 },
            feedback: 'Correct prioritization. Data in transit over public networks is the most exposed to passive harvesting. Defending these links first is exactly what the threat model demands.',
            optimal: true,
          },
          {
            text: 'Prioritize internal identity & access systems (ISE, certificates)',
            cost: 0,
            effects: { timeline: -3, uptime: 0, hndlReduction: 0 },
            feedback: 'Identity attacks require real-time active intrusion — the Clockbreakers\' baseline mission is harvesting historical data, not live infiltration. Transit defense should come first.',
            optimal: false,
          },
          {
            text: 'Upgrade everything simultaneously',
            cost: 0,
            effects: { timeline: -5, uptime: -10, hndlReduction: 0 },
            feedback: 'Attempting to upgrade everything at once risks catastrophic downtime. CUCM voice, WebEx collaboration, and field operations could all go dark simultaneously. A phased approach is critical.',
            optimal: false,
          },
        ],
      },
    ],
    attack: {
      title: 'CLOCKBREAKER ACTIVITY DETECTED',
      description: 'Quantum-enhanced fiber taps detected on MPLS circuits between HQ and all remote sites. The Clockbreakers are harvesting encrypted WAN traffic.',
      targets: ['aurora', 'meridian', 'helix', 'horizon'],
      type: 'hndl',
      dataHarvested: 12,
    },
  },

  // --------------------------------------------------------
  // ACT 2: CRAWL PHASE — Immediate Baseline Defenses
  // --------------------------------------------------------
  {
    id: 2,
    title: 'Act 2: Crawl Phase',
    phase: 'Immediate Baseline Defenses',
    integrityLayer: 'Boot Integrity + Data Plane',
    briefing: {
      speaker: 'Director Voss',
      text: 'Good assessment. Now we need immediate compensating controls before we touch the active routing. Quick wins to slow down the bleeding while we prepare the real migration.',
    },
    decisions: [
      {
        id: 'act2_keylength',
        title: 'COMPENSATING CONTROL: KEY LENGTHS',
        description: 'As a quick, low-disruption defense, we can manually double key lengths across all classical encryption configurations where hardware supports it. This won\'t stop quantum attacks but raises the bar.',
        pqcConcept: 'Compensating Controls',
        learnMore: 'Doubling key lengths (e.g., RSA-2048 → RSA-4096, AES-128 → AES-256) increases the computational cost for attackers. While this does NOT protect against quantum algorithms like Shor\'s (which break RSA regardless of key size), it buys marginal time and demonstrates defense-in-depth. It\'s a stopgap, not a solution.',
        options: [
          {
            text: 'Double key lengths across all supported configurations ($3M)',
            cost: 3,
            effects: { timeline: 3, uptime: -2, hndlReduction: 1 },
            feedback: 'Key lengths doubled. This is a temporary compensating control — it won\'t stop Shor\'s algorithm, but it signals defense-in-depth and buys marginal time against classical attacks during migration.',
            optimal: true,
          },
          {
            text: 'Skip — save budget for PQC migration',
            cost: 0,
            effects: { timeline: -2, uptime: 0, hndlReduction: 0 },
            feedback: 'Budget saved, but the network remains at baseline 2015 vulnerability. Every day without compensating controls is another day of unmitigated exposure.',
            optimal: false,
          },
        ],
      },
      {
        id: 'act2_macsec',
        title: 'INTERNAL ENCRYPTION: MACsec DEPLOYMENT',
        description: 'Deploy MACsec (IEEE 802.1AE) encryption at the data link layer across internal Catalyst campus switches and Nexus data center switches inside the Keystone Citadel HQ. This protects local traffic from physical tampering.',
        pqcConcept: 'MACsec & Data Link Security',
        learnMore: 'MACsec encrypts Ethernet frames hop-by-hop at Layer 2, providing point-to-point hardware encryption inside the campus and data center. It protects against physical wiretapping of internal cabling, rogue switch insertion, and man-in-the-middle attacks on the local network. This is especially important because HQ hosts the most sensitive systems: ISE, CUCM, the data center, and research databases.',
        options: [
          {
            text: 'Deploy MACsec on all HQ Catalyst and Nexus switches ($5M)',
            cost: 5,
            effects: { timeline: 4, uptime: -1, hndlReduction: 0 },
            feedback: 'MACsec active. Internal HQ traffic is now encrypted at the data link layer. Physical tampering and rogue device insertion inside the Keystone Citadel are mitigated.',
            optimal: true,
          },
          {
            text: 'Deploy MACsec only on data center Nexus switches ($2M)',
            cost: 2,
            effects: { timeline: 2, uptime: 0, hndlReduction: 0 },
            feedback: 'Data center protected, but campus traffic remains unencrypted internally. An attacker with physical access to campus wiring closets could still intercept local traffic.',
            optimal: false,
          },
          {
            text: 'Skip MACsec — focus budget on WAN migration',
            cost: 0,
            effects: { timeline: -1, uptime: 0, hndlReduction: 0 },
            feedback: 'No internal encryption. If Clockbreakers gain physical access to HQ, all internal traffic is visible in cleartext on the wire.',
            optimal: false,
          },
        ],
      },
    ],
    attack: {
      title: 'CLOCKBREAKER ACTIVITY ESCALATING',
      description: 'HNDL harvesting continues on all WAN links. Additionally, passive monitoring detected on AnyConnect VPN sessions from Stormline Mobile Command operating over public internet.',
      targets: ['stormline', 'cloud'],
      type: 'hndl',
      dataHarvested: 10,
    },
  },

  // --------------------------------------------------------
  // ACT 3: WALK PHASE — WAN, Cloud & Remote Edge HNDL Defense
  // --------------------------------------------------------
  {
    id: 3,
    title: 'Act 3: Walk Phase',
    phase: 'Transit HNDL Defense',
    integrityLayer: 'Data Plane Integrity',
    briefing: {
      speaker: 'Director Voss',
      text: 'The baseline is set. Now we execute the core migration — permanently halting the Harvest-Now-Decrypt-Later threat to all data in transit. We\'re transitioning to Cisco SD-WAN with hybrid post-quantum key exchanges.',
    },
    decisions: [
      {
        id: 'act3_sdwan',
        title: 'SD-WAN + HYBRID IKEv2 DEPLOYMENT',
        description: 'Transition the traditional WAN (MPLS circuits + internet backup) to an automated Cisco SD-WAN framework. Deploy firmware updates to edge ISR/ASR WAN routers and perimeter ASA firewalls with FirePOWER to enable Hybrid IKEv2 Key Exchanges — layering classical ECDH with NIST FIPS 203 (ML-KEM) for all site-to-site tunnels to Aurora, Meridian, Helix Island, and Horizon.',
        pqcConcept: 'Hybrid IKEv2 & ML-KEM (FIPS 203)',
        learnMore: 'ML-KEM (Module-Lattice-Based Key Encapsulation Mechanism) is the NIST-standardized post-quantum algorithm for key exchange (FIPS 203). Hybrid IKEv2 runs ML-KEM in parallel with classical ECDH — if either algorithm is compromised, the other still protects the session. This "belt and suspenders" approach ensures quantum resistance while maintaining a classical fallback safety net. The SD-WAN framework automates this across all sites from a central controller.',
        options: [
          {
            text: 'Full SD-WAN + Hybrid IKEv2 across all 4 fixed sites ($15M)',
            cost: 15,
            effects: { timeline: 15, uptime: -3, hndlReduction: 6 },
            feedback: 'All site-to-site WAN tunnels now use Hybrid IKEv2 (ECDH + ML-KEM). Any ciphertext harvested from this point forward is unbreakable by Titan-Class Quantum Engines. HNDL threat to WAN traffic eliminated.',
            optimal: true,
          },
          {
            text: 'SD-WAN + Hybrid IKEv2 for HQ↔Meridian and HQ↔Aurora only ($8M)',
            cost: 8,
            effects: { timeline: 8, uptime: -1, hndlReduction: 3 },
            feedback: 'Two critical sites protected, but Helix Island and Horizon remain on legacy IPSec. Clockbreakers continue harvesting from those links.',
            optimal: false,
          },
          {
            text: 'Keep legacy MPLS/IPSec — save budget for identity phase ($0)',
            cost: 0,
            effects: { timeline: -15, uptime: 0, hndlReduction: 0 },
            feedback: 'CRITICAL ERROR: All WAN traffic remains fully harvestable. Every byte of Project TimeLock-Q research traveling between sites is being captured and will be cracked in 2065.',
            optimal: false,
          },
        ],
      },
      {
        id: 'act3_anyconnect',
        title: 'ANYCONNECT & CLOUD HYBRID TLS 1.3',
        description: 'Push automated software updates to all Cisco AnyConnect VPN clients to enforce Hybrid TLS 1.3 sessions. This covers remote scientists, traveling executives, field teams, the Stormline Mobile Command Center, and all cloud interconnects to AWS and Azure. CUCM and WebEx voice/video services at HQ must remain fully stable during this rollout.',
        pqcConcept: 'Hybrid TLS 1.3',
        learnMore: 'Hybrid TLS 1.3 embeds a post-quantum key exchange (ML-KEM) alongside the classical ECDH exchange within the standard TLS 1.3 handshake. This protects remote access sessions and cloud connections against HNDL without breaking compatibility. Because the hybrid approach layers new crypto on top of existing classical crypto, real-time services like CUCM voice and WebEx video conferencing continue to operate normally — the hybrid handshake adds only milliseconds to the initial connection setup.',
        options: [
          {
            text: 'Deploy Hybrid TLS 1.3 to all AnyConnect clients + cloud gateways ($8M)',
            cost: 8,
            effects: { timeline: 10, uptime: -1, hndlReduction: 4 },
            feedback: 'All remote access and cloud transit now uses Hybrid TLS 1.3. Stormline Mobile Command, field teams, and AWS/Azure cloud sync are quantum-resistant. CUCM and WebEx remained stable throughout — the hybrid approach preserved voice and video quality.',
            optimal: true,
          },
          {
            text: 'Deploy to Stormline and cloud only — field teams update later ($4M)',
            cost: 4,
            effects: { timeline: 5, uptime: 0, hndlReduction: 2 },
            feedback: 'Stormline and cloud protected, but traveling executives and remote scientists are still using legacy TLS. Their sessions remain harvestable.',
            optimal: false,
          },
          {
            text: 'Delay — worried about disrupting CUCM/WebEx ($0)',
            cost: 0,
            effects: { timeline: -8, uptime: 2, hndlReduction: 0 },
            feedback: 'The hybrid approach was specifically designed to avoid disrupting voice and video services. By delaying, remote access traffic continues to be harvested with no benefit to uptime.',
            optimal: false,
          },
        ],
      },
    ],
    attack: {
      title: 'CLOCKBREAKER RESPONSE',
      description: 'The Clockbreakers have detected our migration activity. They\'re intensifying harvesting operations on any remaining unprotected links and beginning active probes against our certificate infrastructure.',
      targets: ['hq'],
      type: 'active',
      dataHarvested: 5,
    },
  },

  // --------------------------------------------------------
  // ACT 4: RUN PHASE — Full Trust & Identity Migration
  // --------------------------------------------------------
  {
    id: 4,
    title: 'Act 4: Run Phase',
    phase: 'Identity & Trust Migration',
    integrityLayer: 'Control Plane + Boot Integrity',
    briefing: {
      speaker: 'Director Voss',
      text: 'Transit tunnels are insulated. Now we secure the internal trust models. If the Clockbreakers can forge our certificates or hijack SSH sessions, they can manipulate the network from within — rewriting logs, spoofing identities, even altering research data.',
    },
    decisions: [
      {
        id: 'act4_ise',
        title: 'CISCO ISE: DUAL-STACK CERTIFICATE AUTHORITY',
        description: 'Upgrade Cisco ISE to function as a Dual-Stack Certificate Authority. It will simultaneously issue traditional RSA/ECC certificates for legacy 2015-era endpoints that haven\'t been upgraded (ensuring they stay operational via 802.1X/RADIUS authentication), while issuing post-quantum ML-DSA (NIST FIPS 204) digital signatures for all newly upgraded systems.',
        pqcConcept: 'Dual-Stack CA & ML-DSA (FIPS 204)',
        learnMore: 'ML-DSA (Module-Lattice-Based Digital Signature Algorithm, FIPS 204) is the NIST-standardized post-quantum digital signature scheme. A Dual-Stack CA issues both legacy RSA/ECC and new ML-DSA certificates simultaneously. This is critical for backward compatibility: unupgraded 2015-era devices (older Catalyst switches, legacy printers, IoT sensors) continue authenticating normally with their existing certificates, while upgraded systems benefit from quantum-resistant identity. Without this dual approach, upgrading the CA would brick every legacy device on the network.',
        options: [
          {
            text: 'Deploy Dual-Stack CA — RSA/ECC for legacy + ML-DSA for upgraded systems ($7M)',
            cost: 7,
            effects: { timeline: 10, uptime: 0, hndlReduction: 0 },
            feedback: 'ISE now operates as a Dual-Stack CA. Legacy 2015-era endpoints continue authenticating normally. Upgraded systems use ML-DSA signatures that no quantum computer can forge. Certificate-based identity is quantum-hardened without breaking a single legacy device.',
            optimal: true,
          },
          {
            text: 'Full ML-DSA only — force all devices to upgrade immediately ($5M)',
            cost: 5,
            effects: { timeline: 5, uptime: -20, hndlReduction: 0 },
            feedback: 'SEVERE DISRUPTION: Legacy 2015-era endpoints can\'t process ML-DSA certificates. Hundreds of campus devices, sensors, and unupgraded switches lost 802.1X authentication simultaneously. Network uptime critically impacted.',
            optimal: false,
          },
          {
            text: 'Keep legacy RSA-only CA — defer identity migration ($0)',
            cost: 0,
            effects: { timeline: -10, uptime: 0, hndlReduction: 0 },
            feedback: 'All certificates remain RSA-based. A quantum adversary can mathematically derive private keys from public keys, forge any certificate, and impersonate any device or user on the network.',
            optimal: false,
          },
        ],
      },
      {
        id: 'act4_ssh',
        title: 'SSH HOST KEY MIGRATION',
        description: 'Migrate SSH host keys across all managed infrastructure — Catalyst campus switches, Nexus data center switches, ASA firewalls, and ISR/ASR routers — to post-quantum algorithms. This secures the management plane against session hijacking.',
        pqcConcept: 'Post-Quantum SSH',
        learnMore: 'SSH (Secure Shell) is used by administrators to remotely manage every piece of network infrastructure. SSH host keys authenticate the device to the administrator, preventing man-in-the-middle attacks. Legacy RSA/ECDSA host keys are vulnerable to quantum factoring. Migrating to post-quantum host keys ensures that an adversary cannot impersonate a router or switch to intercept administrative commands, inject malicious configurations, or manipulate security policies.',
        options: [
          {
            text: 'Migrate all SSH host keys to PQC across all infrastructure ($4M)',
            cost: 4,
            effects: { timeline: 6, uptime: -2, hndlReduction: 0 },
            feedback: 'All SSH host keys migrated to post-quantum algorithms. The management plane is now quantum-hardened. Administrators can trust that they\'re connecting to genuine devices, not Clockbreaker-controlled imposters.',
            optimal: true,
          },
          {
            text: 'Migrate SSH keys on WAN routers and firewalls only ($2M)',
            cost: 2,
            effects: { timeline: 3, uptime: -1, hndlReduction: 0 },
            feedback: 'Edge devices secured, but campus and data center switch management remains on legacy SSH keys. Internal infrastructure management is still vulnerable to quantum-based session hijacking.',
            optimal: false,
          },
          {
            text: 'Defer SSH migration — low priority ($0)',
            cost: 0,
            effects: { timeline: -5, uptime: 0, hndlReduction: 0 },
            feedback: 'SSH keys unchanged. An active quantum adversary could hijack administrator sessions to any device, potentially rewriting firewall rules, disabling security policies, or manipulating routing tables.',
            optimal: false,
          },
        ],
      },
      {
        id: 'act4_hardware',
        title: 'LEGACY HARDWARE REPLACEMENT',
        description: 'Some older 2015-era Catalyst and Nexus switches lack the onboard memory and processing power to handle the larger ML-DSA signature payloads. These devices cannot be firmware-updated. Do you replace them?',
        pqcConcept: 'PQC Key Size & Hardware Limits',
        learnMore: 'Post-quantum algorithms like ML-DSA produce significantly larger digital signatures than RSA or ECC (approximately 2-4x larger). This means more memory is needed to store and process certificates, and more CPU power is required for signature verification. Older 2015-era hardware with limited onboard memory may crash, slow down, or refuse to process these larger payloads. Hardware replacement is the primary capital expense in any PQC migration — it\'s the cost of bringing legacy infrastructure into the quantum era.',
        options: [
          {
            text: 'Replace all incompatible Catalyst/Nexus hardware ($10M)',
            cost: 10,
            effects: { timeline: 8, uptime: -3, hndlReduction: 0 },
            feedback: 'All legacy hardware replaced with PQC-capable switches. The network is now fully quantum-ready from edge to core. This was the largest single capital expense, but it eliminates the last hardware bottleneck.',
            optimal: true,
          },
          {
            text: 'Replace only data center Nexus switches — campus can wait ($5M)',
            cost: 5,
            effects: { timeline: 4, uptime: -1, hndlReduction: 0 },
            feedback: 'Data center switches upgraded. Campus Catalyst switches remain on legacy hardware, operating under the Dual-Stack CA with RSA/ECC certificates. They\'re functional but can\'t process ML-DSA.',
            optimal: false,
          },
          {
            text: 'No hardware replacement — rely on Dual-Stack CA compatibility ($0)',
            cost: 0,
            effects: { timeline: -3, uptime: 0, hndlReduction: 0 },
            feedback: 'Legacy hardware stays. The Dual-Stack CA keeps these devices operational with RSA/ECC certs, but they\'ll never be quantum-hardened. This creates a permanent weak point in the internal network.',
            optimal: false,
          },
        ],
      },
    ],
    attack: {
      title: 'CLOCKBREAKER FINAL ASSAULT',
      description: 'The Clockbreakers launch a coordinated active attack: attempting certificate forgery against the CA, SSH session hijacking on infrastructure devices, and timestamp manipulation on security logs.',
      targets: ['hq', 'meridian', 'aurora'],
      type: 'active',
      dataHarvested: 3,
    },
  },
];

// ============================================================
// 2035 EPILOGUE — Answer 4 Forward Vision
// ============================================================
const EPILOGUE_2035 = {
  title: '2035: The Quantum Network',
  subtitle: 'Your 2026 foundation made this possible',
  sections: [
    {
      title: 'QRNG-Backed Entropy',
      icon: '🎲',
      text: 'Quantum Random Number Generators now feed Cisco ISE, HSMs, and all edge firewalls. Cryptographic keys are generated from the absolute randomness of quantum mechanics — no deterministic patterns for future cryptanalysis to exploit.',
    },
    {
      title: 'QKD Secure Links',
      icon: '🔬',
      text: 'Quantum Key Distribution appliances operate over dedicated fiber between HQ, Meridian Quantum Lab, and the Cloud Data Center. Any eavesdropping physically alters the quantum states, instantly alerting operators and invalidating compromised keys.',
    },
    {
      title: 'Quantum Key Services',
      icon: '🔑',
      text: 'A centralized quantum-safe key layer overlays the SD-WAN network, dynamically injecting QKD-generated keys and QRNG entropy into VPN gateways, firewalls, identity systems, and applications via secure APIs.',
    },
    {
      title: 'Post-Quantum Time Sync',
      icon: '⏰',
      text: 'Network time synchronization uses post-quantum authenticated protocols, preventing adversaries from spoofing timestamps to manipulate logs, certificates, key lifetimes, or replay detection.',
    },
  ],
  footer: 'Because you built a crypto-agile, software-defined architecture in 2026, the KGRN evolved organically into a quantum-secure network — no destructive forklift upgrade required.',
};

// ============================================================
// SCORING THRESHOLDS
// ============================================================
const SCORE_GRADES = [
  { grade: 'S', label: 'TIMELINE SECURED', minScore: 90, color: '#00ff88', description: 'The Clockbreakers\' mission fails completely. Every byte of harvested data is protected by hybrid PQC. The 2065 Titan-Class Quantum Engines find nothing to crack. The timeline holds.' },
  { grade: 'A', label: 'STRONG DEFENSE',   minScore: 75, color: '#00d4ff', description: 'The network is well-defended. Minor gaps exist but critical research data and mission intelligence are protected. The Clockbreakers retreat with minimal usable intelligence.' },
  { grade: 'B', label: 'PARTIAL DEFENSE',   minScore: 55, color: '#ffaa00', description: 'Some critical links were secured, but significant data was harvested before migration completed. The Clockbreakers have partial intelligence — the timeline is stressed but holding.' },
  { grade: 'C', label: 'WEAK DEFENSE',      minScore: 35, color: '#ff6b35', description: 'Too many gaps, too slow to act. The Clockbreakers harvested substantial research data and mission communications. The timeline is in serious jeopardy.' },
  { grade: 'F', label: 'TIMELINE LOST',     minScore: 0,  color: '#ff2d6a', description: 'The KGRN network was left fundamentally exposed. The Clockbreakers successfully harvested and will decrypt the entirety of Project TimeLock-Q. The Quantum Apocalypse becomes inevitable.' },
];
