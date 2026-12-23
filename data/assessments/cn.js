/* Computer Networks assessments: 5 unit mastery tests + 3 full-length mocks. */
(function (root) {
  const assessments = {
  "unitTests": [
    {
      "id": "cn-test-1",
      "unitId": "cn-u01",
      "unitNumber": 1,
      "title": "Networking foundations",
      "totalMarks": 20,
      "passMarks": 17,
      "durationMinutes": 25,
      "questions": [
        {
          "id": "cn-t1-1",
          "q": "Draw OSI and describe each layer.",
          "marks": 7,
          "a": "One mark per layer for name/function, include labels."
        },
        {
          "id": "cn-t1-2",
          "q": "Compare FDM/TDM/WDM, sketch each.",
          "marks": 5,
          "a": "Frequency bands, time slots, wavelengths; examples and diagrams."
        },
        {
          "id": "cn-t1-3",
          "q": "Explain VLAN access/trunk and router role.",
          "marks": 4,
          "a": "Separate broadcast domains; 802.1Q trunk; inter-VLAN routing."
        },
        {
          "id": "cn-t1-4",
          "q": "12-node mesh links; 12000 bits at 20 Mbps plus 300 km at 2×10^8 m/s.",
          "marks": 4,
          "a": "66 links; 0.6 ms transmission; 1.5 ms propagation; 2.1 ms total."
        }
      ]
    },
    {
      "id": "cn-test-2",
      "unitId": "cn-u02",
      "unitNumber": 2,
      "title": "Data Link Layer",
      "totalMarks": 20,
      "passMarks": 17,
      "durationMinutes": 25,
      "questions": [
        {
          "id": "cn-t2-1",
          "q": "Compare GBN and SR for m=4.",
          "marks": 5,
          "a": "GBN max15, receiver1, cumulative ACK, resend outstanding. SR max8, selective ACK/buffer."
        },
        {
          "id": "cn-t2-2",
          "q": "Hamming encode 1101, even; CRC 1011 with 1101.",
          "marks": 7,
          "a": "1010101; CRC remainder 100, codeword 1011100. Show parity/XOR steps."
        },
        {
          "id": "cn-t2-3",
          "q": "Pure/slotted ALOHA at G=0.5.",
          "marks": 4,
          "a": "0.5e^-1=.184; 0.5e^-0.5=.303; vulnerable 2T/T."
        },
        {
          "id": "cn-t2-4",
          "q": "Explain hidden terminal and RTS/CTS.",
          "marks": 4,
          "a": "Two senders not hearing each other collide at AP; RTS/CTS reserves, ACK confirms."
        }
      ]
    },
    {
      "id": "cn-test-3",
      "unitId": "cn-u03",
      "unitNumber": 3,
      "title": "Network Layer",
      "totalMarks": 20,
      "passMarks": 17,
      "durationMinutes": 25,
      "questions": [
        {
          "id": "cn-t3-1",
          "q": "Find 192.168.36.201/26 network/broadcast/hosts.",
          "marks": 5,
          "a": ".192/.255/.193–.254; mask .192."
        },
        {
          "id": "cn-t3-2",
          "q": "Fragment 2500 B with H=20,MTU620.",
          "marks": 5,
          "a": "600,600,600,600,80; offsets 0,75,150,225,300; MF1,1,1,1,0."
        },
        {
          "id": "cn-t3-3",
          "q": "Explain DHCP lease states and DORA.",
          "marks": 5,
          "a": "INIT, SELECTING, REQUESTING, BOUND, T1 renew, T2 rebind, expiry; DORA."
        },
        {
          "id": "cn-t3-4",
          "q": "Compare DVR and LSR, count-to-infinity remedies.",
          "marks": 5,
          "a": "Bellman-Ford vs Dijkstra, neighbor vector vs topology. Split horizon, poison reverse, triggered updates."
        }
      ]
    },
    {
      "id": "cn-test-4",
      "unitId": "cn-u04",
      "unitNumber": 4,
      "title": "Transport Layer",
      "totalMarks": 20,
      "passMarks": 17,
      "durationMinutes": 25,
      "questions": [
        {
          "id": "cn-t4-1",
          "q": "TCP opening with x=1000,y=2000; ACK after 400 bytes.",
          "marks": 5,
          "a": "SYN1000; SYNACK2000/1001; ACK1001/2001; data1001–1400; ACK1401."
        },
        {
          "id": "cn-t4-2",
          "q": "Explain SCTP cookie handshake and features.",
          "marks": 5,
          "a": "INIT, INIT ACK, COOKIE ECHO, COOKIE ACK; multistreaming, multihoming."
        },
        {
          "id": "cn-t4-3",
          "q": "Compare congestion and flow control and Reno phases.",
          "marks": 5,
          "a": "cwnd vs rwnd; slow start, avoidance, fast retransmit/recovery, timeout."
        },
        {
          "id": "cn-t4-4",
          "q": "Compare leaky/token bucket; B800 KB/r200 KB/s over 4s.",
          "marks": 5,
          "a": "Fixed drain vs credit accumulation and bursts; 1600 KB with full initial bucket and adequate peak."
        }
      ]
    },
    {
      "id": "cn-test-5",
      "unitId": "cn-u05",
      "unitNumber": 5,
      "title": "Application Layer & Security",
      "totalMarks": 20,
      "passMarks": 17,
      "durationMinutes": 25,
      "questions": [
        {
          "id": "cn-t5-1",
          "q": "DNS hierarchy and iterative/recursive; DDNS.",
          "marks": 5,
          "a": "Root/TLD/authority; recursive returns final, iterative referral; dynamic record updates."
        },
        {
          "id": "cn-t5-2",
          "q": "FTP active/passive, SMTP, IMAP and POP3.",
          "marks": 5,
          "a": "Control21, active server initiates, passive client initiates; SMTP sends, IMAP sync, POP retrieval."
        },
        {
          "id": "cn-t5-3",
          "q": "SNMP and Bluetooth architecture.",
          "marks": 5,
          "a": "Manager/agent/MIB, GET/SET/Trap, ports161/162; central/peripherals piconet, stack."
        },
        {
          "id": "cn-t5-4",
          "q": "Firewall types and symmetric/asymmetric encryption.",
          "marks": 5,
          "a": "Header rules, connection state, proxy; shared secret AES vs key pair RSA; signing/verifying."
        }
      ]
    }
  ],
  "mocks": [
    {
      "id": "cn-mock-1",
      "title": "Mock 1 · Core syllabus",
      "groups": [
        {
          "title": "Group A",
          "choose": 10,
          "marks": 1,
          "questions": [
            {
              "id": "1-0-1",
              "q": "Name five data communication components.",
              "a": "Sender, receiver, message, medium, protocol."
            },
            {
              "id": "1-0-2",
              "q": "Which OSI layer handles dialog?",
              "a": "Session."
            },
            {
              "id": "1-0-3",
              "q": "Define VLAN.",
              "a": "Logical layer-2 broadcast domain segmentation."
            },
            {
              "id": "1-0-4",
              "q": "Max SR window with 3 sequence bits?",
              "a": "4."
            },
            {
              "id": "1-0-5",
              "q": "Vulnerable period slotted ALOHA?",
              "a": "T."
            },
            {
              "id": "1-0-6",
              "q": "What does ARP do?",
              "a": "Resolve IPv4 to local MAC."
            },
            {
              "id": "1-0-7",
              "q": "Expand CIDR.",
              "a": "Classless Inter-Domain Routing."
            },
            {
              "id": "1-0-8",
              "q": "IPv6 base header size?",
              "a": "40 bytes."
            },
            {
              "id": "1-0-9",
              "q": "Which transport uses cookie association?",
              "a": "SCTP."
            },
            {
              "id": "1-0-10",
              "q": "UDP header size?",
              "a": "8 bytes."
            },
            {
              "id": "1-0-11",
              "q": "DNS mail exchanger record?",
              "a": "MX."
            },
            {
              "id": "1-0-12",
              "q": "SNMP notification port?",
              "a": "UDP162."
            }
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
      ],
      "totalMarks": 70,
      "targetMarks": 60,
      "durationMinutes": 180,
      "patternLabel": "10×1 + 3×5 + 3×15"
    },
    {
      "id": "cn-mock-2",
      "title": "Mock 2 · Numerical and gap focus",
      "groups": [
        {
          "title": "Group A",
          "choose": 10,
          "marks": 1,
          "questions": [
            {
              "id": "2-0-1",
              "q": "Name an unguided medium.",
              "a": "Radio, microwave or infrared."
            },
            {
              "id": "2-0-2",
              "q": "What is protocol syntax?",
              "a": "Data format/structure."
            },
            {
              "id": "2-0-3",
              "q": "Typical Ethernet MAC length?",
              "a": "48 bits."
            },
            {
              "id": "2-0-4",
              "q": "Min distance 3 corrects how many errors?",
              "a": "1."
            },
            {
              "id": "2-0-5",
              "q": "Pure ALOHA maximum throughput?",
              "a": "1/(2e) ≈18.4%."
            },
            {
              "id": "2-0-6",
              "q": "IPv4 addresses have how many bits?",
              "a": "32."
            },
            {
              "id": "2-0-7",
              "q": "What is DHCP server port?",
              "a": "UDP67."
            },
            {
              "id": "2-0-8",
              "q": "What is the protocol behind RIP?",
              "a": "Distance vector (Bellman-Ford)."
            },
            {
              "id": "2-0-9",
              "q": "TCP SYN consumes how many sequence numbers?",
              "a": "1."
            },
            {
              "id": "2-0-10",
              "q": "Define jitter.",
              "a": "Variation in packet delay."
            },
            {
              "id": "2-0-11",
              "q": "TELNET uses which TCP port?",
              "a": "23."
            },
            {
              "id": "2-0-12",
              "q": "What is MIB?",
              "a": "Management Information Base."
            }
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
      ],
      "totalMarks": 70,
      "targetMarks": 60,
      "durationMinutes": 180,
      "patternLabel": "10×1 + 3×5 + 3×15"
    },
    {
      "id": "cn-mock-3",
      "title": "Mock 3 · Final readiness",
      "groups": [
        {
          "title": "Group A",
          "choose": 10,
          "marks": 1,
          "questions": [
            {
              "id": "3-0-1",
              "q": "What is demultiplexing?",
              "a": "Delivery of received transport data to correct process/socket."
            },
            {
              "id": "3-0-2",
              "q": "What is WDM?",
              "a": "Wavelength Division Multiplexing."
            },
            {
              "id": "3-0-3",
              "q": "What does 802.1Q identify?",
              "a": "VLAN through a tag/VID."
            },
            {
              "id": "3-0-4",
              "q": "CRC uses which arithmetic?",
              "a": "Modulo-2 XOR."
            },
            {
              "id": "3-0-5",
              "q": "GBN receiver window size?",
              "a": "1."
            },
            {
              "id": "3-0-6",
              "q": "What is a default route prefix in IPv4?",
              "a": "0.0.0.0/0."
            },
            {
              "id": "3-0-7",
              "q": "What is RARP?",
              "a": "Reverse ARP, legacy MAC-to-IP lookup."
            },
            {
              "id": "3-0-8",
              "q": "What is OSPF's algorithm?",
              "a": "Link state/Dijkstra."
            },
            {
              "id": "3-0-9",
              "q": "TCP ACK indicates what?",
              "a": "Next expected byte."
            },
            {
              "id": "3-0-10",
              "q": "What does token bucket permit?",
              "a": "Bursts within accumulated tokens/peak constraints."
            },
            {
              "id": "3-0-11",
              "q": "HTTP 201 means?",
              "a": "Created."
            },
            {
              "id": "3-0-12",
              "q": "Which cryptographic key verifies digital signature?",
              "a": "Signer's public key."
            }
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
      ],
      "totalMarks": 70,
      "targetMarks": 60,
      "durationMinutes": 180,
      "patternLabel": "10×1 + 3×5 + 3×15"
    }
  ]
};
  root.COURSE_ASSESSMENTS = root.COURSE_ASSESSMENTS || {};
  root.COURSE_ASSESSMENTS.CN = assessments;
  if (typeof module !== "undefined" && module.exports) module.exports = assessments;
})(typeof globalThis !== "undefined" ? globalThis : this);
