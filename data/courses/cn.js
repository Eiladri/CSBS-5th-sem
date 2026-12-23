/* Canonical Computer Networks course migrated losslessly to Universal Course Schema v1. */
(function (root) {
  const course = {
  "schemaVersion": 1,
  "courseId": "CN",
  "version": "2.0.0",
  "title": "Computer Networks",
  "shortTitle": "CN",
  "paperCode": "PCC-CSBS501",
  "description": "Guided 5-unit course with lecture segments, integrated textbook mapping, exam practice, closed-book recall, mastery tests and full-length mocks.",
  "accent": "#94c0e8",
  "status": "published",
  "targetLabel": "Exam target 65+/70",
  "completionMode": "quiz-and-practice",
  "passThresholdRatio": 0.85,
  "mockTargetRatio": 0.8571428571428571,
  "assetBase": "assets/study-materials/cn/",
  "posterBase": "assets/videos/covers/",
  "defaultAssetId": "cn-full",
  "localVideoPath": "assets/videos/cn.mp4",
  "sessionLessonMap": [
    1,
    3,
    6,
    8,
    9,
    10,
    11,
    13,
    14,
    15,
    18,
    19,
    21
  ],
  "syllabusNote": "Official syllabus: PCC-CSBS501, 70 external + 30 internal. Marks per unit not specified. Audit uses 50 grouped requirements. Transcript anchors are navigation points, not frame-exact.",
  "bankNotice": "No exact PCC-CSBS501 PYQ authenticated. Related papers are from EC602/PCC-CS602, Semester VI, and are paraphrased. Practice, recall and expected questions are original, not claims of upcoming questions.",
  "mockNote": "Original 70-mark papers based on related-paper pattern, not official PCC-CSBS501 papers. 180 minutes each, answer 10/12 + 3/5 + 3/5. Target 60+ consistently; stretch 65+. Scores are self-marked using answer guides.",
  "legacyRecordNote": "Existing KnowledgeGATE ticks are preserved as legacy records. They do not count as 5 Minutes Engineering mastery unless you complete the new lessons.",
  "sources": [
    {
      "id": "cn-primary",
      "type": "video",
      "title": "5 Minutes Engineering · CN One Shot",
      "educator": "5 Minutes Engineering",
      "externalId": "1V9mhVgVH3A",
      "assetId": "cn-full",
      "mode": "full-mp4",
      "localPath": "assets/videos/cn.mp4"
    }
  ],
  "units": [
    {
      "id": "cn-u01",
      "number": 1,
      "title": "Networking foundations",
      "description": "",
      "order": 1
    },
    {
      "id": "cn-u02",
      "number": 2,
      "title": "Data Link Layer",
      "description": "",
      "order": 2
    },
    {
      "id": "cn-u03",
      "number": 3,
      "title": "Network Layer",
      "description": "",
      "order": 3
    },
    {
      "id": "cn-u04",
      "number": 4,
      "title": "Transport Layer",
      "description": "",
      "order": 4
    },
    {
      "id": "cn-u05",
      "number": 5,
      "title": "Application Layer & Security",
      "description": "",
      "order": 5
    }
  ],
  "resources": [
    {
      "id": "integrated-textbook",
      "type": "textbook",
      "title": "28-page integrated textbook",
      "path": "integrated-textbook.pdf",
      "page": 1,
      "revisionPage": 25
    },
    {
      "id": "5me-notes",
      "type": "notes",
      "title": "84-page handwritten notes",
      "path": "5me-notes.pdf",
      "page": 1
    },
    {
      "id": "cn-chapter-pdf-1",
      "type": "chapter-pdf",
      "unit": 1,
      "title": "Chapter 1 PDF",
      "path": "integrated-chapter-01.pdf",
      "page": 1
    },
    {
      "id": "cn-chapter-pdf-2",
      "type": "chapter-pdf",
      "unit": 2,
      "title": "Chapter 2 PDF",
      "path": "integrated-chapter-02.pdf",
      "page": 1
    },
    {
      "id": "cn-chapter-pdf-3",
      "type": "chapter-pdf",
      "unit": 3,
      "title": "Chapter 3 PDF",
      "path": "integrated-chapter-03.pdf",
      "page": 1
    },
    {
      "id": "cn-chapter-pdf-4",
      "type": "chapter-pdf",
      "unit": 4,
      "title": "Chapter 4 PDF",
      "path": "integrated-chapter-04.pdf",
      "page": 1
    },
    {
      "id": "cn-chapter-pdf-5",
      "type": "chapter-pdf",
      "unit": 5,
      "title": "Chapter 5 PDF",
      "path": "integrated-chapter-05.pdf",
      "page": 1
    },
    {
      "id": "cn-transcript",
      "type": "transcript",
      "title": "Timestamped transcript",
      "path": "transcript.txt",
      "download": true
    },
    {
      "id": "cn-audit",
      "type": "audit",
      "title": "Complete resource audit",
      "path": "resource-audit.md",
      "download": true
    },
    {
      "id": "cn-official-syllabus",
      "type": "syllabus",
      "title": "Official syllabus PDF · pp.2–3",
      "path": "official-syllabus.pdf",
      "page": 2
    },
    {
      "id": "cn-makaut-syllabus",
      "type": "syllabus",
      "title": "MAKAUT syllabus source",
      "url": "https://makautexam.net/aicte_details/Syllabus/CSBS/sem520.pdf#page=2"
    },
    {
      "id": "cn-paper-2023",
      "type": "paper",
      "title": "2023 related paper",
      "url": "https://www.makaut.com/papers/btech-ec-6-sem-computer-networks-ec602-2023.pdf"
    },
    {
      "id": "cn-paper-2024",
      "type": "paper",
      "title": "2024 related paper",
      "url": "https://www.makaut.com/papers/btech-ec-cse-6-sem-computer-networks-ec602-2024.pdf"
    }
  ],
  "lessons": [
    {
      "id": "cn-l01",
      "unitId": "cn-u01",
      "unit": 1,
      "order": 1,
      "title": "Communication, topologies and standards",
      "objective": "Data communications components, Data flow and connection types, Networks and topologies, Protocols and standards",
      "estimatedMinutes": 45,
      "minutes": 45,
      "status": "published",
      "completionMode": "quiz-and-practice",
      "book": [
        2
      ],
      "topics": [
        {
          "id": 1,
          "unit": 1,
          "title": "Data communications components",
          "name": "Data communications components",
          "anchor": "00:02:01–00:09:29",
          "notes": "1–2",
          "rating": "P",
          "objective": "Explicit sender, receiver, message, medium, protocol; data representation text/numbers/images/audio/video",
          "book": 2,
          "required": true,
          "quiz": {
            "q": "Which is not a communication-system component?",
            "options": [
              "Sender",
              "Transmission medium",
              "Router brand"
            ],
            "correct": 2,
            "why": "The five components are sender, receiver, message, medium and protocol; a particular router brand is not required."
          },
          "clips": [
            {
              "start": 121,
              "end": 569
            }
          ]
        },
        {
          "id": 2,
          "unit": 1,
          "title": "Data flow and connection types",
          "name": "Data flow and connection types",
          "anchor": "00:09:29–00:14:06",
          "notes": "2",
          "rating": "C",
          "objective": "Draw simplex, half/full duplex, point-to-point, multipoint",
          "book": 2,
          "required": true,
          "quiz": {
            "q": "Which mode permits simultaneous sending and receiving?",
            "options": [
              "Half duplex",
              "Full duplex",
              "Simplex"
            ],
            "correct": 1,
            "why": "Full duplex supports both directions at the same time; half duplex alternates."
          },
          "clips": [
            {
              "start": 569,
              "end": 846
            }
          ]
        },
        {
          "id": 3,
          "unit": 1,
          "title": "Networks and topologies",
          "name": "Networks and topologies",
          "anchor": "00:14:06–00:28:40",
          "notes": "3–5",
          "rating": "C",
          "objective": "Mesh links, star/bus/ring/tree; PAN/LAN/CAN/MAN/WAN",
          "book": 2,
          "required": true,
          "quiz": {
            "q": "How many links does a full mesh of 6 nodes require?",
            "options": [
              "6",
              "15",
              "30"
            ],
            "correct": 1,
            "why": "n(n-1)/2 = 6×5/2 = 15."
          },
          "clips": [
            {
              "start": 846,
              "end": 1720
            }
          ]
        },
        {
          "id": 4,
          "unit": 1,
          "title": "Protocols and standards",
          "name": "Protocols and standards",
          "anchor": "00:02:01–00:09:29",
          "notes": "1",
          "rating": "P",
          "objective": "Syntax, semantics, timing; standards bodies IEEE, ISO, IETF",
          "book": 2,
          "required": true,
          "quiz": {
            "q": "Which organization develops Internet RFCs?",
            "options": [
              "IETF",
              "IEEE exclusively",
              "ISO exclusively"
            ],
            "correct": 0,
            "why": "IETF develops Internet standards and RFCs; ISO developed the OSI reference model."
          },
          "clips": [
            {
              "start": 121,
              "end": 569
            }
          ]
        }
      ],
      "clips": [
        {
          "id": "cn-l01-1",
          "order": 1,
          "title": "Segment 1",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 121,
          "sourceEnd": 569,
          "start": 121,
          "end": 569,
          "thumbnail": "assets/videos/covers/cn-l01-1.jpg",
          "required": true
        },
        {
          "id": "cn-l01-2",
          "order": 2,
          "title": "Segment 2",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 569,
          "sourceEnd": 846,
          "start": 569,
          "end": 846,
          "thumbnail": "assets/videos/covers/cn-l01-2.jpg",
          "required": true
        },
        {
          "id": "cn-l01-3",
          "order": 3,
          "title": "Segment 3",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 846,
          "sourceEnd": 1720,
          "start": 846,
          "end": 1720,
          "thumbnail": "assets/videos/covers/cn-l01-3.jpg",
          "required": true
        }
      ],
      "practice": "Compare transmission modes, draw mesh/star/bus, calculate links for 8 nodes. Explain syntax, semantics and timing.",
      "solution": "Simplex one direction; half duplex alternate; full duplex simultaneous. Mesh 8×7/2=28 links. Star central switch; bus shared backbone. Protocol syntax format, semantics meaning, timing coordination.",
      "resources": [
        "integrated-textbook"
      ],
      "revision": [
        1,
        3,
        7
      ]
    },
    {
      "id": "cn-l02",
      "unitId": "cn-u01",
      "unit": 1,
      "order": 2,
      "title": "OSI and TCP/IP reference models",
      "objective": "OSI model",
      "estimatedMinutes": 35,
      "minutes": 35,
      "status": "published",
      "completionMode": "quiz-and-practice",
      "book": [
        3
      ],
      "topics": [
        {
          "id": 5,
          "unit": 1,
          "title": "OSI model",
          "name": "OSI model",
          "anchor": "00:28:40–00:48:42; 09:55:06–10:09:51",
          "notes": "5–8,78–79",
          "rating": "C",
          "objective": "Layers, PDUs, encapsulation, roles",
          "book": 3,
          "required": true,
          "quiz": {
            "q": "Which OSI layer handles logical addressing and routing?",
            "options": [
              "Network",
              "Data link",
              "Session"
            ],
            "correct": 0,
            "why": "Network layer routes packets using logical addresses."
          },
          "clips": [
            {
              "start": 1720,
              "end": 2922
            }
          ]
        }
      ],
      "clips": [
        {
          "id": "cn-l02-1",
          "order": 1,
          "title": "Segment 1",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 1720,
          "sourceEnd": 2922,
          "start": 1720,
          "end": 2922,
          "thumbnail": "assets/videos/covers/cn-l02-1.jpg",
          "required": true
        }
      ],
      "practice": "Draw seven layers, their PDUs and encapsulation; map to TCP/IP.",
      "solution": "Application/presentation/session → application; transport → transport; network → internet; link/physical → link. Encapsulation: data → segment → packet → frame → bits.",
      "resources": [
        "integrated-textbook"
      ],
      "revision": [
        1,
        3,
        7
      ]
    },
    {
      "id": "cn-l03",
      "unitId": "cn-u01",
      "unit": 1,
      "order": 3,
      "title": "Media and connecting devices",
      "objective": "Transmission media, Connecting LANs",
      "estimatedMinutes": 30,
      "minutes": 30,
      "status": "published",
      "completionMode": "quiz-and-practice",
      "book": [
        4
      ],
      "topics": [
        {
          "id": 6,
          "unit": 1,
          "title": "Transmission media",
          "name": "Transmission media",
          "anchor": "00:48:42–00:54:51",
          "notes": "9",
          "rating": "C",
          "objective": "Guided/unguided, twisted pair/coax/fibre, radio/microwave/IR",
          "book": 4,
          "required": true,
          "quiz": {
            "q": "Which medium is immune to electromagnetic interference?",
            "options": [
              "Optical fibre",
              "UTP copper",
              "Coaxial copper"
            ],
            "correct": 0,
            "why": "Optical fibre guides light instead of electrical signals."
          },
          "clips": [
            {
              "start": 2922,
              "end": 3291
            }
          ]
        },
        {
          "id": 9,
          "unit": 1,
          "title": "Connecting LANs",
          "name": "Connecting LANs",
          "anchor": "01:03:57–01:24:00",
          "notes": "11–14",
          "rating": "C",
          "objective": "Repeater/hub/bridge/switch/router/gateway and domains",
          "book": 4,
          "required": true,
          "quiz": {
            "q": "Which device normally separates broadcast domains?",
            "options": [
              "Router",
              "Repeater",
              "Hub"
            ],
            "correct": 0,
            "why": "A router forwards between IP networks; repeaters and hubs operate on signals."
          },
          "clips": [
            {
              "start": 3837,
              "end": 5040
            }
          ]
        }
      ],
      "clips": [
        {
          "id": "cn-l03-1",
          "order": 1,
          "title": "Segment 1",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 2922,
          "sourceEnd": 3291,
          "start": 2922,
          "end": 3291,
          "thumbnail": "assets/videos/covers/cn-l03-1.jpg",
          "required": true
        },
        {
          "id": "cn-l03-2",
          "order": 2,
          "title": "Segment 2",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 3837,
          "sourceEnd": 5040,
          "start": 3837,
          "end": 5040,
          "thumbnail": "assets/videos/covers/cn-l03-2.jpg",
          "required": true
        }
      ],
      "practice": "Compare twisted pair, fibre and microwave; differentiate repeater, bridge, router and gateway.",
      "solution": "Copper electrical, fibre light/EMI immune, microwave directional wireless. Repeater L1, bridge/switch L2, router L3, gateway translates protocols.",
      "resources": [
        "integrated-textbook"
      ],
      "revision": [
        1,
        3,
        7
      ]
    },
    {
      "id": "cn-l04",
      "unitId": "cn-u01",
      "unit": 1,
      "order": 4,
      "title": "Ethernet, WLAN and VLAN",
      "objective": "Wired LAN, Wireless LAN, Virtual LAN",
      "estimatedMinutes": 40,
      "minutes": 40,
      "status": "published",
      "completionMode": "quiz-and-practice",
      "book": [
        4
      ],
      "topics": [
        {
          "id": 7,
          "unit": 1,
          "title": "Wired LAN",
          "name": "Wired LAN",
          "anchor": "04:18:02–04:39:31; 04:51:00–05:40:45",
          "notes": "36–38,39–43",
          "rating": "C",
          "objective": "Ethernet frame and MAC; token ring optional depth",
          "book": 4,
          "required": true,
          "quiz": {
            "q": "What does an Ethernet switch learn from an incoming frame?",
            "options": [
              "Destination IP and TCP port",
              "Only destination MAC",
              "Source MAC and ingress port"
            ],
            "correct": 2,
            "why": "Switch learns source MAC on ingress, then looks up destination MAC."
          },
          "clips": [
            {
              "start": 15482,
              "end": 16771
            }
          ]
        },
        {
          "id": 8,
          "unit": 1,
          "title": "Wireless LAN",
          "name": "Wireless LAN",
          "anchor": "02:26:55–02:38:43",
          "notes": "22",
          "rating": "P",
          "objective": "Add 802.11 architecture, AP, BSS/ESS, infrastructure/ad hoc, hidden terminal",
          "book": 4,
          "required": true,
          "quiz": {
            "q": "What joins multiple BSSs in an ESS?",
            "options": [
              "ARP cache",
              "TCP port",
              "Distribution system"
            ],
            "correct": 2,
            "why": "A distribution system connects BSSs for roaming."
          },
          "clips": [
            {
              "start": 8815,
              "end": 9523
            }
          ]
        },
        {
          "id": 10,
          "unit": 1,
          "title": "Virtual LAN",
          "name": "Virtual LAN",
          "anchor": "—",
          "notes": "—",
          "rating": "M",
          "objective": "VLAN, 802.1Q, access/trunk, broadcast separation, inter-VLAN routing",
          "book": 4,
          "required": true,
          "quiz": {
            "q": "What carries multiple VLANs across a switch link?",
            "options": [
              "802.1Q trunk",
              "Single access port only",
              "ARP request"
            ],
            "correct": 0,
            "why": "A trunk tags frames with VLAN identifiers; access ports normally carry one VLAN."
          },
          "clips": []
        }
      ],
      "clips": [
        {
          "id": "cn-l04-1",
          "order": 1,
          "title": "Segment 1",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 15482,
          "sourceEnd": 16771,
          "start": 15482,
          "end": 16771,
          "thumbnail": "assets/videos/covers/cn-l04-1.jpg",
          "required": true
        },
        {
          "id": "cn-l04-2",
          "order": 2,
          "title": "Segment 2",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 8815,
          "sourceEnd": 9523,
          "start": 8815,
          "end": 9523,
          "thumbnail": "assets/videos/covers/cn-l04-2.jpg",
          "required": true
        }
      ],
      "practice": "Draw Ethernet frame, WLAN BSS/ESS and two VLANs joined by a trunk; explain broadcast separation.",
      "solution": "Ethernet destination/source MAC, EtherType, payload, FCS. AP + stations=BSS; multiple BSS via DS=ESS. Trunk carries VLAN tags; inter-VLAN communication requires routing.",
      "resources": [
        "integrated-textbook"
      ],
      "revision": [
        1,
        3,
        7
      ]
    },
    {
      "id": "cn-l05",
      "unitId": "cn-u01",
      "unit": 1,
      "order": 5,
      "title": "Multiplexing and spread spectrum",
      "objective": "FDM, TDM, WDM, Spread spectrum",
      "estimatedMinutes": 30,
      "minutes": 30,
      "status": "published",
      "completionMode": "quiz-and-practice",
      "book": [
        5
      ],
      "topics": [
        {
          "id": 11,
          "unit": 1,
          "title": "FDM, TDM, WDM",
          "name": "FDM, TDM, WDM",
          "anchor": "—",
          "notes": "—",
          "rating": "M",
          "objective": "Three diagrams, compare, synchronous/statistical TDM, basic numerical",
          "book": 5,
          "required": true,
          "quiz": {
            "q": "Which multiplexing separates optical wavelengths?",
            "options": [
              "CSMA/CD",
              "TDM",
              "WDM"
            ],
            "correct": 2,
            "why": "WDM combines different optical wavelengths; TDM uses slots."
          },
          "clips": []
        },
        {
          "id": 12,
          "unit": 1,
          "title": "Spread spectrum",
          "name": "Spread spectrum",
          "anchor": "—",
          "notes": "—",
          "rating": "M",
          "objective": "FHSS/DSSS principle, benefits",
          "book": 5,
          "required": true,
          "quiz": {
            "q": "What does DSSS use to spread data?",
            "options": [
              "A faster chip sequence",
              "An IP header",
              "A lower frequency only"
            ],
            "correct": 0,
            "why": "DSSS multiplies data by a known faster chip sequence."
          },
          "clips": []
        }
      ],
      "clips": [],
      "practice": "Draw FDM/TDM/WDM; calculate four 5 kHz channels plus three 1 kHz guards; compare FHSS and DSSS.",
      "solution": "23 kHz. FDM frequency bands, TDM time slots, WDM wavelengths. FHSS hops frequency; DSSS spreads via chip code.",
      "resources": [
        "integrated-textbook"
      ],
      "revision": [
        1,
        3,
        7
      ]
    },
    {
      "id": "cn-l06",
      "unitId": "cn-u02",
      "unit": 2,
      "order": 6,
      "title": "Framing, parity, checksum and block code",
      "objective": "Data link and MAC fundamentals, Error detection and correction fundamentals, Block coding",
      "estimatedMinutes": 40,
      "minutes": 40,
      "status": "published",
      "completionMode": "quiz-and-practice",
      "book": [
        6
      ],
      "topics": [
        {
          "id": 13,
          "unit": 2,
          "title": "Data link and MAC fundamentals",
          "name": "Data link and MAC fundamentals",
          "anchor": "01:40:49–01:45:20; 04:39:31–04:51:00",
          "notes": "17,38–39",
          "rating": "C",
          "objective": "LLC/MAC roles and framing; fix bit stuffing rule",
          "book": 6,
          "required": true,
          "quiz": {
            "q": "After how many consecutive ones is a zero stuffed in HDLC body?",
            "options": [
              "Five",
              "Six",
              "Eight"
            ],
            "correct": 0,
            "why": "A zero is inserted after five consecutive 1s; delimiters are not stuffed."
          },
          "clips": [
            {
              "start": 6049,
              "end": 6320
            }
          ]
        },
        {
          "id": 14,
          "unit": 2,
          "title": "Error detection and correction fundamentals",
          "name": "Error detection and correction fundamentals",
          "anchor": "03:48:44–04:18:02",
          "notes": "32–36",
          "rating": "P",
          "objective": "Detection vs correction; redundancy; limits of parity",
          "book": 6,
          "required": true,
          "quiz": {
            "q": "Even parity detects which bit-error counts?",
            "options": [
              "All even counts",
              "Every possible error",
              "All odd counts"
            ],
            "correct": 2,
            "why": "An odd number of flips changes parity; even counts can evade it."
          },
          "clips": [
            {
              "start": 13724,
              "end": 15482
            }
          ]
        },
        {
          "id": 15,
          "unit": 2,
          "title": "Block coding",
          "name": "Block coding",
          "anchor": "—",
          "notes": "—",
          "rating": "M",
          "objective": "k data bits, n codeword bits, invalid codewords, coding rate, d_min",
          "book": 6,
          "required": true,
          "quiz": {
            "q": "What is code rate for a (7,4) block code?",
            "options": [
              "3/7",
              "7/4",
              "4/7"
            ],
            "correct": 2,
            "why": "Rate = data bits k / codeword bits n."
          },
          "clips": []
        }
      ],
      "clips": [
        {
          "id": "cn-l06-1",
          "order": 1,
          "title": "Segment 1",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 6049,
          "sourceEnd": 6320,
          "start": 6049,
          "end": 6320,
          "thumbnail": "assets/videos/covers/cn-l06-1.jpg",
          "required": true
        },
        {
          "id": "cn-l06-2",
          "order": 2,
          "title": "Segment 2",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 13724,
          "sourceEnd": 15482,
          "start": 13724,
          "end": 15482,
          "thumbnail": "assets/videos/covers/cn-l06-2.jpg",
          "required": true
        }
      ],
      "practice": "Stuff 0111111011111; explain parity, checksum, redundancy and block coding.",
      "solution": "011111010111110. Stuff zero after five ones. Parity detects odd flips; checksum uses end-around carry; n>k, rate k/n.",
      "resources": [
        "integrated-textbook"
      ],
      "revision": [
        1,
        3,
        7
      ]
    },
    {
      "id": "cn-l07",
      "unitId": "cn-u02",
      "unit": 2,
      "order": 7,
      "title": "Hamming and CRC",
      "objective": "Hamming distance, CRC",
      "estimatedMinutes": 45,
      "minutes": 45,
      "status": "published",
      "completionMode": "quiz-and-practice",
      "book": [
        7
      ],
      "topics": [
        {
          "id": 16,
          "unit": 2,
          "title": "Hamming distance",
          "name": "Hamming distance",
          "anchor": "03:50:59–03:52:51",
          "notes": "32",
          "rating": "P",
          "objective": "Add minimum distance, detection up to d_min−1 and correction floor((d_min−1)/2); Hamming code",
          "book": 7,
          "required": true,
          "quiz": {
            "q": "A code has minimum distance 5. How many errors can it correct?",
            "options": [
              "4",
              "5",
              "2"
            ],
            "correct": 2,
            "why": "Correction bound floor((dmin−1)/2) = 2."
          },
          "clips": [
            {
              "start": 13859,
              "end": 13971
            }
          ]
        },
        {
          "id": 17,
          "unit": 2,
          "title": "CRC",
          "name": "CRC",
          "anchor": "04:08:39–04:18:02",
          "notes": "35–36",
          "rating": "C",
          "objective": "Polynomial XOR division, check zero remainder",
          "book": 7,
          "required": true,
          "quiz": {
            "q": "CRC performs division using which operation?",
            "options": [
              "AND only",
              "XOR",
              "Decimal carry addition"
            ],
            "correct": 1,
            "why": "Modulo-two polynomial subtraction and addition use XOR."
          },
          "clips": [
            {
              "start": 14919,
              "end": 15482
            }
          ]
        }
      ],
      "clips": [
        {
          "id": "cn-l07-1",
          "order": 1,
          "title": "Segment 1",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 13859,
          "sourceEnd": 13971,
          "start": 13859,
          "end": 13971,
          "thumbnail": "assets/videos/covers/cn-l07-1.jpg",
          "required": true
        },
        {
          "id": "cn-l07-2",
          "order": 2,
          "title": "Segment 2",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 14919,
          "sourceEnd": 15482,
          "start": 14919,
          "end": 15482,
          "thumbnail": "assets/videos/covers/cn-l07-2.jpg",
          "required": true
        }
      ],
      "practice": "Encode 1101 even Hamming(7,4); CRC data 1011 with generator 1101.",
      "solution": "Hamming p1=1,p2=0,p4=0; codeword 1010101. CRC append 000, XOR divide, remainder 100; transmit 1011100.",
      "resources": [
        "integrated-textbook"
      ],
      "revision": [
        1,
        3,
        7
      ]
    },
    {
      "id": "cn-l08",
      "unitId": "cn-u02",
      "unit": 2,
      "order": 8,
      "title": "Sliding windows and ARQ",
      "objective": "Stop-and-Wait and ARQ, Sliding window and Go-Back-N ARQ, Selective Repeat ARQ, Piggybacking",
      "estimatedMinutes": 65,
      "minutes": 65,
      "status": "published",
      "completionMode": "quiz-and-practice",
      "book": [
        8
      ],
      "topics": [
        {
          "id": 18,
          "unit": 2,
          "title": "Stop-and-Wait and ARQ",
          "name": "Stop-and-Wait and ARQ",
          "anchor": "02:38:43–03:12:25",
          "notes": "23–27",
          "rating": "C",
          "objective": "Lost frame, lost ACK, delayed ACK, efficiency",
          "book": 8,
          "required": true,
          "quiz": {
            "q": "What happens when a Stop-and-Wait ACK is lost?",
            "options": [
              "Sender changes sequence without ACK",
              "Receiver delivers duplicate data",
              "Sender times out and retransmits same sequence"
            ],
            "correct": 2,
            "why": "Receiver suppresses duplicate delivery and repeats acknowledgment."
          },
          "clips": [
            {
              "start": 9523,
              "end": 11545
            }
          ]
        },
        {
          "id": 19,
          "unit": 2,
          "title": "Sliding window and Go-Back-N ARQ",
          "name": "Sliding window and Go-Back-N ARQ",
          "anchor": "03:12:25–03:37:39",
          "notes": "28–30",
          "rating": "C",
          "objective": "N≤2^m−1; cumulative ACK, window and throughput",
          "book": 8,
          "required": true,
          "quiz": {
            "q": "Maximum Go-Back-N window with 3 sequence bits?",
            "options": [
              "8",
              "4",
              "7"
            ],
            "correct": 2,
            "why": "GBN W ≤ 2^m−1 = 7."
          },
          "clips": [
            {
              "start": 11545,
              "end": 13059
            }
          ]
        },
        {
          "id": 20,
          "unit": 2,
          "title": "Selective Repeat ARQ",
          "name": "Selective Repeat ARQ",
          "anchor": "03:37:39–03:48:09",
          "notes": "30–31",
          "rating": "C",
          "objective": "N≤2^(m−1), buffering, selective ACK/retransmission",
          "book": 8,
          "required": true,
          "quiz": {
            "q": "Maximum equal Selective Repeat window with 3 bits?",
            "options": [
              "7",
              "8",
              "4"
            ],
            "correct": 2,
            "why": "SR W ≤ 2^(m−1) = 4 to distinguish old and new frames."
          },
          "clips": [
            {
              "start": 13059,
              "end": 13689
            }
          ]
        },
        {
          "id": 21,
          "unit": 2,
          "title": "Piggybacking",
          "name": "Piggybacking",
          "anchor": "02:49:25–02:51:19; 03:48:39",
          "notes": "24,31",
          "rating": "C",
          "objective": "ACK sharing reverse data; delayed ACK timer",
          "book": 8,
          "required": true,
          "quiz": {
            "q": "What is piggybacking?",
            "options": [
              "ACK carried with reverse data",
              "Adding parity bits",
              "Duplicate frame transmission"
            ],
            "correct": 0,
            "why": "It reduces standalone ACK transmissions; delayed ACK timer still needed."
          },
          "clips": [
            {
              "start": 10165,
              "end": 10279
            }
          ]
        }
      ],
      "clips": [
        {
          "id": "cn-l08-1",
          "order": 1,
          "title": "Segment 1",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 9523,
          "sourceEnd": 11545,
          "start": 9523,
          "end": 11545,
          "thumbnail": "assets/videos/covers/cn-l08-1.jpg",
          "required": true
        },
        {
          "id": "cn-l08-2",
          "order": 2,
          "title": "Segment 2",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 11545,
          "sourceEnd": 13059,
          "start": 11545,
          "end": 13059,
          "thumbnail": "assets/videos/covers/cn-l08-2.jpg",
          "required": true
        },
        {
          "id": "cn-l08-3",
          "order": 3,
          "title": "Segment 3",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 13059,
          "sourceEnd": 13689,
          "start": 13059,
          "end": 13689,
          "thumbnail": "assets/videos/covers/cn-l08-3.jpg",
          "required": true
        }
      ],
      "practice": "Draw lost ACK and lost-frame timelines; compare GBN/SR, derive window limits; compute W=8, a=10 utilization.",
      "solution": "GBN receiver window 1, repeats outstanding; SR buffers/retransmits selectively. Max GBN 2^m−1, SR 2^(m−1). U=min(1,8/21)=38.1%. Piggyback ACK on reverse data.",
      "resources": [
        "integrated-textbook"
      ],
      "revision": [
        1,
        3,
        7
      ]
    },
    {
      "id": "cn-l09",
      "unitId": "cn-u02",
      "unit": 2,
      "order": 9,
      "title": "ALOHA, CSMA/CD, CSMA/CA and CDMA",
      "objective": "Random access, pure/slotted ALOHA, CSMA and CSMA/CD, CSMA/CA; official text prints CDMA/CA",
      "estimatedMinutes": 45,
      "minutes": 45,
      "status": "published",
      "completionMode": "quiz-and-practice",
      "book": [
        9
      ],
      "topics": [
        {
          "id": 22,
          "unit": 2,
          "title": "Random access, pure/slotted ALOHA",
          "name": "Random access, pure/slotted ALOHA",
          "anchor": "01:45:20–02:03:31",
          "notes": "18–19",
          "rating": "C",
          "objective": "Vulnerable time and max throughput; add formula practice",
          "book": 9,
          "required": true,
          "quiz": {
            "q": "Vulnerable period of pure ALOHA?",
            "options": [
              "2T",
              "4T",
              "T"
            ],
            "correct": 0,
            "why": "Pure allows arbitrary starts, giving overlap window 2T; slotted T."
          },
          "clips": [
            {
              "start": 6320,
              "end": 7411
            }
          ]
        },
        {
          "id": 23,
          "unit": 2,
          "title": "CSMA and CSMA/CD",
          "name": "CSMA and CSMA/CD",
          "anchor": "02:03:31–02:26:55",
          "notes": "20–21",
          "rating": "C",
          "objective": "Persistence, min frame length",
          "book": 9,
          "required": true,
          "quiz": {
            "q": "Minimum theoretical CSMA/CD frame length?",
            "options": [
              "Tp / rate",
              "2Tp × rate",
              "Rate / RTT"
            ],
            "correct": 1,
            "why": "Transmission must last at least worst-case round-trip propagation."
          },
          "clips": [
            {
              "start": 7411,
              "end": 8815
            }
          ]
        },
        {
          "id": 24,
          "unit": 2,
          "title": "CSMA/CA; official text prints CDMA/CA",
          "name": "CSMA/CA; official text prints CDMA/CA",
          "anchor": "02:26:55–02:38:43",
          "notes": "22",
          "rating": "P",
          "objective": "CSMA/CA is taught. Treat printed CDMA/CA as likely typo but learn CDMA separately to hedge",
          "book": 9,
          "required": true,
          "quiz": {
            "q": "Which protocol mitigates hidden terminals with RTS/CTS?",
            "options": [
              "CSMA/CD",
              "CSMA/CA",
              "Pure ALOHA"
            ],
            "correct": 1,
            "why": "RTS/CTS reserve medium; collision avoidance not collision detection. CDMA uses spreading codes."
          },
          "clips": [
            {
              "start": 8815,
              "end": 9523
            }
          ]
        }
      ],
      "clips": [
        {
          "id": "cn-l09-1",
          "order": 1,
          "title": "Segment 1",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 6320,
          "sourceEnd": 7411,
          "start": 6320,
          "end": 7411,
          "thumbnail": "assets/videos/covers/cn-l09-1.jpg",
          "required": true
        },
        {
          "id": "cn-l09-2",
          "order": 2,
          "title": "Segment 2",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 7411,
          "sourceEnd": 8815,
          "start": 7411,
          "end": 8815,
          "thumbnail": "assets/videos/covers/cn-l09-2.jpg",
          "required": true
        },
        {
          "id": "cn-l09-3",
          "order": 3,
          "title": "Segment 3",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 8815,
          "sourceEnd": 9523,
          "start": 8815,
          "end": 9523,
          "thumbnail": "assets/videos/covers/cn-l09-3.jpg",
          "required": true
        }
      ],
      "practice": "Derive ALOHA maxima; calculate frame minimum at 100 Mbps, Tp=3 μs; compare collision strategies.",
      "solution": "Pure S=Ge^(−2G), max 1/(2e); slotted max 1/e. 2TpR=600 bits. CD detects and backs off; CA senses/backoff/ACK, optional RTS/CTS; CDMA distinct spreading codes.",
      "resources": [
        "integrated-textbook"
      ],
      "revision": [
        1,
        3,
        7
      ]
    },
    {
      "id": "cn-l10",
      "unitId": "cn-u03",
      "unit": 3,
      "order": 10,
      "title": "Switching, delivery and forwarding",
      "objective": "Switching, Delivery and forwarding",
      "estimatedMinutes": 35,
      "minutes": 35,
      "status": "published",
      "completionMode": "quiz-and-practice",
      "book": [
        11
      ],
      "topics": [
        {
          "id": 25,
          "unit": 3,
          "title": "Switching",
          "name": "Switching",
          "anchor": "01:24:00–01:40:49",
          "notes": "14–16",
          "rating": "C",
          "objective": "Message/circuit/packet, virtual circuit/datagram",
          "book": 11,
          "required": true,
          "quiz": {
            "q": "Which switching establishes a dedicated path first?",
            "options": [
              "Circuit",
              "Message",
              "Datagram"
            ],
            "correct": 0,
            "why": "Circuit reserves resources before data transfer."
          },
          "clips": [
            {
              "start": 5040,
              "end": 6049
            }
          ]
        },
        {
          "id": 32,
          "unit": 3,
          "title": "Delivery and forwarding",
          "name": "Delivery and forwarding",
          "anchor": "05:40:45–05:45:10; 08:06:40–08:12:30",
          "notes": "14,44,64",
          "rating": "P",
          "objective": "Direct/indirect delivery, next hop, longest-prefix match, default route",
          "book": 11,
          "required": true,
          "quiz": {
            "q": "Which matching route wins: /8, /16, /24?",
            "options": [
              "/24",
              "/8",
              "/16"
            ],
            "correct": 0,
            "why": "Longest matching prefix selects most specific destination network."
          },
          "clips": [
            {
              "start": 20445,
              "end": 20710
            }
          ]
        }
      ],
      "clips": [
        {
          "id": "cn-l10-1",
          "order": 1,
          "title": "Segment 1",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 5040,
          "sourceEnd": 6049,
          "start": 5040,
          "end": 6049,
          "thumbnail": "assets/videos/covers/cn-l10-1.jpg",
          "required": true
        },
        {
          "id": "cn-l10-2",
          "order": 2,
          "title": "Segment 2",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 20445,
          "sourceEnd": 20710,
          "start": 20445,
          "end": 20710,
          "thumbnail": "assets/videos/covers/cn-l10-2.jpg",
          "required": true
        }
      ],
      "practice": "Compare circuit/datagram/virtual circuit/message; choose longest-prefix route for 10.2.3.79 among /8, /16, /24.",
      "solution": "Circuit reserves; message stores entire; datagram independent; VC logical path. Direct uses on-link next hop; indirect via router, /24 wins.",
      "resources": [
        "integrated-textbook"
      ],
      "revision": [
        1,
        3,
        7
      ]
    },
    {
      "id": "cn-l11",
      "unitId": "cn-u03",
      "unit": 3,
      "order": 11,
      "title": "Addressing and subnetting",
      "objective": "IPv4 logical addressing",
      "estimatedMinutes": 70,
      "minutes": 70,
      "status": "published",
      "completionMode": "quiz-and-practice",
      "book": [
        12
      ],
      "topics": [
        {
          "id": 26,
          "unit": 3,
          "title": "IPv4 logical addressing",
          "name": "IPv4 logical addressing",
          "anchor": "05:45:10–06:54:04",
          "notes": "45–55",
          "rating": "C",
          "objective": "Classful, FLSM/VLSM, CIDR, network/broadcast/host range",
          "book": 12,
          "required": true,
          "quiz": {
            "q": "Network of 192.168.1.130/26?",
            "options": [
              "192.168.1.64",
              "192.168.1.130",
              "192.168.1.128"
            ],
            "correct": 2,
            "why": "/26 block 64; 130 falls in 128–191."
          },
          "clips": [
            {
              "start": 20710,
              "end": 24844
            }
          ]
        }
      ],
      "clips": [
        {
          "id": "cn-l11-1",
          "order": 1,
          "title": "Segment 1",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 20710,
          "sourceEnd": 24844,
          "start": 20710,
          "end": 24844,
          "thumbnail": "assets/videos/covers/cn-l11-1.jpg",
          "required": true
        }
      ],
      "practice": "Find network, broadcast and usable range of 205.16.37.39/28; allocate /24 to 100,50,25,10 hosts.",
      "solution": "/28 .32–.47; hosts .33–.46. VLSM allocate .0/25,.128/26,.192/27,.224/28 in order; unused .240/28.",
      "resources": [
        "integrated-textbook"
      ],
      "revision": [
        1,
        3,
        7
      ]
    },
    {
      "id": "cn-l12",
      "unitId": "cn-u03",
      "unit": 3,
      "order": 12,
      "title": "IPv4/IPv6 and fragmentation",
      "objective": "IPv4 datagram, IPv6 logical addressing",
      "estimatedMinutes": 50,
      "minutes": 50,
      "status": "published",
      "completionMode": "quiz-and-practice",
      "book": [
        13
      ],
      "topics": [
        {
          "id": 27,
          "unit": 3,
          "title": "IPv4 datagram",
          "name": "IPv4 datagram",
          "anchor": "06:54:04–07:31:20",
          "notes": "56–60",
          "rating": "C",
          "objective": "Header, fragmentation, TTL, checksum; correct mistakes",
          "book": 13,
          "required": true,
          "quiz": {
            "q": "IPv4 fragment offset units?",
            "options": [
              "32 bytes",
              "8 bytes",
              "1 byte"
            ],
            "correct": 1,
            "why": "Offset is in 8-byte payload units, not header units."
          },
          "clips": [
            {
              "start": 24844,
              "end": 27080
            }
          ]
        },
        {
          "id": 28,
          "unit": 3,
          "title": "IPv6 logical addressing",
          "name": "IPv6 logical addressing",
          "anchor": "07:31:20–07:39:42",
          "notes": "60–61",
          "rating": "P",
          "objective": "Header covered, add 128-bit notation/compression, address types, differences; fix errors",
          "book": 13,
          "required": true,
          "quiz": {
            "q": "IPv6 base header size?",
            "options": [
              "40 bytes",
              "60 bytes",
              "20 bytes"
            ],
            "correct": 0,
            "why": "IPv6 addresses are 128-bit; fixed 40-byte base header."
          },
          "clips": [
            {
              "start": 27080,
              "end": 27582
            }
          ]
        }
      ],
      "clips": [
        {
          "id": "cn-l12-1",
          "order": 1,
          "title": "Segment 1",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 24844,
          "sourceEnd": 27080,
          "start": 24844,
          "end": 27080,
          "thumbnail": "assets/videos/covers/cn-l12-1.jpg",
          "required": true
        },
        {
          "id": "cn-l12-2",
          "order": 2,
          "title": "Segment 2",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 27080,
          "sourceEnd": 27582,
          "start": 27080,
          "end": 27582,
          "thumbnail": "assets/videos/covers/cn-l12-2.jpg",
          "required": true
        }
      ],
      "practice": "Fragment 4000 B packet with 20 B header, MTU 1500. Compare IPv4 and IPv6 headers and compress 2001:0db8:0:0:0:0:0:1.",
      "solution": "Payload 3980 splits 1480,1480,1020; offsets 0,185,370; MF 1,1,0. IPv4 32-bit variable header; IPv6 128-bit fixed 40 B no router fragmentation. 2001:db8::1.",
      "resources": [
        "integrated-textbook"
      ],
      "revision": [
        1,
        3,
        7
      ]
    },
    {
      "id": "cn-l13",
      "unitId": "cn-u03",
      "unit": 3,
      "order": 13,
      "title": "ARP, RARP, BOOTP and DHCP",
      "objective": "ARP and RARP, BOOTP, DHCP",
      "estimatedMinutes": 35,
      "minutes": 35,
      "status": "published",
      "completionMode": "quiz-and-practice",
      "book": [
        14
      ],
      "topics": [
        {
          "id": 29,
          "unit": 3,
          "title": "ARP and RARP",
          "name": "ARP and RARP",
          "anchor": "07:39:42–07:49:42 (RARP 07:45:03)",
          "notes": "62",
          "rating": "C",
          "objective": "Local address resolution and legacy RARP",
          "book": 14,
          "required": true,
          "quiz": {
            "q": "What does ARP resolve?",
            "options": [
              "MAC to DNS name",
              "Domain name to IP",
              "IPv4 address to MAC on local link"
            ],
            "correct": 2,
            "why": "ARP broadcasts locally for the next-hop IPv4 to MAC mapping."
          },
          "clips": [
            {
              "start": 27582,
              "end": 28182
            }
          ]
        },
        {
          "id": 30,
          "unit": 3,
          "title": "BOOTP",
          "name": "BOOTP",
          "anchor": "—",
          "notes": "—",
          "rating": "M",
          "objective": "Static boot configuration, comparison with RARP/DHCP",
          "book": 14,
          "required": true,
          "quiz": {
            "q": "What is BOOTP used for?",
            "options": [
              "Email retrieval",
              "Boot and network configuration",
              "Congestion control"
            ],
            "correct": 1,
            "why": "BOOTP supplies boot/server configuration, typically static."
          },
          "clips": []
        },
        {
          "id": 31,
          "unit": 3,
          "title": "DHCP",
          "name": "DHCP",
          "anchor": "10:10–10:11 protocol table only",
          "notes": "80",
          "rating": "P",
          "objective": "DORA, leasing and client state diagram, UDP 67/68",
          "book": 14,
          "required": true,
          "quiz": {
            "q": "Order of DHCP initial exchange?",
            "options": [
              "Request, ACK, Discover, Offer",
              "Offer, Discover, ACK, Request",
              "Discover, Offer, Request, ACK"
            ],
            "correct": 2,
            "why": "DORA; UDP 67/68 and leases."
          },
          "clips": []
        }
      ],
      "clips": [
        {
          "id": "cn-l13-1",
          "order": 1,
          "title": "Segment 1",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 27582,
          "sourceEnd": 28182,
          "start": 27582,
          "end": 28182,
          "thumbnail": "assets/videos/covers/cn-l13-1.jpg",
          "required": true
        }
      ],
      "practice": "Explain address mapping and draw DHCP DORA plus leasing state transitions.",
      "solution": "ARP IPv4→MAC; RARP legacy reverse; BOOTP boot config; DHCP dynamic lease UDP67/68. INIT→SELECTING→REQUESTING→BOUND; T1 renew, T2 rebind, expiry stop using address.",
      "resources": [
        "integrated-textbook"
      ],
      "revision": [
        1,
        3,
        7
      ]
    },
    {
      "id": "cn-l14",
      "unitId": "cn-u03",
      "unit": 3,
      "order": 14,
      "title": "Routing algorithms and protocols",
      "objective": "Unicast routing protocols",
      "estimatedMinutes": 55,
      "minutes": 55,
      "status": "published",
      "completionMode": "quiz-and-practice",
      "book": [
        15
      ],
      "topics": [
        {
          "id": 33,
          "unit": 3,
          "title": "Unicast routing protocols",
          "name": "Unicast routing protocols",
          "anchor": "08:12:30–08:43:58 (LSR 08:32:42)",
          "notes": "44,64–68",
          "rating": "P",
          "objective": "DVR and LSR numericals strong; add RIP, OSPF, BGP basics, AS, count-to-infinity remedies",
          "book": 15,
          "required": true,
          "quiz": {
            "q": "Which algorithm does link-state routing use?",
            "options": [
              "Bellman-Ford",
              "CRC",
              "Dijkstra"
            ],
            "correct": 2,
            "why": "Link state uses topology and Dijkstra; distance vector uses Bellman-Ford."
          },
          "clips": [
            {
              "start": 29550,
              "end": 31438
            }
          ]
        }
      ],
      "clips": [
        {
          "id": "cn-l14-1",
          "order": 1,
          "title": "Segment 1",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 29550,
          "sourceEnd": 31438,
          "start": 29550,
          "end": 31438,
          "thumbnail": "assets/videos/covers/cn-l14-1.jpg",
          "required": true
        }
      ],
      "practice": "For A–B=1, B–C=2, A–C=6, B–D=7, C–D=1, determine Dijkstra distances. Explain count-to-infinity.",
      "solution": "From A: B1,C3,D4, next hop B. DVR stale vectors create loops; split horizon, poison reverse, triggered updates. RIP distance vector, OSPF link state, BGP path vector.",
      "resources": [
        "integrated-textbook"
      ],
      "revision": [
        1,
        3,
        7
      ]
    },
    {
      "id": "cn-l15",
      "unitId": "cn-u04",
      "unit": 4,
      "order": 15,
      "title": "Process delivery, ports and UDP",
      "objective": "Process-to-process communication, UDP",
      "estimatedMinutes": 25,
      "minutes": 25,
      "status": "published",
      "completionMode": "quiz-and-practice",
      "book": [
        17
      ],
      "topics": [
        {
          "id": 34,
          "unit": 4,
          "title": "Process-to-process communication",
          "name": "Process-to-process communication",
          "anchor": "08:43:58–08:50:30",
          "notes": "68–69",
          "rating": "C",
          "objective": "Ports, socket, multiplex/demultiplex",
          "book": 17,
          "required": true,
          "quiz": {
            "q": "Transport ports are how many bits?",
            "options": [
              "16",
              "32",
              "48"
            ],
            "correct": 0,
            "why": "Ports identify processes; endpoint plus IP identifies a socket."
          },
          "clips": [
            {
              "start": 31438,
              "end": 31830
            }
          ]
        },
        {
          "id": 36,
          "unit": 4,
          "title": "UDP",
          "name": "UDP",
          "anchor": "09:41:23–09:48:32",
          "notes": "77–78",
          "rating": "C",
          "objective": "Header, checksum, comparison with TCP",
          "book": 17,
          "required": true,
          "quiz": {
            "q": "UDP length 48 B means payload size?",
            "options": [
              "28 B",
              "48 B",
              "40 B"
            ],
            "correct": 2,
            "why": "UDP header is 8 bytes."
          },
          "clips": [
            {
              "start": 34883,
              "end": 35312
            }
          ]
        }
      ],
      "clips": [
        {
          "id": "cn-l15-1",
          "order": 1,
          "title": "Segment 1",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 31438,
          "sourceEnd": 31830,
          "start": 31438,
          "end": 31830,
          "thumbnail": "assets/videos/covers/cn-l15-1.jpg",
          "required": true
        },
        {
          "id": "cn-l15-2",
          "order": 2,
          "title": "Segment 2",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 34883,
          "sourceEnd": 35312,
          "start": 34883,
          "end": 35312,
          "thumbnail": "assets/videos/covers/cn-l15-2.jpg",
          "required": true
        }
      ],
      "practice": "Draw UDP header; compare host vs process delivery; explain checksum limitations.",
      "solution": "16-bit ports multiplex processes, IP handles host delivery. UDP source/destination ports, length, checksum; 8 B header. Checksum misses compensating errors, not correction/authentication.",
      "resources": [
        "integrated-textbook"
      ],
      "revision": [
        1,
        3,
        7
      ]
    },
    {
      "id": "cn-l16",
      "unitId": "cn-u04",
      "unit": 4,
      "order": 16,
      "title": "TCP header, reliability and connection",
      "objective": "TCP",
      "estimatedMinutes": 50,
      "minutes": 50,
      "status": "published",
      "completionMode": "quiz-and-practice",
      "book": [
        17
      ],
      "topics": [
        {
          "id": 35,
          "unit": 4,
          "title": "TCP",
          "name": "TCP",
          "anchor": "08:50:30–09:41:23",
          "notes": "70–76",
          "rating": "C",
          "objective": "Header, byte sequence/ACK, three-way opening, termination, window, retransmission",
          "book": 17,
          "required": true,
          "quiz": {
            "q": "TCP data starts at seq 1001 and contains 400 bytes. Next ACK?",
            "options": [
              "1401",
              "1400",
              "1001"
            ],
            "correct": 0,
            "why": "ACK is next expected byte: 1001+400."
          },
          "clips": [
            {
              "start": 31830,
              "end": 34883
            }
          ]
        }
      ],
      "clips": [
        {
          "id": "cn-l16-1",
          "order": 1,
          "title": "Segment 1",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 31830,
          "sourceEnd": 34883,
          "start": 31830,
          "end": 34883,
          "thumbnail": "assets/videos/covers/cn-l16-1.jpg",
          "required": true
        }
      ],
      "practice": "Draw opening and closing; SYNs x=40,y=90, client sends 500 bytes. Find ACK.",
      "solution": "SYN40; SYN+ACK90 ACK41; ACK seq41 ack91; bytes41–540; ACK541. FIN consumes one sequence; rwnd/cwnd restrict outstanding data.",
      "resources": [
        "integrated-textbook"
      ],
      "revision": [
        1,
        3,
        7
      ]
    },
    {
      "id": "cn-l17",
      "unitId": "cn-u04",
      "unit": 4,
      "order": 17,
      "title": "SCTP",
      "objective": "SCTP",
      "estimatedMinutes": 20,
      "minutes": 20,
      "status": "published",
      "completionMode": "quiz-and-practice",
      "book": [
        18
      ],
      "topics": [
        {
          "id": 37,
          "unit": 4,
          "title": "SCTP",
          "name": "SCTP",
          "anchor": "—",
          "notes": "—",
          "rating": "M",
          "objective": "Association, multistreaming, multihoming, 4-way setup, compare UDP/TCP/SCTP",
          "book": 18,
          "required": true,
          "quiz": {
            "q": "Which SCTP feature reduces cross-stream blocking?",
            "options": [
              "One global byte stream",
              "Circuit reservation",
              "Multistreaming"
            ],
            "correct": 2,
            "why": "SCTP has independent streams and also supports multihoming."
          },
          "clips": []
        }
      ],
      "clips": [],
      "practice": "Draw association opening, explain multistreaming, multihoming and message boundaries.",
      "solution": "INIT, INIT ACK(cookie), COOKIE ECHO, COOKIE ACK. Independent streams reduce cross-stream blocking; alternate IP paths aid resilience; messages preserved.",
      "resources": [
        "integrated-textbook"
      ],
      "revision": [
        1,
        3,
        7
      ]
    },
    {
      "id": "cn-l18",
      "unitId": "cn-u04",
      "unit": 4,
      "order": 18,
      "title": "Congestion, QoS and shaping",
      "objective": "Congestion control, QoS, Leaky bucket and token bucket",
      "estimatedMinutes": 45,
      "minutes": 45,
      "status": "published",
      "completionMode": "quiz-and-practice",
      "book": [
        19
      ],
      "topics": [
        {
          "id": 38,
          "unit": 4,
          "title": "Congestion control",
          "name": "Congestion control",
          "anchor": "09:48:32–09:55:06",
          "notes": "7,68 (outline only)",
          "rating": "C",
          "objective": "Lecture slow start, congestion avoidance, reaction; make independent notes and diagram",
          "book": 19,
          "required": true,
          "quiz": {
            "q": "Classic TCP congestion avoidance increases cwnd how?",
            "options": [
              "Never changes",
              "About 1 MSS per RTT",
              "Doubles always"
            ],
            "correct": 1,
            "why": "Slow start roughly doubles; avoidance additive; losses trigger reduction."
          },
          "clips": [
            {
              "start": 35312,
              "end": 35706
            }
          ]
        },
        {
          "id": 39,
          "unit": 4,
          "title": "QoS",
          "name": "QoS",
          "anchor": "—",
          "notes": "—",
          "rating": "M",
          "objective": "Delay, jitter, bandwidth, loss, reliability; scheduling/shaping/reservation",
          "book": 19,
          "required": true,
          "quiz": {
            "q": "Which metric measures variation in delay?",
            "options": [
              "TTL",
              "Jitter",
              "Bandwidth"
            ],
            "correct": 1,
            "why": "Jitter is delay variation, critical for real-time traffic."
          },
          "clips": []
        },
        {
          "id": 40,
          "unit": 4,
          "title": "Leaky bucket and token bucket",
          "name": "Leaky bucket and token bucket",
          "anchor": "—",
          "notes": "—",
          "rating": "M",
          "objective": "Algorithms, diagrams, comparison, burst/constant-rate numericals",
          "book": 19,
          "required": true,
          "quiz": {
            "q": "Token bucket initially B=2 MB, r=1 MB/s, t=3 s. Bound?",
            "options": [
              "2 MB",
              "3 MB",
              "5 MB"
            ],
            "correct": 2,
            "why": "Conforming data ≤ B+rt = 5 MB assuming sufficient peak link rate."
          },
          "clips": []
        }
      ],
      "clips": [
        {
          "id": "cn-l18-1",
          "order": 1,
          "title": "Segment 1",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 35312,
          "sourceEnd": 35706,
          "start": 35312,
          "end": 35706,
          "thumbnail": "assets/videos/covers/cn-l18-1.jpg",
          "required": true
        }
      ],
      "practice": "Draw classical Reno and leaky/token bucket; B=800 KB,r=200 KB/s,t=4 s.",
      "solution": "Slow start doubling, congestion avoidance +1 MSS/RTT, timeout reduces cwnd. QoS delay/jitter/loss/rate. Token B+rt=1600 KB; leaky drains fixed rate when queued.",
      "resources": [
        "integrated-textbook"
      ],
      "revision": [
        1,
        3,
        7
      ]
    },
    {
      "id": "cn-l19",
      "unitId": "cn-u05",
      "unit": 5,
      "order": 19,
      "title": "DNS, DDNS, TELNET and HTTP",
      "objective": "DNS / domain name space, DDNS, TELNET, WWW and HTTP",
      "estimatedMinutes": 35,
      "minutes": 35,
      "status": "published",
      "completionMode": "quiz-and-practice",
      "book": [
        21
      ],
      "topics": [
        {
          "id": 41,
          "unit": 5,
          "title": "DNS / domain name space",
          "name": "DNS / domain name space",
          "anchor": "10:11:52–10:19:13",
          "notes": "1,80–81",
          "rating": "C",
          "objective": "Hierarchy, iterative/recursive, record types; UDP/TCP 53",
          "book": 21,
          "required": true,
          "quiz": {
            "q": "DNS record identifying mail exchanger?",
            "options": [
              "MX",
              "PTR",
              "A"
            ],
            "correct": 0,
            "why": "MX identifies mail server; A IPv4, PTR reverse."
          },
          "clips": [
            {
              "start": 36712,
              "end": 37153
            }
          ]
        },
        {
          "id": 42,
          "unit": 5,
          "title": "DDNS",
          "name": "DDNS",
          "anchor": "—",
          "notes": "—",
          "rating": "M",
          "objective": "Dynamic updates vs normal DNS; use case",
          "book": 21,
          "required": true,
          "quiz": {
            "q": "What does DDNS change?",
            "options": [
              "TCP header width",
              "MAC frame format",
              "DNS records dynamically"
            ],
            "correct": 2,
            "why": "DDNS updates names when addresses change; DHCP assigns configuration."
          },
          "clips": []
        },
        {
          "id": 43,
          "unit": 5,
          "title": "TELNET",
          "name": "TELNET",
          "anchor": "10:10–10:11 protocol table only",
          "notes": "80",
          "rating": "P",
          "objective": "Remote terminal, NVT, TCP 23, plaintext vs SSH",
          "book": 21,
          "required": true,
          "quiz": {
            "q": "TELNET default transport port?",
            "options": [
              "UDP 53",
              "TCP 443",
              "TCP 23"
            ],
            "correct": 2,
            "why": "TELNET remote terminal via NVT; ordinarily plaintext."
          },
          "clips": []
        },
        {
          "id": 46,
          "unit": 5,
          "title": "WWW and HTTP",
          "name": "WWW and HTTP",
          "anchor": "10:19:13–10:23:00",
          "notes": "82",
          "rating": "P",
          "objective": "WWW/URL/browser/server, requests/responses, methods/status codes",
          "book": 21,
          "required": true,
          "quiz": {
            "q": "HTTP status 404 means?",
            "options": [
              "Created",
              "Server unavailable",
              "Not found"
            ],
            "correct": 2,
            "why": "404 is resource not found; 201 created, 503 unavailable."
          },
          "clips": [
            {
              "start": 37153,
              "end": 37380
            }
          ]
        }
      ],
      "clips": [
        {
          "id": "cn-l19-1",
          "order": 1,
          "title": "Segment 1",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 36712,
          "sourceEnd": 37153,
          "start": 36712,
          "end": 37153,
          "thumbnail": "assets/videos/covers/cn-l19-1.jpg",
          "required": true
        },
        {
          "id": "cn-l19-2",
          "order": 2,
          "title": "Segment 2",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 37153,
          "sourceEnd": 37380,
          "start": 37153,
          "end": 37380,
          "thumbnail": "assets/videos/covers/cn-l19-2.jpg",
          "required": true
        }
      ],
      "practice": "Draw DNS tree/lookup, explain DDNS and TELNET NVT, request/response HTTP.",
      "solution": "Resolver follows root→TLD→authority, DNS UDP/TCP53. DDNS updates record; TELNET TCP23 plaintext. HTTP stateless methods and statuses, GET/200 etc.",
      "resources": [
        "integrated-textbook"
      ],
      "revision": [
        1,
        3,
        7
      ]
    },
    {
      "id": "cn-l20",
      "unitId": "cn-u05",
      "unit": 5,
      "order": 20,
      "title": "E-mail, FTP and SNMP",
      "objective": "E-mail, FTP, SNMP",
      "estimatedMinutes": 35,
      "minutes": 35,
      "status": "published",
      "completionMode": "quiz-and-practice",
      "book": [
        22
      ],
      "topics": [
        {
          "id": 44,
          "unit": 5,
          "title": "E-mail",
          "name": "E-mail",
          "anchor": "10:24:56–10:30:00",
          "notes": "83–84",
          "rating": "C",
          "objective": "SMTP, POP3, MIME; add IMAP role",
          "book": 22,
          "required": true,
          "quiz": {
            "q": "Which retrieves and synchronizes server mail folders?",
            "options": [
              "ARP",
              "IMAP",
              "SMTP"
            ],
            "correct": 1,
            "why": "SMTP sends; IMAP synchronizes; POP3 typically downloads."
          },
          "clips": [
            {
              "start": 37496,
              "end": 37800
            }
          ]
        },
        {
          "id": 45,
          "unit": 5,
          "title": "FTP",
          "name": "FTP",
          "anchor": "10:23:00–10:24:56",
          "notes": "83",
          "rating": "P",
          "objective": "Control vs data connection, active/passive, transfer modes",
          "book": 22,
          "required": true,
          "quiz": {
            "q": "FTP control connection port?",
            "options": [
              "TCP 21",
              "TCP 20 always",
              "UDP 21"
            ],
            "correct": 0,
            "why": "FTP control uses 21; active data traditionally server port 20."
          },
          "clips": [
            {
              "start": 37380,
              "end": 37496
            }
          ]
        },
        {
          "id": 47,
          "unit": 5,
          "title": "SNMP",
          "name": "SNMP",
          "anchor": "—",
          "notes": "—",
          "rating": "M",
          "objective": "Manager/agent/MIB, GET/SET/Trap, UDP 161/162",
          "book": 22,
          "required": true,
          "quiz": {
            "q": "SNMP manager sends GET to which usual UDP port?",
            "options": [
              "162",
              "161",
              "67"
            ],
            "correct": 1,
            "why": "161 queries; 162 notifications."
          },
          "clips": []
        }
      ],
      "clips": [
        {
          "id": "cn-l20-1",
          "order": 1,
          "title": "Segment 1",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 37496,
          "sourceEnd": 37800,
          "start": 37496,
          "end": 37800,
          "thumbnail": "assets/videos/covers/cn-l20-1.jpg",
          "required": true
        },
        {
          "id": "cn-l20-2",
          "order": 2,
          "title": "Segment 2",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 37380,
          "sourceEnd": 37496,
          "start": 37380,
          "end": 37496,
          "thumbnail": "assets/videos/covers/cn-l20-2.jpg",
          "required": true
        }
      ],
      "practice": "Draw mail path, distinguish FTP data/control, draw SNMP manager-agent.",
      "solution": "SMTP sends; POP3 downloads; IMAP syncs; MIME attachments. TCP21 control and separate active/passive data. Manager GET/SET via UDP161; agent TRAP UDP162; MIB/OID.",
      "resources": [
        "integrated-textbook"
      ],
      "revision": [
        1,
        3,
        7
      ]
    },
    {
      "id": "cn-l21",
      "unitId": "cn-u05",
      "unit": 5,
      "order": 21,
      "title": "Bluetooth, firewalls and cryptography",
      "objective": "Bluetooth, Firewalls, Basic cryptography",
      "estimatedMinutes": 40,
      "minutes": 40,
      "status": "published",
      "completionMode": "quiz-and-practice",
      "book": [
        23
      ],
      "topics": [
        {
          "id": 48,
          "unit": 5,
          "title": "Bluetooth",
          "name": "Bluetooth",
          "anchor": "—",
          "notes": "—",
          "rating": "M",
          "objective": "Classic piconet, scatternet, radio/baseband/L2CAP protocol stack",
          "book": 23,
          "required": true,
          "quiz": {
            "q": "Classic Bluetooth piconet has how many active peripherals at most?",
            "options": [
              "1",
              "7",
              "16"
            ],
            "correct": 1,
            "why": "One central coordinates up to seven active peripherals in classic operation."
          },
          "clips": []
        },
        {
          "id": 49,
          "unit": 5,
          "title": "Firewalls",
          "name": "Firewalls",
          "anchor": "—",
          "notes": "—",
          "rating": "M",
          "objective": "Packet filter, stateful, application proxy, diagram and limits",
          "book": 23,
          "required": true,
          "quiz": {
            "q": "Which firewall tracks connection state?",
            "options": [
              "Stateless packet filter",
              "Stateful firewall",
              "Repeater"
            ],
            "correct": 1,
            "why": "Stateful inspection follows connection state; proxy mediates application traffic."
          },
          "clips": []
        },
        {
          "id": 50,
          "unit": 5,
          "title": "Basic cryptography",
          "name": "Basic cryptography",
          "anchor": "10:02:10–10:09:51 (encryption portion)",
          "notes": "79",
          "rating": "P",
          "objective": "CIA, symmetric vs asymmetric, hash, digital signature, key usage",
          "book": 23,
          "required": true,
          "quiz": {
            "q": "Which key is used for signing a digital signature?",
            "options": [
              "Recipient public key",
              "Shared MAC address",
              "Signer's private key"
            ],
            "correct": 2,
            "why": "Sign with private key; verify with public key. Encryption does not alone guarantee authenticity."
          },
          "clips": [
            {
              "start": 36130,
              "end": 36591
            }
          ]
        }
      ],
      "clips": [
        {
          "id": "cn-l21-1",
          "order": 1,
          "title": "Segment 1",
          "sourceId": "cn-primary",
          "assetId": "cn-full",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 36130,
          "sourceEnd": 36591,
          "start": 36130,
          "end": 36591,
          "thumbnail": "assets/videos/covers/cn-l21-1.jpg",
          "required": true
        }
      ],
      "practice": "Draw piconet and firewall; compare packet/stateful/proxy, symmetric/asymmetric and signature.",
      "solution": "Classic central plus up to 7 active peripherals; stateful tracks connection, proxy mediates apps. AES shared secret; RSA keypair; signature private sign/public verify; hash alone no authentication.",
      "resources": [
        "integrated-textbook"
      ],
      "revision": [
        1,
        3,
        7
      ]
    }
  ]
};
  if (root.CourseRegistry) root.CourseRegistry.registerCourseData(course);
  if (typeof module !== "undefined" && module.exports) module.exports = course;
})(typeof globalThis !== "undefined" ? globalThis : this);
