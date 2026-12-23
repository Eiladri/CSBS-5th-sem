/* Computer Networks. Format: docs/COURSE_SCHEMA.md. Check with: node tools/courses/validate.cjs
   Published IDs are keys of saved progress. Never rename or reuse one. */
defineCourse({
 "schema": 1,
 "id": "cn",
 "subject": "CN",
 "version": "1.0.0",
 "title": "Computer Networks",
 "code": "PCC-CSBS501",
 "target": "65+/70",
 "source": "5 Minutes Engineering · guided course",
 "educators": [
  { "id": "5me", "name": "5 Minutes Engineering" }
 ],
 "sources": [
  { "id": "5me-oneshot", "kind": "youtube", "ref": "1V9mhVgVH3A", "educator": "5me", "title": "Complete CN one-shot" }
 ],
 "media": {
  "cn-lecture": { "title": "Complete CN lecture", "source": "5me-oneshot", "local": "cn.mp4" }
 },
 "video": "cn-lecture",
 "syllabus": {
  "aligned": true,
  "source": "MAKAUT PCC-CSBS501",
  "url": "https://makautexam.net/aicte_details/Syllabus/CSBS/sem520.pdf#page=2"
 },
 "coverageNotes": {
  "core": "Core covered; use corrected book",
  "partial": "Partial; supplement in corrected book",
  "missing": "Missing in one-shot; read corrected book"
 },
 "resources": {
  "textbook": { "title": "28-page integrated textbook", "label": "Textbook", "file": "assets/study-materials/cn/integrated-textbook.pdf", "pages": 28 },
  "notes": { "title": "84-page handwritten notes", "label": "Original notes", "file": "assets/study-materials/cn/5me-notes.pdf", "pages": 84 },
  "syllabus": { "title": "Official syllabus", "label": "Official syllabus", "file": "assets/study-materials/cn/official-syllabus.pdf" },
  "chapter-1": { "title": "Chapter 1", "label": "Chapter PDF", "file": "assets/study-materials/cn/integrated-chapter-01.pdf" },
  "chapter-2": { "title": "Chapter 2", "label": "Chapter PDF", "file": "assets/study-materials/cn/integrated-chapter-02.pdf" },
  "chapter-3": { "title": "Chapter 3", "label": "Chapter PDF", "file": "assets/study-materials/cn/integrated-chapter-03.pdf" },
  "chapter-4": { "title": "Chapter 4", "label": "Chapter PDF", "file": "assets/study-materials/cn/integrated-chapter-04.pdf" },
  "chapter-5": { "title": "Chapter 5", "label": "Chapter PDF", "file": "assets/study-materials/cn/integrated-chapter-05.pdf" }
 },
 "library": {
  "note": "Official syllabus: PCC-CSBS501, 70 external + 30 internal. Marks per unit not specified. Audit uses 50 grouped requirements. Transcript anchors are navigation points, not frame-exact.",
  "links": [
   { "to": "textbook", "page": 1, "label": "28-page integrated textbook" },
   { "to": "notes", "page": 1, "label": "84-page handwritten notes" },
   { "file": "assets/study-materials/cn/transcript.txt", "label": "Timestamped transcript" },
   { "file": "assets/study-materials/cn/resource-audit.md", "label": "Complete resource audit" },
   { "to": "syllabus", "page": 2, "label": "Official syllabus PDF · pp.2–3" },
   { "url": "https://makautexam.net/aicte_details/Syllabus/CSBS/sem520.pdf#page=2", "label": "MAKAUT syllabus source" },
   { "url": "https://www.makaut.com/papers/btech-ec-6-sem-computer-networks-ec602-2023.pdf", "label": "2023 related paper" },
   { "url": "https://www.makaut.com/papers/btech-ec-cse-6-sem-computer-networks-ec602-2024.pdf", "label": "2024 related paper" }
  ]
 },
 "revisionSheet": { "to": "textbook", "page": 25, "label": "Open revision sheet", "note": "Check textbook pages 25–28 for rapid revision and answer strategy." },
 "bankNote": "No exact PCC-CSBS501 PYQ authenticated. Related papers are from EC602/PCC-CS602, Semester VI, and are paraphrased. Practice, recall and expected questions are original, not claims of upcoming questions.",
 "searchHint": "e.g. CRC, DNS, subnet",
 "mocksNote": "Original 70-mark papers based on related-paper pattern, not official PCC-CSBS501 papers. 180 minutes each, answer 10/12 + 3/5 + 3/5. Target 60+ consistently; stretch 65+. Scores are self-marked using answer guides.",
 "recordsNote": "Existing KnowledgeGATE ticks are preserved as legacy records. They do not count as 5 Minutes Engineering mastery unless you complete the new lessons.",
 "sessions": [
  "cn-l01",
  "cn-l03",
  "cn-l06",
  "cn-l08",
  "cn-l09",
  "cn-l10",
  "cn-l11",
  "cn-l13",
  "cn-l14",
  "cn-l15",
  "cn-l18",
  "cn-l19",
  "cn-l21"
 ],
 "pyqClips": {
  "CN-U1-001": "cn-l02-0",
  "CN-U1-002": "cn-l02-0",
  "CN-U1-007": "cn-l03-0",
  "CN-U1-008": "cn-l03-0",
  "CN-U2-015": "cn-l07-0",
  "CN-U2-016": "cn-l07-0",
  "CN-U2-017": "cn-l07-0",
  "CN-U2-018": "cn-l07-1",
  "CN-U2-019": "cn-l07-1",
  "CN-U2-020": "cn-l07-1",
  "CN-U2-021": "cn-l08-0",
  "CN-U2-022": "cn-l08-0",
  "CN-U2-023": "cn-l08-1",
  "CN-U2-024": "cn-l08-1",
  "CN-U2-025": "cn-l08-2",
  "CN-U2-026": "cn-l08-1",
  "CN-U2-029": "cn-l09-0",
  "CN-U2-030": "cn-l09-0",
  "CN-U2-031": "cn-l09-0",
  "CN-U2-032": "cn-l09-1",
  "CN-U2-033": "cn-l09-1",
  "CN-U3-036": "cn-l10-0",
  "CN-U3-037": "cn-l10-0",
  "CN-U3-038": "cn-l11-0",
  "CN-U3-039": "cn-l12-1",
  "CN-U3-040": "cn-l12-0",
  "CN-U3-041": "cn-l11-0",
  "CN-U3-042": "cn-l11-0",
  "CN-U3-043": "cn-l11-0",
  "CN-U3-044": "cn-l11-0",
  "CN-U3-045": "cn-l13-0",
  "CN-U3-046": "cn-l13-0",
  "CN-U3-047": "cn-l13-0",
  "CN-U3-048": "cn-l14-0",
  "CN-U3-049": "cn-l14-0",
  "CN-U3-050": "cn-l14-0",
  "CN-U3-051": "cn-l14-0",
  "CN-U3-052": "cn-l10-1",
  "CN-U4-053": "cn-l15-0",
  "CN-U4-054": "cn-l15-0",
  "CN-U4-057": "cn-l16-0",
  "CN-U4-058": "cn-l15-1",
  "CN-U4-059": "cn-l16-0",
  "CN-U4-060": "cn-l16-0",
  "CN-U4-061": "cn-l18-0",
  "CN-U4-062": "cn-l18-0",
  "CN-U4-066": "cn-l18-0",
  "CN-U5-067": "cn-l19-0",
  "CN-U5-068": "cn-l19-0",
  "CN-U5-074": "cn-l19-1"
 },
 "units": [
  {
   "id": "cn-u1",
   "title": "Networking foundations",
   "resources": [
    { "to": "chapter-1", "page": 1, "label": "Chapter PDF" }
   ],
   "lessons": [
    {
     "id": "cn-l01",
     "title": "Communication, topologies and standards",
     "minutes": 45,
     "resources": [
      { "to": "textbook", "page": 2 }
     ],
     "topics": [
      {
       "id": "1",
       "title": "Data communications components",
       "objective": "Explicit sender, receiver, message, medium, protocol; data representation text/numbers/images/audio/video",
       "video": "00:02:01–00:09:29",
       "notes": "1–2",
       "coverage": "partial",
       "clips": [ "cn-l01-0" ],
       "resources": [
        { "to": "textbook", "page": 2, "label": "Corrected textbook p. 2" },
        { "to": "notes", "page": 1 }
       ],
       "quiz": {
        "q": "Which is not a communication-system component?",
        "options": [ "Sender", "Transmission medium", "Router brand" ],
        "correct": 2,
        "why": "The five components are sender, receiver, message, medium and protocol; a particular router brand is not required."
       }
      },
      {
       "id": "2",
       "title": "Data flow and connection types",
       "objective": "Draw simplex, half/full duplex, point-to-point, multipoint",
       "video": "00:09:29–00:14:06",
       "notes": "2",
       "coverage": "core",
       "clips": [ "cn-l01-1" ],
       "resources": [
        { "to": "textbook", "page": 2, "label": "Corrected textbook p. 2" },
        { "to": "notes", "page": 2 }
       ],
       "quiz": {
        "q": "Which mode permits simultaneous sending and receiving?",
        "options": [ "Half duplex", "Full duplex", "Simplex" ],
        "correct": 1,
        "why": "Full duplex supports both directions at the same time; half duplex alternates."
       }
      },
      {
       "id": "3",
       "title": "Networks and topologies",
       "objective": "Mesh links, star/bus/ring/tree; PAN/LAN/CAN/MAN/WAN",
       "video": "00:14:06–00:28:40",
       "notes": "3–5",
       "coverage": "core",
       "clips": [ "cn-l01-2" ],
       "resources": [
        { "to": "textbook", "page": 2, "label": "Corrected textbook p. 2" },
        { "to": "notes", "page": 3 }
       ],
       "quiz": {
        "q": "How many links does a full mesh of 6 nodes require?",
        "options": [ "6", "15", "30" ],
        "correct": 1,
        "why": "n(n-1)/2 = 6×5/2 = 15."
       }
      },
      {
       "id": "4",
       "title": "Protocols and standards",
       "objective": "Syntax, semantics, timing; standards bodies IEEE, ISO, IETF",
       "video": "00:02:01–00:09:29",
       "notes": "1",
       "coverage": "partial",
       "clips": [ "cn-l01-0" ],
       "resources": [
        { "to": "textbook", "page": 2, "label": "Corrected textbook p. 2" },
        { "to": "notes", "page": 1 }
       ],
       "quiz": {
        "q": "Which organization develops Internet RFCs?",
        "options": [ "IETF", "IEEE exclusively", "ISO exclusively" ],
        "correct": 0,
        "why": "IETF develops Internet standards and RFCs; ISO developed the OSI reference model."
       }
      }
     ],
     "clips": [
      { "id": "cn-l01-0", "start": 121, "end": 569, "thumb": "assets/videos/covers/cn-l01-1.jpg" },
      { "id": "cn-l01-1", "start": 569, "end": 846, "thumb": "assets/videos/covers/cn-l01-2.jpg" },
      { "id": "cn-l01-2", "start": 846, "end": 1720, "thumb": "assets/videos/covers/cn-l01-3.jpg" }
     ],
     "practice": {
      "prompt": "Compare transmission modes, draw mesh/star/bus, calculate links for 8 nodes. Explain syntax, semantics and timing.",
      "solution": "Simplex one direction; half duplex alternate; full duplex simultaneous. Mesh 8×7/2=28 links. Star central switch; bus shared backbone. Protocol syntax format, semantics meaning, timing coordination."
     }
    },
    {
     "id": "cn-l02",
     "title": "OSI and TCP/IP reference models",
     "minutes": 35,
     "resources": [
      { "to": "textbook", "page": 3 }
     ],
     "topics": [
      {
       "id": "5",
       "title": "OSI model",
       "objective": "Layers, PDUs, encapsulation, roles",
       "video": "00:28:40–00:48:42; 09:55:06–10:09:51",
       "notes": "5–8,78–79",
       "coverage": "core",
       "clips": [ "cn-l02-0" ],
       "resources": [
        { "to": "textbook", "page": 3, "label": "Corrected textbook p. 3" },
        { "to": "notes", "page": 5 }
       ],
       "quiz": {
        "q": "Which OSI layer handles logical addressing and routing?",
        "options": [ "Network", "Data link", "Session" ],
        "correct": 0,
        "why": "Network layer routes packets using logical addresses."
       }
      }
     ],
     "clips": [
      { "id": "cn-l02-0", "start": 1720, "end": 2922, "thumb": "assets/videos/covers/cn-l02-1.jpg" }
     ],
     "practice": {
      "prompt": "Draw seven layers, their PDUs and encapsulation; map to TCP/IP.",
      "solution": "Application/presentation/session → application; transport → transport; network → internet; link/physical → link. Encapsulation: data → segment → packet → frame → bits."
     }
    },
    {
     "id": "cn-l03",
     "title": "Media and connecting devices",
     "minutes": 30,
     "resources": [
      { "to": "textbook", "page": 4 }
     ],
     "topics": [
      {
       "id": "6",
       "title": "Transmission media",
       "objective": "Guided/unguided, twisted pair/coax/fibre, radio/microwave/IR",
       "video": "00:48:42–00:54:51",
       "notes": "9",
       "coverage": "core",
       "clips": [ "cn-l03-0" ],
       "resources": [
        { "to": "textbook", "page": 4, "label": "Corrected textbook p. 4" },
        { "to": "notes", "page": 9 }
       ],
       "quiz": {
        "q": "Which medium is immune to electromagnetic interference?",
        "options": [ "Optical fibre", "UTP copper", "Coaxial copper" ],
        "correct": 0,
        "why": "Optical fibre guides light instead of electrical signals."
       }
      },
      {
       "id": "9",
       "title": "Connecting LANs",
       "objective": "Repeater/hub/bridge/switch/router/gateway and domains",
       "video": "01:03:57–01:24:00",
       "notes": "11–14",
       "coverage": "core",
       "clips": [ "cn-l03-1" ],
       "resources": [
        { "to": "textbook", "page": 4, "label": "Corrected textbook p. 4" },
        { "to": "notes", "page": 11 }
       ],
       "quiz": {
        "q": "Which device normally separates broadcast domains?",
        "options": [ "Router", "Repeater", "Hub" ],
        "correct": 0,
        "why": "A router forwards between IP networks; repeaters and hubs operate on signals."
       }
      }
     ],
     "clips": [
      { "id": "cn-l03-0", "start": 2922, "end": 3291, "thumb": "assets/videos/covers/cn-l03-1.jpg" },
      { "id": "cn-l03-1", "start": 3837, "end": 5040, "thumb": "assets/videos/covers/cn-l03-2.jpg" }
     ],
     "practice": {
      "prompt": "Compare twisted pair, fibre and microwave; differentiate repeater, bridge, router and gateway.",
      "solution": "Copper electrical, fibre light/EMI immune, microwave directional wireless. Repeater L1, bridge/switch L2, router L3, gateway translates protocols."
     }
    },
    {
     "id": "cn-l04",
     "title": "Ethernet, WLAN and VLAN",
     "minutes": 40,
     "resources": [
      { "to": "textbook", "page": 4 }
     ],
     "topics": [
      {
       "id": "7",
       "title": "Wired LAN",
       "objective": "Ethernet frame and MAC; token ring optional depth",
       "video": "04:18:02–04:39:31; 04:51:00–05:40:45",
       "notes": "36–38,39–43",
       "coverage": "core",
       "clips": [ "cn-l04-0" ],
       "resources": [
        { "to": "textbook", "page": 4, "label": "Corrected textbook p. 4" },
        { "to": "notes", "page": 36 }
       ],
       "quiz": {
        "q": "What does an Ethernet switch learn from an incoming frame?",
        "options": [ "Destination IP and TCP port", "Only destination MAC", "Source MAC and ingress port" ],
        "correct": 2,
        "why": "Switch learns source MAC on ingress, then looks up destination MAC."
       }
      },
      {
       "id": "8",
       "title": "Wireless LAN",
       "objective": "Add 802.11 architecture, AP, BSS/ESS, infrastructure/ad hoc, hidden terminal",
       "video": "02:26:55–02:38:43",
       "notes": "22",
       "coverage": "partial",
       "clips": [ "cn-l04-1" ],
       "resources": [
        { "to": "textbook", "page": 4, "label": "Corrected textbook p. 4" },
        { "to": "notes", "page": 22 }
       ],
       "quiz": {
        "q": "What joins multiple BSSs in an ESS?",
        "options": [ "ARP cache", "TCP port", "Distribution system" ],
        "correct": 2,
        "why": "A distribution system connects BSSs for roaming."
       }
      },
      {
       "id": "10",
       "title": "Virtual LAN",
       "objective": "VLAN, 802.1Q, access/trunk, broadcast separation, inter-VLAN routing",
       "video": "—",
       "notes": "—",
       "coverage": "missing",
       "resources": [
        { "to": "textbook", "page": 4, "label": "Corrected textbook p. 4" }
       ],
       "quiz": {
        "q": "What carries multiple VLANs across a switch link?",
        "options": [ "802.1Q trunk", "Single access port only", "ARP request" ],
        "correct": 0,
        "why": "A trunk tags frames with VLAN identifiers; access ports normally carry one VLAN."
       }
      }
     ],
     "clips": [
      { "id": "cn-l04-0", "start": 15482, "end": 16771, "thumb": "assets/videos/covers/cn-l04-1.jpg" },
      { "id": "cn-l04-1", "start": 8815, "end": 9523, "thumb": "assets/videos/covers/cn-l04-2.jpg" }
     ],
     "practice": {
      "prompt": "Draw Ethernet frame, WLAN BSS/ESS and two VLANs joined by a trunk; explain broadcast separation.",
      "solution": "Ethernet destination/source MAC, EtherType, payload, FCS. AP + stations=BSS; multiple BSS via DS=ESS. Trunk carries VLAN tags; inter-VLAN communication requires routing."
     }
    },
    {
     "id": "cn-l05",
     "title": "Multiplexing and spread spectrum",
     "minutes": 30,
     "intro": "Read the assigned pages and use the clips for clarification.",
     "notice": "Reading-only supplement: no substantive video segment verified.",
     "resources": [
      { "to": "textbook", "page": 5 }
     ],
     "topics": [
      {
       "id": "11",
       "title": "FDM, TDM, WDM",
       "objective": "Three diagrams, compare, synchronous/statistical TDM, basic numerical",
       "video": "—",
       "notes": "—",
       "coverage": "missing",
       "resources": [
        { "to": "textbook", "page": 5, "label": "Corrected textbook p. 5" }
       ],
       "quiz": {
        "q": "Which multiplexing separates optical wavelengths?",
        "options": [ "CSMA/CD", "TDM", "WDM" ],
        "correct": 2,
        "why": "WDM combines different optical wavelengths; TDM uses slots."
       }
      },
      {
       "id": "12",
       "title": "Spread spectrum",
       "objective": "FHSS/DSSS principle, benefits",
       "video": "—",
       "notes": "—",
       "coverage": "missing",
       "resources": [
        { "to": "textbook", "page": 5, "label": "Corrected textbook p. 5" }
       ],
       "quiz": {
        "q": "What does DSSS use to spread data?",
        "options": [ "A faster chip sequence", "An IP header", "A lower frequency only" ],
        "correct": 0,
        "why": "DSSS multiplies data by a known faster chip sequence."
       }
      }
     ],
     "clips": [],
     "practice": {
      "prompt": "Draw FDM/TDM/WDM; calculate four 5 kHz channels plus three 1 kHz guards; compare FHSS and DSSS.",
      "solution": "23 kHz. FDM frequency bands, TDM time slots, WDM wavelengths. FHSS hops frequency; DSSS spreads via chip code."
     }
    }
   ],
   "test": {
    "id": "test-1",
    "key": "1",
    "title": "Networking foundations mastery test",
    "minutes": 25,
    "pass": 17,
    "questions": [
     { "q": "Draw OSI and describe each layer.", "marks": 7, "a": "One mark per layer for name/function, include labels." },
     { "q": "Compare FDM/TDM/WDM, sketch each.", "marks": 5, "a": "Frequency bands, time slots, wavelengths; examples and diagrams." },
     { "q": "Explain VLAN access/trunk and router role.", "marks": 4, "a": "Separate broadcast domains; 802.1Q trunk; inter-VLAN routing." },
     { "q": "12-node mesh links; 12000 bits at 20 Mbps plus 300 km at 2×10^8 m/s.", "marks": 4, "a": "66 links; 0.6 ms transmission; 1.5 ms propagation; 2.1 ms total." }
    ]
   }
  },
  {
   "id": "cn-u2",
   "title": "Data Link Layer",
   "resources": [
    { "to": "chapter-2", "page": 1, "label": "Chapter PDF" }
   ],
   "lessons": [
    {
     "id": "cn-l06",
     "title": "Framing, parity, checksum and block code",
     "minutes": 40,
     "resources": [
      { "to": "textbook", "page": 6 }
     ],
     "topics": [
      {
       "id": "13",
       "title": "Data link and MAC fundamentals",
       "objective": "LLC/MAC roles and framing; fix bit stuffing rule",
       "video": "01:40:49–01:45:20; 04:39:31–04:51:00",
       "notes": "17,38–39",
       "coverage": "core",
       "clips": [ "cn-l06-0" ],
       "resources": [
        { "to": "textbook", "page": 6, "label": "Corrected textbook p. 6" },
        { "to": "notes", "page": 17 }
       ],
       "quiz": {
        "q": "After how many consecutive ones is a zero stuffed in HDLC body?",
        "options": [ "Five", "Six", "Eight" ],
        "correct": 0,
        "why": "A zero is inserted after five consecutive 1s; delimiters are not stuffed."
       }
      },
      {
       "id": "14",
       "title": "Error detection and correction fundamentals",
       "objective": "Detection vs correction; redundancy; limits of parity",
       "video": "03:48:44–04:18:02",
       "notes": "32–36",
       "coverage": "partial",
       "clips": [ "cn-l06-1" ],
       "resources": [
        { "to": "textbook", "page": 6, "label": "Corrected textbook p. 6" },
        { "to": "notes", "page": 32 }
       ],
       "quiz": {
        "q": "Even parity detects which bit-error counts?",
        "options": [ "All even counts", "Every possible error", "All odd counts" ],
        "correct": 2,
        "why": "An odd number of flips changes parity; even counts can evade it."
       }
      },
      {
       "id": "15",
       "title": "Block coding",
       "objective": "k data bits, n codeword bits, invalid codewords, coding rate, d_min",
       "video": "—",
       "notes": "—",
       "coverage": "missing",
       "resources": [
        { "to": "textbook", "page": 6, "label": "Corrected textbook p. 6" }
       ],
       "quiz": {
        "q": "What is code rate for a (7,4) block code?",
        "options": [ "3/7", "7/4", "4/7" ],
        "correct": 2,
        "why": "Rate = data bits k / codeword bits n."
       }
      }
     ],
     "clips": [
      { "id": "cn-l06-0", "start": 6049, "end": 6320, "thumb": "assets/videos/covers/cn-l06-1.jpg" },
      { "id": "cn-l06-1", "start": 13724, "end": 15482, "thumb": "assets/videos/covers/cn-l06-2.jpg" }
     ],
     "practice": {
      "prompt": "Stuff 0111111011111; explain parity, checksum, redundancy and block coding.",
      "solution": "011111010111110. Stuff zero after five ones. Parity detects odd flips; checksum uses end-around carry; n>k, rate k/n."
     }
    },
    {
     "id": "cn-l07",
     "title": "Hamming and CRC",
     "minutes": 45,
     "resources": [
      { "to": "textbook", "page": 7 }
     ],
     "topics": [
      {
       "id": "16",
       "title": "Hamming distance",
       "objective": "Add minimum distance, detection up to d_min−1 and correction floor((d_min−1)/2); Hamming code",
       "video": "03:50:59–03:52:51",
       "notes": "32",
       "coverage": "partial",
       "clips": [ "cn-l07-0" ],
       "resources": [
        { "to": "textbook", "page": 7, "label": "Corrected textbook p. 7" },
        { "to": "notes", "page": 32 }
       ],
       "quiz": {
        "q": "A code has minimum distance 5. How many errors can it correct?",
        "options": [ "4", "5", "2" ],
        "correct": 2,
        "why": "Correction bound floor((dmin−1)/2) = 2."
       }
      },
      {
       "id": "17",
       "title": "CRC",
       "objective": "Polynomial XOR division, check zero remainder",
       "video": "04:08:39–04:18:02",
       "notes": "35–36",
       "coverage": "core",
       "clips": [ "cn-l07-1" ],
       "resources": [
        { "to": "textbook", "page": 7, "label": "Corrected textbook p. 7" },
        { "to": "notes", "page": 35 }
       ],
       "quiz": {
        "q": "CRC performs division using which operation?",
        "options": [ "AND only", "XOR", "Decimal carry addition" ],
        "correct": 1,
        "why": "Modulo-two polynomial subtraction and addition use XOR."
       }
      }
     ],
     "clips": [
      { "id": "cn-l07-0", "start": 13859, "end": 13971, "thumb": "assets/videos/covers/cn-l07-1.jpg" },
      { "id": "cn-l07-1", "start": 14919, "end": 15482, "thumb": "assets/videos/covers/cn-l07-2.jpg" }
     ],
     "practice": {
      "prompt": "Encode 1101 even Hamming(7,4); CRC data 1011 with generator 1101.",
      "solution": "Hamming p1=1,p2=0,p4=0; codeword 1010101. CRC append 000, XOR divide, remainder 100; transmit 1011100."
     }
    },
    {
     "id": "cn-l08",
     "title": "Sliding windows and ARQ",
     "minutes": 65,
     "resources": [
      { "to": "textbook", "page": 8 }
     ],
     "topics": [
      {
       "id": "18",
       "title": "Stop-and-Wait and ARQ",
       "objective": "Lost frame, lost ACK, delayed ACK, efficiency",
       "video": "02:38:43–03:12:25",
       "notes": "23–27",
       "coverage": "core",
       "clips": [ "cn-l08-0" ],
       "resources": [
        { "to": "textbook", "page": 8, "label": "Corrected textbook p. 8" },
        { "to": "notes", "page": 23 }
       ],
       "quiz": {
        "q": "What happens when a Stop-and-Wait ACK is lost?",
        "options": [ "Sender changes sequence without ACK", "Receiver delivers duplicate data", "Sender times out and retransmits same sequence" ],
        "correct": 2,
        "why": "Receiver suppresses duplicate delivery and repeats acknowledgment."
       }
      },
      {
       "id": "19",
       "title": "Sliding window and Go-Back-N ARQ",
       "objective": "N≤2^m−1; cumulative ACK, window and throughput",
       "video": "03:12:25–03:37:39",
       "notes": "28–30",
       "coverage": "core",
       "clips": [ "cn-l08-1" ],
       "resources": [
        { "to": "textbook", "page": 8, "label": "Corrected textbook p. 8" },
        { "to": "notes", "page": 28 }
       ],
       "quiz": {
        "q": "Maximum Go-Back-N window with 3 sequence bits?",
        "options": [ "8", "4", "7" ],
        "correct": 2,
        "why": "GBN W ≤ 2^m−1 = 7."
       }
      },
      {
       "id": "20",
       "title": "Selective Repeat ARQ",
       "objective": "N≤2^(m−1), buffering, selective ACK/retransmission",
       "video": "03:37:39–03:48:09",
       "notes": "30–31",
       "coverage": "core",
       "clips": [ "cn-l08-2" ],
       "resources": [
        { "to": "textbook", "page": 8, "label": "Corrected textbook p. 8" },
        { "to": "notes", "page": 30 }
       ],
       "quiz": {
        "q": "Maximum equal Selective Repeat window with 3 bits?",
        "options": [ "7", "8", "4" ],
        "correct": 2,
        "why": "SR W ≤ 2^(m−1) = 4 to distinguish old and new frames."
       }
      },
      {
       "id": "21",
       "title": "Piggybacking",
       "objective": "ACK sharing reverse data; delayed ACK timer",
       "video": "02:49:25–02:51:19; 03:48:39",
       "notes": "24,31",
       "coverage": "core",
       "resources": [
        { "to": "textbook", "page": 8, "label": "Corrected textbook p. 8" },
        { "to": "notes", "page": 24 }
       ],
       "quiz": {
        "q": "What is piggybacking?",
        "options": [ "ACK carried with reverse data", "Adding parity bits", "Duplicate frame transmission" ],
        "correct": 0,
        "why": "It reduces standalone ACK transmissions; delayed ACK timer still needed."
       }
      }
     ],
     "clips": [
      { "id": "cn-l08-0", "start": 9523, "end": 11545, "thumb": "assets/videos/covers/cn-l08-1.jpg" },
      { "id": "cn-l08-1", "start": 11545, "end": 13059, "thumb": "assets/videos/covers/cn-l08-2.jpg" },
      { "id": "cn-l08-2", "start": 13059, "end": 13689, "thumb": "assets/videos/covers/cn-l08-3.jpg" }
     ],
     "practice": {
      "prompt": "Draw lost ACK and lost-frame timelines; compare GBN/SR, derive window limits; compute W=8, a=10 utilization.",
      "solution": "GBN receiver window 1, repeats outstanding; SR buffers/retransmits selectively. Max GBN 2^m−1, SR 2^(m−1). U=min(1,8/21)=38.1%. Piggyback ACK on reverse data."
     }
    },
    {
     "id": "cn-l09",
     "title": "ALOHA, CSMA/CD, CSMA/CA and CDMA",
     "minutes": 45,
     "resources": [
      { "to": "textbook", "page": 9 }
     ],
     "topics": [
      {
       "id": "22",
       "title": "Random access, pure/slotted ALOHA",
       "objective": "Vulnerable time and max throughput; add formula practice",
       "video": "01:45:20–02:03:31",
       "notes": "18–19",
       "coverage": "core",
       "clips": [ "cn-l09-0" ],
       "resources": [
        { "to": "textbook", "page": 9, "label": "Corrected textbook p. 9" },
        { "to": "notes", "page": 18 }
       ],
       "quiz": {
        "q": "Vulnerable period of pure ALOHA?",
        "options": [ "2T", "4T", "T" ],
        "correct": 0,
        "why": "Pure allows arbitrary starts, giving overlap window 2T; slotted T."
       }
      },
      {
       "id": "23",
       "title": "CSMA and CSMA/CD",
       "objective": "Persistence, min frame length",
       "video": "02:03:31–02:26:55",
       "notes": "20–21",
       "coverage": "core",
       "clips": [ "cn-l09-1" ],
       "resources": [
        { "to": "textbook", "page": 9, "label": "Corrected textbook p. 9" },
        { "to": "notes", "page": 20 }
       ],
       "quiz": {
        "q": "Minimum theoretical CSMA/CD frame length?",
        "options": [ "Tp / rate", "2Tp × rate", "Rate / RTT" ],
        "correct": 1,
        "why": "Transmission must last at least worst-case round-trip propagation."
       }
      },
      {
       "id": "24",
       "title": "CSMA/CA; official text prints CDMA/CA",
       "objective": "CSMA/CA is taught. Treat printed CDMA/CA as likely typo but learn CDMA separately to hedge",
       "video": "02:26:55–02:38:43",
       "notes": "22",
       "coverage": "partial",
       "clips": [ "cn-l09-2" ],
       "resources": [
        { "to": "textbook", "page": 9, "label": "Corrected textbook p. 9" },
        { "to": "notes", "page": 22 }
       ],
       "quiz": {
        "q": "Which protocol mitigates hidden terminals with RTS/CTS?",
        "options": [ "CSMA/CD", "CSMA/CA", "Pure ALOHA" ],
        "correct": 1,
        "why": "RTS/CTS reserve medium; collision avoidance not collision detection. CDMA uses spreading codes."
       }
      }
     ],
     "clips": [
      { "id": "cn-l09-0", "start": 6320, "end": 7411, "thumb": "assets/videos/covers/cn-l09-1.jpg" },
      { "id": "cn-l09-1", "start": 7411, "end": 8815, "thumb": "assets/videos/covers/cn-l09-2.jpg" },
      { "id": "cn-l09-2", "start": 8815, "end": 9523, "thumb": "assets/videos/covers/cn-l09-3.jpg" }
     ],
     "practice": {
      "prompt": "Derive ALOHA maxima; calculate frame minimum at 100 Mbps, Tp=3 μs; compare collision strategies.",
      "solution": "Pure S=Ge^(−2G), max 1/(2e); slotted max 1/e. 2TpR=600 bits. CD detects and backs off; CA senses/backoff/ACK, optional RTS/CTS; CDMA distinct spreading codes."
     }
    }
   ],
   "test": {
    "id": "test-2",
    "key": "2",
    "title": "Data Link Layer mastery test",
    "minutes": 25,
    "pass": 17,
    "questions": [
     { "q": "Compare GBN and SR for m=4.", "marks": 5, "a": "GBN max15, receiver1, cumulative ACK, resend outstanding. SR max8, selective ACK/buffer." },
     { "q": "Hamming encode 1101, even; CRC 1011 with 1101.", "marks": 7, "a": "1010101; CRC remainder 100, codeword 1011100. Show parity/XOR steps." },
     { "q": "Pure/slotted ALOHA at G=0.5.", "marks": 4, "a": "0.5e^-1=.184; 0.5e^-0.5=.303; vulnerable 2T/T." },
     { "q": "Explain hidden terminal and RTS/CTS.", "marks": 4, "a": "Two senders not hearing each other collide at AP; RTS/CTS reserves, ACK confirms." }
    ]
   }
  },
  {
   "id": "cn-u3",
   "title": "Network Layer",
   "resources": [
    { "to": "chapter-3", "page": 1, "label": "Chapter PDF" }
   ],
   "lessons": [
    {
     "id": "cn-l10",
     "title": "Switching, delivery and forwarding",
     "minutes": 35,
     "resources": [
      { "to": "textbook", "page": 11 }
     ],
     "topics": [
      {
       "id": "25",
       "title": "Switching",
       "objective": "Message/circuit/packet, virtual circuit/datagram",
       "video": "01:24:00–01:40:49",
       "notes": "14–16",
       "coverage": "core",
       "clips": [ "cn-l10-0" ],
       "resources": [
        { "to": "textbook", "page": 11, "label": "Corrected textbook p. 11" },
        { "to": "notes", "page": 14 }
       ],
       "quiz": {
        "q": "Which switching establishes a dedicated path first?",
        "options": [ "Circuit", "Message", "Datagram" ],
        "correct": 0,
        "why": "Circuit reserves resources before data transfer."
       }
      },
      {
       "id": "32",
       "title": "Delivery and forwarding",
       "objective": "Direct/indirect delivery, next hop, longest-prefix match, default route",
       "video": "05:40:45–05:45:10; 08:06:40–08:12:30",
       "notes": "14,44,64",
       "coverage": "partial",
       "clips": [ "cn-l10-1" ],
       "resources": [
        { "to": "textbook", "page": 11, "label": "Corrected textbook p. 11" },
        { "to": "notes", "page": 14 }
       ],
       "quiz": {
        "q": "Which matching route wins: /8, /16, /24?",
        "options": [ "/24", "/8", "/16" ],
        "correct": 0,
        "why": "Longest matching prefix selects most specific destination network."
       }
      }
     ],
     "clips": [
      { "id": "cn-l10-0", "start": 5040, "end": 6049, "thumb": "assets/videos/covers/cn-l10-1.jpg" },
      { "id": "cn-l10-1", "start": 20445, "end": 20710, "thumb": "assets/videos/covers/cn-l10-2.jpg" }
     ],
     "practice": {
      "prompt": "Compare circuit/datagram/virtual circuit/message; choose longest-prefix route for 10.2.3.79 among /8, /16, /24.",
      "solution": "Circuit reserves; message stores entire; datagram independent; VC logical path. Direct uses on-link next hop; indirect via router, /24 wins."
     }
    },
    {
     "id": "cn-l11",
     "title": "Addressing and subnetting",
     "minutes": 70,
     "resources": [
      { "to": "textbook", "page": 12 }
     ],
     "topics": [
      {
       "id": "26",
       "title": "IPv4 logical addressing",
       "objective": "Classful, FLSM/VLSM, CIDR, network/broadcast/host range",
       "video": "05:45:10–06:54:04",
       "notes": "45–55",
       "coverage": "core",
       "clips": [ "cn-l11-0" ],
       "resources": [
        { "to": "textbook", "page": 12, "label": "Corrected textbook p. 12" },
        { "to": "notes", "page": 45 }
       ],
       "quiz": {
        "q": "Network of 192.168.1.130/26?",
        "options": [ "192.168.1.64", "192.168.1.130", "192.168.1.128" ],
        "correct": 2,
        "why": "/26 block 64; 130 falls in 128–191."
       }
      }
     ],
     "clips": [
      { "id": "cn-l11-0", "start": 20710, "end": 24844, "thumb": "assets/videos/covers/cn-l11-1.jpg" }
     ],
     "practice": {
      "prompt": "Find network, broadcast and usable range of 205.16.37.39/28; allocate /24 to 100,50,25,10 hosts.",
      "solution": "/28 .32–.47; hosts .33–.46. VLSM allocate .0/25,.128/26,.192/27,.224/28 in order; unused .240/28."
     }
    },
    {
     "id": "cn-l12",
     "title": "IPv4/IPv6 and fragmentation",
     "minutes": 50,
     "resources": [
      { "to": "textbook", "page": 13 }
     ],
     "topics": [
      {
       "id": "27",
       "title": "IPv4 datagram",
       "objective": "Header, fragmentation, TTL, checksum; correct mistakes",
       "video": "06:54:04–07:31:20",
       "notes": "56–60",
       "coverage": "core",
       "clips": [ "cn-l12-0" ],
       "resources": [
        { "to": "textbook", "page": 13, "label": "Corrected textbook p. 13" },
        { "to": "notes", "page": 56 }
       ],
       "quiz": {
        "q": "IPv4 fragment offset units?",
        "options": [ "32 bytes", "8 bytes", "1 byte" ],
        "correct": 1,
        "why": "Offset is in 8-byte payload units, not header units."
       }
      },
      {
       "id": "28",
       "title": "IPv6 logical addressing",
       "objective": "Header covered, add 128-bit notation/compression, address types, differences; fix errors",
       "video": "07:31:20–07:39:42",
       "notes": "60–61",
       "coverage": "partial",
       "clips": [ "cn-l12-1" ],
       "resources": [
        { "to": "textbook", "page": 13, "label": "Corrected textbook p. 13" },
        { "to": "notes", "page": 60 }
       ],
       "quiz": {
        "q": "IPv6 base header size?",
        "options": [ "40 bytes", "60 bytes", "20 bytes" ],
        "correct": 0,
        "why": "IPv6 addresses are 128-bit; fixed 40-byte base header."
       }
      }
     ],
     "clips": [
      { "id": "cn-l12-0", "start": 24844, "end": 27080, "thumb": "assets/videos/covers/cn-l12-1.jpg" },
      { "id": "cn-l12-1", "start": 27080, "end": 27582, "thumb": "assets/videos/covers/cn-l12-2.jpg" }
     ],
     "practice": {
      "prompt": "Fragment 4000 B packet with 20 B header, MTU 1500. Compare IPv4 and IPv6 headers and compress 2001:0db8:0:0:0:0:0:1.",
      "solution": "Payload 3980 splits 1480,1480,1020; offsets 0,185,370; MF 1,1,0. IPv4 32-bit variable header; IPv6 128-bit fixed 40 B no router fragmentation. 2001:db8::1."
     }
    },
    {
     "id": "cn-l13",
     "title": "ARP, RARP, BOOTP and DHCP",
     "minutes": 35,
     "resources": [
      { "to": "textbook", "page": 14 }
     ],
     "topics": [
      {
       "id": "29",
       "title": "ARP and RARP",
       "objective": "Local address resolution and legacy RARP",
       "video": "07:39:42–07:49:42 (RARP 07:45:03)",
       "notes": "62",
       "coverage": "core",
       "clips": [ "cn-l13-0" ],
       "resources": [
        { "to": "textbook", "page": 14, "label": "Corrected textbook p. 14" },
        { "to": "notes", "page": 62 }
       ],
       "quiz": {
        "q": "What does ARP resolve?",
        "options": [ "MAC to DNS name", "Domain name to IP", "IPv4 address to MAC on local link" ],
        "correct": 2,
        "why": "ARP broadcasts locally for the next-hop IPv4 to MAC mapping."
       }
      },
      {
       "id": "30",
       "title": "BOOTP",
       "objective": "Static boot configuration, comparison with RARP/DHCP",
       "video": "—",
       "notes": "—",
       "coverage": "missing",
       "resources": [
        { "to": "textbook", "page": 14, "label": "Corrected textbook p. 14" }
       ],
       "quiz": {
        "q": "What is BOOTP used for?",
        "options": [ "Email retrieval", "Boot and network configuration", "Congestion control" ],
        "correct": 1,
        "why": "BOOTP supplies boot/server configuration, typically static."
       }
      },
      {
       "id": "31",
       "title": "DHCP",
       "objective": "DORA, leasing and client state diagram, UDP 67/68",
       "video": "10:10–10:11 protocol table only",
       "notes": "80",
       "coverage": "partial",
       "resources": [
        { "to": "textbook", "page": 14, "label": "Corrected textbook p. 14" },
        { "to": "notes", "page": 80 }
       ],
       "quiz": {
        "q": "Order of DHCP initial exchange?",
        "options": [ "Request, ACK, Discover, Offer", "Offer, Discover, ACK, Request", "Discover, Offer, Request, ACK" ],
        "correct": 2,
        "why": "DORA; UDP 67/68 and leases."
       }
      }
     ],
     "clips": [
      { "id": "cn-l13-0", "start": 27582, "end": 28182, "thumb": "assets/videos/covers/cn-l13-1.jpg" }
     ],
     "practice": {
      "prompt": "Explain address mapping and draw DHCP DORA plus leasing state transitions.",
      "solution": "ARP IPv4→MAC; RARP legacy reverse; BOOTP boot config; DHCP dynamic lease UDP67/68. INIT→SELECTING→REQUESTING→BOUND; T1 renew, T2 rebind, expiry stop using address."
     }
    },
    {
     "id": "cn-l14",
     "title": "Routing algorithms and protocols",
     "minutes": 55,
     "resources": [
      { "to": "textbook", "page": 15 }
     ],
     "topics": [
      {
       "id": "33",
       "title": "Unicast routing protocols",
       "objective": "DVR and LSR numericals strong; add RIP, OSPF, BGP basics, AS, count-to-infinity remedies",
       "video": "08:12:30–08:43:58 (LSR 08:32:42)",
       "notes": "44,64–68",
       "coverage": "partial",
       "clips": [ "cn-l14-0" ],
       "resources": [
        { "to": "textbook", "page": 15, "label": "Corrected textbook p. 15" },
        { "to": "notes", "page": 44 }
       ],
       "quiz": {
        "q": "Which algorithm does link-state routing use?",
        "options": [ "Bellman-Ford", "CRC", "Dijkstra" ],
        "correct": 2,
        "why": "Link state uses topology and Dijkstra; distance vector uses Bellman-Ford."
       }
      }
     ],
     "clips": [
      { "id": "cn-l14-0", "start": 29550, "end": 31438, "thumb": "assets/videos/covers/cn-l14-1.jpg" }
     ],
     "practice": {
      "prompt": "For A–B=1, B–C=2, A–C=6, B–D=7, C–D=1, determine Dijkstra distances. Explain count-to-infinity.",
      "solution": "From A: B1,C3,D4, next hop B. DVR stale vectors create loops; split horizon, poison reverse, triggered updates. RIP distance vector, OSPF link state, BGP path vector."
     }
    }
   ],
   "test": {
    "id": "test-3",
    "key": "3",
    "title": "Network Layer mastery test",
    "minutes": 25,
    "pass": 17,
    "questions": [
     { "q": "Find 192.168.36.201/26 network/broadcast/hosts.", "marks": 5, "a": ".192/.255/.193–.254; mask .192." },
     { "q": "Fragment 2500 B with H=20,MTU620.", "marks": 5, "a": "600,600,600,600,80; offsets 0,75,150,225,300; MF1,1,1,1,0." },
     { "q": "Explain DHCP lease states and DORA.", "marks": 5, "a": "INIT, SELECTING, REQUESTING, BOUND, T1 renew, T2 rebind, expiry; DORA." },
     { "q": "Compare DVR and LSR, count-to-infinity remedies.", "marks": 5, "a": "Bellman-Ford vs Dijkstra, neighbor vector vs topology. Split horizon, poison reverse, triggered updates." }
    ]
   }
  },
  {
   "id": "cn-u4",
   "title": "Transport Layer",
   "resources": [
    { "to": "chapter-4", "page": 1, "label": "Chapter PDF" }
   ],
   "lessons": [
    {
     "id": "cn-l15",
     "title": "Process delivery, ports and UDP",
     "minutes": 25,
     "resources": [
      { "to": "textbook", "page": 17 }
     ],
     "topics": [
      {
       "id": "34",
       "title": "Process-to-process communication",
       "objective": "Ports, socket, multiplex/demultiplex",
       "video": "08:43:58–08:50:30",
       "notes": "68–69",
       "coverage": "core",
       "clips": [ "cn-l15-0" ],
       "resources": [
        { "to": "textbook", "page": 17, "label": "Corrected textbook p. 17" },
        { "to": "notes", "page": 68 }
       ],
       "quiz": {
        "q": "Transport ports are how many bits?",
        "options": [ "16", "32", "48" ],
        "correct": 0,
        "why": "Ports identify processes; endpoint plus IP identifies a socket."
       }
      },
      {
       "id": "36",
       "title": "UDP",
       "objective": "Header, checksum, comparison with TCP",
       "video": "09:41:23–09:48:32",
       "notes": "77–78",
       "coverage": "core",
       "clips": [ "cn-l15-1" ],
       "resources": [
        { "to": "textbook", "page": 17, "label": "Corrected textbook p. 17" },
        { "to": "notes", "page": 77 }
       ],
       "quiz": {
        "q": "UDP length 48 B means payload size?",
        "options": [ "28 B", "48 B", "40 B" ],
        "correct": 2,
        "why": "UDP header is 8 bytes."
       }
      }
     ],
     "clips": [
      { "id": "cn-l15-0", "start": 31438, "end": 31830, "thumb": "assets/videos/covers/cn-l15-1.jpg" },
      { "id": "cn-l15-1", "start": 34883, "end": 35312, "thumb": "assets/videos/covers/cn-l15-2.jpg" }
     ],
     "practice": {
      "prompt": "Draw UDP header; compare host vs process delivery; explain checksum limitations.",
      "solution": "16-bit ports multiplex processes, IP handles host delivery. UDP source/destination ports, length, checksum; 8 B header. Checksum misses compensating errors, not correction/authentication."
     }
    },
    {
     "id": "cn-l16",
     "title": "TCP header, reliability and connection",
     "minutes": 50,
     "resources": [
      { "to": "textbook", "page": 17 }
     ],
     "topics": [
      {
       "id": "35",
       "title": "TCP",
       "objective": "Header, byte sequence/ACK, three-way opening, termination, window, retransmission",
       "video": "08:50:30–09:41:23",
       "notes": "70–76",
       "coverage": "core",
       "clips": [ "cn-l16-0" ],
       "resources": [
        { "to": "textbook", "page": 17, "label": "Corrected textbook p. 17" },
        { "to": "notes", "page": 70 }
       ],
       "quiz": {
        "q": "TCP data starts at seq 1001 and contains 400 bytes. Next ACK?",
        "options": [ "1401", "1400", "1001" ],
        "correct": 0,
        "why": "ACK is next expected byte: 1001+400."
       }
      }
     ],
     "clips": [
      { "id": "cn-l16-0", "start": 31830, "end": 34883, "thumb": "assets/videos/covers/cn-l16-1.jpg" }
     ],
     "practice": {
      "prompt": "Draw opening and closing; SYNs x=40,y=90, client sends 500 bytes. Find ACK.",
      "solution": "SYN40; SYN+ACK90 ACK41; ACK seq41 ack91; bytes41–540; ACK541. FIN consumes one sequence; rwnd/cwnd restrict outstanding data."
     }
    },
    {
     "id": "cn-l17",
     "title": "SCTP",
     "minutes": 20,
     "intro": "Read the assigned pages and use the clips for clarification.",
     "notice": "Reading-only supplement: no substantive video segment verified.",
     "resources": [
      { "to": "textbook", "page": 18 }
     ],
     "topics": [
      {
       "id": "37",
       "title": "SCTP",
       "objective": "Association, multistreaming, multihoming, 4-way setup, compare UDP/TCP/SCTP",
       "video": "—",
       "notes": "—",
       "coverage": "missing",
       "resources": [
        { "to": "textbook", "page": 18, "label": "Corrected textbook p. 18" }
       ],
       "quiz": {
        "q": "Which SCTP feature reduces cross-stream blocking?",
        "options": [ "One global byte stream", "Circuit reservation", "Multistreaming" ],
        "correct": 2,
        "why": "SCTP has independent streams and also supports multihoming."
       }
      }
     ],
     "clips": [],
     "practice": {
      "prompt": "Draw association opening, explain multistreaming, multihoming and message boundaries.",
      "solution": "INIT, INIT ACK(cookie), COOKIE ECHO, COOKIE ACK. Independent streams reduce cross-stream blocking; alternate IP paths aid resilience; messages preserved."
     }
    },
    {
     "id": "cn-l18",
     "title": "Congestion, QoS and shaping",
     "minutes": 45,
     "resources": [
      { "to": "textbook", "page": 19 }
     ],
     "topics": [
      {
       "id": "38",
       "title": "Congestion control",
       "objective": "Lecture slow start, congestion avoidance, reaction; make independent notes and diagram",
       "video": "09:48:32–09:55:06",
       "notes": "7,68 (outline only)",
       "coverage": "core",
       "clips": [ "cn-l18-0" ],
       "resources": [
        { "to": "textbook", "page": 19, "label": "Corrected textbook p. 19" },
        { "to": "notes", "page": 7 }
       ],
       "quiz": {
        "q": "Classic TCP congestion avoidance increases cwnd how?",
        "options": [ "Never changes", "About 1 MSS per RTT", "Doubles always" ],
        "correct": 1,
        "why": "Slow start roughly doubles; avoidance additive; losses trigger reduction."
       }
      },
      {
       "id": "39",
       "title": "QoS",
       "objective": "Delay, jitter, bandwidth, loss, reliability; scheduling/shaping/reservation",
       "video": "—",
       "notes": "—",
       "coverage": "missing",
       "resources": [
        { "to": "textbook", "page": 19, "label": "Corrected textbook p. 19" }
       ],
       "quiz": {
        "q": "Which metric measures variation in delay?",
        "options": [ "TTL", "Jitter", "Bandwidth" ],
        "correct": 1,
        "why": "Jitter is delay variation, critical for real-time traffic."
       }
      },
      {
       "id": "40",
       "title": "Leaky bucket and token bucket",
       "objective": "Algorithms, diagrams, comparison, burst/constant-rate numericals",
       "video": "—",
       "notes": "—",
       "coverage": "missing",
       "resources": [
        { "to": "textbook", "page": 19, "label": "Corrected textbook p. 19" }
       ],
       "quiz": {
        "q": "Token bucket initially B=2 MB, r=1 MB/s, t=3 s. Bound?",
        "options": [ "2 MB", "3 MB", "5 MB" ],
        "correct": 2,
        "why": "Conforming data ≤ B+rt = 5 MB assuming sufficient peak link rate."
       }
      }
     ],
     "clips": [
      { "id": "cn-l18-0", "start": 35312, "end": 35706, "thumb": "assets/videos/covers/cn-l18-1.jpg" }
     ],
     "practice": {
      "prompt": "Draw classical Reno and leaky/token bucket; B=800 KB,r=200 KB/s,t=4 s.",
      "solution": "Slow start doubling, congestion avoidance +1 MSS/RTT, timeout reduces cwnd. QoS delay/jitter/loss/rate. Token B+rt=1600 KB; leaky drains fixed rate when queued."
     }
    }
   ],
   "test": {
    "id": "test-4",
    "key": "4",
    "title": "Transport Layer mastery test",
    "minutes": 25,
    "pass": 17,
    "questions": [
     { "q": "TCP opening with x=1000,y=2000; ACK after 400 bytes.", "marks": 5, "a": "SYN1000; SYNACK2000/1001; ACK1001/2001; data1001–1400; ACK1401." },
     { "q": "Explain SCTP cookie handshake and features.", "marks": 5, "a": "INIT, INIT ACK, COOKIE ECHO, COOKIE ACK; multistreaming, multihoming." },
     { "q": "Compare congestion and flow control and Reno phases.", "marks": 5, "a": "cwnd vs rwnd; slow start, avoidance, fast retransmit/recovery, timeout." },
     { "q": "Compare leaky/token bucket; B800 KB/r200 KB/s over 4s.", "marks": 5, "a": "Fixed drain vs credit accumulation and bursts; 1600 KB with full initial bucket and adequate peak." }
    ]
   }
  },
  {
   "id": "cn-u5",
   "title": "Application Layer & Security",
   "resources": [
    { "to": "chapter-5", "page": 1, "label": "Chapter PDF" }
   ],
   "lessons": [
    {
     "id": "cn-l19",
     "title": "DNS, DDNS, TELNET and HTTP",
     "minutes": 35,
     "resources": [
      { "to": "textbook", "page": 21 }
     ],
     "topics": [
      {
       "id": "41",
       "title": "DNS / domain name space",
       "objective": "Hierarchy, iterative/recursive, record types; UDP/TCP 53",
       "video": "10:11:52–10:19:13",
       "notes": "1,80–81",
       "coverage": "core",
       "clips": [ "cn-l19-0" ],
       "resources": [
        { "to": "textbook", "page": 21, "label": "Corrected textbook p. 21" },
        { "to": "notes", "page": 1 }
       ],
       "quiz": {
        "q": "DNS record identifying mail exchanger?",
        "options": [ "MX", "PTR", "A" ],
        "correct": 0,
        "why": "MX identifies mail server; A IPv4, PTR reverse."
       }
      },
      {
       "id": "42",
       "title": "DDNS",
       "objective": "Dynamic updates vs normal DNS; use case",
       "video": "—",
       "notes": "—",
       "coverage": "missing",
       "resources": [
        { "to": "textbook", "page": 21, "label": "Corrected textbook p. 21" }
       ],
       "quiz": {
        "q": "What does DDNS change?",
        "options": [ "TCP header width", "MAC frame format", "DNS records dynamically" ],
        "correct": 2,
        "why": "DDNS updates names when addresses change; DHCP assigns configuration."
       }
      },
      {
       "id": "43",
       "title": "TELNET",
       "objective": "Remote terminal, NVT, TCP 23, plaintext vs SSH",
       "video": "10:10–10:11 protocol table only",
       "notes": "80",
       "coverage": "partial",
       "resources": [
        { "to": "textbook", "page": 21, "label": "Corrected textbook p. 21" },
        { "to": "notes", "page": 80 }
       ],
       "quiz": {
        "q": "TELNET default transport port?",
        "options": [ "UDP 53", "TCP 443", "TCP 23" ],
        "correct": 2,
        "why": "TELNET remote terminal via NVT; ordinarily plaintext."
       }
      },
      {
       "id": "46",
       "title": "WWW and HTTP",
       "objective": "WWW/URL/browser/server, requests/responses, methods/status codes",
       "video": "10:19:13–10:23:00",
       "notes": "82",
       "coverage": "partial",
       "clips": [ "cn-l19-1" ],
       "resources": [
        { "to": "textbook", "page": 21, "label": "Corrected textbook p. 21" },
        { "to": "notes", "page": 82 }
       ],
       "quiz": {
        "q": "HTTP status 404 means?",
        "options": [ "Created", "Server unavailable", "Not found" ],
        "correct": 2,
        "why": "404 is resource not found; 201 created, 503 unavailable."
       }
      }
     ],
     "clips": [
      { "id": "cn-l19-0", "start": 36712, "end": 37153, "thumb": "assets/videos/covers/cn-l19-1.jpg" },
      { "id": "cn-l19-1", "start": 37153, "end": 37380, "thumb": "assets/videos/covers/cn-l19-2.jpg" }
     ],
     "practice": {
      "prompt": "Draw DNS tree/lookup, explain DDNS and TELNET NVT, request/response HTTP.",
      "solution": "Resolver follows root→TLD→authority, DNS UDP/TCP53. DDNS updates record; TELNET TCP23 plaintext. HTTP stateless methods and statuses, GET/200 etc."
     }
    },
    {
     "id": "cn-l20",
     "title": "E-mail, FTP and SNMP",
     "minutes": 35,
     "resources": [
      { "to": "textbook", "page": 22 }
     ],
     "topics": [
      {
       "id": "44",
       "title": "E-mail",
       "objective": "SMTP, POP3, MIME; add IMAP role",
       "video": "10:24:56–10:30:00",
       "notes": "83–84",
       "coverage": "core",
       "clips": [ "cn-l20-0" ],
       "resources": [
        { "to": "textbook", "page": 22, "label": "Corrected textbook p. 22" },
        { "to": "notes", "page": 83 }
       ],
       "quiz": {
        "q": "Which retrieves and synchronizes server mail folders?",
        "options": [ "ARP", "IMAP", "SMTP" ],
        "correct": 1,
        "why": "SMTP sends; IMAP synchronizes; POP3 typically downloads."
       }
      },
      {
       "id": "45",
       "title": "FTP",
       "objective": "Control vs data connection, active/passive, transfer modes",
       "video": "10:23:00–10:24:56",
       "notes": "83",
       "coverage": "partial",
       "clips": [ "cn-l20-1" ],
       "resources": [
        { "to": "textbook", "page": 22, "label": "Corrected textbook p. 22" },
        { "to": "notes", "page": 83 }
       ],
       "quiz": {
        "q": "FTP control connection port?",
        "options": [ "TCP 21", "TCP 20 always", "UDP 21" ],
        "correct": 0,
        "why": "FTP control uses 21; active data traditionally server port 20."
       }
      },
      {
       "id": "47",
       "title": "SNMP",
       "objective": "Manager/agent/MIB, GET/SET/Trap, UDP 161/162",
       "video": "—",
       "notes": "—",
       "coverage": "missing",
       "resources": [
        { "to": "textbook", "page": 22, "label": "Corrected textbook p. 22" }
       ],
       "quiz": {
        "q": "SNMP manager sends GET to which usual UDP port?",
        "options": [ "162", "161", "67" ],
        "correct": 1,
        "why": "161 queries; 162 notifications."
       }
      }
     ],
     "clips": [
      { "id": "cn-l20-0", "start": 37496, "end": 37800, "thumb": "assets/videos/covers/cn-l20-1.jpg" },
      { "id": "cn-l20-1", "start": 37380, "end": 37496, "thumb": "assets/videos/covers/cn-l20-2.jpg" }
     ],
     "practice": {
      "prompt": "Draw mail path, distinguish FTP data/control, draw SNMP manager-agent.",
      "solution": "SMTP sends; POP3 downloads; IMAP syncs; MIME attachments. TCP21 control and separate active/passive data. Manager GET/SET via UDP161; agent TRAP UDP162; MIB/OID."
     }
    },
    {
     "id": "cn-l21",
     "title": "Bluetooth, firewalls and cryptography",
     "minutes": 40,
     "resources": [
      { "to": "textbook", "page": 23 }
     ],
     "topics": [
      {
       "id": "48",
       "title": "Bluetooth",
       "objective": "Classic piconet, scatternet, radio/baseband/L2CAP protocol stack",
       "video": "—",
       "notes": "—",
       "coverage": "missing",
       "resources": [
        { "to": "textbook", "page": 23, "label": "Corrected textbook p. 23" }
       ],
       "quiz": {
        "q": "Classic Bluetooth piconet has how many active peripherals at most?",
        "options": [ "1", "7", "16" ],
        "correct": 1,
        "why": "One central coordinates up to seven active peripherals in classic operation."
       }
      },
      {
       "id": "49",
       "title": "Firewalls",
       "objective": "Packet filter, stateful, application proxy, diagram and limits",
       "video": "—",
       "notes": "—",
       "coverage": "missing",
       "resources": [
        { "to": "textbook", "page": 23, "label": "Corrected textbook p. 23" }
       ],
       "quiz": {
        "q": "Which firewall tracks connection state?",
        "options": [ "Stateless packet filter", "Stateful firewall", "Repeater" ],
        "correct": 1,
        "why": "Stateful inspection follows connection state; proxy mediates application traffic."
       }
      },
      {
       "id": "50",
       "title": "Basic cryptography",
       "objective": "CIA, symmetric vs asymmetric, hash, digital signature, key usage",
       "video": "10:02:10–10:09:51 (encryption portion)",
       "notes": "79",
       "coverage": "partial",
       "clips": [ "cn-l21-0" ],
       "resources": [
        { "to": "textbook", "page": 23, "label": "Corrected textbook p. 23" },
        { "to": "notes", "page": 79 }
       ],
       "quiz": {
        "q": "Which key is used for signing a digital signature?",
        "options": [ "Recipient public key", "Shared MAC address", "Signer's private key" ],
        "correct": 2,
        "why": "Sign with private key; verify with public key. Encryption does not alone guarantee authenticity."
       }
      }
     ],
     "clips": [
      { "id": "cn-l21-0", "start": 36130, "end": 36591, "thumb": "assets/videos/covers/cn-l21-1.jpg" }
     ],
     "practice": {
      "prompt": "Draw piconet and firewall; compare packet/stateful/proxy, symmetric/asymmetric and signature.",
      "solution": "Classic central plus up to 7 active peripherals; stateful tracks connection, proxy mediates apps. AES shared secret; RSA keypair; signature private sign/public verify; hash alone no authentication."
     }
    }
   ],
   "test": {
    "id": "test-5",
    "key": "5",
    "title": "Application Layer & Security mastery test",
    "minutes": 25,
    "pass": 17,
    "questions": [
     { "q": "DNS hierarchy and iterative/recursive; DDNS.", "marks": 5, "a": "Root/TLD/authority; recursive returns final, iterative referral; dynamic record updates." },
     { "q": "FTP active/passive, SMTP, IMAP and POP3.", "marks": 5, "a": "Control21, active server initiates, passive client initiates; SMTP sends, IMAP sync, POP retrieval." },
     { "q": "SNMP and Bluetooth architecture.", "marks": 5, "a": "Manager/agent/MIB, GET/SET/Trap, ports161/162; central/peripherals piconet, stack." },
     { "q": "Firewall types and symmetric/asymmetric encryption.", "marks": 5, "a": "Header rules, connection state, proxy; shared secret AES vs key pair RSA; signing/verifying." }
    ]
   }
  }
 ],
 "questions": [
  { "id": "cn-pyq-1", "year": 2023, "ref": "Group B themes", "unit": 1, "marks": 5, "q": "Explain physical/data-link functions; compare repeater, router and gateway. (Separate 5-mark themes.)", "a": "Physical signals/bits; data link frames, MAC, FCS; repeater L1, router L3, gateway translation.", "source": "https://www.makaut.com/papers/btech-ec-6-sem-computer-networks-ec602-2023.pdf", "kind": "related" },
  { "id": "cn-pyq-2", "year": 2023, "ref": "Group B themes", "unit": 2, "marks": 5, "q": "Compare CSMA/CD and CSMA/CA; explain bit stuffing. (Separate 5-mark themes.)", "a": "CD detects then backoff, CA senses/backoff/ACK; HDLC insert 0 after five 1s.", "source": "https://www.makaut.com/papers/btech-ec-6-sem-computer-networks-ec602-2023.pdf", "kind": "related" },
  { "id": "cn-pyq-3", "year": 2023, "ref": "Group B theme", "unit": 5, "marks": 5, "q": "Explain firewall.", "a": "Define policy enforcement, header/state/proxy filters, diagram and limitations.", "source": "https://www.makaut.com/papers/btech-ec-6-sem-computer-networks-ec602-2023.pdf", "kind": "related" },
  { "id": "cn-pyq-4", "year": 2023, "ref": "Group C themes", "unit": 1, "marks": null, "q": "Compare twisted pair and fibre.", "a": "Copper electrical vs light, EMI, cost, bandwidth and reach.", "source": "https://www.makaut.com/papers/btech-ec-6-sem-computer-networks-ec602-2023.pdf", "kind": "related" },
  { "id": "cn-pyq-5", "year": 2023, "ref": "Group C themes", "unit": 2, "marks": null, "q": "Explain Selective Repeat and Stop-and-Wait.", "a": "SR buffers/selective retransmit; S&W one frame + timeout, seq numbers.", "source": "https://www.makaut.com/papers/btech-ec-6-sem-computer-networks-ec602-2023.pdf", "kind": "related" },
  { "id": "cn-pyq-6", "year": 2023, "ref": "Group C themes", "unit": 4, "marks": null, "q": "Explain token bucket.", "a": "Generate tokens r, cap B, L bytes require L tokens; allows bursts.", "source": "https://www.makaut.com/papers/btech-ec-6-sem-computer-networks-ec602-2023.pdf", "kind": "related" },
  { "id": "cn-pyq-7", "year": 2023, "ref": "Group C themes", "unit": 3, "marks": null, "q": "Explain RIP.", "a": "Distance-vector hop count, 15 maximum, 16 unreachable; periodic updates.", "source": "https://www.makaut.com/papers/btech-ec-6-sem-computer-networks-ec602-2023.pdf", "kind": "related" },
  { "id": "cn-pyq-8", "year": 2023, "ref": "Group C themes", "unit": 5, "marks": null, "q": "Explain Bluetooth.", "a": "Piconet central and up to 7 active peripherals (classic); scatternet and stack.", "source": "https://www.makaut.com/papers/btech-ec-6-sem-computer-networks-ec602-2023.pdf", "kind": "related" },
  { "id": "cn-pyq-9", "year": 2024, "ref": "B2", "unit": 5, "marks": 5, "q": "Explain FTP mechanism.", "a": "TCP21 control; separate active/passive data; commands USER, PASS, RETR, STOR, QUIT.", "source": "https://www.makaut.com/papers/btech-ec-cse-6-sem-computer-networks-ec602-2024.pdf", "kind": "related" },
  { "id": "cn-pyq-10", "year": 2024, "ref": "B3", "unit": 1, "marks": 5, "q": "Explain session-layer functions.", "a": "Dialog control, synchronization/checkpoints, session setup/manage/terminate.", "source": "https://www.makaut.com/papers/btech-ec-cse-6-sem-computer-networks-ec602-2024.pdf", "kind": "related" },
  { "id": "cn-pyq-11", "year": 2024, "ref": "B4", "unit": 2, "marks": 5, "q": "Explain piggybacking and its benefits.", "a": "ACK carried in reverse data; reduces overhead, delayed ACK timer prevents excessive waiting.", "source": "https://www.makaut.com/papers/btech-ec-cse-6-sem-computer-networks-ec602-2024.pdf", "kind": "related" },
  { "id": "cn-pyq-12", "year": 2024, "ref": "B5", "unit": 3, "marks": 5, "q": "Find first address of 12.2.2.76/27.", "a": "Mask .224, block32; network 12.2.2.64, broadcast .95, first usable .65.", "source": "https://www.makaut.com/papers/btech-ec-cse-6-sem-computer-networks-ec602-2024.pdf", "kind": "related" },
  { "id": "cn-pyq-13", "year": 2024, "ref": "B6", "unit": 4, "marks": 5, "q": "Explain limits of UDP/TCP checksum.", "a": "One’s complement; compensating errors, no error correction or authentication.", "source": "https://www.makaut.com/papers/btech-ec-cse-6-sem-computer-networks-ec602-2024.pdf", "kind": "related" },
  {
   "id": "cn-pyq-14",
   "year": 2024,
   "ref": "C7",
   "unit": 2,
   "marks": 15,
   "q": "MAC functions [4], pure/slotted ALOHA vulnerable time [5], Go-Back-N with diagram [6].",
   "a": "MAC addressing/access/FCS; pure 2T and slotted T; GBN receiver window1, cumulative ACKs, timeout retransmit outstanding frames.",
   "source": "https://www.makaut.com/papers/btech-ec-cse-6-sem-computer-networks-ec602-2024.pdf",
   "kind": "related"
  },
  {
   "id": "cn-pyq-15",
   "year": 2024,
   "ref": "C8",
   "unit": 3,
   "marks": 15,
   "q": "Private IP [5], DHCP states [6], first/last 205.16.37.39/28 [4].",
   "a": "10/8,172.16/12,192.168/16; DORA and renew/rebind/expiry; first .32 last .47.",
   "source": "https://www.makaut.com/papers/btech-ec-cse-6-sem-computer-networks-ec602-2024.pdf",
   "kind": "related"
  },
  {
   "id": "cn-pyq-16",
   "year": 2024,
   "ref": "C9",
   "unit": 4,
   "marks": 15,
   "q": "TCP handshake [6], ports [3], combined bucket algorithms [6].",
   "a": "SYN/SYNACK/ACK with ISNs; 16-bit ports; token bucket followed by leaky bucket for burst+peak control.",
   "source": "https://www.makaut.com/papers/btech-ec-cse-6-sem-computer-networks-ec602-2024.pdf",
   "kind": "related"
  },
  {
   "id": "cn-pyq-17",
   "year": 2024,
   "ref": "C10",
   "unit": 5,
   "marks": 15,
   "q": "Packet-filter firewall [7], symmetric encryption [8].",
   "a": "Firewall header rules, default action, diagram/limits; shared key AES, encrypt/decrypt, key distribution, authenticated encryption.",
   "source": "https://www.makaut.com/papers/btech-ec-cse-6-sem-computer-networks-ec602-2024.pdf",
   "kind": "related"
  },
  {
   "id": "cn-pyq-18",
   "year": 2024,
   "ref": "C11",
   "unit": 3,
   "marks": 15,
   "q": "DVR instability [5], remedies [5], layers visited via routers [5].",
   "a": "Stale vectors create loop; split horizon/poison reverse/triggered updates; endpoint all layers, ordinary routers physical/link/network.",
   "source": "https://www.makaut.com/papers/btech-ec-cse-6-sem-computer-networks-ec602-2024.pdf",
   "kind": "related"
  },
  { "id": "cn-extra-0", "unit": 1, "kind": "Numerical", "marks": 4, "q": "A 10-node full mesh; 2000-byte frame at 8 Mbps, 100 km link at 2×10^8 m/s. Find links and ideal delay.", "a": "45 links; Tt=16000/8e6=2 ms; Tp=100000/2e8=.5 ms; total2.5 ms." },
  { "id": "cn-extra-1", "unit": 1, "kind": "Numerical", "marks": 5, "q": "Bandwidth 4 kHz, 8 levels, SNR 15 linear. Calculate Nyquist and Shannon.", "a": "2×4000×3=24 kbps; 4000×log₂16=16 kbps." },
  { "id": "cn-extra-2", "unit": 1, "kind": "Numerical", "marks": 4, "q": "Five equal 64 kbps inputs in synchronous TDM; no overhead. Aggregate rate?", "a": "5×64=320 kbps." },
  { "id": "cn-extra-3", "unit": 2, "kind": "Numerical", "marks": 5, "q": "Hamming code even parity for data 1001 (positions 3,5,6,7).", "a": "p1=1 XOR0 XOR1=0; p2=1 XOR0 XOR1=0; p4=0 XOR0 XOR1=1; codeword0011001." },
  { "id": "cn-extra-4", "unit": 2, "kind": "Numerical", "marks": 5, "q": "CRC encode data 1001 with generator 1101.", "a": "Append 000 →1001000 XOR1101000=0100000; XOR0110100=0010100; XOR0011010=0001110; XOR0001101=0000011; remainder011; codeword1001011." },
  { "id": "cn-extra-5", "unit": 2, "kind": "Numerical", "marks": 5, "q": "R=2 Mbps, L=2000 bits, Tp=8 ms, W=9. Ideal utilization and throughput?", "a": "Tt=1 ms; a=8; U=9/17=.5294, throughput≈1.059 Mbps; full W≥17." },
  { "id": "cn-extra-6", "unit": 2, "kind": "Numerical", "marks": 4, "q": "At G=0.8, find ALOHA throughputs.", "a": "Pure0.8e^-1.6≈.1615; slotted0.8e^-.8≈.3595." },
  { "id": "cn-extra-7", "unit": 3, "kind": "Numerical", "marks": 5, "q": "For 10.30.15.200/28 find mask, network, broadcast and usable range.", "a": "Mask255.255.255.240; block16; network10.30.15.192, broadcast .207, usable .193–.206." },
  { "id": "cn-extra-8", "unit": 3, "kind": "Numerical", "marks": 5, "q": "Divide 172.16.0.0/24 into eight equal subnets. Identify third subnet usable range.", "a": "Borrow3 → /27 block32. Third .64/27; .65–.94, broadcast .95." },
  { "id": "cn-extra-9", "unit": 3, "kind": "Numerical", "marks": 5, "q": "IPv4 length 1820, header20, MTU700. Fragments?", "a": "Payload1800; max680; split680,680,440; offsets0,85,170; lengths700,700,460; MF1,1,0." },
  { "id": "cn-extra-10", "unit": 3, "kind": "Numerical", "marks": 5, "q": "A–B2, A–C6, B–C1, B–D5, C–D2. Shortest costs from A?", "a": "B2, C3 via B, D5 via B,C. Settle A,B,C,D." },
  { "id": "cn-extra-11", "unit": 4, "kind": "Numerical", "marks": 5, "q": "SYN client250, server900. Client sends 600 bytes. Next ACK?", "a": "SYN250; SYNACK900 ACK251; ACK251 ACK901; seq251–850; ACK851." },
  { "id": "cn-extra-12", "unit": 4, "kind": "Numerical", "marks": 4, "q": "Token bucket starts with 500 KB, generates 100 KB/s. Bound over 7s?", "a": "500+700=1200 KB, adequate peak rate." },
  { "id": "cn-extra-13", "unit": 4, "kind": "Numerical", "marks": 4, "q": "UDP length field 240; IPv4 20 byte header. Payload and datagram size?", "a": "232 B UDP payload; IP total260 B." },
  { "id": "cn-extra-14", "unit": 4, "kind": "Numerical", "marks": 4, "q": "Rate 5 Mbps and RTT 80 ms; rwnd 20,000 bytes. Ideal throughput bound?", "a": "BDP=400,000 bits=50,000 B; window cap=20,000/.08=250,000 B/s=2 Mbps, if cwnd≥rwnd." },
  { "id": "cn-extra-15", "unit": 1, "kind": "Expected", "marks": 5, "q": "Compare LAN, MAN and WAN and explain network criteria.", "a": "LAN local, MAN regional, WAN large geography; no fixed universal distance. Performance, reliability, security." },
  { "id": "cn-extra-16", "unit": 1, "kind": "Expected", "marks": 10, "q": "Explain VLAN and WLAN architecture with labelled diagrams.", "a": "Access/trunk, 802.1Q ID, broadcast domains, inter-VLAN routing; AP, BSS, ESS, DS, ad hoc." },
  { "id": "cn-extra-17", "unit": 2, "kind": "Expected", "marks": 10, "q": "Compare CRC, Hamming and checksum with example.", "a": "CRC modulo2 division and remainder; Hamming redundant parity/syndrome correction; checksum ones-complement sum detects some errors." },
  { "id": "cn-extra-18", "unit": 2, "kind": "Expected", "marks": 15, "q": "Explain random access and derive ALOHA maximum efficiency; compare CSMA/CD and CA.", "a": "Pure G exp(-2G), derivative zero at G=.5, 1/(2e); slotted G exp(-G), max 1/e at G=1; carrier sense/detect vs avoid and ACK." },
  { "id": "cn-extra-19", "unit": 3, "kind": "Expected", "marks": 10, "q": "Compare IPv4 and IPv6 headers, address types and fragmentation.", "a": "32 vs128 bits; 20–60 vs40 B base; checksum vs none; routers fragment IPv4 if permitted, source IPv6; unicast/multicast/anycast vs broadcast." },
  { "id": "cn-extra-20", "unit": 3, "kind": "Expected", "marks": 15, "q": "Explain DHCP and routing loops, with diagrams.", "a": "DORA, lease states/T1/T2, ports; stale vectors count to infinity; split horizon, poison reverse, triggered update." },
  { "id": "cn-extra-21", "unit": 4, "kind": "Expected", "marks": 10, "q": "Compare TCP/UDP/SCTP and explain opening mechanisms.", "a": "Reliable stream vs best-effort datagrams vs reliable messages; TCP SYN/SYNACK/ACK; SCTP INIT/COOKIE sequence, multistream/multihoming." },
  { "id": "cn-extra-22", "unit": 4, "kind": "Expected", "marks": 15, "q": "Explain TCP congestion control and QoS with both buckets.", "a": "Reno slow start, additive avoidance, loss recovery; cwnd vs rwnd; rate/jitter/latency/loss scheduling; token credit and fixed-rate leaky drain." },
  { "id": "cn-extra-23", "unit": 5, "kind": "Expected", "marks": 10, "q": "Explain DNS/DDNS, TELNET, SNMP.", "a": "DNS hierarchy, resource records, TTL, UDP/TCP53; DDNS record change; NVT TCP23; SNMP manager-agent MIB/OID GET/SET/TRAP UDP161/162." },
  { "id": "cn-extra-24", "unit": 5, "kind": "Expected", "marks": 15, "q": "Explain firewalls, encryption and Bluetooth architecture.", "a": "Packet/stateful/proxy policy; symmetric shared key vs asymmetric keypair, hash/signature; classic piconet/scatternet, radio/baseband/L2CAP/SDP." }
 ],
 "mocks": [
  {
   "id": "cn-mock-1",
   "title": "Mock 1 · Core syllabus",
   "minutes": 180,
   "pass": 60,
   "groups": [
    {
     "title": "Group A",
     "choose": 10,
     "marks": 1,
     "questions": [
      { "id": "1-0-1", "q": "Name five data communication components.", "a": "Sender, receiver, message, medium, protocol." },
      { "id": "1-0-2", "q": "Which OSI layer handles dialog?", "a": "Session." },
      { "id": "1-0-3", "q": "Define VLAN.", "a": "Logical layer-2 broadcast domain segmentation." },
      { "id": "1-0-4", "q": "Max SR window with 3 sequence bits?", "a": "4." },
      { "id": "1-0-5", "q": "Vulnerable period slotted ALOHA?", "a": "T." },
      { "id": "1-0-6", "q": "What does ARP do?", "a": "Resolve IPv4 to local MAC." },
      { "id": "1-0-7", "q": "Expand CIDR.", "a": "Classless Inter-Domain Routing." },
      { "id": "1-0-8", "q": "IPv6 base header size?", "a": "40 bytes." },
      { "id": "1-0-9", "q": "Which transport uses cookie association?", "a": "SCTP." },
      { "id": "1-0-10", "q": "UDP header size?", "a": "8 bytes." },
      { "id": "1-0-11", "q": "DNS mail exchanger record?", "a": "MX." },
      { "id": "1-0-12", "q": "SNMP notification port?", "a": "UDP162." }
     ]
    },
    {
     "title": "Group B",
     "choose": 3,
     "marks": 5,
     "questions": [
      {
       "id": "1-1-1",
       "q": "Draw OSI layer stack and explain five functions. [5]",
       "a": "7 layers in order (2), 5 correct functions/PDUs (3)."
      },
      {
       "id": "1-1-2",
       "q": "Encode even Hamming(7,4) data 1010, then detect flipped bit6. [5]",
       "a": "Positions3,5,6,7=1,0,1,0; p1=1,p2=0,p4=1; 1011010 (3). Flip6→1011000; syndrome 110₂=6 (2)."
      },
      {
       "id": "1-1-3",
       "q": "Explain DHCP DORA and client lease states. [5]",
       "a": "DORA, UDP67/68 (2); INIT/SELECTING/REQUESTING/BOUND (2); T1 renew, T2 rebind, expiry (1)."
      },
      {
       "id": "1-1-4",
       "q": "Compare token and leaky buckets. [5]",
       "a": "Diagrams/operations (3); fixed drain vs token credits/bursts (2)."
      },
      {
       "id": "1-1-5",
       "q": "Draw DNS hierarchy and explain recursive/iterative queries and DDNS. [5]",
       "a": "Hierarchy (1); recursive final vs iterative referral (2); record/cache TTL (1); dynamic update (1)."
      }
     ]
    },
    {
     "title": "Group C",
     "choose": 3,
     "marks": 15,
     "questions": [
      {
       "id": "1-2-1",
       "q": "(a) Compare FDM/TDM/WDM [5]. (b) Explain switch/router/gateway [5]. (c) 3 kHz noiseless channel, 4 levels; SNR=31 linear: Nyquist and Shannon capacities [5].",
       "a": "a frequency bands, time slots, wavelengths and diagrams. b MAC/link, IP/network, translator; draw LAN. c 2×3000×log₂4=12 kbps; 3000×log₂32=15 kbps."
      },
      {
       "id": "1-2-2",
       "q": "(a) Contrast S&W/GBN/SR [6]. (b) CRC data1101/gen1011 [5]. (c) R=2 Mbps,Tp=20 μs minimum bits [4].",
       "a": "a window and retransmission/ACK behavior. b append 000: 1101000 →0110000→0011100→0001010→0000001; remainder001; codeword1101001. c 2TpR=80 bits (theoretical)."
      },
      {
       "id": "1-2-3",
       "q": "(a) Subnet 192.168.50.0/24 into 4 equal blocks [6]. (b) Explain fragmentation [4]. (c) DVR vs LSR and loop remedy [5].",
       "a": "a /26 mask .192; networks .0,.64,.128,.192, hosts .1–.62,.65–.126,.129–.190,.193–.254, broadcasts .63,.127,.191,.255. b ID, offset units8, MF, reassembly. c Bellman-Ford vs Dijkstra, vector vs map, poison reverse."
      },
      {
       "id": "1-2-4",
       "q": "(a) TCP handshake ISNs 40/90 and ACK after 500 bytes [6]. (b) SCTP association/features [5]. (c) Token B=1 MB,r=.5 MB/s,6s [4].",
       "a": "a SYN40; SYNACK90/41; ACK41/91; data41–540 ACK541. b INIT, INIT ACK, COOKIE ECHO, COOKIE ACK, streams and paths. c B+rt=4 MB, full and sufficient peak."
      },
      {
       "id": "1-2-5",
       "q": "(a) FTP/SMTP/IMAP [5]. (b) Firewall types [5]. (c) Symmetric vs asymmetric and signature [5].",
       "a": "a control/data, mail send, mailbox sync with ports. b header filter/state/proxy and diagram. c AES shared secret vs RSA pair; sign private verify public, trust and key distribution."
      }
     ]
    }
   ]
  },
  {
   "id": "cn-mock-2",
   "title": "Mock 2 · Numerical and gap focus",
   "minutes": 180,
   "pass": 60,
   "groups": [
    {
     "title": "Group A",
     "choose": 10,
     "marks": 1,
     "questions": [
      { "id": "2-0-1", "q": "Name an unguided medium.", "a": "Radio, microwave or infrared." },
      { "id": "2-0-2", "q": "What is protocol syntax?", "a": "Data format/structure." },
      { "id": "2-0-3", "q": "Typical Ethernet MAC length?", "a": "48 bits." },
      { "id": "2-0-4", "q": "Min distance 3 corrects how many errors?", "a": "1." },
      { "id": "2-0-5", "q": "Pure ALOHA maximum throughput?", "a": "1/(2e) ≈18.4%." },
      { "id": "2-0-6", "q": "IPv4 addresses have how many bits?", "a": "32." },
      { "id": "2-0-7", "q": "What is DHCP server port?", "a": "UDP67." },
      { "id": "2-0-8", "q": "What is the protocol behind RIP?", "a": "Distance vector (Bellman-Ford)." },
      { "id": "2-0-9", "q": "TCP SYN consumes how many sequence numbers?", "a": "1." },
      { "id": "2-0-10", "q": "Define jitter.", "a": "Variation in packet delay." },
      { "id": "2-0-11", "q": "TELNET uses which TCP port?", "a": "23." },
      { "id": "2-0-12", "q": "What is MIB?", "a": "Management Information Base." }
     ]
    },
    {
     "title": "Group B",
     "choose": 3,
     "marks": 5,
     "questions": [
      {
       "id": "2-1-1",
       "q": "Explain Ethernet switch learning and VLAN trunking. [5]",
       "a": "Source MAC learning (1), lookup/flood (1), VLAN separate MAC broadcast domains (1), 802.1Q trunk/access (2)."
      },
      {
       "id": "2-1-2",
       "q": "For a=4, W=3 calculate ideal Stop-and-Wait and sliding-window utilization. [5]",
       "a": "U=1/(1+2a)=1/9=11.1% (2); min(1,3/9)=33.3% (2); assumptions (1)."
      },
      {
       "id": "2-1-3",
       "q": "Find 172.20.15.173/27 network, broadcast and hosts. [5]",
       "a": "Mask .224, block32 (2); network .160 broadcast .191 (2); hosts .161–.190 (1)."
      },
      {
       "id": "2-1-4",
       "q": "Compare TCP and UDP headers and services. [5]",
       "a": "TCP20–60, UDP8 (1); connection/stream vs datagram (1); reliability/controls (1); ports/checksum (1); uses (1)."
      },
      {
       "id": "2-1-5",
       "q": "Explain SNMP architecture. [5]",
       "a": "Manager/agent/MIB (2), GET/SET/response/trap (2), ports161/162 and v3 (1)."
      }
     ]
    },
    {
     "title": "Group C",
     "choose": 3,
     "marks": 15,
     "questions": [
      {
       "id": "2-2-1",
       "q": "(a) Compare guided media [6]. (b) Draw WLAN BSS/ESS and VLAN [5]. (c) 6 channels of 4 kHz and five 500 Hz guards: total FDM B [4].",
       "a": "a twisted pair, coax, optical fibre: construction, EMI and use. b AP+stations, DS, VLAN access/trunk. c 24+2.5=26.5 kHz."
      },
      {
       "id": "2-2-2",
       "q": "(a) Hamming encode 0110 even [6]. (b) Explain CRC receiver and limits [5]. (c) ALOHA throughput at G=1 both forms [4].",
       "a": "a data positions3,5,6,7=0,1,1,0; p1=1,p2=1,p4=0; 1100110; show checks. b divide modulo2 by generator; nonzero error, zero no detected error, not certain. c pure e^-2=.1353, slotted e^-1=.3679."
      },
      {
       "id": "2-2-3",
       "q": "(a) Fragment 2020 B IP, 20 B header, MTU 700 [6]. (b) IPv6 comparison [5]. (c) Longest-prefix matching example [4].",
       "a": "a max nonfinal payload floor(680/8)×8=680; 2000→680,680,640; offsets0,85,170; lengths700,700,660, MF1,1,0. b 128 vs32, 40 base vs variable, no router fragmentation, no broadcast. c choose most specific prefix and next hop, default fallback."
      },
      {
       "id": "2-2-4",
       "q": "(a) Explain Reno slow start/avoidance/recovery [6]. (b) SCTP features [5]. (c) BDP for 20 Mbps RTT 25 ms [4].",
       "a": "a roughly doubles/RTT, +1 MSS RTT, triple dup ACK fast retransmit/reduce, timeout resets classic cwnd. b message, streams, paths, cookie sequence. c 20e6×.025=500000 bits=62500 bytes."
      },
      {
       "id": "2-2-5",
       "q": "(a) DNS/DDNS and hierarchy [5]. (b) Email flow with SMTP/POP/IMAP [5]. (c) Bluetooth classic piconet and stack [5].",
       "a": "a root→TLD→authority, records, cache TTL, dynamic updates. b MUA/MTA/mailbox, send/retrieve/sync, MIME. c central and up to 7 active peripherals; scatternet, radio/baseband/L2CAP/SDP/RFCOMM."
      }
     ]
    }
   ]
  },
  {
   "id": "cn-mock-3",
   "title": "Mock 3 · Final readiness",
   "minutes": 180,
   "pass": 60,
   "groups": [
    {
     "title": "Group A",
     "choose": 10,
     "marks": 1,
     "questions": [
      { "id": "3-0-1", "q": "What is demultiplexing?", "a": "Delivery of received transport data to correct process/socket." },
      { "id": "3-0-2", "q": "What is WDM?", "a": "Wavelength Division Multiplexing." },
      { "id": "3-0-3", "q": "What does 802.1Q identify?", "a": "VLAN through a tag/VID." },
      { "id": "3-0-4", "q": "CRC uses which arithmetic?", "a": "Modulo-2 XOR." },
      { "id": "3-0-5", "q": "GBN receiver window size?", "a": "1." },
      { "id": "3-0-6", "q": "What is a default route prefix in IPv4?", "a": "0.0.0.0/0." },
      { "id": "3-0-7", "q": "What is RARP?", "a": "Reverse ARP, legacy MAC-to-IP lookup." },
      { "id": "3-0-8", "q": "What is OSPF's algorithm?", "a": "Link state/Dijkstra." },
      { "id": "3-0-9", "q": "TCP ACK indicates what?", "a": "Next expected byte." },
      { "id": "3-0-10", "q": "What does token bucket permit?", "a": "Bursts within accumulated tokens/peak constraints." },
      { "id": "3-0-11", "q": "HTTP 201 means?", "a": "Created." },
      { "id": "3-0-12", "q": "Which cryptographic key verifies digital signature?", "a": "Signer's public key." }
     ]
    },
    {
     "title": "Group B",
     "choose": 3,
     "marks": 5,
     "questions": [
      {
       "id": "3-1-1",
       "q": "Draw topology types and compute mesh for 10 nodes. [5]",
       "a": "Star, bus, ring, mesh diagrams (3); 10×9/2=45 links (2)."
      },
      {
       "id": "3-1-2",
       "q": "Explain bit stuffing and encode 01111110 as data. [5]",
       "a": "Insert 0 after five 1s (2); 011111010 (2); receiver unstuff and delimiter exclusion (1)."
      },
      {
       "id": "3-1-3",
       "q": "Explain ARP, RARP and BOOTP. [5]",
       "a": "ARP broadcast local IP→MAC (2); RARP reverse legacy (1); BOOTP boot configuration and UDP extension to DHCP (2)."
      },
      {
       "id": "3-1-4",
       "q": "Calculate TCP wrap time at 100 Mbps payload rate and explain window limit. [5]",
       "a": "12.5e6 bytes/s (1); 2^32 /12.5e6≈343.60s (2); min(cwnd,rwnd), minus inflight for send allowance (2)."
      },
      {
       "id": "3-1-5",
       "q": "Contrast packet filtering and stateful firewall. [5]",
       "a": "Header fields and ordered rules (2), state tracking (2), limits or labelled diagram (1)."
      }
     ]
    },
    {
     "title": "Group C",
     "choose": 3,
     "marks": 15,
     "questions": [
      {
       "id": "3-2-1",
       "q": "(a) OSI encapsulation and TCP/IP map [6]. (b) Explain spread spectrum FHSS/DSSS [5]. (c) 24000 bits at 12 Mbps, distance400 km, v=2×10^8 m/s, latency [4].",
       "a": "a seven layers and header/trailer flow; application/session/presentation→application; transport; internet; link. b synchronized hopping vs spreading chip correlation. c Tt=2 ms,Tp=2 ms,total4 ms neglect queue/process."
      },
      {
       "id": "3-2-2",
       "q": "(a) Stop-and-Wait lost ACK timeline [5]. (b) Compare GBN/SR windows for m=5 [5]. (c) R=10 Mbps,Tp=25.6 μs minimum frame; explain CSMA/CD vs CA [5].",
       "a": "a seq0, ACK lost, timeout resend0, duplicate discarded, ACK1. b GBN31 receiver1, SR16 buffers/selective. c 512 bits=64 B; CD detect/backoff, CA avoid/ACK."
      },
      {
       "id": "3-2-3",
       "q": "(a) VLSM 10.0.0.0/24 for 60,30,14,6 hosts [6]. (b) DHCP exchange and states [5]. (c) Explain count-to-infinity remedies [4].",
       "a": "a blocks64,32,16,8: 10.0.0.0/26,.64/27,.96/28,.112/29; aligned, usable ranges .1–.62,.65–.94,.97–.110,.113–.118. b DORA, INIT/SELECTING/REQUESTING/BOUND/T1/T2/expiry. c stale vector loops, split horizon, poison reverse, triggered update."
      },
      {
       "id": "3-2-4",
       "q": "(a) TCP header and handshake [6]. (b) QoS metrics and scheduling/shaping [5]. (c) Leaky bucket holds 12 packets, burst 18, drain 3/s [4].",
       "a": "a ports, seq/ACK/data offset, flag/window, checksum, urgent; SYN/SYNACK/ACK. b delay, jitter, loss, throughput; priority/RR/WFQ; shaping delays and policing marks/drops. c accept12 drop6 drain4s assuming initially empty."
      },
      {
       "id": "3-2-5",
       "q": "(a) HTTP request/response, codes and methods [5]. (b) FTP modes and TELNET [5]. (c) Symmetric/asymmetric, hash and signature [5].",
       "a": "a request line headers/body, status+headers/body, GET/POST, 200/404 etc. b port21 ctrl, active server-init data, passive client-init, TELNET TCP23 NVT plaintext. c AES vs RSA, hash fixed digest, signature private sign public verify, authenticity vs confidentiality."
      }
     ]
    }
   ]
  }
 ]
});
