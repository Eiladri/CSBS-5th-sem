/* Study resources only. Never stores or updates learning progress. */
window.MISSION9_STUDY_LIBRARY = {
  "schemaVersion": 1,
  "subjects": [
    {
      "id": "CN",
      "name": "Computer Networks",
      "materials": [
        {
          "id": "cn-textbook",
          "type": "textbook",
          "title": "Mission 9+ Integrated Computer Networks Textbook",
          "chapter": null,
          "pages": 28,
          "bookPages": [
            1,
            28
          ],
          "path": "assets/study-materials/cn/integrated-textbook.pdf",
          "edition": "22 December 2026 \u00b7 primary corrected edition",
          "source": "Based on official syllabus, 5 Minutes Engineering notes and transcript, resource audit",
          "questionStatus": "Verified related MAKAUT papers and original practice; no exact CSBS PYQ authenticated",
          "topics": [
            {
              "title": "Data communications components",
              "page": 2,
              "bookPage": 2,
              "keywords": "Explicit sender, receiver, message, medium, protocol; data representation text/numbers/images/audio/video"
            },
            {
              "title": "Data flow and connection types",
              "page": 2,
              "bookPage": 2,
              "keywords": "Draw simplex, half/full duplex, point-to-point, multipoint"
            },
            {
              "title": "Networks and topologies",
              "page": 2,
              "bookPage": 2,
              "keywords": "Mesh links, star/bus/ring/tree; PAN/LAN/CAN/MAN/WAN"
            },
            {
              "title": "Protocols and standards",
              "page": 2,
              "bookPage": 2,
              "keywords": "Syntax, semantics, timing; standards bodies IEEE, ISO, IETF"
            },
            {
              "title": "OSI model",
              "page": 3,
              "bookPage": 3,
              "keywords": "Layers, PDUs, encapsulation, roles"
            },
            {
              "title": "Transmission media",
              "page": 4,
              "bookPage": 4,
              "keywords": "Guided/unguided, twisted pair/coax/fibre, radio/microwave/IR"
            },
            {
              "title": "Connecting LANs",
              "page": 4,
              "bookPage": 4,
              "keywords": "Repeater/hub/bridge/switch/router/gateway and domains"
            },
            {
              "title": "Wired LAN",
              "page": 4,
              "bookPage": 4,
              "keywords": "Ethernet frame and MAC; token ring optional depth"
            },
            {
              "title": "Wireless LAN",
              "page": 4,
              "bookPage": 4,
              "keywords": "Add 802.11 architecture, AP, BSS/ESS, infrastructure/ad hoc, hidden terminal"
            },
            {
              "title": "Virtual LAN",
              "page": 4,
              "bookPage": 4,
              "keywords": "VLAN, 802.1Q, access/trunk, broadcast separation, inter-VLAN routing"
            },
            {
              "title": "FDM, TDM, WDM",
              "page": 5,
              "bookPage": 5,
              "keywords": "Three diagrams, compare, synchronous/statistical TDM, basic numerical"
            },
            {
              "title": "Spread spectrum",
              "page": 5,
              "bookPage": 5,
              "keywords": "FHSS/DSSS principle, benefits"
            },
            {
              "title": "Data link and MAC fundamentals",
              "page": 6,
              "bookPage": 6,
              "keywords": "LLC/MAC roles and framing; fix bit stuffing rule"
            },
            {
              "title": "Error detection and correction fundamentals",
              "page": 6,
              "bookPage": 6,
              "keywords": "Detection vs correction; redundancy; limits of parity"
            },
            {
              "title": "Block coding",
              "page": 6,
              "bookPage": 6,
              "keywords": "k data bits, n codeword bits, invalid codewords, coding rate, d_min"
            },
            {
              "title": "Hamming distance",
              "page": 7,
              "bookPage": 7,
              "keywords": "Add minimum distance, detection up to d_min\u22121 and correction floor((d_min\u22121)/2); Hamming code"
            },
            {
              "title": "CRC",
              "page": 7,
              "bookPage": 7,
              "keywords": "Polynomial XOR division, check zero remainder"
            },
            {
              "title": "Stop-and-Wait and ARQ",
              "page": 8,
              "bookPage": 8,
              "keywords": "Lost frame, lost ACK, delayed ACK, efficiency"
            },
            {
              "title": "Sliding window and Go-Back-N ARQ",
              "page": 8,
              "bookPage": 8,
              "keywords": "N\u22642^m\u22121; cumulative ACK, window and throughput"
            },
            {
              "title": "Selective Repeat ARQ",
              "page": 8,
              "bookPage": 8,
              "keywords": "N\u22642^(m\u22121), buffering, selective ACK/retransmission"
            },
            {
              "title": "Piggybacking",
              "page": 8,
              "bookPage": 8,
              "keywords": "ACK sharing reverse data; delayed ACK timer"
            },
            {
              "title": "Random access, pure/slotted ALOHA",
              "page": 9,
              "bookPage": 9,
              "keywords": "Vulnerable time and max throughput; add formula practice"
            },
            {
              "title": "CSMA and CSMA/CD",
              "page": 9,
              "bookPage": 9,
              "keywords": "Persistence, min frame length"
            },
            {
              "title": "CSMA/CA; official text prints CDMA/CA",
              "page": 9,
              "bookPage": 9,
              "keywords": "CSMA/CA is taught. Treat printed CDMA/CA as likely typo but learn CDMA separately to hedge"
            },
            {
              "title": "Switching",
              "page": 11,
              "bookPage": 11,
              "keywords": "Message/circuit/packet, virtual circuit/datagram"
            },
            {
              "title": "Delivery and forwarding",
              "page": 11,
              "bookPage": 11,
              "keywords": "Direct/indirect delivery, next hop, longest-prefix match, default route"
            },
            {
              "title": "IPv4 logical addressing",
              "page": 12,
              "bookPage": 12,
              "keywords": "Classful, FLSM/VLSM, CIDR, network/broadcast/host range"
            },
            {
              "title": "IPv4 datagram",
              "page": 13,
              "bookPage": 13,
              "keywords": "Header, fragmentation, TTL, checksum; correct mistakes"
            },
            {
              "title": "IPv6 logical addressing",
              "page": 13,
              "bookPage": 13,
              "keywords": "Header covered, add 128-bit notation/compression, address types, differences; fix errors"
            },
            {
              "title": "ARP and RARP",
              "page": 14,
              "bookPage": 14,
              "keywords": "Local address resolution and legacy RARP"
            },
            {
              "title": "BOOTP",
              "page": 14,
              "bookPage": 14,
              "keywords": "Static boot configuration, comparison with RARP/DHCP"
            },
            {
              "title": "DHCP",
              "page": 14,
              "bookPage": 14,
              "keywords": "DORA, leasing and client state diagram, UDP 67/68"
            },
            {
              "title": "Unicast routing protocols",
              "page": 15,
              "bookPage": 15,
              "keywords": "DVR and LSR numericals strong; add RIP, OSPF, BGP basics, AS, count-to-infinity remedies"
            },
            {
              "title": "Process-to-process communication",
              "page": 17,
              "bookPage": 17,
              "keywords": "Ports, socket, multiplex/demultiplex"
            },
            {
              "title": "UDP",
              "page": 17,
              "bookPage": 17,
              "keywords": "Header, checksum, comparison with TCP"
            },
            {
              "title": "TCP",
              "page": 17,
              "bookPage": 17,
              "keywords": "Header, byte sequence/ACK, three-way opening, termination, window, retransmission"
            },
            {
              "title": "SCTP",
              "page": 18,
              "bookPage": 18,
              "keywords": "Association, multistreaming, multihoming, 4-way setup, compare UDP/TCP/SCTP"
            },
            {
              "title": "Congestion control",
              "page": 19,
              "bookPage": 19,
              "keywords": "Lecture slow start, congestion avoidance, reaction; make independent notes and diagram"
            },
            {
              "title": "QoS",
              "page": 19,
              "bookPage": 19,
              "keywords": "Delay, jitter, bandwidth, loss, reliability; scheduling/shaping/reservation"
            },
            {
              "title": "Leaky bucket and token bucket",
              "page": 19,
              "bookPage": 19,
              "keywords": "Algorithms, diagrams, comparison, burst/constant-rate numericals"
            },
            {
              "title": "DNS / domain name space",
              "page": 21,
              "bookPage": 21,
              "keywords": "Hierarchy, iterative/recursive, record types; UDP/TCP 53"
            },
            {
              "title": "DDNS",
              "page": 21,
              "bookPage": 21,
              "keywords": "Dynamic updates vs normal DNS; use case"
            },
            {
              "title": "TELNET",
              "page": 21,
              "bookPage": 21,
              "keywords": "Remote terminal, NVT, TCP 23, plaintext vs SSH"
            },
            {
              "title": "WWW and HTTP",
              "page": 21,
              "bookPage": 21,
              "keywords": "WWW/URL/browser/server, requests/responses, methods/status codes"
            },
            {
              "title": "E-mail",
              "page": 22,
              "bookPage": 22,
              "keywords": "SMTP, POP3, MIME; add IMAP role"
            },
            {
              "title": "FTP",
              "page": 22,
              "bookPage": 22,
              "keywords": "Control vs data connection, active/passive, transfer modes"
            },
            {
              "title": "SNMP",
              "page": 22,
              "bookPage": 22,
              "keywords": "Manager/agent/MIB, GET/SET/Trap, UDP 161/162"
            },
            {
              "title": "Bluetooth",
              "page": 23,
              "bookPage": 23,
              "keywords": "Classic piconet, scatternet, radio/baseband/L2CAP protocol stack"
            },
            {
              "title": "Firewalls",
              "page": 23,
              "bookPage": 23,
              "keywords": "Packet filter, stateful, application proxy, diagram and limits"
            },
            {
              "title": "Basic cryptography",
              "page": 23,
              "bookPage": 23,
              "keywords": "CIA, symmetric vs asymmetric, hash, digital signature, key usage"
            }
          ]
        },
        {
          "id": "cn-integrated-ch1",
          "type": "chapter",
          "title": "Networking foundations",
          "chapter": 1,
          "pages": 4,
          "bookPages": [
            2,
            5
          ],
          "path": "assets/study-materials/cn/integrated-chapter-01.pdf",
          "edition": "22 December 2026 \u00b7 integrated textbook extract",
          "topics": [
            {
              "title": "Data communications components",
              "page": 1,
              "bookPage": 2,
              "keywords": "Explicit sender, receiver, message, medium, protocol; data representation text/numbers/images/audio/video"
            },
            {
              "title": "Data flow and connection types",
              "page": 1,
              "bookPage": 2,
              "keywords": "Draw simplex, half/full duplex, point-to-point, multipoint"
            },
            {
              "title": "Networks and topologies",
              "page": 1,
              "bookPage": 2,
              "keywords": "Mesh links, star/bus/ring/tree; PAN/LAN/CAN/MAN/WAN"
            },
            {
              "title": "Protocols and standards",
              "page": 1,
              "bookPage": 2,
              "keywords": "Syntax, semantics, timing; standards bodies IEEE, ISO, IETF"
            },
            {
              "title": "OSI model",
              "page": 2,
              "bookPage": 3,
              "keywords": "Layers, PDUs, encapsulation, roles"
            },
            {
              "title": "Transmission media",
              "page": 3,
              "bookPage": 4,
              "keywords": "Guided/unguided, twisted pair/coax/fibre, radio/microwave/IR"
            },
            {
              "title": "Connecting LANs",
              "page": 3,
              "bookPage": 4,
              "keywords": "Repeater/hub/bridge/switch/router/gateway and domains"
            },
            {
              "title": "Wired LAN",
              "page": 3,
              "bookPage": 4,
              "keywords": "Ethernet frame and MAC; token ring optional depth"
            },
            {
              "title": "Wireless LAN",
              "page": 3,
              "bookPage": 4,
              "keywords": "Add 802.11 architecture, AP, BSS/ESS, infrastructure/ad hoc, hidden terminal"
            },
            {
              "title": "Virtual LAN",
              "page": 3,
              "bookPage": 4,
              "keywords": "VLAN, 802.1Q, access/trunk, broadcast separation, inter-VLAN routing"
            },
            {
              "title": "FDM, TDM, WDM",
              "page": 4,
              "bookPage": 5,
              "keywords": "Three diagrams, compare, synchronous/statistical TDM, basic numerical"
            },
            {
              "title": "Spread spectrum",
              "page": 4,
              "bookPage": 5,
              "keywords": "FHSS/DSSS principle, benefits"
            }
          ]
        },
        {
          "id": "cn-integrated-ch2",
          "type": "chapter",
          "title": "Data Link Layer",
          "chapter": 2,
          "pages": 5,
          "bookPages": [
            6,
            10
          ],
          "path": "assets/study-materials/cn/integrated-chapter-02.pdf",
          "edition": "22 December 2026 \u00b7 integrated textbook extract",
          "topics": [
            {
              "title": "Data link and MAC fundamentals",
              "page": 1,
              "bookPage": 6,
              "keywords": "LLC/MAC roles and framing; fix bit stuffing rule"
            },
            {
              "title": "Error detection and correction fundamentals",
              "page": 1,
              "bookPage": 6,
              "keywords": "Detection vs correction; redundancy; limits of parity"
            },
            {
              "title": "Block coding",
              "page": 1,
              "bookPage": 6,
              "keywords": "k data bits, n codeword bits, invalid codewords, coding rate, d_min"
            },
            {
              "title": "Hamming distance",
              "page": 2,
              "bookPage": 7,
              "keywords": "Add minimum distance, detection up to d_min\u22121 and correction floor((d_min\u22121)/2); Hamming code"
            },
            {
              "title": "CRC",
              "page": 2,
              "bookPage": 7,
              "keywords": "Polynomial XOR division, check zero remainder"
            },
            {
              "title": "Stop-and-Wait and ARQ",
              "page": 3,
              "bookPage": 8,
              "keywords": "Lost frame, lost ACK, delayed ACK, efficiency"
            },
            {
              "title": "Sliding window and Go-Back-N ARQ",
              "page": 3,
              "bookPage": 8,
              "keywords": "N\u22642^m\u22121; cumulative ACK, window and throughput"
            },
            {
              "title": "Selective Repeat ARQ",
              "page": 3,
              "bookPage": 8,
              "keywords": "N\u22642^(m\u22121), buffering, selective ACK/retransmission"
            },
            {
              "title": "Piggybacking",
              "page": 3,
              "bookPage": 8,
              "keywords": "ACK sharing reverse data; delayed ACK timer"
            },
            {
              "title": "Random access, pure/slotted ALOHA",
              "page": 4,
              "bookPage": 9,
              "keywords": "Vulnerable time and max throughput; add formula practice"
            },
            {
              "title": "CSMA and CSMA/CD",
              "page": 4,
              "bookPage": 9,
              "keywords": "Persistence, min frame length"
            },
            {
              "title": "CSMA/CA; official text prints CDMA/CA",
              "page": 4,
              "bookPage": 9,
              "keywords": "CSMA/CA is taught. Treat printed CDMA/CA as likely typo but learn CDMA separately to hedge"
            }
          ]
        },
        {
          "id": "cn-integrated-ch3",
          "type": "chapter",
          "title": "Network Layer",
          "chapter": 3,
          "pages": 6,
          "bookPages": [
            11,
            16
          ],
          "path": "assets/study-materials/cn/integrated-chapter-03.pdf",
          "edition": "22 December 2026 \u00b7 integrated textbook extract",
          "topics": [
            {
              "title": "Switching",
              "page": 1,
              "bookPage": 11,
              "keywords": "Message/circuit/packet, virtual circuit/datagram"
            },
            {
              "title": "Delivery and forwarding",
              "page": 1,
              "bookPage": 11,
              "keywords": "Direct/indirect delivery, next hop, longest-prefix match, default route"
            },
            {
              "title": "IPv4 logical addressing",
              "page": 2,
              "bookPage": 12,
              "keywords": "Classful, FLSM/VLSM, CIDR, network/broadcast/host range"
            },
            {
              "title": "IPv4 datagram",
              "page": 3,
              "bookPage": 13,
              "keywords": "Header, fragmentation, TTL, checksum; correct mistakes"
            },
            {
              "title": "IPv6 logical addressing",
              "page": 3,
              "bookPage": 13,
              "keywords": "Header covered, add 128-bit notation/compression, address types, differences; fix errors"
            },
            {
              "title": "ARP and RARP",
              "page": 4,
              "bookPage": 14,
              "keywords": "Local address resolution and legacy RARP"
            },
            {
              "title": "BOOTP",
              "page": 4,
              "bookPage": 14,
              "keywords": "Static boot configuration, comparison with RARP/DHCP"
            },
            {
              "title": "DHCP",
              "page": 4,
              "bookPage": 14,
              "keywords": "DORA, leasing and client state diagram, UDP 67/68"
            },
            {
              "title": "Unicast routing protocols",
              "page": 5,
              "bookPage": 15,
              "keywords": "DVR and LSR numericals strong; add RIP, OSPF, BGP basics, AS, count-to-infinity remedies"
            }
          ]
        },
        {
          "id": "cn-integrated-ch4",
          "type": "chapter",
          "title": "Transport Layer",
          "chapter": 4,
          "pages": 4,
          "bookPages": [
            17,
            20
          ],
          "path": "assets/study-materials/cn/integrated-chapter-04.pdf",
          "edition": "22 December 2026 \u00b7 integrated textbook extract",
          "topics": [
            {
              "title": "Process-to-process communication",
              "page": 1,
              "bookPage": 17,
              "keywords": "Ports, socket, multiplex/demultiplex"
            },
            {
              "title": "UDP",
              "page": 1,
              "bookPage": 17,
              "keywords": "Header, checksum, comparison with TCP"
            },
            {
              "title": "TCP",
              "page": 1,
              "bookPage": 17,
              "keywords": "Header, byte sequence/ACK, three-way opening, termination, window, retransmission"
            },
            {
              "title": "SCTP",
              "page": 2,
              "bookPage": 18,
              "keywords": "Association, multistreaming, multihoming, 4-way setup, compare UDP/TCP/SCTP"
            },
            {
              "title": "Congestion control",
              "page": 3,
              "bookPage": 19,
              "keywords": "Lecture slow start, congestion avoidance, reaction; make independent notes and diagram"
            },
            {
              "title": "QoS",
              "page": 3,
              "bookPage": 19,
              "keywords": "Delay, jitter, bandwidth, loss, reliability; scheduling/shaping/reservation"
            },
            {
              "title": "Leaky bucket and token bucket",
              "page": 3,
              "bookPage": 19,
              "keywords": "Algorithms, diagrams, comparison, burst/constant-rate numericals"
            }
          ]
        },
        {
          "id": "cn-integrated-ch5",
          "type": "chapter",
          "title": "Application Layer & Security",
          "chapter": 5,
          "pages": 4,
          "bookPages": [
            21,
            24
          ],
          "path": "assets/study-materials/cn/integrated-chapter-05.pdf",
          "edition": "22 December 2026 \u00b7 integrated textbook extract",
          "topics": [
            {
              "title": "DNS / domain name space",
              "page": 1,
              "bookPage": 21,
              "keywords": "Hierarchy, iterative/recursive, record types; UDP/TCP 53"
            },
            {
              "title": "DDNS",
              "page": 1,
              "bookPage": 21,
              "keywords": "Dynamic updates vs normal DNS; use case"
            },
            {
              "title": "TELNET",
              "page": 1,
              "bookPage": 21,
              "keywords": "Remote terminal, NVT, TCP 23, plaintext vs SSH"
            },
            {
              "title": "WWW and HTTP",
              "page": 1,
              "bookPage": 21,
              "keywords": "WWW/URL/browser/server, requests/responses, methods/status codes"
            },
            {
              "title": "E-mail",
              "page": 2,
              "bookPage": 22,
              "keywords": "SMTP, POP3, MIME; add IMAP role"
            },
            {
              "title": "FTP",
              "page": 2,
              "bookPage": 22,
              "keywords": "Control vs data connection, active/passive, transfer modes"
            },
            {
              "title": "SNMP",
              "page": 2,
              "bookPage": 22,
              "keywords": "Manager/agent/MIB, GET/SET/Trap, UDP 161/162"
            },
            {
              "title": "Bluetooth",
              "page": 3,
              "bookPage": 23,
              "keywords": "Classic piconet, scatternet, radio/baseband/L2CAP protocol stack"
            },
            {
              "title": "Firewalls",
              "page": 3,
              "bookPage": 23,
              "keywords": "Packet filter, stateful, application proxy, diagram and limits"
            },
            {
              "title": "Basic cryptography",
              "page": 3,
              "bookPage": 23,
              "keywords": "CIA, symmetric vs asymmetric, hash, digital signature, key usage"
            }
          ]
        },
        {
          "id": "cn-5me-notes",
          "type": "supplement",
          "title": "5 Minutes Engineering \u00b7 original handwritten notes",
          "chapter": null,
          "pages": 84,
          "bookPages": [
            1,
            84
          ],
          "path": "assets/study-materials/cn/5me-notes.pdf",
          "edition": "Original 84-page companion",
          "source": "Use alongside corrections in the integrated textbook",
          "topics": [
            {
              "title": "Data communications components",
              "page": 1,
              "keywords": "Explicit sender, receiver, message, medium, protocol; data representation text/numbers/images/audio/video"
            },
            {
              "title": "Data flow and connection types",
              "page": 2,
              "keywords": "Draw simplex, half/full duplex, point-to-point, multipoint"
            },
            {
              "title": "Networks and topologies",
              "page": 3,
              "keywords": "Mesh links, star/bus/ring/tree; PAN/LAN/CAN/MAN/WAN"
            },
            {
              "title": "Protocols and standards",
              "page": 1,
              "keywords": "Syntax, semantics, timing; standards bodies IEEE, ISO, IETF"
            },
            {
              "title": "OSI model",
              "page": 5,
              "keywords": "Layers, PDUs, encapsulation, roles"
            },
            {
              "title": "Transmission media",
              "page": 9,
              "keywords": "Guided/unguided, twisted pair/coax/fibre, radio/microwave/IR"
            },
            {
              "title": "Connecting LANs",
              "page": 11,
              "keywords": "Repeater/hub/bridge/switch/router/gateway and domains"
            },
            {
              "title": "Wired LAN",
              "page": 36,
              "keywords": "Ethernet frame and MAC; token ring optional depth"
            },
            {
              "title": "Wireless LAN",
              "page": 22,
              "keywords": "Add 802.11 architecture, AP, BSS/ESS, infrastructure/ad hoc, hidden terminal"
            },
            {
              "title": "Data link and MAC fundamentals",
              "page": 17,
              "keywords": "LLC/MAC roles and framing; fix bit stuffing rule"
            },
            {
              "title": "Error detection and correction fundamentals",
              "page": 32,
              "keywords": "Detection vs correction; redundancy; limits of parity"
            },
            {
              "title": "Hamming distance",
              "page": 32,
              "keywords": "Add minimum distance, detection up to d_min\u22121 and correction floor((d_min\u22121)/2); Hamming code"
            },
            {
              "title": "CRC",
              "page": 35,
              "keywords": "Polynomial XOR division, check zero remainder"
            },
            {
              "title": "Stop-and-Wait and ARQ",
              "page": 23,
              "keywords": "Lost frame, lost ACK, delayed ACK, efficiency"
            },
            {
              "title": "Sliding window and Go-Back-N ARQ",
              "page": 28,
              "keywords": "N\u22642^m\u22121; cumulative ACK, window and throughput"
            },
            {
              "title": "Selective Repeat ARQ",
              "page": 30,
              "keywords": "N\u22642^(m\u22121), buffering, selective ACK/retransmission"
            },
            {
              "title": "Piggybacking",
              "page": 24,
              "keywords": "ACK sharing reverse data; delayed ACK timer"
            },
            {
              "title": "Random access, pure/slotted ALOHA",
              "page": 18,
              "keywords": "Vulnerable time and max throughput; add formula practice"
            },
            {
              "title": "CSMA and CSMA/CD",
              "page": 20,
              "keywords": "Persistence, min frame length"
            },
            {
              "title": "CSMA/CA; official text prints CDMA/CA",
              "page": 22,
              "keywords": "CSMA/CA is taught. Treat printed CDMA/CA as likely typo but learn CDMA separately to hedge"
            },
            {
              "title": "Switching",
              "page": 14,
              "keywords": "Message/circuit/packet, virtual circuit/datagram"
            },
            {
              "title": "Delivery and forwarding",
              "page": 14,
              "keywords": "Direct/indirect delivery, next hop, longest-prefix match, default route"
            },
            {
              "title": "IPv4 logical addressing",
              "page": 45,
              "keywords": "Classful, FLSM/VLSM, CIDR, network/broadcast/host range"
            },
            {
              "title": "IPv4 datagram",
              "page": 56,
              "keywords": "Header, fragmentation, TTL, checksum; correct mistakes"
            },
            {
              "title": "IPv6 logical addressing",
              "page": 60,
              "keywords": "Header covered, add 128-bit notation/compression, address types, differences; fix errors"
            },
            {
              "title": "ARP and RARP",
              "page": 62,
              "keywords": "Local address resolution and legacy RARP"
            },
            {
              "title": "DHCP",
              "page": 80,
              "keywords": "DORA, leasing and client state diagram, UDP 67/68"
            },
            {
              "title": "Unicast routing protocols",
              "page": 44,
              "keywords": "DVR and LSR numericals strong; add RIP, OSPF, BGP basics, AS, count-to-infinity remedies"
            },
            {
              "title": "Process-to-process communication",
              "page": 68,
              "keywords": "Ports, socket, multiplex/demultiplex"
            },
            {
              "title": "UDP",
              "page": 77,
              "keywords": "Header, checksum, comparison with TCP"
            },
            {
              "title": "TCP",
              "page": 70,
              "keywords": "Header, byte sequence/ACK, three-way opening, termination, window, retransmission"
            },
            {
              "title": "Congestion control",
              "page": 7,
              "keywords": "Lecture slow start, congestion avoidance, reaction; make independent notes and diagram"
            },
            {
              "title": "DNS / domain name space",
              "page": 1,
              "keywords": "Hierarchy, iterative/recursive, record types; UDP/TCP 53"
            },
            {
              "title": "TELNET",
              "page": 80,
              "keywords": "Remote terminal, NVT, TCP 23, plaintext vs SSH"
            },
            {
              "title": "WWW and HTTP",
              "page": 82,
              "keywords": "WWW/URL/browser/server, requests/responses, methods/status codes"
            },
            {
              "title": "E-mail",
              "page": 83,
              "keywords": "SMTP, POP3, MIME; add IMAP role"
            },
            {
              "title": "FTP",
              "page": 83,
              "keywords": "Control vs data connection, active/passive, transfer modes"
            },
            {
              "title": "Basic cryptography",
              "page": 79,
              "keywords": "CIA, symmetric vs asymmetric, hash, digital signature, key usage"
            }
          ]
        },
        {
          "id": "cn-official-syllabus",
          "type": "supplement",
          "title": "Official MAKAUT syllabus \u2013 CN extract",
          "chapter": null,
          "pages": 3,
          "bookPages": [
            1,
            3
          ],
          "path": "assets/study-materials/cn/official-syllabus.pdf",
          "edition": "Applicable from 2020\u201321",
          "source": "Saved official Semester V syllabus.pdf, original pp.1\u20133",
          "topics": [
            {
              "title": "PCC-CSBS501 official syllabus",
              "page": 2,
              "keywords": "units 1\u20135, 70 marks, 4 credits"
            }
          ]
        }
      ],
      "collectionStatus": "complete-textbook-available",
      "taskLinks": {},
      "chapterLinks": {
        "ch1": {
          "resourceId": "cn-textbook",
          "page": 2
        },
        "ch2": {
          "resourceId": "cn-textbook",
          "page": 6
        },
        "ch3": {
          "resourceId": "cn-textbook",
          "page": 11
        },
        "ch4": {
          "resourceId": "cn-textbook",
          "page": 17
        },
        "ch5": {
          "resourceId": "cn-textbook",
          "page": 21
        }
      }
    },
    {
      "id": "DB",
      "name": "Database Management Systems",
      "materials": [
        {
          "id": "db-syllabus",
          "type": "syllabus",
          "title": "MAKAUT PCC-CSBS502 Official Syllabus (pp. 6\u20137)",
          "chapter": null,
          "pages": 2,
          "url": "https://makautexam.net/aicte_details/Syllabus/CSBS/sem520.pdf#page=6",
          "edition": "Academic Session 2020\u201321 onward",
          "source": "MAKAUT official curriculum PDF"
        },
        {
          "id": "db-primary-lecture",
          "type": "lecture",
          "title": "Riti Kumari \u2014 Complete DBMS in one shot (Primary Lecture)",
          "chapter": null,
          "pages": 0,
          "url": "https://youtu.be/scxc0FXp2rg",
          "edition": "YouTube \u00b7 20h 10m",
          "source": "Riti Kumari (embeddable YouTube resource)"
        },
        {
          "id": "db-pyq-compilation",
          "type": "pyq",
          "title": "MAKAUT 15-Year DBMS PYQ Compilation",
          "chapter": null,
          "pages": 148,
          "url": "https://drive.google.com/file/d/1UuxZfpGKGawOPb4sk1JGu33ARQLccse4/view?usp=sharing",
          "edition": "Related MAKAUT papers (PCC-CS601, IT-601, EE-604B, EC-705C, IT-604)",
          "source": "Authorized Google Drive link",
          "questionStatus": "Related MAKAUT PYQs only; no exact PCC-CSBS502 paper in compilation"
        },
        {
          "id": "db-mcq-sets",
          "type": "practice",
          "title": "Institutional DBMS MCQ Sets (82 unique objective questions)",
          "chapter": null,
          "pages": 27,
          "edition": "MCQ SET 1 & 2 (deduplicated from Module 1\u20134 & 3\u20135 copies)",
          "source": "Supplied institutional PDFs (referenced in-app, not publicly redistributed)",
          "questionStatus": "72 independently validated keys \u00b7 10 flagged/missing keys excluded from scoring"
        },
        {
          "id": "db-adv-notes",
          "type": "supplement",
          "title": "Different Types of DB & Data Warehousing, Data Mining",
          "chapter": 6,
          "pages": 27,
          "edition": "Supplementary descriptive material",
          "source": "Supplied institutional PDF (referenced, not publicly redistributed)"
        }
      ],
      "collectionStatus": "not-added",
      "taskLinks": {},
      "chapterLinks": {}
    },
    {
      "id": "SE",
      "name": "Software Engineering",
      "materials": [],
      "collectionStatus": "not-added",
      "taskLinks": {},
      "chapterLinks": {}
    },
    {
      "id": "ML",
      "name": "Machine Learning",
      "materials": [],
      "collectionStatus": "not-added",
      "taskLinks": {},
      "chapterLinks": {}
    },
    {
      "id": "BS",
      "name": "Business Strategy",
      "materials": [],
      "collectionStatus": "not-added",
      "taskLinks": {},
      "chapterLinks": {}
    },
    {
      "id": "ERP",
      "name": "E-Commerce & ERP",
      "materials": [],
      "collectionStatus": "not-added",
      "taskLinks": {},
      "chapterLinks": {}
    },
    {
      "id": "CO",
      "name": "Constitution of India",
      "materials": [],
      "collectionStatus": "not-added",
      "taskLinks": {},
      "chapterLinks": {}
    }
  ]
};
