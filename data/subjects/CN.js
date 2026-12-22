// CN ordered learning path. Stable task IDs preserve saved progress.
SUBJECTS.CN = {
  "primary": {
    "title": "KnowledgeGATE · Complete CN Semester One Shot",
    "url": "https://www.youtube.com/watch?v=q3Z3Qa1UNBA"
  },
  "supplementary": [
    {
      "title": "Amit Khurana · CN playlist (reference only)",
      "url": "https://www.youtube.com/playlist?list=PLC36xJgs4dxHT-TxTy3U1slr5RaBJGaLd"
    },
    {
      "title": "Neso Academy · CN (reference only)",
      "url": "https://www.youtube.com/playlist?list=PLBlnK6fEyqRgMCUAG0XRw78UA8qnv6jEx"
    }
  ],
  "chapters": [
    {
      "id": "ch1",
      "title": "Networking fundamentals",
      "seconds": 149,
      "topics": "Communication basics, topologies, OSI, transmission media; note any gaps as you watch."
    },
    {
      "id": "ch2",
      "title": "Data Link Layer & MAC",
      "seconds": 3325,
      "topics": "Error detection/correction, ARQ, sliding windows and medium access; verify individual topics."
    },
    {
      "id": "ch3",
      "title": "Network Layer",
      "seconds": 10554,
      "topics": "Switching, IPv4/IPv6, subnetting, routing and address mapping; confirm gaps."
    },
    {
      "id": "ch4",
      "title": "Transport Layer",
      "seconds": 17601,
      "topics": "Process-to-process communication, UDP/TCP, flow and congestion control; check SCTP/QoS."
    },
    {
      "id": "ch5",
      "title": "Application Layer & Security",
      "seconds": 20688,
      "topics": "Application protocols and basic security; verify DNS, DDNS, TELNET, email, FTP, WWW, HTTP, SNMP, Bluetooth and cryptography."
    }
  ],
  "lecture": {},
  "resume": null,
  "next": "Start Unit 1 at 02:29; use the ordered learning path for supplements and exam checkpoints.",
  "activity": [],
  "questions": [],
  "learningPath": [
    {
      "id": "u1",
      "title": "Networking fundamentals",
      "tasks": [
        {
          "id": "cn-ch1",
          "kind": "primary",
          "title": "KnowledgeGATE · Chapter 1",
          "minutes": 53,
          "topics": "Communication basics, topologies, OSI, transmission media; note any gaps as you watch.",
          "url": "https://www.youtube.com/watch?v=q3Z3Qa1UNBA",
          "sessions": [
            "d0-2",
            "d1-0"
          ],
          "start": 149,
          "end": 3325,
          "chapter": "ch1"
        },
        {
          "id": "cn-u1-components",
          "kind": "reading",
          "title": "Data representation & communication components",
          "minutes": 10,
          "topics": "Message, sender, receiver, medium, protocol; data representation and simplex/half/full duplex.",
          "url": "https://ebooks.inflibnet.ac.in/ae01/chapter/data-communications-and-networking-systems/",
          "sessions": [
            "d0-2"
          ]
        },
        {
          "id": "cn-u1-standards",
          "kind": "reading",
          "title": "Protocols and standards",
          "minutes": 10,
          "topics": "Protocol elements, standards and examples.",
          "url": "https://www.geeksforgeeks.org/computer-networks/protocol-and-standard-in-computer-networks/",
          "sessions": [
            "d0-2"
          ]
        },
        {
          "id": "cn-u1-tcpip",
          "kind": "video",
          "title": "TCP/IP reference model",
          "minutes": 5,
          "topics": "TCP/IP layers; compare with OSI.",
          "url": "https://www.youtube.com/watch?v=rllri0vfuVQ",
          "sessions": [
            "d0-2"
          ]
        },
        {
          "id": "cn-u1-wlan",
          "kind": "video",
          "title": "Wireless LAN — IEEE 802.11",
          "minutes": 15,
          "topics": "Wireless LAN architecture and access.",
          "url": "https://www.youtube.com/watch?v=t3FVP5wuG4g",
          "sessions": [
            "d1-0"
          ]
        },
        {
          "id": "cn-u1-vlan",
          "kind": "video",
          "title": "Virtual LAN (VLAN)",
          "minutes": 15,
          "topics": "VLAN purpose, logical segmentation and connecting LANs.",
          "url": "https://www.youtube.com/watch?v=ez24W5oTU3U",
          "sessions": [
            "d1-0"
          ]
        },
        {
          "id": "cn-u1-mux",
          "kind": "reading",
          "title": "Multiplexing — FDM, TDM, WDM",
          "minutes": 20,
          "topics": "Compare frequency, time and wavelength division.",
          "url": "https://www.geeksforgeeks.org/computer-networks/difference-between-fdmtdm-and-wdm/",
          "sessions": [
            "d1-0"
          ]
        },
        {
          "id": "cn-u1-spread",
          "kind": "reading",
          "title": "Spread spectrum — FHSS and DSSS",
          "minutes": 15,
          "topics": "Compare hopping and direct sequence.",
          "url": "https://www.geeksforgeeks.org/computer-networks/what-is-spread-spectrum/",
          "sessions": [
            "d1-0"
          ]
        },
        {
          "id": "cn-u1-practice",
          "kind": "practice",
          "title": "Unit 1 exam checkpoint",
          "minutes": 50,
          "topics": "Draw OSI/TCP-IP, topologies, wired/wireless LAN, connecting LANs and multiplexing diagrams; compare transmission modes and media.",
          "url": "",
          "sessions": [
            "d0-2",
            "d1-0"
          ]
        }
      ]
    },
    {
      "id": "u2",
      "title": "Data Link Layer & MAC",
      "tasks": [
        {
          "id": "cn-ch2",
          "kind": "primary",
          "title": "KnowledgeGATE · Chapter 2",
          "minutes": 120,
          "topics": "Error detection/correction, ARQ, sliding windows and medium access; verify individual topics.",
          "url": "https://www.youtube.com/watch?v=q3Z3Qa1UNBA",
          "sessions": [
            "d2-0",
            "d3-0",
            "d4-0"
          ],
          "start": 3325,
          "end": 10554,
          "chapter": "ch2"
        },
        {
          "id": "cn-u2-block",
          "kind": "reading",
          "title": "Block coding and Hamming distance",
          "minutes": 20,
          "topics": "Codewords, minimum distance, error detection/correction.",
          "url": "https://coursify.hasanraiyan.me/course/network-theory/block-coding-hamming-distance",
          "sessions": [
            "d2-0"
          ]
        },
        {
          "id": "cn-u2-piggy",
          "kind": "reading",
          "title": "Piggybacking",
          "minutes": 10,
          "topics": "Acknowledgements carried in reverse-direction frames.",
          "url": "https://www.geeksforgeeks.org/computer-networks/piggybacking-in-computer-networks/",
          "sessions": [
            "d3-0"
          ]
        },
        {
          "id": "cn-u2-mac",
          "kind": "reading",
          "title": "CDMA and multiple access protocols",
          "minutes": 15,
          "topics": "Pure/slotted ALOHA, CSMA/CD, CSMA/CA; CDMA as supplementary context.",
          "url": "https://www.geeksforgeeks.org/computer-networks/multiple-access-protocols-in-computer-network/",
          "sessions": [
            "d4-0"
          ]
        },
        {
          "id": "cn-u2-crc",
          "kind": "practice",
          "title": "CRC, Hamming code, checksum and parity",
          "minutes": 45,
          "topics": "Solve eight error-control numericals; show steps.",
          "url": "",
          "sessions": [
            "d2-0"
          ]
        },
        {
          "id": "cn-u2-arq",
          "kind": "practice",
          "title": "Sliding window, ARQ and link utilization",
          "minutes": 45,
          "topics": "Draw Stop-and-Wait, GBN and SR timelines; solve five efficiency numericals.",
          "url": "",
          "sessions": [
            "d3-0"
          ]
        },
        {
          "id": "cn-u2-aloha",
          "kind": "practice",
          "title": "ALOHA and CSMA numericals",
          "minutes": 30,
          "topics": "Derive throughput and vulnerable time; compare access schemes.",
          "url": "",
          "sessions": [
            "d4-0"
          ]
        },
        {
          "id": "cn-u2-recall",
          "kind": "revision",
          "title": "Unit 2 test and written answers",
          "minutes": 15,
          "topics": "Recall formulas and diagrams without notes.",
          "url": "",
          "sessions": [
            "d4-0"
          ]
        }
      ]
    },
    {
      "id": "u3",
      "title": "Network Layer",
      "tasks": [
        {
          "id": "cn-ch3",
          "kind": "primary",
          "title": "KnowledgeGATE · Chapter 3",
          "minutes": 117,
          "topics": "Switching, IPv4/IPv6, subnetting, routing and address mapping; confirm gaps.",
          "url": "https://www.youtube.com/watch?v=q3Z3Qa1UNBA",
          "sessions": [
            "d6-0",
            "d7-0",
            "d8-0",
            "d9-0"
          ],
          "start": 10554,
          "end": 17601,
          "chapter": "ch3"
        },
        {
          "id": "cn-u3-bootp",
          "kind": "reading",
          "title": "BOOTP",
          "minutes": 10,
          "topics": "Bootstrap protocol and comparison with DHCP.",
          "url": "https://www.geeksforgeeks.org/computer-networks/bootstrap-protocol-bootp/",
          "sessions": [
            "d8-0"
          ]
        },
        {
          "id": "cn-u3-dhcp",
          "kind": "reading",
          "title": "DHCP and DORA mechanism",
          "minutes": 15,
          "topics": "Address allocation and DORA message exchange.",
          "url": "https://www.geeksforgeeks.org/computer-networks/working-of-dynamic-host-configuration-protocol/",
          "sessions": [
            "d8-0"
          ]
        },
        {
          "id": "cn-u3-forward",
          "kind": "reading",
          "title": "Delivery and forwarding",
          "minutes": 15,
          "topics": "Direct/indirect delivery; forwarding tables.",
          "url": "https://intronetworks.cs.luc.edu/current/ComputerNetworks/intro.html",
          "sessions": [
            "d8-0"
          ]
        },
        {
          "id": "cn-u3-prefix",
          "kind": "reading",
          "title": "Longest prefix matching",
          "minutes": 15,
          "topics": "Forwarding table lookups.",
          "url": "https://www.geeksforgeeks.org/computer-networks/longest-prefix-matching-in-routers/",
          "sessions": [
            "d8-0"
          ]
        },
        {
          "id": "cn-u3-route",
          "kind": "reading",
          "title": "Unicast routing protocols — RIP, OSPF, BGP",
          "minutes": 25,
          "topics": "Distance vector and link state; BGP as contextual extension.",
          "url": "https://www.geeksforgeeks.org/computer-networks/classes-of-routing-protocols/",
          "sessions": [
            "d9-0"
          ]
        },
        {
          "id": "cn-u3-ip",
          "kind": "practice",
          "title": "IPv4 addressing, subnetting and CIDR",
          "minutes": 60,
          "topics": "Solve ten allocation/range problems; VLSM and IPv6 comparisons.",
          "url": "",
          "sessions": [
            "d6-0",
            "d7-0"
          ]
        },
        {
          "id": "cn-u3-routing",
          "kind": "practice",
          "title": "Distance vector and link state numericals",
          "minutes": 45,
          "topics": "Bellman-Ford, Dijkstra and count-to-infinity.",
          "url": "",
          "sessions": [
            "d9-0"
          ]
        },
        {
          "id": "cn-u3-recall",
          "kind": "revision",
          "title": "Unit 3 diagrams and revision",
          "minutes": 25,
          "topics": "Switching, IPv4/IPv6 headers, ARP/RARP and routing protocols.",
          "url": "",
          "sessions": [
            "d6-0",
            "d7-0",
            "d8-0",
            "d9-0"
          ]
        }
      ]
    },
    {
      "id": "u4",
      "title": "Transport Layer",
      "tasks": [
        {
          "id": "cn-ch4",
          "kind": "primary",
          "title": "KnowledgeGATE · Chapter 4",
          "minutes": 51,
          "topics": "Process-to-process communication, UDP/TCP, flow and congestion control; check SCTP/QoS.",
          "url": "https://www.youtube.com/watch?v=q3Z3Qa1UNBA",
          "sessions": [
            "d10-0",
            "d11-0"
          ],
          "start": 17601,
          "end": 20688,
          "chapter": "ch4"
        },
        {
          "id": "cn-u4-sctp",
          "kind": "reading",
          "title": "SCTP — comparison with TCP and UDP",
          "minutes": 15,
          "topics": "Message boundaries, multistreaming and multihoming.",
          "url": "https://www.geeksforgeeks.org/computer-networks/tcp-vs-udp-vs-sctp/",
          "sessions": [
            "d10-0"
          ]
        },
        {
          "id": "cn-u4-congestion",
          "kind": "video",
          "title": "TCP congestion control",
          "minutes": 25,
          "topics": "Slow start, congestion avoidance, fast retransmit and recovery.",
          "url": "https://www.youtube.com/watch?v=OglqIhtpw9o",
          "sessions": [
            "d11-0"
          ]
        },
        {
          "id": "cn-u4-qos",
          "kind": "reading",
          "title": "Quality of Service (QoS)",
          "minutes": 15,
          "topics": "Bandwidth, delay, jitter, loss and QoS mechanisms.",
          "url": "https://www.geeksforgeeks.org/computer-networks/computer-network-quality-of-service-and-multimedia/",
          "sessions": [
            "d11-0"
          ]
        },
        {
          "id": "cn-u4-buckets",
          "kind": "video",
          "title": "Leaky bucket and token bucket",
          "minutes": 25,
          "topics": "Traffic shaping algorithms and comparison.",
          "url": "https://www.youtube.com/watch?v=krJcfScWQMU",
          "sessions": [
            "d11-0"
          ]
        },
        {
          "id": "cn-u4-tcp",
          "kind": "practice",
          "title": "TCP diagrams and congestion graphs",
          "minutes": 30,
          "topics": "Draw header, handshake, teardown and congestion window graphs.",
          "url": "",
          "sessions": [
            "d10-0",
            "d11-0"
          ]
        },
        {
          "id": "cn-u4-practice",
          "kind": "practice",
          "title": "Traffic shaping numericals and revision",
          "minutes": 30,
          "topics": "Solve token/leaky bucket questions; compare flow and congestion control.",
          "url": "",
          "sessions": [
            "d11-0"
          ]
        }
      ]
    },
    {
      "id": "u5",
      "title": "Application Layer & Security",
      "tasks": [
        {
          "id": "cn-ch5",
          "kind": "primary",
          "title": "KnowledgeGATE · Chapter 5",
          "minutes": 33,
          "topics": "Application protocols and basic security; verify DNS, DDNS, TELNET, email, FTP, WWW, HTTP, SNMP, Bluetooth and cryptography.",
          "url": "https://www.youtube.com/watch?v=q3Z3Qa1UNBA",
          "sessions": [
            "d12-0",
            "d13-1"
          ],
          "start": 20688,
          "chapter": "ch5"
        },
        {
          "id": "cn-u5-ddns",
          "kind": "reading",
          "title": "DDNS",
          "minutes": 10,
          "topics": "Dynamic DNS updates and comparison with DNS.",
          "url": "https://www.geeksforgeeks.org/computer-networks/dynamic-domain-name-system-ddns-in-application-layer/",
          "sessions": [
            "d12-0"
          ]
        },
        {
          "id": "cn-u5-bluetooth",
          "kind": "video",
          "title": "Bluetooth — piconet and scatternet",
          "minutes": 15,
          "topics": "Bluetooth topology and architecture.",
          "url": "https://www.youtube.com/watch?v=ixY0Cau4mBM",
          "sessions": [
            "d13-1"
          ]
        },
        {
          "id": "cn-u5-stack",
          "kind": "video",
          "title": "Bluetooth protocol stack",
          "minutes": 15,
          "topics": "Bluetooth stack layers and responsibilities.",
          "url": "https://www.youtube.com/watch?v=eJKkEzeGuuo",
          "sessions": [
            "d13-1"
          ]
        },
        {
          "id": "cn-u5-protocols",
          "kind": "practice",
          "title": "Application protocol written practice",
          "minutes": 45,
          "topics": "DNS resolution, DDNS, FTP, HTTP, WWW, SMTP/POP/IMAP, TELNET and SNMP.",
          "url": "",
          "sessions": [
            "d12-0",
            "d13-1"
          ]
        },
        {
          "id": "cn-u5-security",
          "kind": "revision",
          "title": "Cryptography, firewalls and networking devices",
          "minutes": 30,
          "topics": "Compare symmetric/asymmetric encryption, firewalls and network devices.",
          "url": "",
          "sessions": [
            "d13-1"
          ]
        },
        {
          "id": "cn-u5-checkpoint",
          "kind": "practice",
          "title": "Long-answer writing and diagrams",
          "minutes": 30,
          "topics": "Write five- and fifteen-mark answers; reproduce protocol diagrams.",
          "url": "",
          "sessions": [
            "d13-1"
          ]
        }
      ]
    },
    {
      "id": "exam",
      "title": "Final examination preparation",
      "tasks": [
        {
          "id": "cn-exam-recall",
          "kind": "revision",
          "title": "Rapid revision of all five units",
          "minutes": 60,
          "topics": "Recall diagrams, formula sheet and weak topics.",
          "url": "",
          "sessions": [
            "d19-0",
            "d24-0"
          ]
        },
        {
          "id": "cn-exam-2023",
          "kind": "paper",
          "title": "2023 MAKAUT related-branch paper",
          "minutes": 30,
          "topics": "Selected overlapping questions; not exact PCC-CSBS501 paper.",
          "url": "https://www.makaut.com/papers/btech-ec-6-sem-computer-networks-ec602-2023.pdf",
          "sessions": [
            "d19-0"
          ]
        },
        {
          "id": "cn-exam-2024",
          "kind": "paper",
          "title": "2024 MAKAUT related-branch paper",
          "minutes": 30,
          "topics": "Selected overlapping questions; not exact PCC-CSBS501 paper.",
          "url": "https://www.makaut.com/papers/btech-ec-cse-6-sem-computer-networks-ec602-2024.pdf",
          "sessions": [
            "d19-0"
          ]
        },
        {
          "id": "cn-exam-mock",
          "kind": "practice",
          "title": "Full-length timed mock",
          "minutes": 180,
          "topics": "Use available paper or practice bank; 70-mark format, closed book.",
          "url": "",
          "sessions": [
            "d19-0"
          ]
        },
        {
          "id": "cn-exam-correct",
          "kind": "revision",
          "title": "Mock corrections and weak-area review",
          "minutes": 60,
          "topics": "Mark errors, reattempt incorrect questions and record blockers.",
          "url": "",
          "sessions": [
            "d19-0",
            "d24-0"
          ]
        }
      ]
    }
  ]
};
