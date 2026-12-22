const CN_COURSE = {
  "video": "1V9mhVgVH3A",
  "lessons": [
    {
      "id": "cn-l01",
      "unit": 1,
      "title": "Communication, topologies and standards",
      "minutes": 45,
      "topics": [
        {
          "id": 1,
          "unit": 1,
          "name": "Data communications components",
          "anchor": "00:02:01–00:09:29",
          "notes": "1–2",
          "rating": "P",
          "objective": "Explicit sender, receiver, message, medium, protocol; data representation text/numbers/images/audio/video",
          "book": 2,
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
          "name": "Data flow and connection types",
          "anchor": "00:09:29–00:14:06",
          "notes": "2",
          "rating": "C",
          "objective": "Draw simplex, half/full duplex, point-to-point, multipoint",
          "book": 2,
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
          "name": "Networks and topologies",
          "anchor": "00:14:06–00:28:40",
          "notes": "3–5",
          "rating": "C",
          "objective": "Mesh links, star/bus/ring/tree; PAN/LAN/CAN/MAN/WAN",
          "book": 2,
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
          "name": "Protocols and standards",
          "anchor": "00:02:01–00:09:29",
          "notes": "1",
          "rating": "P",
          "objective": "Syntax, semantics, timing; standards bodies IEEE, ISO, IETF",
          "book": 2,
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
          "start": 121,
          "end": 569
        },
        {
          "start": 569,
          "end": 846
        },
        {
          "start": 846,
          "end": 1720
        }
      ],
      "practice": "Compare transmission modes, draw mesh/star/bus, calculate links for 8 nodes. Explain syntax, semantics and timing.",
      "solution": "Simplex one direction; half duplex alternate; full duplex simultaneous. Mesh 8×7/2=28 links. Star central switch; bus shared backbone. Protocol syntax format, semantics meaning, timing coordination.",
      "book": [
        2
      ]
    },
    {
      "id": "cn-l02",
      "unit": 1,
      "title": "OSI and TCP/IP reference models",
      "minutes": 35,
      "topics": [
        {
          "id": 5,
          "unit": 1,
          "name": "OSI model",
          "anchor": "00:28:40–00:48:42; 09:55:06–10:09:51",
          "notes": "5–8,78–79",
          "rating": "C",
          "objective": "Layers, PDUs, encapsulation, roles",
          "book": 3,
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
          "start": 1720,
          "end": 2922
        }
      ],
      "practice": "Draw seven layers, their PDUs and encapsulation; map to TCP/IP.",
      "solution": "Application/presentation/session → application; transport → transport; network → internet; link/physical → link. Encapsulation: data → segment → packet → frame → bits.",
      "book": [
        3
      ]
    },
    {
      "id": "cn-l03",
      "unit": 1,
      "title": "Media and connecting devices",
      "minutes": 30,
      "topics": [
        {
          "id": 6,
          "unit": 1,
          "name": "Transmission media",
          "anchor": "00:48:42–00:54:51",
          "notes": "9",
          "rating": "C",
          "objective": "Guided/unguided, twisted pair/coax/fibre, radio/microwave/IR",
          "book": 4,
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
          "name": "Connecting LANs",
          "anchor": "01:03:57–01:24:00",
          "notes": "11–14",
          "rating": "C",
          "objective": "Repeater/hub/bridge/switch/router/gateway and domains",
          "book": 4,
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
          "start": 2922,
          "end": 3291
        },
        {
          "start": 3837,
          "end": 5040
        }
      ],
      "practice": "Compare twisted pair, fibre and microwave; differentiate repeater, bridge, router and gateway.",
      "solution": "Copper electrical, fibre light/EMI immune, microwave directional wireless. Repeater L1, bridge/switch L2, router L3, gateway translates protocols.",
      "book": [
        4
      ]
    },
    {
      "id": "cn-l04",
      "unit": 1,
      "title": "Ethernet, WLAN and VLAN",
      "minutes": 40,
      "topics": [
        {
          "id": 7,
          "unit": 1,
          "name": "Wired LAN",
          "anchor": "04:18:02–04:39:31; 04:51:00–05:40:45",
          "notes": "36–38,39–43",
          "rating": "C",
          "objective": "Ethernet frame and MAC; token ring optional depth",
          "book": 4,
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
          "name": "Wireless LAN",
          "anchor": "02:26:55–02:38:43",
          "notes": "22",
          "rating": "P",
          "objective": "Add 802.11 architecture, AP, BSS/ESS, infrastructure/ad hoc, hidden terminal",
          "book": 4,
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
          "name": "Virtual LAN",
          "anchor": "—",
          "notes": "—",
          "rating": "M",
          "objective": "VLAN, 802.1Q, access/trunk, broadcast separation, inter-VLAN routing",
          "book": 4,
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
          "start": 15482,
          "end": 16771
        },
        {
          "start": 8815,
          "end": 9523
        }
      ],
      "practice": "Draw Ethernet frame, WLAN BSS/ESS and two VLANs joined by a trunk; explain broadcast separation.",
      "solution": "Ethernet destination/source MAC, EtherType, payload, FCS. AP + stations=BSS; multiple BSS via DS=ESS. Trunk carries VLAN tags; inter-VLAN communication requires routing.",
      "book": [
        4
      ]
    },
    {
      "id": "cn-l05",
      "unit": 1,
      "title": "Multiplexing and spread spectrum",
      "minutes": 30,
      "topics": [
        {
          "id": 11,
          "unit": 1,
          "name": "FDM, TDM, WDM",
          "anchor": "—",
          "notes": "—",
          "rating": "M",
          "objective": "Three diagrams, compare, synchronous/statistical TDM, basic numerical",
          "book": 5,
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
          "name": "Spread spectrum",
          "anchor": "—",
          "notes": "—",
          "rating": "M",
          "objective": "FHSS/DSSS principle, benefits",
          "book": 5,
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
      "book": [
        5
      ]
    },
    {
      "id": "cn-l06",
      "unit": 2,
      "title": "Framing, parity, checksum and block code",
      "minutes": 40,
      "topics": [
        {
          "id": 13,
          "unit": 2,
          "name": "Data link and MAC fundamentals",
          "anchor": "01:40:49–01:45:20; 04:39:31–04:51:00",
          "notes": "17,38–39",
          "rating": "C",
          "objective": "LLC/MAC roles and framing; fix bit stuffing rule",
          "book": 6,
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
          "name": "Error detection and correction fundamentals",
          "anchor": "03:48:44–04:18:02",
          "notes": "32–36",
          "rating": "P",
          "objective": "Detection vs correction; redundancy; limits of parity",
          "book": 6,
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
          "name": "Block coding",
          "anchor": "—",
          "notes": "—",
          "rating": "M",
          "objective": "k data bits, n codeword bits, invalid codewords, coding rate, d_min",
          "book": 6,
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
          "start": 6049,
          "end": 6320
        },
        {
          "start": 13724,
          "end": 15482
        }
      ],
      "practice": "Stuff 0111111011111; explain parity, checksum, redundancy and block coding.",
      "solution": "011111010111110. Stuff zero after five ones. Parity detects odd flips; checksum uses end-around carry; n>k, rate k/n.",
      "book": [
        6
      ]
    },
    {
      "id": "cn-l07",
      "unit": 2,
      "title": "Hamming and CRC",
      "minutes": 45,
      "topics": [
        {
          "id": 16,
          "unit": 2,
          "name": "Hamming distance",
          "anchor": "03:50:59–03:52:51",
          "notes": "32",
          "rating": "P",
          "objective": "Add minimum distance, detection up to d_min−1 and correction floor((d_min−1)/2); Hamming code",
          "book": 7,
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
          "name": "CRC",
          "anchor": "04:08:39–04:18:02",
          "notes": "35–36",
          "rating": "C",
          "objective": "Polynomial XOR division, check zero remainder",
          "book": 7,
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
          "start": 13859,
          "end": 13971
        },
        {
          "start": 14919,
          "end": 15482
        }
      ],
      "practice": "Encode 1101 even Hamming(7,4); CRC data 1011 with generator 1101.",
      "solution": "Hamming p1=1,p2=0,p4=0; codeword 1010101. CRC append 000, XOR divide, remainder 100; transmit 1011100.",
      "book": [
        7
      ]
    },
    {
      "id": "cn-l08",
      "unit": 2,
      "title": "Sliding windows and ARQ",
      "minutes": 65,
      "topics": [
        {
          "id": 18,
          "unit": 2,
          "name": "Stop-and-Wait and ARQ",
          "anchor": "02:38:43–03:12:25",
          "notes": "23–27",
          "rating": "C",
          "objective": "Lost frame, lost ACK, delayed ACK, efficiency",
          "book": 8,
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
          "name": "Sliding window and Go-Back-N ARQ",
          "anchor": "03:12:25–03:37:39",
          "notes": "28–30",
          "rating": "C",
          "objective": "N≤2^m−1; cumulative ACK, window and throughput",
          "book": 8,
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
          "name": "Selective Repeat ARQ",
          "anchor": "03:37:39–03:48:09",
          "notes": "30–31",
          "rating": "C",
          "objective": "N≤2^(m−1), buffering, selective ACK/retransmission",
          "book": 8,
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
          "name": "Piggybacking",
          "anchor": "02:49:25–02:51:19; 03:48:39",
          "notes": "24,31",
          "rating": "C",
          "objective": "ACK sharing reverse data; delayed ACK timer",
          "book": 8,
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
          "start": 9523,
          "end": 11545
        },
        {
          "start": 11545,
          "end": 13059
        },
        {
          "start": 13059,
          "end": 13689
        }
      ],
      "practice": "Draw lost ACK and lost-frame timelines; compare GBN/SR, derive window limits; compute W=8, a=10 utilization.",
      "solution": "GBN receiver window 1, repeats outstanding; SR buffers/retransmits selectively. Max GBN 2^m−1, SR 2^(m−1). U=min(1,8/21)=38.1%. Piggyback ACK on reverse data.",
      "book": [
        8
      ]
    },
    {
      "id": "cn-l09",
      "unit": 2,
      "title": "ALOHA, CSMA/CD, CSMA/CA and CDMA",
      "minutes": 45,
      "topics": [
        {
          "id": 22,
          "unit": 2,
          "name": "Random access, pure/slotted ALOHA",
          "anchor": "01:45:20–02:03:31",
          "notes": "18–19",
          "rating": "C",
          "objective": "Vulnerable time and max throughput; add formula practice",
          "book": 9,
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
          "name": "CSMA and CSMA/CD",
          "anchor": "02:03:31–02:26:55",
          "notes": "20–21",
          "rating": "C",
          "objective": "Persistence, min frame length",
          "book": 9,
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
          "name": "CSMA/CA; official text prints CDMA/CA",
          "anchor": "02:26:55–02:38:43",
          "notes": "22",
          "rating": "P",
          "objective": "CSMA/CA is taught. Treat printed CDMA/CA as likely typo but learn CDMA separately to hedge",
          "book": 9,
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
          "start": 6320,
          "end": 7411
        },
        {
          "start": 7411,
          "end": 8815
        },
        {
          "start": 8815,
          "end": 9523
        }
      ],
      "practice": "Derive ALOHA maxima; calculate frame minimum at 100 Mbps, Tp=3 μs; compare collision strategies.",
      "solution": "Pure S=Ge^(−2G), max 1/(2e); slotted max 1/e. 2TpR=600 bits. CD detects and backs off; CA senses/backoff/ACK, optional RTS/CTS; CDMA distinct spreading codes.",
      "book": [
        9
      ]
    },
    {
      "id": "cn-l10",
      "unit": 3,
      "title": "Switching, delivery and forwarding",
      "minutes": 35,
      "topics": [
        {
          "id": 25,
          "unit": 3,
          "name": "Switching",
          "anchor": "01:24:00–01:40:49",
          "notes": "14–16",
          "rating": "C",
          "objective": "Message/circuit/packet, virtual circuit/datagram",
          "book": 11,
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
          "name": "Delivery and forwarding",
          "anchor": "05:40:45–05:45:10; 08:06:40–08:12:30",
          "notes": "14,44,64",
          "rating": "P",
          "objective": "Direct/indirect delivery, next hop, longest-prefix match, default route",
          "book": 11,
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
          "start": 5040,
          "end": 6049
        },
        {
          "start": 20445,
          "end": 20710
        }
      ],
      "practice": "Compare circuit/datagram/virtual circuit/message; choose longest-prefix route for 10.2.3.79 among /8, /16, /24.",
      "solution": "Circuit reserves; message stores entire; datagram independent; VC logical path. Direct uses on-link next hop; indirect via router, /24 wins.",
      "book": [
        11
      ]
    },
    {
      "id": "cn-l11",
      "unit": 3,
      "title": "Addressing and subnetting",
      "minutes": 70,
      "topics": [
        {
          "id": 26,
          "unit": 3,
          "name": "IPv4 logical addressing",
          "anchor": "05:45:10–06:54:04",
          "notes": "45–55",
          "rating": "C",
          "objective": "Classful, FLSM/VLSM, CIDR, network/broadcast/host range",
          "book": 12,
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
          "start": 20710,
          "end": 24844
        }
      ],
      "practice": "Find network, broadcast and usable range of 205.16.37.39/28; allocate /24 to 100,50,25,10 hosts.",
      "solution": "/28 .32–.47; hosts .33–.46. VLSM allocate .0/25,.128/26,.192/27,.224/28 in order; unused .240/28.",
      "book": [
        12
      ]
    },
    {
      "id": "cn-l12",
      "unit": 3,
      "title": "IPv4/IPv6 and fragmentation",
      "minutes": 50,
      "topics": [
        {
          "id": 27,
          "unit": 3,
          "name": "IPv4 datagram",
          "anchor": "06:54:04–07:31:20",
          "notes": "56–60",
          "rating": "C",
          "objective": "Header, fragmentation, TTL, checksum; correct mistakes",
          "book": 13,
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
          "name": "IPv6 logical addressing",
          "anchor": "07:31:20–07:39:42",
          "notes": "60–61",
          "rating": "P",
          "objective": "Header covered, add 128-bit notation/compression, address types, differences; fix errors",
          "book": 13,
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
          "start": 24844,
          "end": 27080
        },
        {
          "start": 27080,
          "end": 27582
        }
      ],
      "practice": "Fragment 4000 B packet with 20 B header, MTU 1500. Compare IPv4 and IPv6 headers and compress 2001:0db8:0:0:0:0:0:1.",
      "solution": "Payload 3980 splits 1480,1480,1020; offsets 0,185,370; MF 1,1,0. IPv4 32-bit variable header; IPv6 128-bit fixed 40 B no router fragmentation. 2001:db8::1.",
      "book": [
        13
      ]
    },
    {
      "id": "cn-l13",
      "unit": 3,
      "title": "ARP, RARP, BOOTP and DHCP",
      "minutes": 35,
      "topics": [
        {
          "id": 29,
          "unit": 3,
          "name": "ARP and RARP",
          "anchor": "07:39:42–07:49:42 (RARP 07:45:03)",
          "notes": "62",
          "rating": "C",
          "objective": "Local address resolution and legacy RARP",
          "book": 14,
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
          "name": "BOOTP",
          "anchor": "—",
          "notes": "—",
          "rating": "M",
          "objective": "Static boot configuration, comparison with RARP/DHCP",
          "book": 14,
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
          "name": "DHCP",
          "anchor": "10:10–10:11 protocol table only",
          "notes": "80",
          "rating": "P",
          "objective": "DORA, leasing and client state diagram, UDP 67/68",
          "book": 14,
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
          "start": 27582,
          "end": 28182
        }
      ],
      "practice": "Explain address mapping and draw DHCP DORA plus leasing state transitions.",
      "solution": "ARP IPv4→MAC; RARP legacy reverse; BOOTP boot config; DHCP dynamic lease UDP67/68. INIT→SELECTING→REQUESTING→BOUND; T1 renew, T2 rebind, expiry stop using address.",
      "book": [
        14
      ]
    },
    {
      "id": "cn-l14",
      "unit": 3,
      "title": "Routing algorithms and protocols",
      "minutes": 55,
      "topics": [
        {
          "id": 33,
          "unit": 3,
          "name": "Unicast routing protocols",
          "anchor": "08:12:30–08:43:58 (LSR 08:32:42)",
          "notes": "44,64–68",
          "rating": "P",
          "objective": "DVR and LSR numericals strong; add RIP, OSPF, BGP basics, AS, count-to-infinity remedies",
          "book": 15,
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
          "start": 29550,
          "end": 31438
        }
      ],
      "practice": "For A–B=1, B–C=2, A–C=6, B–D=7, C–D=1, determine Dijkstra distances. Explain count-to-infinity.",
      "solution": "From A: B1,C3,D4, next hop B. DVR stale vectors create loops; split horizon, poison reverse, triggered updates. RIP distance vector, OSPF link state, BGP path vector.",
      "book": [
        15
      ]
    },
    {
      "id": "cn-l15",
      "unit": 4,
      "title": "Process delivery, ports and UDP",
      "minutes": 25,
      "topics": [
        {
          "id": 34,
          "unit": 4,
          "name": "Process-to-process communication",
          "anchor": "08:43:58–08:50:30",
          "notes": "68–69",
          "rating": "C",
          "objective": "Ports, socket, multiplex/demultiplex",
          "book": 17,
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
          "name": "UDP",
          "anchor": "09:41:23–09:48:32",
          "notes": "77–78",
          "rating": "C",
          "objective": "Header, checksum, comparison with TCP",
          "book": 17,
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
          "start": 31438,
          "end": 31830
        },
        {
          "start": 34883,
          "end": 35312
        }
      ],
      "practice": "Draw UDP header; compare host vs process delivery; explain checksum limitations.",
      "solution": "16-bit ports multiplex processes, IP handles host delivery. UDP source/destination ports, length, checksum; 8 B header. Checksum misses compensating errors, not correction/authentication.",
      "book": [
        17
      ]
    },
    {
      "id": "cn-l16",
      "unit": 4,
      "title": "TCP header, reliability and connection",
      "minutes": 50,
      "topics": [
        {
          "id": 35,
          "unit": 4,
          "name": "TCP",
          "anchor": "08:50:30–09:41:23",
          "notes": "70–76",
          "rating": "C",
          "objective": "Header, byte sequence/ACK, three-way opening, termination, window, retransmission",
          "book": 17,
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
          "start": 31830,
          "end": 34883
        }
      ],
      "practice": "Draw opening and closing; SYNs x=40,y=90, client sends 500 bytes. Find ACK.",
      "solution": "SYN40; SYN+ACK90 ACK41; ACK seq41 ack91; bytes41–540; ACK541. FIN consumes one sequence; rwnd/cwnd restrict outstanding data.",
      "book": [
        17
      ]
    },
    {
      "id": "cn-l17",
      "unit": 4,
      "title": "SCTP",
      "minutes": 20,
      "topics": [
        {
          "id": 37,
          "unit": 4,
          "name": "SCTP",
          "anchor": "—",
          "notes": "—",
          "rating": "M",
          "objective": "Association, multistreaming, multihoming, 4-way setup, compare UDP/TCP/SCTP",
          "book": 18,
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
      "book": [
        18
      ]
    },
    {
      "id": "cn-l18",
      "unit": 4,
      "title": "Congestion, QoS and shaping",
      "minutes": 45,
      "topics": [
        {
          "id": 38,
          "unit": 4,
          "name": "Congestion control",
          "anchor": "09:48:32–09:55:06",
          "notes": "7,68 (outline only)",
          "rating": "C",
          "objective": "Lecture slow start, congestion avoidance, reaction; make independent notes and diagram",
          "book": 19,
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
          "name": "QoS",
          "anchor": "—",
          "notes": "—",
          "rating": "M",
          "objective": "Delay, jitter, bandwidth, loss, reliability; scheduling/shaping/reservation",
          "book": 19,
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
          "name": "Leaky bucket and token bucket",
          "anchor": "—",
          "notes": "—",
          "rating": "M",
          "objective": "Algorithms, diagrams, comparison, burst/constant-rate numericals",
          "book": 19,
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
          "start": 35312,
          "end": 35706
        }
      ],
      "practice": "Draw classical Reno and leaky/token bucket; B=800 KB,r=200 KB/s,t=4 s.",
      "solution": "Slow start doubling, congestion avoidance +1 MSS/RTT, timeout reduces cwnd. QoS delay/jitter/loss/rate. Token B+rt=1600 KB; leaky drains fixed rate when queued.",
      "book": [
        19
      ]
    },
    {
      "id": "cn-l19",
      "unit": 5,
      "title": "DNS, DDNS, TELNET and HTTP",
      "minutes": 35,
      "topics": [
        {
          "id": 41,
          "unit": 5,
          "name": "DNS / domain name space",
          "anchor": "10:11:52–10:19:13",
          "notes": "1,80–81",
          "rating": "C",
          "objective": "Hierarchy, iterative/recursive, record types; UDP/TCP 53",
          "book": 21,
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
          "name": "DDNS",
          "anchor": "—",
          "notes": "—",
          "rating": "M",
          "objective": "Dynamic updates vs normal DNS; use case",
          "book": 21,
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
          "name": "TELNET",
          "anchor": "10:10–10:11 protocol table only",
          "notes": "80",
          "rating": "P",
          "objective": "Remote terminal, NVT, TCP 23, plaintext vs SSH",
          "book": 21,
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
          "name": "WWW and HTTP",
          "anchor": "10:19:13–10:23:00",
          "notes": "82",
          "rating": "P",
          "objective": "WWW/URL/browser/server, requests/responses, methods/status codes",
          "book": 21,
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
          "start": 36712,
          "end": 37153
        },
        {
          "start": 37153,
          "end": 37380
        }
      ],
      "practice": "Draw DNS tree/lookup, explain DDNS and TELNET NVT, request/response HTTP.",
      "solution": "Resolver follows root→TLD→authority, DNS UDP/TCP53. DDNS updates record; TELNET TCP23 plaintext. HTTP stateless methods and statuses, GET/200 etc.",
      "book": [
        21
      ]
    },
    {
      "id": "cn-l20",
      "unit": 5,
      "title": "E-mail, FTP and SNMP",
      "minutes": 35,
      "topics": [
        {
          "id": 44,
          "unit": 5,
          "name": "E-mail",
          "anchor": "10:24:56–10:30:00",
          "notes": "83–84",
          "rating": "C",
          "objective": "SMTP, POP3, MIME; add IMAP role",
          "book": 22,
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
          "name": "FTP",
          "anchor": "10:23:00–10:24:56",
          "notes": "83",
          "rating": "P",
          "objective": "Control vs data connection, active/passive, transfer modes",
          "book": 22,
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
          "name": "SNMP",
          "anchor": "—",
          "notes": "—",
          "rating": "M",
          "objective": "Manager/agent/MIB, GET/SET/Trap, UDP 161/162",
          "book": 22,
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
          "start": 37496,
          "end": 37800
        },
        {
          "start": 37380,
          "end": 37496
        }
      ],
      "practice": "Draw mail path, distinguish FTP data/control, draw SNMP manager-agent.",
      "solution": "SMTP sends; POP3 downloads; IMAP syncs; MIME attachments. TCP21 control and separate active/passive data. Manager GET/SET via UDP161; agent TRAP UDP162; MIB/OID.",
      "book": [
        22
      ]
    },
    {
      "id": "cn-l21",
      "unit": 5,
      "title": "Bluetooth, firewalls and cryptography",
      "minutes": 40,
      "topics": [
        {
          "id": 48,
          "unit": 5,
          "name": "Bluetooth",
          "anchor": "—",
          "notes": "—",
          "rating": "M",
          "objective": "Classic piconet, scatternet, radio/baseband/L2CAP protocol stack",
          "book": 23,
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
          "name": "Firewalls",
          "anchor": "—",
          "notes": "—",
          "rating": "M",
          "objective": "Packet filter, stateful, application proxy, diagram and limits",
          "book": 23,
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
          "name": "Basic cryptography",
          "anchor": "10:02:10–10:09:51 (encryption portion)",
          "notes": "79",
          "rating": "P",
          "objective": "CIA, symmetric vs asymmetric, hash, digital signature, key usage",
          "book": 23,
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
          "start": 36130,
          "end": 36591
        }
      ],
      "practice": "Draw piconet and firewall; compare packet/stateful/proxy, symmetric/asymmetric and signature.",
      "solution": "Classic central plus up to 7 active peripherals; stateful tracks connection, proxy mediates apps. AES shared secret; RSA keypair; signature private sign/public verify; hash alone no authentication.",
      "book": [
        23
      ]
    }
  ],
  "tests": [
    [
      [
        "Draw OSI and describe each layer.",
        7,
        "One mark per layer for name/function, include labels."
      ],
      [
        "Compare FDM/TDM/WDM, sketch each.",
        5,
        "Frequency bands, time slots, wavelengths; examples and diagrams."
      ],
      [
        "Explain VLAN access/trunk and router role.",
        4,
        "Separate broadcast domains; 802.1Q trunk; inter-VLAN routing."
      ],
      [
        "12-node mesh links; 12000 bits at 20 Mbps plus 300 km at 2×10^8 m/s.",
        4,
        "66 links; 0.6 ms transmission; 1.5 ms propagation; 2.1 ms total."
      ]
    ],
    [
      [
        "Compare GBN and SR for m=4.",
        5,
        "GBN max15, receiver1, cumulative ACK, resend outstanding. SR max8, selective ACK/buffer."
      ],
      [
        "Hamming encode 1101, even; CRC 1011 with 1101.",
        7,
        "1010101; CRC remainder 100, codeword 1011100. Show parity/XOR steps."
      ],
      [
        "Pure/slotted ALOHA at G=0.5.",
        4,
        "0.5e^-1=.184; 0.5e^-0.5=.303; vulnerable 2T/T."
      ],
      [
        "Explain hidden terminal and RTS/CTS.",
        4,
        "Two senders not hearing each other collide at AP; RTS/CTS reserves, ACK confirms."
      ]
    ],
    [
      [
        "Find 192.168.36.201/26 network/broadcast/hosts.",
        5,
        ".192/.255/.193–.254; mask .192."
      ],
      [
        "Fragment 2500 B with H=20,MTU620.",
        5,
        "600,600,600,600,80; offsets 0,75,150,225,300; MF1,1,1,1,0."
      ],
      [
        "Explain DHCP lease states and DORA.",
        5,
        "INIT, SELECTING, REQUESTING, BOUND, T1 renew, T2 rebind, expiry; DORA."
      ],
      [
        "Compare DVR and LSR, count-to-infinity remedies.",
        5,
        "Bellman-Ford vs Dijkstra, neighbor vector vs topology. Split horizon, poison reverse, triggered updates."
      ]
    ],
    [
      [
        "TCP opening with x=1000,y=2000; ACK after 400 bytes.",
        5,
        "SYN1000; SYNACK2000/1001; ACK1001/2001; data1001–1400; ACK1401."
      ],
      [
        "Explain SCTP cookie handshake and features.",
        5,
        "INIT, INIT ACK, COOKIE ECHO, COOKIE ACK; multistreaming, multihoming."
      ],
      [
        "Compare congestion and flow control and Reno phases.",
        5,
        "cwnd vs rwnd; slow start, avoidance, fast retransmit/recovery, timeout."
      ],
      [
        "Compare leaky/token bucket; B800 KB/r200 KB/s over 4s.",
        5,
        "Fixed drain vs credit accumulation and bursts; 1600 KB with full initial bucket and adequate peak."
      ]
    ],
    [
      [
        "DNS hierarchy and iterative/recursive; DDNS.",
        5,
        "Root/TLD/authority; recursive returns final, iterative referral; dynamic record updates."
      ],
      [
        "FTP active/passive, SMTP, IMAP and POP3.",
        5,
        "Control21, active server initiates, passive client initiates; SMTP sends, IMAP sync, POP retrieval."
      ],
      [
        "SNMP and Bluetooth architecture.",
        5,
        "Manager/agent/MIB, GET/SET/Trap, ports161/162; central/peripherals piconet, stack."
      ],
      [
        "Firewall types and symmetric/asymmetric encryption.",
        5,
        "Header rules, connection state, proxy; shared secret AES vs key pair RSA; signing/verifying."
      ]
    ]
  ],
  "related": [
    {
      "id": "cn-pyq-1",
      "year": 2023,
      "ref": "Group B themes",
      "unit": 1,
      "marks": 5,
      "q": "Explain physical/data-link functions; compare repeater, router and gateway. (Separate 5-mark themes.)",
      "a": "Physical signals/bits; data link frames, MAC, FCS; repeater L1, router L3, gateway translation.",
      "source": "https://www.makaut.com/papers/btech-ec-6-sem-computer-networks-ec602-2023.pdf",
      "kind": "related"
    },
    {
      "id": "cn-pyq-2",
      "year": 2023,
      "ref": "Group B themes",
      "unit": 2,
      "marks": 5,
      "q": "Compare CSMA/CD and CSMA/CA; explain bit stuffing. (Separate 5-mark themes.)",
      "a": "CD detects then backoff, CA senses/backoff/ACK; HDLC insert 0 after five 1s.",
      "source": "https://www.makaut.com/papers/btech-ec-6-sem-computer-networks-ec602-2023.pdf",
      "kind": "related"
    },
    {
      "id": "cn-pyq-3",
      "year": 2023,
      "ref": "Group B theme",
      "unit": 5,
      "marks": 5,
      "q": "Explain firewall.",
      "a": "Define policy enforcement, header/state/proxy filters, diagram and limitations.",
      "source": "https://www.makaut.com/papers/btech-ec-6-sem-computer-networks-ec602-2023.pdf",
      "kind": "related"
    },
    {
      "id": "cn-pyq-4",
      "year": 2023,
      "ref": "Group C themes",
      "unit": 1,
      "marks": null,
      "q": "Compare twisted pair and fibre.",
      "a": "Copper electrical vs light, EMI, cost, bandwidth and reach.",
      "source": "https://www.makaut.com/papers/btech-ec-6-sem-computer-networks-ec602-2023.pdf",
      "kind": "related"
    },
    {
      "id": "cn-pyq-5",
      "year": 2023,
      "ref": "Group C themes",
      "unit": 2,
      "marks": null,
      "q": "Explain Selective Repeat and Stop-and-Wait.",
      "a": "SR buffers/selective retransmit; S&W one frame + timeout, seq numbers.",
      "source": "https://www.makaut.com/papers/btech-ec-6-sem-computer-networks-ec602-2023.pdf",
      "kind": "related"
    },
    {
      "id": "cn-pyq-6",
      "year": 2023,
      "ref": "Group C themes",
      "unit": 4,
      "marks": null,
      "q": "Explain token bucket.",
      "a": "Generate tokens r, cap B, L bytes require L tokens; allows bursts.",
      "source": "https://www.makaut.com/papers/btech-ec-6-sem-computer-networks-ec602-2023.pdf",
      "kind": "related"
    },
    {
      "id": "cn-pyq-7",
      "year": 2023,
      "ref": "Group C themes",
      "unit": 3,
      "marks": null,
      "q": "Explain RIP.",
      "a": "Distance-vector hop count, 15 maximum, 16 unreachable; periodic updates.",
      "source": "https://www.makaut.com/papers/btech-ec-6-sem-computer-networks-ec602-2023.pdf",
      "kind": "related"
    },
    {
      "id": "cn-pyq-8",
      "year": 2023,
      "ref": "Group C themes",
      "unit": 5,
      "marks": null,
      "q": "Explain Bluetooth.",
      "a": "Piconet central and up to 7 active peripherals (classic); scatternet and stack.",
      "source": "https://www.makaut.com/papers/btech-ec-6-sem-computer-networks-ec602-2023.pdf",
      "kind": "related"
    },
    {
      "id": "cn-pyq-9",
      "year": 2024,
      "ref": "B2",
      "unit": 5,
      "marks": 5,
      "q": "Explain FTP mechanism.",
      "a": "TCP21 control; separate active/passive data; commands USER, PASS, RETR, STOR, QUIT.",
      "source": "https://www.makaut.com/papers/btech-ec-cse-6-sem-computer-networks-ec602-2024.pdf",
      "kind": "related"
    },
    {
      "id": "cn-pyq-10",
      "year": 2024,
      "ref": "B3",
      "unit": 1,
      "marks": 5,
      "q": "Explain session-layer functions.",
      "a": "Dialog control, synchronization/checkpoints, session setup/manage/terminate.",
      "source": "https://www.makaut.com/papers/btech-ec-cse-6-sem-computer-networks-ec602-2024.pdf",
      "kind": "related"
    },
    {
      "id": "cn-pyq-11",
      "year": 2024,
      "ref": "B4",
      "unit": 2,
      "marks": 5,
      "q": "Explain piggybacking and its benefits.",
      "a": "ACK carried in reverse data; reduces overhead, delayed ACK timer prevents excessive waiting.",
      "source": "https://www.makaut.com/papers/btech-ec-cse-6-sem-computer-networks-ec602-2024.pdf",
      "kind": "related"
    },
    {
      "id": "cn-pyq-12",
      "year": 2024,
      "ref": "B5",
      "unit": 3,
      "marks": 5,
      "q": "Find first address of 12.2.2.76/27.",
      "a": "Mask .224, block32; network 12.2.2.64, broadcast .95, first usable .65.",
      "source": "https://www.makaut.com/papers/btech-ec-cse-6-sem-computer-networks-ec602-2024.pdf",
      "kind": "related"
    },
    {
      "id": "cn-pyq-13",
      "year": 2024,
      "ref": "B6",
      "unit": 4,
      "marks": 5,
      "q": "Explain limits of UDP/TCP checksum.",
      "a": "One’s complement; compensating errors, no error correction or authentication.",
      "source": "https://www.makaut.com/papers/btech-ec-cse-6-sem-computer-networks-ec602-2024.pdf",
      "kind": "related"
    },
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
    }
  ]
};
