/* Computer Networks practice bank (related PYQs + expected + numerical items). */
(function (root) {
  const items = [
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
  },
  {
    "id": "cn-extra-0",
    "unit": 1,
    "kind": "Numerical",
    "marks": 4,
    "q": "A 10-node full mesh; 2000-byte frame at 8 Mbps, 100 km link at 2×10^8 m/s. Find links and ideal delay.",
    "a": "45 links; Tt=16000/8e6=2 ms; Tp=100000/2e8=.5 ms; total2.5 ms."
  },
  {
    "id": "cn-extra-1",
    "unit": 1,
    "kind": "Numerical",
    "marks": 5,
    "q": "Bandwidth 4 kHz, 8 levels, SNR 15 linear. Calculate Nyquist and Shannon.",
    "a": "2×4000×3=24 kbps; 4000×log₂16=16 kbps."
  },
  {
    "id": "cn-extra-2",
    "unit": 1,
    "kind": "Numerical",
    "marks": 4,
    "q": "Five equal 64 kbps inputs in synchronous TDM; no overhead. Aggregate rate?",
    "a": "5×64=320 kbps."
  },
  {
    "id": "cn-extra-3",
    "unit": 2,
    "kind": "Numerical",
    "marks": 5,
    "q": "Hamming code even parity for data 1001 (positions 3,5,6,7).",
    "a": "p1=1 XOR0 XOR1=0; p2=1 XOR0 XOR1=0; p4=0 XOR0 XOR1=1; codeword0011001."
  },
  {
    "id": "cn-extra-4",
    "unit": 2,
    "kind": "Numerical",
    "marks": 5,
    "q": "CRC encode data 1001 with generator 1101.",
    "a": "Append 000 →1001000 XOR1101000=0100000; XOR0110100=0010100; XOR0011010=0001110; XOR0001101=0000011; remainder011; codeword1001011."
  },
  {
    "id": "cn-extra-5",
    "unit": 2,
    "kind": "Numerical",
    "marks": 5,
    "q": "R=2 Mbps, L=2000 bits, Tp=8 ms, W=9. Ideal utilization and throughput?",
    "a": "Tt=1 ms; a=8; U=9/17=.5294, throughput≈1.059 Mbps; full W≥17."
  },
  {
    "id": "cn-extra-6",
    "unit": 2,
    "kind": "Numerical",
    "marks": 4,
    "q": "At G=0.8, find ALOHA throughputs.",
    "a": "Pure0.8e^-1.6≈.1615; slotted0.8e^-.8≈.3595."
  },
  {
    "id": "cn-extra-7",
    "unit": 3,
    "kind": "Numerical",
    "marks": 5,
    "q": "For 10.30.15.200/28 find mask, network, broadcast and usable range.",
    "a": "Mask255.255.255.240; block16; network10.30.15.192, broadcast .207, usable .193–.206."
  },
  {
    "id": "cn-extra-8",
    "unit": 3,
    "kind": "Numerical",
    "marks": 5,
    "q": "Divide 172.16.0.0/24 into eight equal subnets. Identify third subnet usable range.",
    "a": "Borrow3 → /27 block32. Third .64/27; .65–.94, broadcast .95."
  },
  {
    "id": "cn-extra-9",
    "unit": 3,
    "kind": "Numerical",
    "marks": 5,
    "q": "IPv4 length 1820, header20, MTU700. Fragments?",
    "a": "Payload1800; max680; split680,680,440; offsets0,85,170; lengths700,700,460; MF1,1,0."
  },
  {
    "id": "cn-extra-10",
    "unit": 3,
    "kind": "Numerical",
    "marks": 5,
    "q": "A–B2, A–C6, B–C1, B–D5, C–D2. Shortest costs from A?",
    "a": "B2, C3 via B, D5 via B,C. Settle A,B,C,D."
  },
  {
    "id": "cn-extra-11",
    "unit": 4,
    "kind": "Numerical",
    "marks": 5,
    "q": "SYN client250, server900. Client sends 600 bytes. Next ACK?",
    "a": "SYN250; SYNACK900 ACK251; ACK251 ACK901; seq251–850; ACK851."
  },
  {
    "id": "cn-extra-12",
    "unit": 4,
    "kind": "Numerical",
    "marks": 4,
    "q": "Token bucket starts with 500 KB, generates 100 KB/s. Bound over 7s?",
    "a": "500+700=1200 KB, adequate peak rate."
  },
  {
    "id": "cn-extra-13",
    "unit": 4,
    "kind": "Numerical",
    "marks": 4,
    "q": "UDP length field 240; IPv4 20 byte header. Payload and datagram size?",
    "a": "232 B UDP payload; IP total260 B."
  },
  {
    "id": "cn-extra-14",
    "unit": 4,
    "kind": "Numerical",
    "marks": 4,
    "q": "Rate 5 Mbps and RTT 80 ms; rwnd 20,000 bytes. Ideal throughput bound?",
    "a": "BDP=400,000 bits=50,000 B; window cap=20,000/.08=250,000 B/s=2 Mbps, if cwnd≥rwnd."
  },
  {
    "id": "cn-extra-15",
    "unit": 1,
    "kind": "Expected",
    "marks": 5,
    "q": "Compare LAN, MAN and WAN and explain network criteria.",
    "a": "LAN local, MAN regional, WAN large geography; no fixed universal distance. Performance, reliability, security."
  },
  {
    "id": "cn-extra-16",
    "unit": 1,
    "kind": "Expected",
    "marks": 10,
    "q": "Explain VLAN and WLAN architecture with labelled diagrams.",
    "a": "Access/trunk, 802.1Q ID, broadcast domains, inter-VLAN routing; AP, BSS, ESS, DS, ad hoc."
  },
  {
    "id": "cn-extra-17",
    "unit": 2,
    "kind": "Expected",
    "marks": 10,
    "q": "Compare CRC, Hamming and checksum with example.",
    "a": "CRC modulo2 division and remainder; Hamming redundant parity/syndrome correction; checksum ones-complement sum detects some errors."
  },
  {
    "id": "cn-extra-18",
    "unit": 2,
    "kind": "Expected",
    "marks": 15,
    "q": "Explain random access and derive ALOHA maximum efficiency; compare CSMA/CD and CA.",
    "a": "Pure G exp(-2G), derivative zero at G=.5, 1/(2e); slotted G exp(-G), max 1/e at G=1; carrier sense/detect vs avoid and ACK."
  },
  {
    "id": "cn-extra-19",
    "unit": 3,
    "kind": "Expected",
    "marks": 10,
    "q": "Compare IPv4 and IPv6 headers, address types and fragmentation.",
    "a": "32 vs128 bits; 20–60 vs40 B base; checksum vs none; routers fragment IPv4 if permitted, source IPv6; unicast/multicast/anycast vs broadcast."
  },
  {
    "id": "cn-extra-20",
    "unit": 3,
    "kind": "Expected",
    "marks": 15,
    "q": "Explain DHCP and routing loops, with diagrams.",
    "a": "DORA, lease states/T1/T2, ports; stale vectors count to infinity; split horizon, poison reverse, triggered update."
  },
  {
    "id": "cn-extra-21",
    "unit": 4,
    "kind": "Expected",
    "marks": 10,
    "q": "Compare TCP/UDP/SCTP and explain opening mechanisms.",
    "a": "Reliable stream vs best-effort datagrams vs reliable messages; TCP SYN/SYNACK/ACK; SCTP INIT/COOKIE sequence, multistream/multihoming."
  },
  {
    "id": "cn-extra-22",
    "unit": 4,
    "kind": "Expected",
    "marks": 15,
    "q": "Explain TCP congestion control and QoS with both buckets.",
    "a": "Reno slow start, additive avoidance, loss recovery; cwnd vs rwnd; rate/jitter/latency/loss scheduling; token credit and fixed-rate leaky drain."
  },
  {
    "id": "cn-extra-23",
    "unit": 5,
    "kind": "Expected",
    "marks": 10,
    "q": "Explain DNS/DDNS, TELNET, SNMP.",
    "a": "DNS hierarchy, resource records, TTL, UDP/TCP53; DDNS record change; NVT TCP23; SNMP manager-agent MIB/OID GET/SET/TRAP UDP161/162."
  },
  {
    "id": "cn-extra-24",
    "unit": 5,
    "kind": "Expected",
    "marks": 15,
    "q": "Explain firewalls, encryption and Bluetooth architecture.",
    "a": "Packet/stateful/proxy policy; symmetric shared key vs asymmetric keypair, hash/signature; classic piconet/scatternet, radio/baseband/L2CAP/SDP."
  }
];
  root.COURSE_PRACTICE = root.COURSE_PRACTICE || {};
  root.COURSE_PRACTICE.CN = items;
  if (typeof module !== "undefined" && module.exports) module.exports = items;
})(typeof globalThis !== "undefined" ? globalThis : this);
