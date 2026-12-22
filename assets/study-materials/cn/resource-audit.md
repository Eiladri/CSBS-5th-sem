# Mission 9+ | Computer Networks resource audit
**Eiladri Kumar Das · MAKAUT B.Tech CSBS · Semester V · PCC-CSBS 501 · 22 December 2026**

## Decision
Adopt the 5 Minutes Engineering one-shot as the primary conceptual lecture **only with the compulsory supplements below**. Do not repeat the full KnowledgeGate playlist. The lecture and handwritten notes are helpful for understanding, but neither is an error-free, syllabus-complete textbook.

**Authority:** [Official MAKAUT syllabus, pp. 2–3](https://makautexam.net/aicte_details/Syllabus/CSBS/sem520.pdf#page=2), applicable from 2020–21; same syllabus recovered from saved Semester V/syllabus.pdf. Four credits; 70 external marks + 30 internal. Official instructional hours by unit: 7, 7, 12, 7, 7 (40 total). The marks-per-unit column is blank: hours are not predicted marks.

**Inputs:** [One-shot](https://www.youtube.com/watch?v=1V9mhVgVH3A) (transcript ends 10:31:12); [CN_notes_5mins.pdf](https://chatgpt.com/library?file_id=libfile_10b5451f8d78819188e0807f15e50161&account_id=personal), 84 physical PDF pages; [timestamped transcript](https://chatgpt.com/library?file_id=libfile_8e4fd5f16a748191af93d42529b2ec6c&account_id=personal). All 84 pages were visually reviewed as ordered page sheets; the complete Hindi machine transcript was programmatically searched for topic variants and corresponding transitions checked in context. The ranges below are transcript navigation anchors (not frame-exact cuts); missing means no substantive coverage located in either source, not proof that a passing mention is impossible. No official CSBS501 paper was found in saved files, earlier conversation retrieval, targeted Gmail search or web search.

## Coverage matrix

Across 50 deliberately grouped audit rows: 24 core-covered (48%), 14 partial (28%), 12 missing (24%). This is an unweighted topic checklist, not a claim of percentage of official syllabus hours, depth or marks. 38/50 have at least some coverage.
C = sufficient primary coverage of core exam concept, subject to corrections; P = partially covered/only named or important subtopic not taught; M = missing substantive instruction. PDF numbers refer to physical page order. Timestamp anchors are HH:MM:SS.

| Unit | Syllabus requirement | Video range or anchor | PDF pp. | Rating | Required action |
|---|---|---|---|---|---|
| 1 | Data communications components | 00:02:01–00:09:29 | 1–2 | P | Explicit sender, receiver, message, medium, protocol; data representation text/numbers/images/audio/video |
| 1 | Data flow and connection types | 00:09:29–00:14:06 | 2 | C | Draw simplex, half/full duplex, point-to-point, multipoint |
| 1 | Networks and topologies | 00:14:06–00:28:40 | 3–5 | C | Mesh links, star/bus/ring/tree; PAN/LAN/CAN/MAN/WAN |
| 1 | Protocols and standards | 00:02:01–00:09:29 | 1 | P | Syntax, semantics, timing; standards bodies IEEE, ISO, IETF |
| 1 | OSI model | 00:28:40–00:48:42; 09:55:06–10:09:51 | 5–8,78–79 | C | Layers, PDUs, encapsulation, roles |
| 1 | Transmission media | 00:48:42–00:54:51 | 9 | C | Guided/unguided, twisted pair/coax/fibre, radio/microwave/IR |
| 1 | Wired LAN | 04:18:02–04:39:31; 04:51:00–05:40:45 | 36–38,39–43 | C | Ethernet frame and MAC; token ring optional depth |
| 1 | Wireless LAN | 02:26:55–02:38:43 | 22 | P | Add 802.11 architecture, AP, BSS/ESS, infrastructure/ad hoc, hidden terminal |
| 1 | Connecting LANs | 01:03:57–01:24:00 | 11–14 | C | Repeater/hub/bridge/switch/router/gateway and domains |
| 1 | Virtual LAN | — | — | M | VLAN, 802.1Q, access/trunk, broadcast separation, inter-VLAN routing |
| 1 | FDM, TDM, WDM | — | — | M | Three diagrams, compare, synchronous/statistical TDM, basic numerical |
| 1 | Spread spectrum | — | — | M | FHSS/DSSS principle, benefits |
| 2 | Data link and MAC fundamentals | 01:40:49–01:45:20; 04:39:31–04:51:00 | 17,38–39 | C | LLC/MAC roles and framing; fix bit stuffing rule |
| 2 | Error detection and correction fundamentals | 03:48:44–04:18:02 | 32–36 | P | Detection vs correction; redundancy; limits of parity |
| 2 | Block coding | — | — | M | k data bits, n codeword bits, invalid codewords, coding rate, d_min |
| 2 | Hamming distance | 03:50:59–03:52:51 | 32 | P | Add minimum distance, detection up to d_min−1 and correction floor((d_min−1)/2); Hamming code |
| 2 | CRC | 04:08:39–04:18:02 | 35–36 | C | Polynomial XOR division, check zero remainder |
| 2 | Stop-and-Wait and ARQ | 02:38:43–03:12:25 | 23–27 | C | Lost frame, lost ACK, delayed ACK, efficiency |
| 2 | Sliding window and Go-Back-N ARQ | 03:12:25–03:37:39 | 28–30 | C | N≤2^m−1; cumulative ACK, window and throughput |
| 2 | Selective Repeat ARQ | 03:37:39–03:48:09 | 30–31 | C | N≤2^(m−1), buffering, selective ACK/retransmission |
| 2 | Piggybacking | 02:49:25–02:51:19; 03:48:39 | 24,31 | C | ACK sharing reverse data; delayed ACK timer |
| 2 | Random access, pure/slotted ALOHA | 01:45:20–02:03:31 | 18–19 | C | Vulnerable time and max throughput; add formula practice |
| 2 | CSMA and CSMA/CD | 02:03:31–02:26:55 | 20–21 | C | Persistence, min frame length |
| 2 | CSMA/CA; official text prints CDMA/CA | 02:26:55–02:38:43 | 22 | P | CSMA/CA is taught. Treat printed CDMA/CA as likely typo but learn CDMA separately to hedge |
| 3 | Switching | 01:24:00–01:40:49 | 14–16 | C | Message/circuit/packet, virtual circuit/datagram |
| 3 | IPv4 logical addressing | 05:45:10–06:54:04 | 45–55 | C | Classful, FLSM/VLSM, CIDR, network/broadcast/host range |
| 3 | IPv4 datagram | 06:54:04–07:31:20 | 56–60 | C | Header, fragmentation, TTL, checksum; correct mistakes |
| 3 | IPv6 logical addressing | 07:31:20–07:39:42 | 60–61 | P | Header covered, add 128-bit notation/compression, address types, differences; fix errors |
| 3 | ARP and RARP | 07:39:42–07:49:42 (RARP 07:45:03) | 62 | C | Local address resolution and legacy RARP |
| 3 | BOOTP | — | — | M | Static boot configuration, comparison with RARP/DHCP |
| 3 | DHCP | 10:10–10:11 protocol table only | 80 | P | DORA, leasing and client state diagram, UDP 67/68 |
| 3 | Delivery and forwarding | 05:40:45–05:45:10; 08:06:40–08:12:30 | 14,44,64 | P | Direct/indirect delivery, next hop, longest-prefix match, default route |
| 3 | Unicast routing protocols | 08:12:30–08:43:58 (LSR 08:32:42) | 44,64–68 | P | DVR and LSR numericals strong; add RIP, OSPF, BGP basics, AS, count-to-infinity remedies |
| 4 | Process-to-process communication | 08:43:58–08:50:30 | 68–69 | C | Ports, socket, multiplex/demultiplex |
| 4 | TCP | 08:50:30–09:41:23 | 70–76 | C | Header, byte sequence/ACK, three-way opening, termination, window, retransmission |
| 4 | UDP | 09:41:23–09:48:32 | 77–78 | C | Header, checksum, comparison with TCP |
| 4 | SCTP | — | — | M | Association, multistreaming, multihoming, 4-way setup, compare UDP/TCP/SCTP |
| 4 | Congestion control | 09:48:32–09:55:06 | 7,68 (outline only) | C | Lecture slow start, congestion avoidance, reaction; make independent notes and diagram |
| 4 | QoS | — | — | M | Delay, jitter, bandwidth, loss, reliability; scheduling/shaping/reservation |
| 4 | Leaky bucket and token bucket | — | — | M | Algorithms, diagrams, comparison, burst/constant-rate numericals |
| 5 | DNS / domain name space | 10:11:52–10:19:13 | 1,80–81 | C | Hierarchy, iterative/recursive, record types; UDP/TCP 53 |
| 5 | DDNS | — | — | M | Dynamic updates vs normal DNS; use case |
| 5 | TELNET | 10:10–10:11 protocol table only | 80 | P | Remote terminal, NVT, TCP 23, plaintext vs SSH |
| 5 | E-mail | 10:24:56–10:30:00 | 83–84 | C | SMTP, POP3, MIME; add IMAP role |
| 5 | FTP | 10:23:00–10:24:56 | 83 | P | Control vs data connection, active/passive, transfer modes |
| 5 | WWW and HTTP | 10:19:13–10:23:00 | 82 | P | WWW/URL/browser/server, requests/responses, methods/status codes |
| 5 | SNMP | — | — | M | Manager/agent/MIB, GET/SET/Trap, UDP 161/162 |
| 5 | Bluetooth | — | — | M | Classic piconet, scatternet, radio/baseband/L2CAP protocol stack |
| 5 | Firewalls | — | — | M | Packet filter, stateful, application proxy, diagram and limits |
| 5 | Basic cryptography | 10:02:10–10:09:51 (encryption portion) | 79 | P | CIA, symmetric vs asymmetric, hash, digital signature, key usage |

### Extra source coverage (do not prioritize over mandatory gaps)
Manchester/differential Manchester, 00:54:51–01:03:57 (p.10); token ring details, 04:51:00–05:40:45 (pp.39–43); ICMP/IGMP, 07:49:42–08:06:40 (pp.63–64); TCP sequence wraparound, roughly 09:07:31–09:20:30 (pp.73–74); session/presentation refresh, 09:55:06–10:09:51 (pp.78–79). These ranges plus the matrix account for pp.1–84.

## Correction register (read before committing notes to memory)
| Location | Original issue | Exam-safe correction |
|---|---|---|
| p.1 | IP uniquely identifies every device | IP is normally assigned to interfaces; uniqueness depends on scope; devices may have several addresses and private ranges recur. |
| p.5 | Network types shown with fixed ranges/speeds | Typical examples, not universal limits; LAN/WAN classification is scope and architecture. |
| pp.11–13 | Repeater/hub domain count expressed as n/one per device or switch zero | Repeater/hub extend one collision domain. Switch separates domains per link/port; full-duplex links avoid collisions. Ordinary L2 switch does not split broadcast domains unless VLANs are configured. |
| p.9–10 | Ethernet encoding/media simplifications | Manchester convention must be stated (alternative polarities exist); legacy 10 Mbps Ethernet uses Manchester, not all Ethernet. |
| p.15 | Packet-switching delay only transmission + propagation | Include processing and queueing delays where applicable; for store-and-forward, sum across links. |
| p.19 | ALOHA 18%/37% described as general efficiency | Maximum ideal throughput: pure G exp(−2G), peak 1/(2e); slotted G exp(−G), peak 1/e. |
| p.24 | RTT always 2Tp; piggyback ACK time always equals data time | 2Tp is idealized propagation round-trip; actual RTT can include transmission, processing and queueing. Piggyback timing depends on reverse frame. |
| pp.28,31 | GBN/SR efficiency N/(1+2a) without cap | Ideal no-error utilization min(1,N/(1+2a)), a=Tp/Tt; goodput with losses/overheads lower. |
| p.31 | GBN always retransmits N frames | Retransmits unacknowledged frames beginning at the missing frame, up to its current outstanding window. |
| p.33 | Parity only works on single-bit updates | Detects any odd number of bit changes; misses even-number patterns. |
| p.34 | More than 3 errors cannot be detected by 2D parity | Many larger patterns detected; four errors forming a rectangle can evade row/column parity. |
| pp.35–36 | Zero CRC remainder implies no error | Means no error detected by that polynomial; undetectable patterns exist. |
| p.36 | Ethernet always bus, CSMA/CD, poor real-time suitability | Legacy shared Ethernet used those; switched full-duplex Ethernet normally uses star wiring and no CSMA/CD. Real-time suitability depends on network engineering. |
| pp.38–39 | Bit stuffing illustration uses arbitrary delimiter/pattern | In HDLC-style framing flag 01111110; insert 0 after five consecutive 1s in payload, remove at receiver. |
| p.45 | IPv6 written 6 bytes; MAC cannot change | IPv6 address 128 bits = 16 bytes; MAC typically 48 bits and can be locally administered/randomized. |
| p.48 | 0.x.x.x described as broadcasting | 0.0.0.0 has unspecified meaning; limited broadcast is 255.255.255.255, directed broadcast has all host bits 1. |
| p.54 | /28 has 16 host IDs | 16 total addresses, normally 14 usable host IPs. /31 and /32 special cases. |
| p.56 | IPv6 version bits 0101; IPv4 length written 2^16 | IPv6 = 0110 (lecture corrects at 06:58:16); maximum IPv4 total length 2^16−1 = 65,535 bytes. |
| p.57 | Data length formula unclear | Payload length = total length − 4×IHL, in bytes. All non-final fragment payload sizes divisible by 8; offset is original payload offset/8. |
| p.58; 07:19:54 | TTL must reach 0 at destination | Incorrect. Forwarding routers decrement TTL; drop when it expires. Successful arrival can have positive TTL. |
| pp.60–61 | IPv6 traffic class described as old priority; extension header fixed size | Base header 40 bytes, 8-bit traffic class, 20-bit flow label; extension sizes vary and upper-layer protocol can follow directly. |
| p.63 | ICMP source quench treated as current mechanism | Historical/obsolete; do not present as modern congestion control. |
| p.64 | IGMP one-to-one and many-to-many | IGMP manages IPv4 multicast group membership between hosts and routers. |
| p.69 | FTP port 20 always data | TCP 21 control; TCP 20 traditionally active-mode server data; passive mode negotiates a different port. |
| p.71 | TCP sequence number cannot start at zero | ISN is chosen to reduce ambiguity and unpredictability; zero is a possible value. |
| pp.73–74; 09:07–09:20 | TCP wrap time proportional to bandwidth and 1 Mbps treated as 10^6 bytes/s; extra sequence bits from options | Wrap time = 2^32 bytes / payload byte rate (inversely proportional); 1 Mbps = 125,000 B/s => ~34,359.7 s; 1 Gbps => ~34.36 s. TCP field remains 32 bits; timestamps/PAWS address wrap hazards. |
| p.75 | SYN/FIN consumes one byte | Each consumes one sequence number, not a payload byte; pure ACK consumes none. |
| p.78 | UDP error control optional broadly, TCP always slow | UDP has checksum; optional in IPv4, generally mandatory in IPv6. Relies on application for recovery. Speed depends on workload. |
| p.79 | Private-key encrypt/public-key decrypt equated with generic authentication | Signature uses private key to sign, public key to verify; confidentiality uses receiver's public key and private key for decryption (appropriate scheme). |
| p.80 | DNS UDP only | DNS uses both UDP and TCP port 53. |
| p.82 | HTTP is TCP-only, HTTPS called SSL, HTTP combination of FTP/SMTP | HTTP/1.x and HTTP/2 commonly TCP; HTTP/3 over QUIC/UDP. HTTPS uses TLS. HTTP is a distinct application protocol. |
| pp.83–84 | FTP/TFTP and email summary | FTP supports separate channels, TFTP UDP with simple operations and no built-in login; SMTP push, POP3/IMAP access, MIME message formats; MIME does not provide encryption. |

Verification references: [IPv6 RFC 8200](https://datatracker.ietf.org/doc/html/rfc8200), [TCP RFC 9293](https://www.rfc-editor.org/rfc/rfc9293.html), [DNS TCP RFC 7766](https://datatracker.ietf.org/doc/html/rfc7766), [HTTP/3 RFC 9114](https://www.rfc-editor.org/rfc/rfc9114.html).

## Compulsory supplements — study only these areas
- **U1 (75–100 min):** [Protocol and standards](https://www.geeksforgeeks.org/computer-networks/protocol-and-standard-in-computer-networks/); [WLAN](https://www.geeksforgeeks.org/computer-networks/wlan-full-form/); [VLAN](https://www.geeksforgeeks.org/computer-networks/virtual-lan-vlan/); [multiplexing video](https://www.youtube.com/watch?v=JRGdtbHeO7M) (FDM 0:46, WDM 3:28, TDM 6:03); [multiplexing and spread-spectrum lecture](https://mahbubnoor.github.io/Data-Communication/lectures/L09.html). Add explicit data components and representation.
- **U2 (50–70 min):** [Neso Hamming code](https://www.youtube.com/watch?v=WdmGSWrcMvM), [solved problems](https://www.youtube.com/watch?v=GTAWwk31mbE); [error correction](https://www.geeksforgeeks.org/computer-networks/error-correction-in-computer-networks/); practice block code and d_min; [CDMA](https://www.geeksforgeeks.org/computer-networks/java-cdma-code-division-multiple-access/) in case of syllabus typo. Note ALOHA throughput formulas.
- **U3 (85–110 min):** [BOOTP](https://www.geeksforgeeks.org/computer-networks/bootstrap-protocol-bootp/), [DHCP](https://www.geeksforgeeks.org/computer-networks/dynamic-host-configuration-protocol-dhcp/), [DHCP RFC 2131 for timeline/states](https://www.rfc-editor.org/rfc/rfc2131.html), [IPv6 RFC](https://datatracker.ietf.org/doc/html/rfc8200) (format/header), direct/indirect delivery and [longest-prefix matching](https://www.geeksforgeeks.org/computer-networks/longest-prefix-matching-in-routers/); [IPv6 notation](https://www.geeksforgeeks.org/computer-networks/ipv6-addressing-format-and-conventions/); [DVR](https://www.geeksforgeeks.org/computer-networks/distance-vector-routing-dvr-protocol/), [count-to-infinity and route poisoning](https://www.geeksforgeeks.org/computer-networks/route-poisoning-and-count-to-infinity-problem-in-routing/) and short notes on [RIP vs OSPF](https://www.geeksforgeeks.org/computer-networks/difference-between-rip-and-ospf/) and BGP. Learn private addresses.
- **U4 (60–85 min):** [SCTP RFC 9260 introduction](https://www.rfc-editor.org/rfc/rfc9260.html), [QoS metrics and methods](https://www.geeksforgeeks.org/computer-networks/computer-network-quality-of-service-and-multimedia/), [leaky bucket](https://www.geeksforgeeks.org/computer-networks/leaky-bucket-algorithm/), [token bucket](https://www.geeksforgeeks.org/computer-networks/token-bucket-algorithm/). Use short illustrative exercises; no RFC cover-to-cover reading.
- **U5 (100–120 min):** [DDNS](https://www.geeksforgeeks.org/computer-networks/dynamic-domain-name-system-ddns-in-application-layer/), [TELNET](https://www.geeksforgeeks.org/computer-networks/introduction-to-telnet/), [SNMP](https://www.geeksforgeeks.org/computer-networks/simple-network-management-protocol-snmp/), [Bluetooth](https://www.geeksforgeeks.org/computer-networks/bluetooth/), [Bluetooth frame](https://www.geeksforgeeks.org/computer-networks/bluetooth-frame-structure/), [firewalls](https://www.geeksforgeeks.org/computer-networks/introduction-of-firewall-in-computer-network/). Make 5-mark notes for WWW, HTTP fields/methods, [FTP active/passive](https://www.geeksforgeeks.org/computer-networks/difference-between-active-and-passive-ftp/), [cryptography](https://www.geeksforgeeks.org/computer-networks/cryptography-tutorial/) and signatures, IMAP. Use standards/teacher reference to validate claims.

## Actual MAKAUT papers located: related-course evidence only
No verified exact PCC-CSBS501 papers recovered. Two scans show MAKAUT heading, 70 marks, 3 hours, Semester VI EC602/PCC-CS602/PCCCS602, UPID 6596. They are useful cross-course analogs, not exact CSBS PYQs. The official 2024–25 CSBS routine shows the CSBS CN UPID as 5962. Do not label an autonomous or CSE paper as CSBS. These are paraphrased topic mappings, not invented questions.

| Paper and Q | Unit | Actual assessed concept | Marks | Where to study |
|---|---|---|---|---|
| 2023 A | 1,2,3,4,5 | Protocol, switch, IP/loopback, SR window, QoS/token bucket, remote login, SMTP, DNS hierarchy | 1 each | Matrix and gap pack |
| 2023 B2–B6 | 1,2,5 | Physical/DLL functions, CSMA/CD versus CA, repeater/router/gateway, firewall, bit stuffing | 5 each | pp.6,11–14,21–22,39 plus firewall |
| 2023 C | 1,2,4,5 | Twisted pair/fibre, selective repeat/stop-wait, token bucket, RIP, Bluetooth | Long-answer subparts | Unit 1/2 main source; supplements for RIP, bucket and Bluetooth. Scan extraction is imperfect, so no invented question numbering or submarks. |
| 2024 A | 1–5 | DNS, FDM/TDM, Hamming distance, AS, TCP sequence, FTP modes, bit stuffing, IPv4 bits, leaky bucket, PGP/firewall | 1 each | Matrix/supplements |
| 2024 B2 | 5 | FTP mechanism | 5 | p.83 + modes |
| 2024 B3 | 1 | Session-layer functions | 5 | pp.7,78 |
| 2024 B4 | 2 | Piggybacking and benefits | 5 | pp.24,31 |
| 2024 B5 | 3 | First address for 12.2.2.76/27 | 5 | pp.53–55 |
| 2024 B6 | 4 | Limits of UDP/TCP checksum | 5 | pp.34–35,77 |
| 2024 C7 | 2 | MAC functions, pure/slotted ALOHA vulnerable time, GBN diagram | 4+5+6 | pp.17–19,28–30 |
| 2024 C8 | 3 | Private addressing, DHCP states, /28 range | 5+6+4 | pp.46–55, DHCP supplement |
| 2024 C9 | 4 | TCP handshake, ports, combined bucket algorithms for QoS | 6+3+6 | pp.69,75 + QoS supplement |
| 2024 C10 | 5 | Packet filter firewall and symmetric encryption | 7+8 | firewall supplement, p.79 |
| 2024 C11 | 3 | DVR two-node instability, solutions, layer visits via routers | 5+5+5 | pp.64–68 + loop remedies |

Paper scans: [2023](https://www.makaut.com/papers/btech-ec-6-sem-computer-networks-ec602-2023.pdf), [2024](https://www.makaut.com/papers/btech-ec-cse-6-sem-computer-networks-ec602-2024.pdf). [Official 2024–25 routine](https://makautexam.net/pdf21/PROV_ROUTINE_ODD_24_25.pdf). Related papers use A:10×1, B:3×5, C:3×15. Use this for mocks; exact CSBS format unconfirmed. This sample cannot establish topic frequency or guaranteed marks.

## Sequential execution plan (finish by 6 January)
Raw lecture duration ~10h31; at 1.25× ~8h25 without pauses. Budget 30–33 hours overall (lecture, gap work, active recall and two mocks). Spread across other six theory subjects; time estimates not official. Follow layer order, but move switching to Unit 3 if easier. 
| Day / date | Sequence (video sections, pp.) | Task + mastery gate | Budget |
|---|---|---|---|
| 1 / Dec 22 | 00:02–00:54; pp.1–9 | U1 foundations; draw topology + OSI, explain media | 1.5h |
| 2 / Dec 23 | 00:54–01:24; pp.10–14; 04:18–04:39 (pp.36–38) | Devices/Ethernet; U1 VLAN/WLAN/multiplexing/spread spectrum | 2.5h |
| 3 / Dec 24 | 01:40–02:38; pp.17–22 | ALOHA, CSMA/CD/CA, vulnerable time, frame size, CDMA add-on | 2h |
| 4 / Dec 25 | 02:38–03:48; pp.23–31 | ARQ diagrams and throughput/window numericals | 2h |
| 5 / Dec 26 | 03:48–04:18; 04:39–04:51; pp.32–39 | CRC, Hamming, checksum, framing; block coding supplement | 2.5h |
| 6 / Dec 27 | 01:24–01:40; 05:40–06:54; pp.14–16,44–55 | Switching; IPv4 classful/CIDR, at least 5 subnet problems | 2.5h |
| 7 / Dec 28 | 06:54–07:49; pp.56–63 | IPv4 fragmentation/header, IPv6, ARP/RARP; BOOTP/DHCP | 2.5h |
| 8 / Dec 29 | 07:49–08:43; pp.63–68 | ICMP/IGMP briefly, DVR/LSR tables, direct/indirect delivery, forwarding/protocols and routing loops | 2h |
| 9 / Dec 30 | 08:43–09:55; pp.68–78 | Ports/TCP/UDP/congestion; skip extended wraparound after correction; SCTP/QoS/shaping supplements | 3h |
| 10 / Dec 31 | 09:55–10:30; pp.78–84 | DNS, HTTP, FTP, email, crypto; DDNS/TELNET/SNMP/Bluetooth/firewalls | 3h |
| 11 / Jan 1 | no lecture | Closed-book correction review; related 2024 paper, 3h timed | 3h |
| 12 / Jan 2 | targeted rewatches | Mark mock, revise weakest two units | 1.5h |
| 13 / Jan 3–4 | no lecture | Related 2023 paper or fresh syllabus-based mock, timed; error log | 3h |
| Jan 5–6 | no new lectures | Compact recall of formulas, diagrams, protocols, ports and gaps | 1–2h |

The table totals about 32–33 hours if every slot is used; reduce by 2–3 hours if prior progress is strong. 04:51–05:40 token-ring frame, errors and monitor detail are lower priority because not explicitly listed; skim p.39–43 if time allows. Manchester encoding and wraparound details are useful extras but should not displace compulsory gaps. Do not skip core Ethernet. Use 1.25× initially; reduce speed for CRC, subnetting and ARQ. 

### Exam-prep gates (original practice prompts — not PYQs)
- Unit 1: seven-layer diagram from memory; compare FDM/TDM/WDM, WLAN and VLAN; mesh with 8 nodes: 28 links.
- Unit 2: calculate CRC for data 1100, divisor 1011 (remainder 010); for m=3, GBN max sender 7, SR max sender/receiver 4; pure/slotted ALOHA maxima and vulnerable times; Hamming parity placement; min frame length for an example link.
- Unit 3: calculate network/broadcast/usable ranges for 192.168.10.73/27 (64,95,65–94); fragment with 1500-byte MTU; run Dijkstra and DVR manually; draw DORA; compare ARP/RARP/BOOTP/DHCP.
- Unit 4: draw TCP setup/termination, label headers, calculate ACK from payload length; draw cwnd over time, explain congestion vs flow control, compare UDP/TCP/SCTP, solve bucket burst example.
- Unit 5: trace recursive/iterative DNS, compare HTTP/FTP/SMTP/POP3/IMAP functions and ports, draw firewall/cryptography and Bluetooth architecture, explain DDNS and SNMP.
- Each unit: 10 one-mark recall items, 3 five-mark answers, one 15-mark combined answer, and relevant numerical questions. Goal ≥80% closed-book accuracy before marking unit mastered. Aim 60+/70 in timed mocks, not a guaranteed exam score.

## Practical bridge (separate course PCC-CSBS 591)
Official syllabus p.18: NIC setup, IP/subnet, CAT5/UTP/RJ45 and hub/switch identification; TCP/UDP sockets, broadcast/multicast, multithreaded server; implement stop-wait/sliding window, CRC, GBN/SR; setup FTP/Telnet/NFS/DNS/firewall. Main lecture is theory, not a lab course. Reserve a separate practice block after each theory unit: subnet configuration, socket programs, protocol simulations, and service/configuration labs. Verify college-specific experiments separately.

## Completion criteria
All matrix rows close only after supplements, correction register and active testing. Exact paper/code evidence is still missing; if PCC-CSBS501 scans (e.g. UPID 5962) are obtained, map each question with year and marks, then update priorities based on evidence. The current plan achieves syllabus-directed preparation, not a mathematically guaranteed score or proof that every possible exam question will be familiar.
