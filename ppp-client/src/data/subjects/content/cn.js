export const CN_CONTENT = {

  // ============================================================
  // 1. OSI & TCP/IP MODEL
  // ============================================================
  osi_tcpip: {
    title: 'OSI Model & TCP/IP Model',
    why: 'The OSI and TCP/IP models are the framework for every networking concept. "What happens when you type google.com?" traces through every layer. This is the most-asked CN question in interviews. Know each layer, its function, protocols, and the name of its data unit.',
    concepts: [
      {
        name: 'Why Do We Need a Layered Model?',
        body: `Imagine you want to send a letter to someone in another country.
You write the letter → put it in an envelope → label the envelope → give it to the post office → it goes through multiple sorting centers → arrives at destination.

Each step has a defined job. The person writing the letter doesn't care how the postal trucks work.
The truck driver doesn't care what's written inside the envelope.

Computer networks work the same way.

Without a layered model:
  A network engineer changing the physical cable type would have to update every application.
  A programmer writing an app would need to know every detail of every possible network hardware.
  Two companies making networking equipment could not interoperate.

With a layered model (like OSI):
  Each layer has one clear job and talks only to the layers immediately above and below it.
  You can swap out one layer's technology without affecting others.
  Hardware companies, OS developers, and app developers all work independently to standards.

This separation of concerns is why the same HTTP request works whether you're on Wi-Fi, Ethernet, or 5G.`,
        ascii: `Layered model analogy — sending a package:

  You (sender)          Post Office Chain             Friend (receiver)
  ┌──────────┐         ┌──────────────────────┐      ┌──────────┐
  │ Write    │         │ Sort at local office │      │ Open     │
  │ message  │──────── │ Transport by truck   │──────│ message  │
  │          │         │ Customs clearance    │      │          │
  │          │         │ Deliver to door      │      │          │
  └──────────┘         └──────────────────────┘      └──────────┘

Each step handles one specific concern.
The writer doesn't know if the truck is red or blue.
The truck driver doesn't read the letter.
This is EXACTLY how OSI layers work.`,
      },
      {
        name: 'OSI Model — All 7 Layers in Detail',
        body: `OSI stands for Open Systems Interconnection.
Created by ISO (International Organization for Standardization) in 1984.
It is a REFERENCE model — used for understanding, designing, and troubleshooting networks.
Not implemented directly as software, but every real protocol maps to it.

Think of it as a recipe for how data travels from one computer to another.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
LAYER 7 — APPLICATION LAYER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The layer that user-facing applications directly interact with.
This is NOT the application itself (Chrome is not Layer 7).
It is the INTERFACE that provides network services to applications.

What it does:
  Provides the protocols that applications use to communicate over the network.
  Handles: file transfer, email, web browsing, domain name lookup, remote login.

Real-world analogy: The language you speak when talking on the phone.

Protocols: HTTP, HTTPS, FTP, SMTP, POP3, IMAP, DNS, DHCP, SSH, Telnet, SNMP.
PDU (Protocol Data Unit): Message or Data.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
LAYER 6 — PRESENTATION LAYER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The "translator" of the network.
Makes sure data sent by one system can be understood by another.

What it does:
  Translation:  converts data formats (e.g., EBCDIC to ASCII)
  Encryption:   scrambles data before sending (SSL/TLS happens here)
  Compression:  reduces data size before transmission
  Encoding:     converts data to a transmittable format

Real-world analogy: A translator between two people speaking different languages.

Protocols/formats: SSL/TLS, JPEG, MPEG, GIF, ASCII, Unicode, Base64.
PDU: Data.

Note: In practice, many OSes merge Layer 6 functionality into the Application layer.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
LAYER 5 — SESSION LAYER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Manages SESSIONS — the logical conversations between applications.

What it does:
  Establishes a session (opens a connection between two apps)
  Maintains the session while data exchange happens
  Terminates the session gracefully
  Handles checkpointing: if a 1GB file transfer fails at 700MB, resume from 700MB not 0MB
  Handles synchronization: ensures both sides are in sync during data transfer

Real-world analogy: A phone call's start ("Hello") and end ("Goodbye"). The ongoing conversation = session.

Protocols: NetBIOS, RPC (Remote Procedure Call), PPTP, L2TP, SOCKS.
PDU: Data.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
LAYER 4 — TRANSPORT LAYER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The "delivery service" layer. Handles end-to-end communication between PROCESSES.

What it does:
  Segmentation: breaks large data into smaller segments for transmission
  Reassembly: puts segments back together in the correct order at destination
  Port numbers: identifies which application on a device the data is for
  Error control: detects and corrects errors (TCP does this, UDP does not)
  Flow control: ensures sender doesn't overwhelm receiver
  Connection management: TCP creates/destroys connections (handshake/teardown)

Key insight: IP addresses identify COMPUTERS. Port numbers identify APPLICATIONS on that computer.
  Your browser uses port 80/443. Your email client uses port 25/110. Same IP, different ports.

Real-world analogy: A courier company. Picks up data, splits it into packages, assigns tracking numbers, delivers in order, confirms delivery.

Protocols: TCP (Transmission Control Protocol), UDP (User Datagram Protocol).
PDU: Segment (TCP) / Datagram (UDP).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
LAYER 3 — NETWORK LAYER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The "routing" layer. Responsible for logical addressing and finding paths between networks.

What it does:
  Logical addressing: adds IP addresses (source and destination) to data
  Routing: decides the best path through intermediate routers to reach the destination
  Packet forwarding: moves packets hop-by-hop from router to router
  Fragmentation: splits packets if they are too large for a network link

Key device: ROUTER operates at this layer.

Real-world analogy: The GPS navigation system. You don't need to know every road — GPS figures out the path from your location to the destination.

Protocols: IP (IPv4, IPv6), ICMP, ARP, OSPF, BGP, RIP, IGMP.
PDU: Packet.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
LAYER 2 — DATA LINK LAYER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Handles node-to-node communication on the SAME LOCAL NETWORK.

What it does:
  Framing: wraps packets from Layer 3 into frames with a header and trailer
  MAC addressing: uses hardware addresses to identify devices on the local network
  Error detection: adds a CRC (Cyclic Redundancy Check) to detect transmission errors
  Flow control: controls data flow on the local link
  Access control: decides who gets to use the shared medium (CSMA/CD for Ethernet)

Two sub-layers:
  LLC (Logical Link Control): interface to the network layer above
  MAC (Media Access Control): interface to the physical layer below; handles addressing and access

Key device: SWITCH operates at this layer (learns MAC addresses, forwards frames to correct port).

Real-world analogy: The local road network. Handles delivery from intersection to intersection within your city.

Protocols: Ethernet (IEEE 802.3), Wi-Fi (IEEE 802.11), PPP, HDLC, ARP.
PDU: Frame.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
LAYER 1 — PHYSICAL LAYER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The actual physical transmission of raw bits over a medium.

What it does:
  Converts binary data (1s and 0s) to electrical signals, light pulses, or radio waves
  Defines cable types, connectors, pin layouts, voltages, frequencies, bit timing
  Governs transmission rates (bandwidth)

Key devices: Cables (Ethernet, fiber optic, coaxial), Hubs, Repeaters, Modems, NICs.

Real-world analogy: The actual roads, highways, and railways — the physical infrastructure.

No protocols in the traditional sense — standards: Ethernet (physical), USB, Bluetooth, DSL, SONET.
PDU: Bit.`,
        ascii: `Complete OSI Model with protocols and PDUs:

┌────────────────────────────────────────────────────────────────────┐
│  Layer 7 │ Application  │ HTTP, FTP, SMTP, DNS, SSH, DHCP         │◄── User data (Message)
├────────────────────────────────────────────────────────────────────┤
│  Layer 6 │ Presentation │ SSL/TLS, JPEG, ASCII, Unicode, Base64   │◄── Data (encrypted/formatted)
├────────────────────────────────────────────────────────────────────┤
│  Layer 5 │ Session      │ NetBIOS, RPC, SOCKS                     │◄── Data (session managed)
├────────────────────────────────────────────────────────────────────┤
│  Layer 4 │ Transport    │ TCP, UDP — ports, segmentation          │◄── Segment / Datagram
├────────────────────────────────────────────────────────────────────┤
│  Layer 3 │ Network      │ IP, ICMP, ARP, OSPF, BGP               │◄── Packet
├────────────────────────────────────────────────────────────────────┤
│  Layer 2 │ Data Link    │ Ethernet, Wi-Fi, MAC addresses          │◄── Frame
├────────────────────────────────────────────────────────────────────┤
│  Layer 1 │ Physical     │ Cables, signals, bits, hubs             │◄── Bit
└────────────────────────────────────────────────────────────────────┘

Memory trick (top to bottom): "All People Seem To Need Data Processing"
                               Application, Presentation, Session, Transport, Network, Data Link, Physical

Memory trick (bottom to top): "Please Do Not Throw Sausage Pizza Away"
                               Physical, Data Link, Network, Transport, Session, Presentation, Application`,
      },
      {
        name: 'TCP/IP Model — The Real Internet Model',
        body: `While OSI is the reference model for understanding, the TCP/IP model is what the Internet ACTUALLY USES.

Developed by DARPA in the 1970s. Predates OSI. Four layers instead of seven.

Why four layers?
  The original designers found that 4 layers were sufficient to build a working network.
  OSI's 7-layer model came later as a theoretical framework.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
LAYER 4 — APPLICATION LAYER (in TCP/IP)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Combines OSI Layers 5 (Session), 6 (Presentation), and 7 (Application).
Everything the application needs to communicate.
Protocols: HTTP, HTTPS, FTP, SMTP, POP3, IMAP, DNS, DHCP, SSH, Telnet, SNMP.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
LAYER 3 — TRANSPORT LAYER (in TCP/IP)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Same as OSI Layer 4. End-to-end communication using port numbers.
Protocols: TCP (reliable) and UDP (unreliable but fast).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
LAYER 2 — INTERNET LAYER (in TCP/IP)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Same as OSI Layer 3. IP addressing and routing between networks.
Protocols: IPv4, IPv6, ICMP, ARP, IGMP, OSPF, BGP.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
LAYER 1 — NETWORK ACCESS LAYER (in TCP/IP)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Combines OSI Layers 1 (Physical) and 2 (Data Link).
Handles physical transmission and local network addressing (MAC addresses).
Protocols: Ethernet, Wi-Fi (802.11), PPP, DSL.

KEY DIFFERENCE: When engineers say "Layer 3 device" or "Layer 4 firewall" — they ALWAYS mean OSI layers.
OSI is the standard reference language.`,
        ascii: `OSI vs TCP/IP Mapping:

OSI Model (7 layers)          TCP/IP Model (4 layers)
┌───────────────────┐         ┌─────────────────────────────┐
│  7: Application   │         │                             │
│  6: Presentation  │ ──────► │  Application Layer          │  HTTP, FTP, DNS, SMTP
│  5: Session       │         │                             │
├───────────────────┤         ├─────────────────────────────┤
│  4: Transport     │ ──────► │  Transport Layer            │  TCP, UDP
├───────────────────┤         ├─────────────────────────────┤
│  3: Network       │ ──────► │  Internet Layer             │  IP, ICMP, ARP
├───────────────────┤         ├─────────────────────────────┤
│  2: Data Link     │         │                             │
│  1: Physical      │ ──────► │  Network Access Layer       │  Ethernet, Wi-Fi
└───────────────────┘         └─────────────────────────────┘

OSI = Conceptual blueprint (7 floors with descriptions)
TCP/IP = Actual building constructed (4 real floors)`,
      },
      {
        name: 'Encapsulation — How Data Travels Down the Layers',
        body: `Encapsulation is the process of ADDING HEADERS (and sometimes trailers) as data travels DOWN the layers at the sender.
Decapsulation is the process of REMOVING those headers as data travels UP the layers at the receiver.

Think of it like Russian nesting dolls.
  The innermost doll is your actual message.
  Each layer wraps it in a bigger doll with its own label stuck on the outside.

Step-by-step encapsulation (sending "Hello" over HTTP):

Layer 7 (Application): Your browser creates an HTTP request containing "Hello".
  Data = [HTTP request: GET /hello]

Layer 4 (Transport): TCP wraps the HTTP request in a TCP segment.
  Adds: source port (e.g., 52431), destination port (80), sequence number, checksum.
  Data = [TCP header | HTTP request]

Layer 3 (Network): IP wraps the TCP segment in an IP packet.
  Adds: source IP (your IP), destination IP (server's IP).
  Data = [IP header | TCP header | HTTP request]

Layer 2 (Data Link): Ethernet wraps the IP packet in an Ethernet frame.
  Adds: source MAC, destination MAC (router's MAC), plus CRC trailer.
  Data = [ETH header | IP header | TCP header | HTTP request | ETH trailer]

Layer 1 (Physical): Frame converted to electrical signals / radio waves and transmitted as bits.

At the receiver, each layer strips its own header going UP — until the application receives the original "Hello".`,
        ascii: `Encapsulation — each layer adds its wrapper:

Application:  [  HTTP: GET /index.html  ]
                          ↓ Transport wraps it
Transport:    [ TCP Hdr | HTTP data                ]
                          ↓ Network wraps it
Network:      [ IP Hdr  | TCP Hdr | HTTP data           ]
                          ↓ Data Link wraps it
Data Link:    [ ETH Hdr | IP Hdr | TCP Hdr | HTTP data | ETH Trailer ]
                          ↓ Physical sends bits
Physical:     01001010 10110101 00101100 11010101 ...

Receiver unwraps in reverse:
Physical → strips bits
Data Link → reads ETH header, strips it, passes IP packet up
Network   → reads IP header, strips it, passes TCP segment up
Transport → reads TCP header, strips it, passes HTTP data up
Application → reads HTTP request, serves the page`,
      },
      {
        name: '"What Happens When You Type www.google.com?" — Full Step-by-Step',
        body: `This is THE most-asked networking question. Every step maps to a specific layer and protocol.

━━━ STEP 1: You Press Enter ━━━
Your browser has the URL: https://www.google.com
Browser needs the IP address of www.google.com before it can connect.

━━━ STEP 2: DNS Resolution (Layer 7 — Application) ━━━
Browser checks 4 caches in order:
  1. Browser's own DNS cache (from recent visits)
  2. OS DNS cache (stored in OS memory)
  3. /etc/hosts file (a local text file of manual mappings)
  4. If all miss → asks the configured DNS server (usually your router or ISP)

If DNS cache miss, the recursive resolver runs:
  a. Asks a Root DNS Server → "Who handles .com?"
  b. Root replies → "Go ask the .com TLD server"
  c. Asks .com TLD Server → "Who handles google.com?"
  d. .com TLD replies → "Go ask Google's authoritative DNS"
  e. Asks Google's DNS → "What is www.google.com?"
  f. Gets back: 142.250.80.46 (example IP)

DNS uses UDP on port 53 (fast, no handshake). Falls back to TCP for large responses.

━━━ STEP 3: TCP Three-Way Handshake (Layer 4 — Transport) ━━━
Browser now knows IP: 142.250.80.46. Port: 443 (HTTPS).
Must establish a TCP connection before sending data:
  Client → SYN packet → Server ("I want to connect, my seq starts at X")
  Server → SYN-ACK packet → Client ("OK, my seq starts at Y, got your X")
  Client → ACK packet → Server ("Got your Y, connection established!")
Time: ~1 round-trip time (RTT). On fiber: ~10ms.

━━━ STEP 4: TLS Handshake (Layer 6/5 — Presentation/Session) ━━━
Since it's HTTPS (HTTP + TLS), an encrypted tunnel must be negotiated.
  1. Client Hello: "I support TLS 1.3, here are my supported cipher suites"
  2. Server Hello: "Let's use TLS 1.3 with AES-256-GCM"
  3. Server sends its SSL certificate (proves it is really google.com)
  4. Client verifies certificate against a trusted Certificate Authority
  5. Both sides derive the same encryption keys (Diffie-Hellman key exchange)
  6. From this point, all data is encrypted

━━━ STEP 5: HTTP GET Request (Layer 7 — Application) ━━━
Browser sends an encrypted HTTP GET request:
  GET / HTTP/2
  Host: www.google.com
  Accept: text/html
  Cookie: ... (if any)
  User-Agent: Mozilla/5.0 ...

━━━ STEP 6: Data Packaged Down the Stack (Layers 4 → 3 → 2 → 1) ━━━
Transport (Layer 4): HTTP data → TCP segment (src port 54321, dst port 443)
Network (Layer 3): TCP segment → IP packet (src IP: your IP, dst IP: 142.250.80.46)
Data Link (Layer 2): IP packet → Ethernet frame (src MAC: your NIC, dst MAC: your router's MAC)
Physical (Layer 1): Frame → electrical signals on the wire (or radio waves on Wi-Fi)

━━━ STEP 7: Routing Across the Internet (Layer 3 — Network) ━━━
Your router receives the frame, reads the IP packet.
Router strips the Ethernet frame (MAC addresses only valid one hop at a time).
Router looks up 142.250.80.46 in its routing table → forwards to next router.
Each router along the path:
  Reads IP header, makes forwarding decision, updates MAC addresses, sends to next hop.
IP address stays the SAME throughout. MAC address changes at EVERY hop.
Typically 10–20 routers between you and Google.

━━━ STEP 8: Google Receives, Decapsulates, Processes ━━━
Physical → Data Link → Network → Transport → Application.
Each layer strips its header.
Google's web server reads the HTTP GET request.
Processes it → generates the HTML response.

━━━ STEP 9: Response Travels Back ━━━
Same process in reverse. HTML data packaged down the stack at Google's end.
Travels back through routers to your computer.
Each layer at your side strips headers going up.
Browser receives HTML → parses it → fetches CSS, JS, images → renders the page.

Total time: typically 50–300ms for the full round trip.`,
      },
      {
        name: 'Network Devices and Their OSI Layers',
        body: `Every network device operates at a specific OSI layer. Knowing which layer tells you what it can and cannot do.

Hub (Layer 1 — Physical):
  Receives a signal on one port, broadcasts to ALL other ports.
  Does NOT read addresses. Cannot filter traffic.
  Every device on the hub receives every transmission. Inefficient and insecure.
  Essentially obsolete today — replaced by switches.

Repeater (Layer 1 — Physical):
  Amplifies and regenerates signals to extend cable length.
  No intelligence — just boosts the signal.

Bridge (Layer 2 — Data Link):
  Connects two network segments. Reads MAC addresses.
  Forwards frame to correct segment, blocks unnecessary traffic.
  Predecessor to switches.

Switch (Layer 2 — Data Link):
  Multi-port bridge. Reads MAC addresses.
  Builds a MAC address table: learns which device is on which port.
  Forwards frames ONLY to the correct port — not to everyone.
  Greatly reduces unnecessary traffic vs hubs.
  Layer 3 switch: also does IP routing.

Router (Layer 3 — Network):
  Reads IP addresses. Makes routing decisions between DIFFERENT networks.
  Connects your home network to the internet.
  Maintains a routing table of known networks.
  Strips and replaces Ethernet headers at each hop.

Gateway (Layer 7 — Application):
  Protocol translator. Converts between completely different network architectures.
  Example: email gateway converting SMTP to X.400.
  Also used loosely to mean "default router" (your home router IS your default gateway).`,
        ascii: `Device capabilities by OSI layer:

            L1    L2    L3    L4    L5-7
Hub:        ✓
Repeater:   ✓
Bridge:     ✓     ✓
Switch:     ✓     ✓
Router:     ✓     ✓     ✓
Gateway:    ✓     ✓     ✓     ✓     ✓

Higher layer = more intelligence = more processing = more cost
Hub: fast and cheap but dumb
Router: slower and expensive but smart`,
      },
    ],
    formulas: [
      { label: 'OSI layers mnemonic (top to bottom)', formula: '"All People Seem To Need Data Processing" (App, Pres, Session, Transport, Network, DataLink, Physical)' },
      { label: 'PDUs by layer', formula: 'L7-L5=Data/Message, L4=Segment(TCP)/Datagram(UDP), L3=Packet, L2=Frame, L1=Bit' },
      { label: 'TCP/IP layers', formula: 'Application (L5-7), Transport (L4), Internet (L3), Network Access (L1-2)' },
    ],
    freqTypes: [
      {
        type: 'What layer does a router, switch, and hub each operate at?',
        approach: 'Match device intelligence level to OSI layer.',
        example: {
          q: 'A packet from 192.168.1.5 to 10.0.0.1 passes through a router. What does the router examine?',
          steps: [
            'Router operates at Layer 3 (Network)',
            'It reads the IP header — specifically the destination IP address (10.0.0.1)',
            'It looks up 10.0.0.1 in its routing table to find the next hop',
            'It strips the old Layer 2 Ethernet frame (with old MACs) and creates a new frame with the next hop MAC',
            'The IP packet (with original source and destination IP) remains unchanged',
          ],
          answer: 'Router reads Layer 3 IP addresses. It routes the packet and re-frames it for the next hop.',
        },
      },
      {
        type: 'Why does MAC address change at every router hop but IP stays the same?',
        approach: 'Explain scope of MAC vs IP addresses.',
        example: {
          q: 'Packet travels from your laptop to google.com through 3 routers. What happens to the IP and MAC?',
          steps: [
            'IP address (Layer 3): identifies source and destination across the ENTIRE journey. Never changes (your IP → Google IP).',
            'MAC address (Layer 2): identifies nodes on a LOCAL network segment only. Valid only one hop.',
            'At each router: router strips the frame (removes MAC header), reads IP, looks up next hop, creates NEW frame with new MACs.',
            'Laptop→Router1: src=LaptopMAC, dst=Router1MAC',
            'Router1→Router2: src=Router1MAC, dst=Router2MAC',
            'Router2→GoogleServer: src=Router2MAC, dst=GoogleMAC',
          ],
          answer: 'IP stays constant (end-to-end). MAC changes at every hop (local link only).',
        },
      },
    ],
  },


  // ============================================================
  // 2. TCP vs UDP
  // ============================================================
  tcp_udp: {
    title: 'TCP vs UDP',
    why: 'TCP and UDP are the two pillars of the Transport Layer. Every interview asks this. You must know the three-way handshake, reliability mechanisms, flow control, congestion control, and exactly when to choose each protocol.',
    concepts: [
      {
        name: 'The Transport Layer — What Problem Does it Solve?',
        body: `The Network Layer (IP) gets packets from computer A to computer B.
But a computer runs MANY applications simultaneously — a browser, an email client, a game, a music app.
All these apps receive and send data through the same network card.

How does the computer know which data belongs to which application?

Answer: PORT NUMBERS.
A port number is a 16-bit number (0–65535) that identifies a specific process/application.

When a TCP or UDP packet arrives at your computer:
  The OS reads the DESTINATION PORT NUMBER.
  It delivers the data to whichever application is listening on that port.

Well-known ports (0–1023) — reserved for common services:
  Port 80:   HTTP (web browsing, unencrypted)
  Port 443:  HTTPS (web browsing, encrypted)
  Port 22:   SSH (secure remote login)
  Port 21:   FTP (file transfer)
  Port 25:   SMTP (sending email)
  Port 110:  POP3 (receiving email)
  Port 53:   DNS (domain name lookup)
  Port 67/68:DHCP (automatic IP assignment)

Registered ports (1024–49151): for non-system services.
Dynamic/private ports (49152–65535): assigned temporarily by OS for outgoing connections.

A connection is uniquely identified by 5 values:
  (source IP, source port, destination IP, destination port, protocol)
  This is called a 5-tuple or socket pair.`,
        ascii: `Multiple apps sharing one network card:

  Your Computer (IP: 192.168.1.5)
  ┌──────────────────────────────────────────┐
  │  Chrome Browser (port 54231) ──────────────────────► google.com:443
  │  Email Client  (port 54232) ──────────────────────► mail.com:25
  │  Game Client   (port 54233) ──────────────────────► game.com:3074
  │  Music Stream  (port 54234) ──────────────────────► spotify.com:443
  └──────────────────────────────────────────┘
           │
     One NIC, one IP address
     Differentiated by PORT NUMBERS

Incoming packet arrives at port 54231 → goes to Chrome
Incoming packet arrives at port 54233 → goes to Game`,
      },
      {
        name: 'TCP — Transmission Control Protocol (Deep Dive)',
        body: `TCP is the reliable workhorse of the Internet. When data MUST arrive correctly and in order, use TCP.

Core properties of TCP:
  CONNECTION-ORIENTED: must establish a logical connection (handshake) before sending any data.
  RELIABLE: every byte is tracked. Lost data is automatically retransmitted.
  ORDERED: data arrives in the same order it was sent (even if packets arrive out-of-order).
  BYTE-STREAM: no message boundaries — treats all data as a continuous stream of bytes.
  FULL-DUPLEX: data flows in BOTH directions simultaneously over one connection.
  FLOW CONTROLLED: receiver tells sender how fast to send (don't overwhelm me).
  CONGESTION CONTROLLED: sender slows down when the network is congested.

TCP Header fields (key ones):
  Source Port (16 bits):          which application is sending
  Destination Port (16 bits):     which application should receive
  Sequence Number (32 bits):      byte offset of the first data byte in this segment
  Acknowledgment Number (32 bits):next byte the receiver expects (confirms everything before this)
  Header Length (4 bits):         how long the TCP header is (needed because options vary)
  Flags (9 bits):                 URG, ACK, PSH, RST, SYN, FIN — control bits
  Window Size (16 bits):          how many bytes receiver can accept right now (flow control)
  Checksum (16 bits):             error detection over header + data
  Urgent Pointer (16 bits):       offset to urgent data (when URG flag set)
  Options (variable):             e.g., MSS (max segment size), window scaling, timestamps

TCP flags explained:
  SYN: synchronize. Used to initiate a connection.
  ACK: acknowledgment. Confirms receipt of data.
  FIN: finish. Used to gracefully close a connection direction.
  RST: reset. Abruptly terminates a connection (error condition).
  PSH: push. Tell receiver to pass data to application immediately (don't buffer).
  URG: urgent. Data in this segment is urgent (e.g., Ctrl+C in Telnet).`,
        ascii: `TCP Segment Structure:
┌────────────────┬────────────────┐
│  Source Port   │  Dest Port     │  16 bits each
├────────────────────────────────┤
│        Sequence Number          │  32 bits
├────────────────────────────────┤
│      Acknowledgment Number      │  32 bits
├──────┬─────────┬────────────────┤
│Header│Reserved │    Flags       │  SYN, ACK, FIN, RST, PSH, URG
├──────┴─────────┴────────────────┤
│         Window Size             │  16 bits (flow control)
├────────────────┬────────────────┤
│    Checksum    │  Urgent Ptr    │
├────────────────────────────────┤
│           Options (variable)    │
├────────────────────────────────┤
│              Data               │
└────────────────────────────────┘
Minimum header: 20 bytes. With options: up to 60 bytes.`,
      },
      {
        name: 'TCP Three-Way Handshake — Connection Establishment',
        body: `Before ANY data is sent over TCP, both sides must agree to connect. This is the three-way handshake.

Purpose:
  Verify both sides can send AND receive.
  Synchronize sequence numbers — so each side knows what byte to expect next.
  Exchange parameters (window size, MSS — maximum segment size).

Why random Initial Sequence Numbers (ISN)?
  Security: prevents old connections with the same port pair from interfering.
  Historical: prevents sequence number prediction attacks from blind TCP spoofing.

━━━ STEP 1: SYN (Client → Server) ━━━
Client sends a segment with:
  SYN flag = 1 (this is a connection request)
  Sequence Number = ISN_client (a random number, e.g., 1000)
  ACK flag = 0 (nothing to acknowledge yet)

Message meaning: "I want to connect. My data will start from byte number 1000."

━━━ STEP 2: SYN-ACK (Server → Client) ━━━
Server receives the SYN. It is now in the SYN-RECEIVED state.
Server sends back:
  SYN flag = 1 (server also requesting a connection in the other direction)
  ACK flag = 1 (acknowledging the client's SYN)
  Sequence Number = ISN_server (another random number, e.g., 5000)
  Acknowledgment Number = ISN_client + 1 = 1001

Message meaning: "I got your connection request and acknowledge byte 1001 is next. My data starts at 5000."

━━━ STEP 3: ACK (Client → Server) ━━━
Client receives the SYN-ACK.
Client sends:
  ACK flag = 1
  Acknowledgment Number = ISN_server + 1 = 5001
  SYN flag = 0

Message meaning: "Got it! I acknowledge byte 5001 from your side. Connection open!"

After step 3: BOTH sides are in ESTABLISHED state. Data can flow.

Why three steps and not two?
  Two steps would only confirm the connection in ONE direction.
  The server needs to know the client received the SYN-ACK. Three steps confirm BOTH directions work.`,
        ascii: `Three-Way Handshake:

  Client                                         Server
  State: CLOSED                                  State: LISTEN
    │                                                │
    │──────── SYN, Seq=1000 ─────────────────────────►  Client: SYN_SENT
    │                                                │  Server: SYN_RECEIVED
    │◄──── SYN-ACK, Seq=5000, Ack=1001 ──────────────  
    │                                                │
    │──────── ACK, Ack=5001 ──────────────────────────►  Both: ESTABLISHED
    │                                                │
    │══════════ DATA EXCHANGE BEGINS ════════════════│
    │──────── GET /index.html (Seq=1001) ─────────────►
    │◄──────── HTTP 200 OK (Seq=5001, Ack=1001+len) ──
    │                                                │

Cost: 1 round trip time (RTT) before any data flows.
On a 50ms RTT connection: must wait 50ms just for the handshake.`,
      },
      {
        name: 'TCP Four-Way Teardown — Connection Termination',
        body: `TCP is full-duplex. Both sides send independently. So EACH DIRECTION must be closed independently.
This requires 4 messages (hence "four-way").

━━━ STEP 1: Client FIN ━━━
Client has finished sending. Sends FIN flag.
Client enters FIN_WAIT_1 state.
"I'm done sending data. You won't get any more from me."

━━━ STEP 2: Server ACK ━━━
Server acknowledges the client's FIN.
Server enters CLOSE_WAIT state.
Client enters FIN_WAIT_2 state.
"Got it. But I may still have data to send you."
[Server may still send remaining data here]

━━━ STEP 3: Server FIN ━━━
When server is also done sending:
Server sends FIN. Enters LAST_ACK state.
"I'm also done sending now."

━━━ STEP 4: Client ACK ━━━
Client acknowledges server's FIN.
Client enters TIME_WAIT state for 2 × MSL (Maximum Segment Lifetime).
Server enters CLOSED state upon receiving this ACK.
"Got it. Goodbye."

TIME_WAIT (2 × MSL) — Why does it exist?
  MSL is typically 60–120 seconds. So TIME_WAIT = 2–4 minutes.
  Two reasons:
  1. If the final ACK is lost, the server will retransmit its FIN.
     The client must still be alive to respond to that retransmitted FIN.
  2. Prevents old delayed packets from a closed connection from being misinterpreted as belonging to a new connection on the same port pair.`,
        ascii: `Four-Way Teardown:

  Client                              Server
    │                                   │
    │──── FIN ────────────────────────► │  Client: FIN_WAIT_1
    │                                   │  Server: CLOSE_WAIT
    │◄─── ACK ────────────────────────  │  Client: FIN_WAIT_2
    │                                   │
    │   (Server sends remaining data)   │
    │                                   │
    │◄─── FIN ────────────────────────  │  Server: LAST_ACK
    │                                   │  Client: TIME_WAIT
    │──── ACK ────────────────────────► │  Server: CLOSED
    │                                   │
    │ [Wait 2×MSL then CLOSED]          │

Half-close: After Step 2, client can no longer send but server can still send.
This is called a half-closed connection — valid in TCP.`,
      },
      {
        name: 'TCP Reliability — Sequence Numbers and Acknowledgments',
        body: `TCP ensures every byte arrives, in order, exactly once. Here's the complete mechanism:

SEQUENCE NUMBERS:
  Every byte in the TCP stream has a unique sequence number.
  TCP header contains the sequence number of the FIRST byte in this segment.
  Example: if ISN=1000 and segment contains 500 bytes → seq=1001 to 1500.
  Next segment starts at seq=1501.

CUMULATIVE ACKNOWLEDGMENTS:
  ACK number means: "I have received everything up to byte N-1. Send me byte N next."
  ACK=1501 means "I got bytes 1–1500. Send me 1501."
  ONE ACK covers everything received so far — cumulative.

RETRANSMISSION:
  Sender starts a RETRANSMISSION TIMER when it sends a segment.
  If ACK not received before timeout → retransmit.
  Timer uses exponential backoff: doubles on each timeout (1s, 2s, 4s, 8s...).
  
  FAST RETRANSMIT: if receiver gets 3 duplicate ACKs in a row, it probably means a segment was lost.
  Sender retransmits IMMEDIATELY without waiting for the timer to expire.
  3 duplicate ACKs = strong signal of loss, faster than waiting for timeout.

OUT-OF-ORDER DELIVERY:
  If segments arrive out of order (e.g., 3, 1, 2), TCP holds them.
  Receiver sends duplicate ACKs for the last good byte received.
  Once the missing segment arrives, it is inserted in the correct position.
  Application always receives data in order.

CHECKSUM:
  Each segment has a 16-bit checksum.
  If the checksum fails at the receiver → segment silently discarded (sender will retransmit).`,
        ascii: `Reliable delivery mechanism:

Sender sends:  [Seg1: 1-500] [Seg2: 501-1000] [Seg3: 1001-1500] [Seg4: 1501-2000]
                                                     ↑ LOST IN NETWORK

Receiver gets: [Seg1] [Seg2] --- gap --- [Seg4]
Receiver sends: ACK=1001 (got 1-1000), ACK=1001 (dup), ACK=1001 (dup) ← 3 dups!

After 3 duplicate ACKs → Fast Retransmit:
Sender immediately resends: [Seg3: 1001-1500]

Receiver now has 1-2000 in order → sends ACK=2001

Ordering in receiver buffer:
  Got Seg1(1-500):    Buffer: [1-500]
  Got Seg2(501-1000): Buffer: [1-1000]
  Got Seg4(1501-2000):Buffer: [1-1000] [gap] [1501-2000]  ← held, out of order
  Got Seg3(1001-1500):Buffer: [1-2000]  ← complete! Send ACK=2001`,
      },
      {
        name: 'Flow Control — Sliding Window',
        body: `Problem: A fast sender can overwhelm a slow receiver.
If the receiver's buffer fills up, new incoming data is DROPPED — causing retransmissions, wasted bandwidth.

Solution: Receiver tells sender how much space is available in its buffer → WINDOW SIZE.

The RECEIVE WINDOW (rwnd) is advertised in every ACK:
  "I have 8192 bytes of free buffer space. Don't send me more than 8192 unacknowledged bytes."

The sender maintains a SEND WINDOW:
  Maximum bytes in flight (sent but not ACKed) = min(congestion window, receive window)
  As ACKs arrive, the window "slides" forward — more data can be sent.

Window size = 0:
  Receiver is full. Sender MUST STOP sending.
  Sender sends zero-window probes periodically to check if space opened up.
  When receiver frees space, it sends a Window Update.

Why "sliding window"?
  Imagine a window frame moving along a number line of bytes.
  As the left edge (ACKed bytes) moves right, the right edge (sendable bytes) also moves right.
  The window SLIDES forward as data is acknowledged.`,
        ascii: `Sliding Window visualization:

Byte stream:  1   2   3   4   5   6   7   8   9   10  11  12
              ├───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┤

State after sending bytes 1-6:
  Sent+ACKed: [1  2  3]  ← window has passed these
  Sent, not ACKed:       [4  5  6]  ← in-flight
  Can send:                         [7  8  9]  ← window allows these
  Must wait:                                    [10 11 12] ← beyond window

ACK for bytes 1-4 arrives (ACK=5):
  Window slides right by 3:
  Sent+ACKed: [1  2  3  4]
  In-flight:             [5  6]
  Can now send:               [7  8  9  10]  ← window grew!`,
      },
      {
        name: 'Congestion Control — TCP Slowing Down for the Network',
        body: `Flow control protects the RECEIVER from being overwhelmed.
Congestion control protects the NETWORK from being overwhelmed.

If everyone sends at maximum speed simultaneously → routers overflow → massive packet loss → everyone retransmits → even more congestion → "congestion collapse."

TCP uses a CONGESTION WINDOW (cwnd) to limit how much data it sends:
  Actual send rate = min(cwnd, rwnd)

TCP goes through phases:

━━━ PHASE 1: SLOW START ━━━
  Start with cwnd = 1 MSS (Maximum Segment Size, typically 1460 bytes).
  For every ACK received → cwnd += 1 MSS (doubles every RTT).
  cwnd grows EXPONENTIALLY: 1 → 2 → 4 → 8 → 16...
  
  Slow start threshold (ssthresh): when cwnd reaches this, switch to congestion avoidance.

━━━ PHASE 2: CONGESTION AVOIDANCE ━━━
  cwnd grows LINEARLY: +1 MSS per RTT (slow, careful growth).
  cwnd += 1/cwnd for each ACK (approximates +1 MSS per RTT).

━━━ PACKET LOSS DETECTED ━━━
  Timeout (severe): ssthresh = cwnd/2, cwnd = 1 MSS, restart slow start.
  3 duplicate ACKs (mild, fast recovery): ssthresh = cwnd/2, cwnd = ssthresh, resume congestion avoidance.`,
        ascii: `TCP Congestion Window over time:

cwnd
│                      /─ loss (timeout)
│                     /
│                    /  Congestion Avoidance
│                   /   (linear growth)
│        ___/______/
│       /  ssthresh
│      / 
│     / 
│    / Slow Start
│   / (exponential)
│  /
│ /
└──────────────────────────────────► time

After timeout:         cwnd drops to 1, ssthresh = old_cwnd/2, restart
After 3 dup ACKs:      cwnd = ssthresh = old_cwnd/2, resume linear (Fast Recovery)`,
      },
      {
        name: 'UDP — User Datagram Protocol (Complete)',
        body: `UDP is the "send and forget" protocol. Fast, simple, no guarantees.

Core properties:
  CONNECTIONLESS: no handshake. Just address the packet and send it. Immediately.
  UNRELIABLE: no acknowledgments. No retransmission. If it's lost, it's gone.
  UNORDERED: packets may arrive in any order. No resequencing.
  NO FLOW CONTROL: UDP will send as fast as you tell it to.
  NO CONGESTION CONTROL: UDP does not back off when network is congested. (This is why UDP can be "unfair" to TCP.)
  MESSAGE-ORIENTED: preserves message boundaries. Each send() call creates exactly one datagram.

UDP Header (8 bytes fixed — tiny compared to TCP's 20+ bytes):
  Source Port:      2 bytes (optional for one-way communication)
  Destination Port: 2 bytes
  Length:           2 bytes (header + data in bytes)
  Checksum:         2 bytes (error detection, optional in IPv4, mandatory in IPv6)

Why would anyone use a "worse" protocol?
  UDP is not worse — it's DIFFERENT. It trades reliability for SPEED and SIMPLICITY.

  DNS: a single question, expects a single answer. If no reply in 500ms, just ask again. No need for TCP overhead.
  Video call: 1 dropped frame out of 30 per second is invisible. Waiting for retransmission would cause freeze+stutter (worse than the loss).
  Online gaming: your position from 50ms ago is useless. Send current position and move on.
  Streaming (Netflix actually uses QUIC now which is UDP-based): controlled streaming where some loss is acceptable.
  DHCP: device has no IP yet — can't establish a TCP connection! Broadcasts over UDP.
  SNMP: simple network monitoring, fire-and-forget queries.`,
        ascii: `UDP Datagram Structure:
┌──────────────────┬──────────────────┐
│  Source Port     │  Destination Port │  2 bytes each
├──────────────────┼──────────────────┤
│     Length       │     Checksum     │  2 bytes each
├─────────────────────────────────────┤
│              Data                   │  variable
└─────────────────────────────────────┘
Total header: 8 bytes (vs TCP's minimum 20 bytes)

UDP delivery model:
Sender → [Datagram 1] → [Datagram 2] → [Datagram 3]
Receiver receives: [Datagram 1] [Datagram 3]  ← Datagram 2 was lost
Nobody is notified. No retry. That's by design.`,
      },
      {
        name: 'TCP vs UDP — Complete Comparison',
        body: `Feature                    │ TCP                                │ UDP
───────────────────────────│────────────────────────────────────│────────────────────────────────────
Type                       │ Connection-oriented                 │ Connectionless
Reliability                │ Guaranteed delivery (ACKs+retrans) │ Best-effort (no guarantee)
Ordering                   │ Maintains order (seq numbers)       │ No ordering
Error checking             │ Checksum + retransmission           │ Checksum only (no retransmission)
Flow control               │ Yes (sliding window / rwnd)         │ No
Congestion control         │ Yes (slow start, AIMD)              │ No
Speed                      │ Slower (overhead of reliability)    │ Faster (minimal overhead)
Header size                │ 20–60 bytes                         │ 8 bytes (fixed)
Connection setup           │ 3-way handshake (~1 RTT)            │ None (0 RTT)
Connection teardown        │ 4-way, includes TIME_WAIT           │ None
Broadcasting               │ No (unicast only)                   │ Yes (broadcast, multicast)
State                      │ Stateful (tracks seq, window)       │ Stateless
Message boundaries         │ No (byte stream)                    │ Yes (message-oriented)
Use cases                  │ HTTP, FTP, SSH, Email, Databases    │ DNS, VoIP, Streaming, Gaming, DHCP`,
      },
    ],
    formulas: [
      { label: 'Port number range', formula: '0–65535 (16 bits). Well-known: 0-1023. Registered: 1024–49151. Dynamic: 49152–65535.' },
      { label: 'TCP header size', formula: 'Minimum 20 bytes, maximum 60 bytes (with options)' },
      { label: 'UDP header size', formula: '8 bytes (fixed)' },
      { label: 'TCP send window', formula: 'min(cwnd, rwnd)' },
      { label: 'Slow start growth', formula: 'cwnd doubles every RTT until ssthresh' },
      { label: 'Congestion avoidance growth', formula: 'cwnd += 1 MSS per RTT (linear)' },
    ],
    freqTypes: [
      {
        type: 'Why is DNS over UDP but HTTP over TCP?',
        approach: 'Match protocol requirements to application needs.',
        example: {
          q: 'Explain why DNS uses UDP port 53 and not TCP.',
          steps: [
            'DNS query: tiny (usually < 512 bytes). Response: tiny too.',
            'DNS is stateless — one request, one response. No ongoing conversation needed.',
            'If the response is lost, the application just retries. Simpler than TCP.',
            'TCP setup would add at least one full RTT before the DNS query even starts.',
            'With UDP: query sent immediately. Total time = 1 RTT vs 2+ RTT with TCP.',
            'DNS falls back to TCP when response > 512 bytes (zone transfers, DNSSEC responses).',
          ],
          answer: 'UDP is used for speed. DNS is fire-and-forget. If lost, retry. The overhead of TCP connection setup is not worth it for a tiny query.',
        },
      },
      {
        type: 'Explain what happens if a TCP packet is lost.',
        approach: 'Trace the retransmission mechanism.',
        example: {
          q: 'Client sends segments 1-5. Segment 3 is lost. What happens?',
          steps: [
            'Receiver gets Seg 1 and 2 → sends ACK=3 (expecting byte 3)',
            'Receiver gets Seg 4 and 5 → sends duplicate ACK=3 (still missing 3)',
            'After 3 duplicate ACK=3 → sender fast-retransmits Seg 3 immediately',
            'Receiver gets Seg 3 → now has 1-5 in order → sends ACK=6',
            'No application-level disruption — data delivered in order to app',
          ],
          answer: '3 duplicate ACKs trigger fast retransmit. Seg 3 resent. Application gets all data in order.',
        },
      },
    ],
  },


  // ============================================================
  // 3. IP ADDRESSING
  // ============================================================
  ip_addressing: {
    title: 'IP Addressing',
    why: 'IP addresses are the postal addresses of the internet. Every device needs one to communicate. IPv4 classes, binary conversion, public vs private, and CIDR notation are asked in every networking interview and exam.',
    concepts: [
      {
        name: 'What is an IP Address? (For Complete Beginners)',
        body: `Think of your house. It has a specific address — a street number, city, pin code.
Anyone who wants to send you a letter writes that address on the envelope.
The postal system uses that address to route the letter to your door.

IP (Internet Protocol) addresses work exactly the same way for computers.

Every device connected to a network is given an IP address.
When computer A wants to send data to computer B — it puts B's IP address on the packet.
Routers read that IP address and forward the packet hop-by-hop until it reaches B.

IPv4 address format:
  32 bits long. Written as 4 groups of decimal numbers, separated by dots.
  Each group = 1 byte = 8 bits = a number from 0 to 255.
  Format: X.X.X.X where each X is 0–255.

Examples:
  192.168.1.1    (your home router, typically)
  8.8.8.8        (Google's public DNS server)
  172.217.160.78 (one of Google's web servers)
  127.0.0.1      (loopback — always refers to "this computer itself")

An IP address has TWO parts:
  Network portion: identifies WHICH NETWORK the device is on (like the city name)
  Host portion:    identifies WHICH DEVICE on that network (like the house number)

The SUBNET MASK tells us the boundary between network and host portions.`,
        ascii: `IP address binary breakdown:

  192   .  168   .   1   .  100
11000000.10101000.00000001.01100100
←────────── 32 bits total ──────────→

Subnet mask: 255.255.255.0
11111111.11111111.11111111.00000000
←──── 24 network bits ────→←8 host→

Network: 192.168.1.0   (host part = all zeros)
Broadcast: 192.168.1.255 (host part = all ones)
First usable host: 192.168.1.1
Last usable host:  192.168.1.254
Total usable hosts: 254`,
      },
      {
        name: 'Binary and Decimal — IP Address Math',
        body: `IP addresses are stored as binary inside computers. You need to convert between decimal and binary.

DECIMAL TO BINARY (for one octet, 0–255):
  Divide by 2 repeatedly, reading remainders bottom-up.
  Or: use position values 128, 64, 32, 16, 8, 4, 2, 1

Example: 192 to binary
  192 = 128+64 = 1×128 + 1×64 + 0×32 + 0×16 + 0×8 + 0×4 + 0×2 + 0×1
      = 11000000

Example: 168 to binary
  168 = 128+32+8 = 10101000

Example: 10 to binary
  10 = 8+2 = 00001010

BINARY TO DECIMAL:
  Each bit position has a value (128, 64, 32, 16, 8, 4, 2, 1).
  Add the values where bit = 1.

Example: 10110100 = 128+32+16+4 = 180

Position values to memorize:
  Bit 7: 128
  Bit 6: 64
  Bit 5: 32
  Bit 4: 16
  Bit 3: 8
  Bit 2: 4
  Bit 1: 2
  Bit 0: 1`,
        ascii: `Decimal ↔ Binary conversion table for common values:

  0   = 00000000      128 = 10000000
  1   = 00000001      192 = 11000000
  2   = 00000010      224 = 11100000
  10  = 00001010      240 = 11110000
  128 = 10000000      248 = 11111000
  255 = 11111111      252 = 11111100
  
Convert 172 to binary:
  128: 172 ≥ 128? YES → 1, remainder 44
   64: 44  ≥  64? NO  → 0
   32: 44  ≥  32? YES → 1, remainder 12
   16: 12  ≥  16? NO  → 0
    8: 12  ≥   8? YES → 1, remainder 4
    4: 4   ≥   4? YES → 1, remainder 0
    2: 0   ≥   2? NO  → 0
    1: 0   ≥   1? NO  → 0
Result: 10101100 ✓`,
      },
      {
        name: 'IPv4 Address Classes — Classful Addressing',
        body: `Originally, IP addresses were divided into classes based on the first few bits.
This was the "classful" addressing scheme (now largely replaced by CIDR, but still asked in exams).

━━━ CLASS A ━━━
  First bit: always 0
  First octet range: 1–126
  Default mask: /8 (255.0.0.0)
  Network bits: 8.  Host bits: 24.
  Hosts per network: 2^24 − 2 = 16,777,214
  Networks: 128 (but really only 126 usable: 0 is reserved, 127 is loopback)
  
  These were given to the largest organizations and ISPs.
  Example: 10.0.0.0 (private), 8.0.0.0 (used by Google).

━━━ CLASS B ━━━
  First two bits: always 10
  First octet range: 128–191
  Default mask: /16 (255.255.0.0)
  Network bits: 16.  Host bits: 16.
  Hosts per network: 2^16 − 2 = 65,534
  Networks: 16,384
  
  Given to universities, government agencies, medium-to-large organizations.
  Example: 172.16.0.0 (private), 128.0.0.0.

━━━ CLASS C ━━━
  First three bits: always 110
  First octet range: 192–223
  Default mask: /24 (255.255.255.0)
  Network bits: 24.  Host bits: 8.
  Hosts per network: 2^8 − 2 = 254
  Networks: 2,097,152 (over 2 million)
  
  Most common for small networks, home routers, small businesses.
  Example: 192.168.0.0 (private).

━━━ CLASS D (Multicast) ━━━
  First four bits: always 1110
  First octet range: 224–239
  NOT for regular host assignment. Used for multicast groups.
  One sender → group of receivers simultaneously.
  Example: 224.0.0.1 (all hosts on local subnet), 224.0.0.2 (all routers).

━━━ CLASS E (Experimental) ━━━
  First four bits: always 1111
  First octet range: 240–255
  Reserved for research. Never used publicly.`,
        ascii: `Quick class identification:

  First octet:    Class:  Default Mask:   Hosts:
  ────────────────────────────────────────────────
  1–126           A       /8  (255.0.0.0)     16,777,214
  128–191         B       /16 (255.255.0.0)   65,534
  192–223         C       /24 (255.255.255.0) 254
  224–239         D       N/A (multicast)
  240–255         E       N/A (experimental)

  Special:
  127.x.x.x       Loopback (127.0.0.1 = localhost)
  0.0.0.0         This network / unspecified
  255.255.255.255 Limited broadcast (all hosts on local network)

Fast trick:
  10.x.x.x       → first bit 0  → Class A
  172.x.x.x      → first bits 10 → Class B  
  192.x.x.x      → first bits 110 → Class C`,
      },
      {
        name: 'Public vs Private IP Addresses',
        body: `Not all IP addresses are the same. Some are GLOBALLY UNIQUE (public). Others are reserved for PRIVATE use only (private).

PUBLIC IP ADDRESSES:
  Unique across the entire Internet. No two devices can share the same public IP simultaneously.
  Assigned by ISPs (Internet Service Providers), which get them from IANA/RIRs.
  Required to communicate directly on the public Internet.
  Your home's broadband connection has one public IP assigned by your ISP.

PRIVATE IP ADDRESSES:
  Defined by RFC 1918. Reserved for use within private networks (homes, offices).
  NOT routable on the public Internet — routers will drop packets to/from private IPs.
  Free to use internally. The SAME private IP range can be used in millions of homes.
  That is why 192.168.1.1 is your router AND also the router in your neighbor's house.

Private IP ranges (must memorize):
  Class A private:  10.0.0.0 to 10.255.255.255      (10.0.0.0/8)
  Class B private:  172.16.0.0 to 172.31.255.255     (172.16.0.0/12)
  Class C private:  192.168.0.0 to 192.168.255.255   (192.168.0.0/16)

NAT — Network Address Translation:
  All devices in your home have private IPs (e.g., 192.168.1.x).
  Your router has ONE public IP (e.g., 203.0.113.25).
  When you browse the internet, your router REPLACES your private IP with its public IP.
  When the response comes back, the router translates it back to your private IP.
  This is why the server sees only 203.0.113.25, never your 192.168.1.5.
  NAT effectively multiplies one public IP across an entire household/office.

Special-purpose addresses:
  127.0.0.1 (loopback): always refers to "this computer." Used for testing local network stack.
  169.254.x.x (APIPA): Automatic Private IP Addressing. Assigned by OS when DHCP fails.
  0.0.0.0: means "any address" or "this host" depending on context.
  255.255.255.255: limited broadcast — to all hosts on the local network.`,
        ascii: `Home network with NAT:

  Inside (private):               Outside (public):
  ┌─────────────────────────┐     ┌────────────────────────┐
  │  Phone: 192.168.1.2     │     │                        │
  │  Laptop: 192.168.1.3    │─────│  Router's Public IP:   │─────► Internet
  │  Smart TV: 192.168.1.4  │     │  203.0.113.25          │
  │  Desktop: 192.168.1.5   │     │                        │
  └─────────────────────────┘     └────────────────────────┘
  
  All 4 devices SHARE the same public IP via NAT.
  Internet only sees 203.0.113.25.
  Private IPs never reach the Internet.`,
      },
      {
        name: 'CIDR Notation — Classless Inter-Domain Routing',
        body: `Problem with classful addressing:
  A company needs 1,000 hosts. They get a Class B network → 65,534 addresses.
  64,534 addresses are WASTED. The Internet runs out of IPs faster.

CIDR (Classless Inter-Domain Routing) solves this by allowing ANY prefix length, not just /8, /16, /24.

CIDR notation: IP_address / prefix_length
  192.168.1.0/24 → first 24 bits = network, remaining 8 bits = host
  10.0.0.0/8     → first 8 bits = network, remaining 24 bits = host
  172.16.0.0/20  → first 20 bits = network, remaining 12 bits = host

Calculating from CIDR:
  Hosts = 2^(32 − prefix) − 2        (subtract 2: network and broadcast addresses)
  Network address = IP AND subnet mask
  Broadcast = network address with all host bits set to 1
  First host = network address + 1
  Last host = broadcast − 1

Example: 192.168.5.0/26
  Prefix = 26. Host bits = 32−26 = 6.
  Hosts = 2^6 − 2 = 62.
  Subnet mask: 26 ones then 6 zeros = 11111111.11111111.11111111.11000000 = 255.255.255.192
  Network: 192.168.5.0
  Broadcast: 192.168.5.63   (0+63=63, since block size=64)
  First host: 192.168.5.1
  Last host: 192.168.5.62`,
        ascii: `CIDR prefix length to subnet mask:

/8   → 255.0.0.0
/16  → 255.255.0.0
/24  → 255.255.255.0
/25  → 255.255.255.128
/26  → 255.255.255.192
/27  → 255.255.255.224
/28  → 255.255.255.240
/29  → 255.255.255.248
/30  → 255.255.255.252
/32  → 255.255.255.255 (single host)

Hosts per prefix:
/24 → 254 hosts        /28 → 14 hosts
/25 → 126 hosts        /29 → 6 hosts
/26 → 62 hosts         /30 → 2 hosts (point-to-point links)
/27 → 30 hosts`,
      },
      {
        name: 'IPv4 vs IPv6 — Why We Needed IPv6',
        body: `IPv4 has 32-bit addresses → 2^32 = ~4.3 billion unique addresses.
The internet grew far beyond what anyone imagined in 1981 when IPv4 was designed.
By 2011, IANA exhausted its free pool of IPv4 addresses.

IPv6 was designed to solve this and modernize the protocol:

IPv6 format:
  128-bit address.
  Written as 8 groups of 4 hex digits, separated by colons.
  Example: 2001:0db8:85a3:0000:0000:8a2e:0370:7334

IPv6 abbreviation rules:
  1. Leading zeros within a group can be dropped: 0db8 → db8, 0000 → 0
  2. One consecutive sequence of all-zero groups replaced with ::
     2001:0db8:0000:0000:0000:0000:0000:0001 → 2001:db8::1

IPv6 improvements:
  Enormous address space:  2^128 ≈ 3.4 × 10^38 addresses. Every atom on Earth could have an IP.
  No NAT needed:           every device gets a globally unique IP (IPsec built in).
  Simplified header:       40 bytes fixed (vs IPv4's variable 20–60). Faster router processing.
  No broadcast:            replaced with multicast (more efficient) and anycast.
  Stateless autoconfiguration (SLAAC): device generates its own IPv6 address from MAC address.
  Better QoS:              Flow Label field identifies flows for priority treatment.
  No fragmentation by routers: sender handles fragmentation (MTU discovery).

IPv6 address types:
  Unicast global (2000::/3):  globally routable, like public IPv4.
  Link-local (fe80::/10):     used only within a single network segment, not routed.
  Multicast (ff00::/8):       one-to-many group.
  Anycast:                    same address assigned to multiple devices — routed to nearest.
  Loopback: ::1               equivalent to 127.0.0.1.`,
        ascii: `IPv4 vs IPv6 size comparison:

IPv4: 32 bits = 4.3 billion addresses
  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■ (32 bits)

IPv6: 128 bits = 340 undecillion addresses
  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■
  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■
  (128 bits = 4 × 32 bits)

IPv6 address: 2001:db8::1
Full form: 2001:0db8:0000:0000:0000:0000:0000:0001
  2001 : 0db8 : 0000 : 0000 : 0000 : 0000 : 0000 : 0001
  ← This is like having a 39-character address instead of IPv4's 15 characters`,
      },
    ],
    formulas: [
      { label: 'Hosts per subnet', formula: '2^(32 − prefix_length) − 2' },
      { label: 'Network address', formula: 'IP address AND subnet mask (bitwise AND)' },
      { label: 'Broadcast address', formula: 'Network address OR (NOT subnet mask) — all host bits set to 1' },
      { label: 'Class A', formula: '1–126.x.x.x, /8, 16,777,214 hosts' },
      { label: 'Class B', formula: '128–191.x.x.x, /16, 65,534 hosts' },
      { label: 'Class C', formula: '192–223.x.x.x, /24, 254 hosts' },
      { label: 'Private ranges', formula: '10.x.x.x, 172.16–31.x.x, 192.168.x.x' },
    ],
    freqTypes: [
      {
        type: 'Identify the class, network, broadcast, and host range of an IP',
        approach: 'Look at first octet for class, apply default mask, set host bits 0→network, all-1→broadcast.',
        example: {
          q: 'For IP 172.18.5.130/24, find: class, network address, broadcast, host range.',
          steps: [
            'First octet = 172. Range 128–191 → Class B.',
            'Prefix = /24 → subnet mask 255.255.255.0.',
            'Network = 172.18.5.0 (host byte zeroed).',
            'Broadcast = 172.18.5.255 (host byte all ones).',
            'Host range: 172.18.5.1 to 172.18.5.254 (254 hosts).',
          ],
          answer: 'Class B. Network: 172.18.5.0. Broadcast: 172.18.5.255. Hosts: .1–.254.',
        },
      },
      {
        type: 'Is an IP address private or public?',
        approach: 'Check against RFC 1918 private ranges.',
        example: {
          q: 'Which are private: 10.5.3.1, 172.32.0.1, 192.168.100.50, 8.8.8.8?',
          steps: [
            '10.5.3.1 → 10.x.x.x range → PRIVATE',
            '172.32.0.1 → 172.32 is outside 172.16–172.31 range → PUBLIC',
            '192.168.100.50 → 192.168.x.x range → PRIVATE',
            '8.8.8.8 → not in any private range → PUBLIC (Google DNS)',
          ],
          answer: '10.5.3.1 = private. 172.32.0.1 = public. 192.168.100.50 = private. 8.8.8.8 = public.',
        },
      },
    ],
  },


  // ============================================================
  // 4. SUBNETTING
  // ============================================================
  subnetting: {
    title: 'Subnetting',
    why: 'Subnetting is the most calculation-heavy networking topic in exams. You must be able to divide a network, find all subnet details, identify which subnet an IP belongs to, and perform VLSM. Every networking interview includes at least one subnetting problem.',
    concepts: [
      {
        name: 'Why Subnetting? — The Problem It Solves',
        body: `Imagine a company gets a Class B IP block: 172.16.0.0/16 → 65,534 host addresses.
All 65,534 devices on ONE flat network. What happens?

Problem 1 — Broadcast storms:
  Every broadcast packet goes to ALL 65,534 devices.
  ARP broadcasts (finding MAC addresses), DHCP requests — all flood the entire network.
  With 65,534 devices each sending broadcasts every few seconds → network is constantly flooded.

Problem 2 — Security:
  Every device can directly reach every other device.
  A compromised device in the accounts department can communicate freely with the CEO's laptop.
  No natural isolation boundary.

Problem 3 — Performance:
  One network switch learns 65,534 MAC addresses.
  A single collision can affect all devices.
  Network becomes slow and unreliable.

Subnetting solution:
  Divide the big network into smaller sub-networks (subnets).
  Each subnet is separated by a router.
  Broadcasts are contained within their subnet — no cross-subnet flooding.
  Security policies applied per subnet.
  
  HR subnet: 172.16.1.0/24 (254 hosts)
  IT subnet: 172.16.2.0/24 (254 hosts)
  Finance subnet: 172.16.3.0/24 (254 hosts)
  
  A broadcast in HR subnet DOES NOT reach Finance subnet.`,
        ascii: `Without subnetting:                  With subnetting:
                                       
  All 1000 devices on one network      Router in the middle
  ┌──────────────────────────┐         ┌───────────────────────────┐
  │ PC1 PC2 PC3 PC4 ... PC1000│        │ HR (172.16.1.0/24)        │
  │  ← broadcasts go to ALL  │        │ Finance (172.16.2.0/24)   │──[Router]──Internet
  └──────────────────────────┘        │ IT (172.16.3.0/24)        │
  ARP flood hits 1000 devices          └───────────────────────────┘
                                       ARP flood stays in its subnet`,
      },
      {
        name: 'How Subnetting Works — Step by Step',
        body: `Subnetting works by BORROWING bits from the HOST portion of an IP address and using them as additional NETWORK bits.

More network bits = more networks. Fewer host bits = fewer hosts per network.

STARTING POINT: 192.168.10.0/24
  This gives us ONE network with 254 usable hosts.
  Binary: 11000000.10101000.00001010 . 00000000
                                        ← 8 host bits →

GOAL: Divide into 4 subnets.

STEP 1: How many bits to borrow?
  Need at least 4 subnets → 2^n ≥ 4 → n = 2 (because 2^2 = 4)
  Borrow 2 bits from the host portion.

STEP 2: New prefix length
  New prefix = 24 + 2 = /26
  Subnet mask = first 26 bits are 1 → 255.255.255.192

STEP 3: New host bits
  Remaining host bits = 8 − 2 = 6
  Hosts per subnet = 2^6 − 2 = 64 − 2 = 62 usable hosts

STEP 4: Block size
  Block size = 2^(remaining host bits) = 2^6 = 64
  Subnets increment by 64 in the last octet.

STEP 5: List all subnets
  Subnet 1: Network=192.168.10.0,   Broadcast=192.168.10.63,  Hosts: .1–.62
  Subnet 2: Network=192.168.10.64,  Broadcast=192.168.10.127, Hosts: .65–.126
  Subnet 3: Network=192.168.10.128, Broadcast=192.168.10.191, Hosts: .129–.190
  Subnet 4: Network=192.168.10.192, Broadcast=192.168.10.255, Hosts: .193–.254`,
        ascii: `Visualizing the bit borrow:

Original /24:
  xxxxxxxx.xxxxxxxx.xxxxxxxx . hhhhhhhh
  network bits (24)             host (8)

After borrowing 2 bits for /26:
  xxxxxxxx.xxxxxxxx.xxxxxxxx . nn hhhhhh
  network bits (24)              ↑↑  host (6)
                            borrowed bits
                            (create 4 subnets: 00, 01, 10, 11)

The 4 subnets (last octet shown):
  Subnet 1: nn=00 → 00 000000 = 0   to 00 111111 = 63
  Subnet 2: nn=01 → 01 000000 = 64  to 01 111111 = 127
  Subnet 3: nn=10 → 10 000000 = 128 to 10 111111 = 191
  Subnet 4: nn=11 → 11 000000 = 192 to 11 111111 = 255`,
      },
      {
        name: 'Complete Subnetting Calculation Example',
        body: `Question: Subnet 172.20.0.0/16 to create at least 30 subnets with as many hosts as possible.

STEP 1: Bits to borrow for 30 subnets
  2^n ≥ 30
  2^4 = 16 (not enough)
  2^5 = 32 ✓ (need to borrow 5 bits)

STEP 2: New prefix
  16 + 5 = /21

STEP 3: Subnet mask
  /21 = 21 ones: 11111111.11111111.11111000.00000000 = 255.255.248.0

STEP 4: Host bits remaining
  32 − 21 = 11 host bits
  Hosts per subnet = 2^11 − 2 = 2048 − 2 = 2046

STEP 5: Number of subnets created
  2^5 = 32 subnets

STEP 6: Block size
  2^11 = 2048. Increment of 2048 in the /16 space.
  In the third octet: 2048/256 = 8. So block = 8 in the third octet.

STEP 7: List first few subnets
  Subnet 1: 172.20.0.0/21   → hosts 172.20.0.1 to 172.20.7.254,   broadcast 172.20.7.255
  Subnet 2: 172.20.8.0/21   → hosts 172.20.8.1 to 172.20.15.254,  broadcast 172.20.15.255
  Subnet 3: 172.20.16.0/21  → hosts 172.20.16.1 to 172.20.23.254, broadcast 172.20.23.255
  ...
  Subnet 32: 172.20.248.0/21 → hosts up to 172.20.255.254`,
        ascii: `Summary of this example:
  
  Original network:  172.20.0.0/16
  New prefix:        /21
  Subnet mask:       255.255.248.0
  Number of subnets: 32
  Hosts per subnet:  2046
  Block size (3rd octet): increments of 8
  
  Third octet values: 0, 8, 16, 24, 32, 40, 48, ..., 248`,
      },
      {
        name: 'VLSM — Variable Length Subnet Masking',
        body: `Standard subnetting creates subnets of EQUAL size — wasteful when departments need different numbers of hosts.

VLSM assigns DIFFERENT prefix lengths to different subnets — each exactly sized for its need.

VLSM rule: Start from the LARGEST requirement and work toward smallest.
Always allocate from the beginning of what's left.

Example problem:
  Network: 192.168.1.0/24
  Requirements:
    Department A: 100 hosts
    Department B: 50 hosts
    Department C: 25 hosts
    Department D: 10 hosts
    WAN link between routers: 2 hosts

STEP 1: Sort largest to smallest: 100, 50, 25, 10, 2

STEP 2: Dept A (100 hosts)
  Need 2^n − 2 ≥ 100 → n=7, hosts=126. Prefix = /25.
  Subnet: 192.168.1.0/25  → .1 to .126, broadcast .127

STEP 3: Dept B (50 hosts)
  Need 2^n − 2 ≥ 50 → n=6, hosts=62. Prefix = /26.
  Start from .128 (next available). Subnet: 192.168.1.128/26 → .129 to .190, broadcast .191

STEP 4: Dept C (25 hosts)
  Need 2^n − 2 ≥ 25 → n=5, hosts=30. Prefix = /27.
  Start from .192. Subnet: 192.168.1.192/27 → .193 to .222, broadcast .223

STEP 5: Dept D (10 hosts)
  Need 2^n − 2 ≥ 10 → n=4, hosts=14. Prefix = /28.
  Start from .224. Subnet: 192.168.1.224/28 → .225 to .238, broadcast .239

STEP 6: WAN link (2 hosts)
  Need exactly 2 hosts. Prefix = /30, hosts=2.
  Start from .240. Subnet: 192.168.1.240/30 → .241 to .242, broadcast .243

Remaining: 192.168.1.244 to 192.168.1.255 — unallocated, reserved for future.`,
        ascii: `VLSM allocation within 192.168.1.0/24:

  192.168.1.0   ─────────────────── .127  Dept A /25 (126 hosts)
  192.168.1.128 ─────── .191               Dept B /26 (62 hosts)
  192.168.1.192 ─── .223                   Dept C /27 (30 hosts)
  192.168.1.224 ─.239                      Dept D /28 (14 hosts)
  192.168.1.240─.243                       WAN    /30 (2 hosts)
  192.168.1.244────.255                    Unused

  Total IPs used: 128+64+32+16+4 = 244 out of 256
  Wasted with equal-size /25: 4 subnets × 126 hosts = needed only 187, provided 504 → 317 wasted
  VLSM wastes only: 256−244 = 12 IPs`,
      },
      {
        name: 'Subnetting Cheat Sheet',
        body: `Memorize this for quick exam calculations:

/CIDR  Mask              Hosts    Block  Subnets(from /24)
/24    255.255.255.0      254      256      1
/25    255.255.255.128    126      128      2
/26    255.255.255.192     62       64      4
/27    255.255.255.224     30       32      8
/28    255.255.255.240     14       16     16
/29    255.255.255.248      6        8     32
/30    255.255.255.252      2        4     64
/31    255.255.255.254      0        2    128  (point-to-point, RFC 3021)
/32    255.255.255.255      1        1    256  (host route)

Formula shortcuts:
  Hosts = 2^(32−prefix) − 2
  Block = 256 − last_octet_of_mask
  Subnets from /24 = 2^(prefix−24)
  
To find which subnet an IP belongs to:
  Compute: network_address = IP bitwise-AND subnet_mask
  Example: 192.168.1.130 AND 255.255.255.192 = 192.168.1.128 → subnet 192.168.1.128/26`,
      },
    ],
    formulas: [
      { label: 'Bits to borrow for N subnets', formula: '2^n ≥ N → borrow n bits' },
      { label: 'New prefix', formula: 'original_prefix + bits_borrowed' },
      { label: 'Hosts per subnet', formula: '2^(host_bits) − 2' },
      { label: 'Block size', formula: '2^(host_bits) = 256 − last_octet_of_mask' },
      { label: 'Find subnet of an IP', formula: 'IP AND subnet_mask = network address' },
    ],
    freqTypes: [
      {
        type: 'Divide a /24 network into subnets for given requirements',
        approach: 'Borrow bits for most subnets needed, calculate block size, list all subnets.',
        example: {
          q: 'Divide 10.10.10.0/24 into 8 equal subnets. Find mask, hosts, and list all networks.',
          steps: [
            '8 subnets → 2^n ≥ 8 → n=3 bits borrowed.',
            'New prefix: 24+3 = /27. Mask: 255.255.255.224.',
            'Host bits: 8−3=5. Hosts = 2^5−2 = 30.',
            'Block size: 2^5 = 32.',
            'Subnets: 10.10.10.0/27, .32/27, .64/27, .96/27, .128/27, .160/27, .192/27, .224/27.',
          ],
          answer: '/27 mask, 30 hosts each, 8 subnets starting at 0,32,64,96,128,160,192,224.',
        },
      },
    ],
  },


  // ============================================================
  // 5. ROUTING
  // ============================================================
  routing: {
    title: 'Routing',
    why: 'Routing is how the internet actually works — packets finding their way across thousands of networks. Routing tables, static vs dynamic, distance vector vs link state, and protocols RIP/OSPF/BGP are standard interview topics.',
    concepts: [
      {
        name: 'What is Routing? (Beginner Explanation)',
        body: `Imagine you want to travel from Delhi to a small village in Kerala.
You can't fly directly to the village. You fly to Kochi airport, then take a bus to the town, then an auto to the village.
Each step you make a decision: what is the best next move toward my destination?

Routing works exactly the same way for network packets.

A packet from your computer to a server in New York cannot travel directly.
It goes through many ROUTERS along the way.
Each router sees the packet's destination IP, makes a LOCAL FORWARDING DECISION ("send it toward New York via my east-facing port"), and passes it to the next router.

Router vs Switch:
  Switch: operates at Layer 2. Forwards frames within the SAME network using MAC addresses.
  Router: operates at Layer 3. Forwards packets BETWEEN different networks using IP addresses.

Routers don't need to know the complete path to the destination.
They only need to know: "for packets going to destination X, my next hop is router Y."
Each router makes an independent, local decision. The packet is passed along, hop by hop.`,
        ascii: `Your laptop → Router1 → Router2 → Router3 → Google Server

At each router:
  Router1: "172.217.x.x? I'll send it to Router2 on my east port"
  Router2: "172.217.x.x? I'll send it to Router3 toward the US"
  Router3: "172.217.x.x? That's directly connected on my port 2!"

No router knows the ENTIRE path. Each knows only the NEXT HOP.
Like asking for directions: each person tells you only the next turn.`,
      },
      {
        name: 'Routing Table — The Router\'s Map',
        body: `Every router maintains a ROUTING TABLE — a list of:
  "To reach network X, send packets toward Y."

Routing table entry columns:
  Destination Network:  the target network (e.g., 10.0.0.0/8)
  Subnet Mask:          defines how much of the IP is the network portion
  Next Hop:             the IP address of the next router to forward to
  Outgoing Interface:   which physical port to use (e.g., eth0, eth1)
  Metric:               cost of this route (lower = preferred)
  Protocol:             how this route was learned (OSPF, RIP, BGP, static, direct)
  Administrative Distance: trustworthiness of the routing protocol (lower = more trusted)

Default Route (0.0.0.0/0):
  The "catch-all" route. If no other route matches, use this.
  Your home router has: "for everything on the internet → send to ISP."
  
Longest Prefix Match:
  When multiple routes match a destination IP, the router chooses the MOST SPECIFIC match.
  More specific = longer prefix = more host bits zeroed = smaller network.
  
  Example: packets to 192.168.1.50:
  Route 1: 192.168.0.0/16 — matches (it's a /16 covering all 192.168.x.x)
  Route 2: 192.168.1.0/24 — matches (more specific)
  Route 3: 0.0.0.0/0      — matches (default route, matches everything)
  → Router picks Route 2 (/24 is longer than /16 and /0)`,
        ascii: `Sample routing table:

  ┌─────────────────┬────────────────┬─────────────┬───────────┬────────┐
  │ Destination     │ Subnet Mask    │ Next Hop    │ Interface │ Metric │
  ├─────────────────┼────────────────┼─────────────┼───────────┼────────┤
  │ 192.168.1.0     │/24 (255.255.255.0)│ 0.0.0.0 │  eth0     │   0   │ ← direct connect
  │ 10.0.0.0        │/8  (255.0.0.0)    │10.1.1.1 │  eth1     │  10   │ ← via another router
  │ 172.16.0.0      │/16 (255.255.0.0)  │10.1.1.2 │  eth1     │  20   │ ← via another router
  │ 0.0.0.0         │/0  (0.0.0.0)      │8.8.8.1  │  eth2     │   1   │ ← default (internet)
  └─────────────────┴────────────────┴─────────────┴───────────┴────────┘
  
  Packet to 172.16.5.50:
    Matches /16 (172.16.0.0) → forward to 10.1.1.2 via eth1.`,
      },
      {
        name: 'Static vs Dynamic Routing',
        body: `STATIC ROUTING:
  A human (network administrator) manually enters each route into the router's routing table.
  The route never changes automatically — even if a link goes down.
  
  Pros:
    Simple to configure for small networks.
    No routing protocol overhead (no bandwidth consumed by routing updates).
    Predictable — you know exactly what path traffic takes.
    Secure — no one can inject false routes via routing protocol attacks.
  
  Cons:
    Doesn't scale — 1000 routers × 1000 networks = 1,000,000 manual entries.
    No automatic failover — if a link breaks, packets fail until admin manually fixes it.
    Administratively intensive for large or changing networks.
  
  Use for: small office networks, default routes, specific known paths, stub networks.

DYNAMIC ROUTING:
  Routers automatically discover each other and share routing information using a ROUTING PROTOCOL.
  Routes are calculated and updated automatically.
  When a link fails, routers detect it and recalculate the best alternative path — automatically.
  
  Pros:
    Scales to any size (the Internet has hundreds of thousands of routes).
    Self-healing — automatic failover when links die.
    Minimal manual configuration.
  
  Cons:
    Uses CPU and bandwidth for routing updates.
    More complex to configure and troubleshoot.
    Convergence time: delay between a failure and all routers having updated routes.
    Potential for route loops if misconfigured.
  
  Use for: enterprise networks, ISP networks, the Internet.`,
        ascii: `Static routing:                        Dynamic routing:
                                       
  Admin manually types:                  Routers talk to each other:
  Router1: "10.0.0.0/8 → eth1"          Router1 ←──Hello!──→ Router2
  Router2: "10.0.0.0/8 → eth0"          Router1 ←──My routes──→ Router2
                                         They share and learn routes automatically.
  Link down?                             
  ───────────                            Link down?
  Still routes to broken link            ───────────
  until admin fixes it.                  Router detects failure → recalculates
                                         → finds alternate path automatically.`,
      },
      {
        name: 'Distance Vector Routing — How RIP Works',
        body: `Distance Vector is a routing algorithm where each router knows:
  - How far (distance/metric) it is to every destination
  - Which neighbor (vector/direction) to use to get there

But does NOT know the complete network topology.

How it works:
  1. Each router starts knowing only its DIRECTLY CONNECTED networks (distance = 0).
  2. Each router sends its ENTIRE routing table to its directly connected neighbors.
  3. Neighbors receive the table, add 1 to each distance, and update their own table.
  4. Repeat periodically. Over time, routes spread throughout the network.

Metric for RIP: hop count (each router counts as 1 hop).
Maximum metric: 15 hops. 16 = infinity (unreachable). This limits network size.

Updates: sent every 30 seconds (periodic updates).

Problems with distance vector:
  Slow convergence: news of a failure takes many update cycles to spread.
  Routing loops: routers can count to infinity before realizing a network is unreachable.
  Count-to-infinity: if a network goes down, routers increment the hop count forever.
  
Fixes:
  Split horizon: don't advertise a route back to the neighbor you learned it from.
  Route poisoning: when a route fails, advertise it with metric = 16 (infinity).
  Hold-down timer: after receiving bad news, ignore better routes for a while.`,
        ascii: `Distance vector example — RIP hop count:

Network topology:
  A ──(1)── B ──(1)── C ──(1)── D

After convergence, B's routing table:
  To A: 1 hop (directly connected)
  To C: 1 hop (directly connected)
  To D: 2 hops (via C)

D goes down:
  C detects D unreachable → tells B: "D is 16 hops (infinity)"
  B updates: D = unreachable
  B tells A: "D is unreachable"
  A updates: D = unreachable

Count-to-infinity WITHOUT route poisoning:
  C detects D down, but B still thinks D is reachable via C!
  C asks B: "Can you reach D?" B: "2 hops!" C updates D=3.
  B sees C says D=3, updates D=4. C sees B says D=4, updates D=5...
  They keep counting up to 16. SLOW!`,
      },
      {
        name: 'Link State Routing — How OSPF Works',
        body: `Link State is a more advanced routing algorithm where each router knows the COMPLETE network topology.

How it works:
  1. Each router discovers its directly connected neighbors using Hello packets.
  2. Each router creates a Link State Advertisement (LSA): "I, Router R, am connected to neighbors X, Y, Z with these link costs."
  3. Each router FLOODS its LSA to ALL routers in the network.
  4. Every router collects LSAs from all other routers → builds a complete map (Link State Database / LSDB).
  5. Each router independently runs DIJKSTRA'S SHORTEST PATH ALGORITHM on the LSDB.
  6. Result: each router has the optimal path tree to every destination.

Advantages over distance vector:
  Faster convergence: LSAs are flooded immediately when topology changes (not waiting 30 seconds).
  No routing loops: each router computes the loop-free shortest path tree independently.
  Scales better: only topology changes trigger updates (not every 30 seconds).

OSPF (Open Shortest Path First):
  The most widely used link-state protocol for enterprise networks.
  Uses cost as metric: cost = 10^8 / link_bandwidth (lower bandwidth = higher cost).
  Organized into AREAS: Area 0 (backbone) connects all other areas.
  Areas reduce LSDB size — routers only have full topology of their own area.
  
  Router types: Backbone Router (Area 0), Internal Router (one area), ABR (Area Border Router), ASBR (connects to external networks).`,
        ascii: `Link State vs Distance Vector:

Distance Vector:
  RouterA: "I know how to reach X in 3 hops (via B)"  ← doesn't know WHY or exact path
  RouterB: "I know how to reach X in 2 hops (via C)"

Link State — each router has a FULL MAP:
  RouterA knows:
    A─(10)─B─(5)─C─(3)─X
    A─(20)─D─(8)─X
  
  Runs Dijkstra → A→B→C→X = 10+5+3=18 cost
                  A→D→X   = 20+8=28 cost
  → Chooses A→B→C→X (cost 18)
  
  Every router calculates independently → consistent, loop-free paths.`,
      },
      {
        name: 'BGP — Border Gateway Protocol (The Internet\'s Backbone)',
        body: `BGP is the routing protocol that makes the global Internet work.

The Internet is not one network — it is thousands of independently managed networks called AUTONOMOUS SYSTEMS (AS).
  AS 15169: Google
  AS 7018:  AT&T
  AS 3356:  Level 3 Communications
  AS 45609: Your ISP perhaps

Within an AS: use interior gateway protocols (OSPF, RIP, EIGRP).
Between ASes: use BGP.

BGP is a PATH VECTOR protocol:
  It knows not just the distance to a destination, but the COMPLETE PATH of AS numbers to get there.
  Route advertisement includes: destination prefix + AS-PATH (list of ASes to traverse).
  
  Example path: "To reach 8.8.8.0/24, go through AS 3356, then AS 15169."

Why not just use OSPF for everything?
  The global Internet has 900,000+ routes. OSPF would need to flood all of these to every router.
  BGP is designed for POLICY-BASED routing, not just shortest path.
  An ISP can say: "Don't route my traffic through a competitor's network even if it's shorter."
  BGP attributes (like LOCAL_PREF, MED, AS-PATH length) allow fine-grained routing policies.

Key BGP concepts:
  eBGP: BGP session between routers in DIFFERENT autonomous systems.
  iBGP: BGP session between routers in the SAME autonomous system.
  BGP speaker: a router running BGP.
  BGP peer / neighbor: two routers that have established a BGP session.
  Route reflector: avoids the need for full mesh iBGP by reflecting routes to peers.`,
        ascii: `BGP connecting Autonomous Systems:

  ┌──────────────────────────────────────────────────────────────────┐
  │                       The Internet                               │
  │                                                                  │
  │  [AS 65001 - Your ISP]──eBGP──[AS 3356 Level3]──eBGP──[AS 15169 Google] │
  │                                      │                           │
  │                                  eBGP│                           │
  │                                      │                           │
  │                              [AS 7018 AT&T]                      │
  └──────────────────────────────────────────────────────────────────┘

  BGP route to 8.8.8.0/24:
    "To reach 8.8.8.0/24, AS-PATH = 65001 → 3356 → 15169"
    Another path: "65001 → 7018 → 15169" (longer AS path, likely less preferred)
    
  Policy: Your ISP prefers the shorter AS path, so it routes via Level3.`,
      },
      {
        name: 'Routing Protocol Comparison',
        body: `Protocol  │Type          │Metric          │Max Hops│Convergence│Use Case
──────────┼──────────────┼────────────────┼────────┼───────────┼────────────────────────
RIP v1    │Dist. Vector  │Hop count       │15      │Slow(30s)  │Legacy small networks
RIP v2    │Dist. Vector  │Hop count       │15      │Slow(30s)  │Small networks (CIDR)
OSPF      │Link State    │Cost(bandwidth) │None    │Fast(<1s)  │Enterprise, large networks
EIGRP     │Hybrid        │BW+Delay+Rel+Load│None  │Very fast  │Cisco networks
BGP       │Path Vector   │AS-PATH+policies│None    │Slow       │Internet (between ISPs)
IS-IS     │Link State    │Cost            │None    │Fast       │ISP core networks

Administrative Distance (AD) — how much to trust a routing source:
  Directly connected: 0  (most trusted — it's a cable we can see)
  Static route: 1
  eBGP: 20
  EIGRP internal: 90
  OSPF: 110
  IS-IS: 115
  RIP: 120
  iBGP: 200  (least trusted among dynamic)
  Unknown (unreachable): 255`,
      },
    ],
    formulas: [
      { label: 'OSPF cost', formula: '10^8 / link_bandwidth_bps (e.g., 100Mbps link: cost = 10^8/10^8 = 1)' },
      { label: 'RIP max hops', formula: '15 (16 = infinity = unreachable)' },
      { label: 'Longest prefix match', formula: 'Among all matching routes, select the one with highest prefix length (most specific)' },
    ],
    freqTypes: [
      {
        type: 'Distance vector vs link state — key differences',
        approach: 'Compare topology knowledge, convergence, scaling, and loop prevention.',
        example: {
          q: 'A company has 500 routers across 10 sites. Which routing protocol and why?',
          steps: [
            'RIP: 15-hop limit may not span all sites. 30-second updates = slow recovery. NOT suitable.',
            'OSPF: no hop limit, fast convergence, hierarchical areas for scale → SUITABLE.',
            'OSPF areas: put each site in its own area, connect via Area 0 backbone.',
            'Within site: fast local reconvergence. Between sites: summarized routes via ABRs.',
          ],
          answer: 'OSPF with multiple areas. RIP is too limited; OSPF scales, converges fast, and supports hierarchical design.',
        },
      },
    ],
  },


  // ============================================================
  // 6. DNS
  // ============================================================
  dns: {
    title: 'DNS — Domain Name System',
    why: 'DNS is the phonebook of the internet. Without it, you\'d need to memorize IP addresses for every website. How DNS resolution works, the hierarchy, record types, and caching are asked in interviews at every level.',
    concepts: [
      {
        name: 'What is DNS and Why Do We Need It?',
        body: `Computers communicate using IP addresses: 142.250.80.46.
But humans think in names: www.google.com.

Imagine if you had to memorize a 12-digit phone number for every person you wanted to call.
Impossible. So we have a phonebook/contacts app — you type a name, it looks up the number.

DNS (Domain Name System) is exactly that phonebook for the internet.
It translates human-readable domain names into machine-readable IP addresses.

When you type www.google.com in your browser:
  Browser doesn't know the IP. It asks DNS.
  DNS replies: "142.250.80.46"
  Browser connects to 142.250.80.46.

Without DNS: type 142.250.80.46 to visit Google.
With DNS: type www.google.com.

DNS is:
  A distributed database: no single server has ALL domain records. Spread across millions of servers.
  Hierarchical: organized like an upside-down tree.
  Cached: answers are stored temporarily so we don't ask every time.
  Usually UDP port 53 (fast, small queries). TCP port 53 for large responses.`,
        ascii: `DNS as a phonebook:

  You: "What's the phone number for google.com?"
  DNS: "It's 142.250.80.46"
  You: "Great, I'll call that number directly"
  
  Human types: www.google.com
  DNS resolves: → 142.250.80.46
  Browser connects: → 142.250.80.46:443 (HTTPS)
  
  The name-to-IP mapping is stored in DNS records across a global distributed system.`,
      },
      {
        name: 'DNS Hierarchy — The Upside-Down Tree',
        body: `DNS is organized as a hierarchical tree, read RIGHT TO LEFT.

  www.google.com.
  The trailing dot (often omitted) represents the ROOT of the tree.

Reading the domain: www  .  google  .  com  .
  Root (.)         — the invisible top of everything
  Top-Level Domain: com  — managed by Verisign
  Second-Level Domain: google — registered by Google Inc.
  Subdomain: www   — Google's web servers

Types of DNS Servers:

ROOT NAMESERVERS (13 sets, labelled A–M):
  The very top of the hierarchy.
  Don't know the answers to queries but know WHERE to find them.
  Know which nameservers are authoritative for each TLD.
  Operated by organizations like ICANN, NASA, the US Army, Cogent.
  There are actually hundreds of physical servers (anycast) behind these 13 logical root servers.

TLD (Top-Level Domain) NAMESERVERS:
  Authoritative for their TLD: .com, .net, .org, .in, .uk, etc.
  Know which nameservers are authoritative for second-level domains.
  .com TLD servers know: "google.com is managed by ns1.google.com."

AUTHORITATIVE NAMESERVERS:
  The FINAL AUTHORITY for a specific domain.
  Hold the actual DNS records: google.com → 142.250.80.46.
  When you register a domain (e.g., mywebsite.com), you specify which authoritative nameservers hold your records.

RECURSIVE RESOLVER (DNS Resolver):
  NOT a nameserver — it's a DNS CLIENT service, usually run by your ISP or configured manually (8.8.8.8).
  Does the heavy lifting: queries root → TLD → authoritative on your behalf.
  Caches results so it doesn't need to re-query everything.
  Your OS asks the resolver, resolver does all the work and gives you the answer.`,
        ascii: `DNS Hierarchy Tree:

                         . (Root)
                        /|\\
                       / | \\
                    com  org  net  in  uk  ...
                   / \\
                google  amazon  ...
               / \\
             www  mail  api  ...
             
  Fully qualified: www.google.com.
  Read right to left: root → .com → google → www`,
      },
      {
        name: 'DNS Resolution — Step-by-Step Full Walkthrough',
        body: `Let's trace what happens when you type www.github.com in your browser for the FIRST TIME.

STEP 1: Browser DNS Cache
  Browser checks its own DNS cache (stored from previous visits, TTL-based).
  TTL (Time to Live): how long a record should be cached. Set by the domain owner.
  Miss — never visited github.com before.

STEP 2: OS DNS Cache
  OS checks its resolver cache.
  On Linux: /etc/hosts file checked first (manual static mappings).
  Then system resolver cache.
  Miss.

STEP 3: Ask the Configured DNS Server
  OS sends a DNS query to the configured resolver (e.g., 8.8.8.8 or ISP's DNS).
  Query: "Please find A record for www.github.com"
  Query type: RECURSIVE — the resolver does all the work for you.

STEP 4: Resolver Checks Its Cache
  Recursive resolver has likely cached many recent queries.
  If cached → return immediately. Probably TLD server location is cached.
  If full miss → resolver starts from the top.

STEP 5: Resolver Asks a Root Nameserver
  Resolver sends query to one of the 13 root nameservers.
  Root server: "I don't know www.github.com, but for .com, ask these servers: [list of .com TLD servers]"
  Root provides NS records for .com TLD.

STEP 6: Resolver Asks the .com TLD Nameserver
  Resolver queries a .com TLD nameserver.
  TLD server: "I don't have github.com's IP, but github.com is managed by ns1.p16.dynect.net. Ask there."
  TLD provides NS records for github.com.

STEP 7: Resolver Asks GitHub's Authoritative Nameserver
  Resolver queries ns1.p16.dynect.net (GitHub's authoritative DNS).
  Authoritative server: "www.github.com is at 140.82.121.4"
  Returns A record: www.github.com → 140.82.121.4 with TTL=60 (cache for 60 seconds).

STEP 8: Resolver Returns Answer to Your Browser
  Resolver caches the result (for TTL seconds).
  Returns 140.82.121.4 to your OS → to your browser.

STEP 9: Browser Connects
  Browser opens a TCP connection to 140.82.121.4:443.
  DNS is DONE. Its job was only to find the IP address.

Total DNS resolution time: 50–200ms if uncached. <1ms if cached.`,
        ascii: `DNS Resolution flow:

  Your Browser
      │  1. "www.github.com?"
      ▼
  Recursive Resolver (8.8.8.8)
      │  2. "www.github.com?" → Root Server
      │     Root: "Try .com TLD servers"
      │  3. "www.github.com?" → .com TLD Server
      │     .com TLD: "Try github.com authoritative: ns1.p16.dynect.net"
      │  4. "www.github.com?" → ns1.p16.dynect.net
      │     Authoritative: "140.82.121.4"
      ▼
  Returns 140.82.121.4 to browser

  Browser connects: TCP → 140.82.121.4:443`,
      },
      {
        name: 'DNS Record Types',
        body: `DNS doesn't only store IP addresses. It stores various types of records.

A Record (Address Record):
  Maps a hostname to an IPv4 address.
  Example: www.google.com → 142.250.80.46
  The most fundamental DNS record type.

AAAA Record (Quad-A Record):
  Maps a hostname to an IPv6 address.
  Example: www.google.com → 2404:6800:4002:801::2004

CNAME Record (Canonical Name / Alias):
  Maps an alias to the canonical (real) hostname.
  Example: blog.company.com → company.github.io
  The client must then do ANOTHER lookup for company.github.io.
  CANNOT be used for the root domain (company.com) — must use ALIAS or ANAME for root.

MX Record (Mail Exchanger):
  Specifies which mail servers handle email for a domain.
  Has a priority value: lower number = higher priority.
  Example: gmail.com MX → 10 alt1.gmail-smtp-in.l.google.com
  When someone sends email to you@gmail.com → mail server looks up MX record for gmail.com.

NS Record (Nameserver):
  Specifies the authoritative nameservers for a domain.
  Example: google.com NS → ns1.google.com, ns2.google.com, ns3.google.com, ns4.google.com

PTR Record (Pointer Record):
  Reverse DNS lookup. Maps an IP address to a hostname.
  Used for: spam filtering (check if email server's IP maps back to a legitimate domain), logging.
  Stored in a special zone: 4.3.2.1.in-addr.arpa for 1.2.3.4.

SOA Record (Start of Authority):
  Contains administrative information about a zone.
  Primary nameserver, admin email, serial number, refresh/retry/expire intervals.
  Every DNS zone has exactly one SOA record.

TXT Record (Text):
  Stores arbitrary text. Used for:
  SPF (Sender Policy Framework): which mail servers are allowed to send for a domain.
  DKIM keys: digital signatures for email verification.
  Domain ownership verification (Google Search Console, etc.).

SRV Record (Service):
  Specifies location of services: hostname, port, priority, weight.
  Used by VoIP, instant messaging, etc.`,
        ascii: `DNS record examples for example.com:

  Type  Name              TTL   Value
  ──────────────────────────────────────────────────────────────
  A     www               3600  93.184.216.34
  AAAA  www               3600  2606:2800:220:1:248:1893:25c8:1946
  CNAME mail              3600  mail.example.com
  MX    @   (priority 10) 3600  mail1.example.com
  MX    @   (priority 20) 3600  mail2.example.com  ← backup
  NS    @                 3600  ns1.example.com
  NS    @                 3600  ns2.example.com
  TXT   @                 3600  "v=spf1 include:_spf.google.com ~all"
  PTR   34.216.184.93     3600  www.example.com  (reverse lookup)`,
      },
      {
        name: 'DNS Caching and TTL',
        body: `Caching is what makes DNS fast. Without caching, every single browser request would query root servers.
Root servers receive about 100 billion queries per day — without caching it would be trillions.

TTL (Time to Live):
  Set by the domain owner for each DNS record.
  Tells resolvers and clients how long to cache the answer (in seconds).
  Common values: 300 (5 min), 3600 (1 hour), 86400 (24 hours).

Short TTL (e.g., 60 seconds):
  Used when IP may change frequently (failover systems, load balancers).
  More DNS queries generated (slightly slower on cache miss).
  Changes propagate quickly (1 minute to take effect globally).

Long TTL (e.g., 86400 seconds):
  Used for stable records that rarely change (www pointing to a static server).
  Fewer DNS queries (faster, less load on DNS servers).
  Changes are slow to propagate — if you change the IP, old clients may use the old one for up to 24 hours.

DNS Propagation:
  When you change a DNS record, the new value doesn't instantly reach everyone.
  Each resolver that has cached the old value must wait for its TTL to expire.
  "DNS propagation time" = up to the TTL of the old record.
  Best practice: lower TTL to 300 BEFORE making a change. After change is stable, raise TTL back.

Negative caching (NXDOMAIN):
  If a domain doesn't exist, that "not found" result is also cached for the negative TTL.`,
        ascii: `TTL and caching behavior:

  You query www.example.com (TTL=3600)
  Resolver caches the answer for 3600 seconds.
  
  Time 0:      Query → cache miss → full resolution → 150ms
  Time 30s:    Query → cache hit → <1ms
  Time 1800s:  Query → cache hit → <1ms
  Time 3600s:  TTL expires → cache miss → full resolution again
  
  DNS change propagation:
  Old TTL=86400. You change IP at noon.
  Some resolvers cached at 11am → their TTL expires at 11am next day.
  Some users see old IP for up to 24 hours!
  
  Best practice: Lower TTL to 300 BEFORE changing IP.
  After change: users get new IP within 5 minutes.`,
      },
    ],
    formulas: [
      { label: 'DNS default port', formula: 'UDP 53 (queries), TCP 53 (zone transfers, large responses)' },
      { label: 'Propagation time', formula: 'Up to TTL of old record (why you lower TTL before changes)' },
      { label: 'Root servers', formula: '13 logical root servers (A through M), hundreds of physical servers via anycast' },
    ],
    freqTypes: [
      {
        type: 'Explain the full DNS resolution process',
        approach: 'Trace browser → OS → resolver → root → TLD → authoritative → answer.',
        example: {
          q: 'You type www.amazon.com in your browser. Trace the complete DNS process from scratch (no cache).',
          steps: [
            'Browser checks its cache → miss',
            'OS checks /etc/hosts and resolver cache → miss',
            'OS asks configured resolver (e.g., 1.1.1.1): "What is www.amazon.com?"',
            'Resolver asks a root server → "For .com, ask these TLD servers: [a.gtld-servers.net, ...]"',
            'Resolver asks .com TLD server → "amazon.com is managed by pdns1.ultradns.net"',
            'Resolver asks pdns1.ultradns.net → "www.amazon.com is at 205.251.242.103"',
            'Resolver returns 205.251.242.103 to browser, caches it for the TTL',
          ],
          answer: '4 queries total (root → TLD → authoritative → answer). Subsequent queries use cache.',
        },
      },
      {
        type: 'What DNS record do you check for email delivery problems?',
        approach: 'MX records route email. SPF/DKIM TXT records prevent spam rejection.',
        example: {
          q: 'Emails to @company.com are bouncing. What DNS records do you investigate?',
          steps: [
            'Check MX record: does company.com have valid mail exchanger entries?',
            'Check A record of the MX hostname: does it resolve to a valid IP?',
            'Check TXT SPF record: does it include the sending mail server?',
            'Check DKIM TXT record: is email signing configured correctly?',
          ],
          answer: 'MX record first (routing), then A record of MX host, then SPF/DKIM TXT records.',
        },
      },
    ],
  },


  // ============================================================
  // 7. HTTP / HTTPS
  // ============================================================
  http_https: {
    title: 'HTTP / HTTPS',
    why: 'HTTP is the protocol of the web. Every website, API, and web service uses it. HTTP methods, status codes, headers, statelessness, cookies, and the difference between HTTP and HTTPS (SSL/TLS) are must-know for every developer and interview.',
    concepts: [
      {
        name: 'What is HTTP? (Beginner Explanation)',
        body: `HTTP (HyperText Transfer Protocol) is the protocol that browsers and web servers use to communicate.

Think of HTTP as the language that browsers and web servers speak to each other.
Your browser is the CLIENT. The website's server is the SERVER.
The browser makes REQUESTS. The server sends RESPONSES.

Without HTTP, the internet as we know it wouldn't exist.
Every time you click a link, submit a form, or load an image — that's HTTP.

Key characteristics of HTTP:
  Application-layer protocol: runs on top of TCP (port 80).
  Text-based: HTTP/1.1 messages are human-readable text (though HTTP/2 uses binary).
  Request-Response model: client always initiates, server always responds.
  Stateless: the server doesn't remember anything between requests.
  Connection: HTTP/1.0 used a new TCP connection per request. HTTP/1.1 uses persistent connections.

What HTTP is NOT:
  Not a transport protocol — it relies on TCP for reliable delivery.
  Not secure by itself — plain HTTP sends everything in clear text.`,
        ascii: `HTTP Request-Response Cycle:

  Browser (Client)                    Web Server
       │                                   │
       │── GET /index.html HTTP/1.1 ───────►│
       │   Host: www.example.com            │
       │   User-Agent: Mozilla/5.0          │
       │   Accept: text/html                │
       │                                   │
       │◄── HTTP/1.1 200 OK ───────────────│
       │    Content-Type: text/html         │
       │    Content-Length: 1234            │
       │                                   │
       │    <html>...</html>                │
       │                                   │
  Browser renders the HTML page`,
      },
      {
        name: 'HTTP Request Structure',
        body: `An HTTP request has three parts:
  1. Request Line: method + URL + HTTP version
  2. Headers: key-value pairs providing metadata
  3. Body: optional data sent with the request (POST, PUT)

REQUEST LINE:
  GET /api/users HTTP/1.1
  │   │           │
  │   URL path    HTTP version
  HTTP method

HEADERS (key: value format):
  Host: api.example.com           ← required. Which server to talk to (for virtual hosting)
  Content-Type: application/json  ← what format is the body
  Content-Length: 256             ← how many bytes in the body
  Authorization: Bearer eyJhbG... ← authentication token
  Accept: application/json        ← what response format the client prefers
  User-Agent: Mozilla/5.0...      ← browser/client identification
  Cookie: session_id=abc123       ← cookies sent back to server
  Connection: keep-alive          ← reuse TCP connection
  Cache-Control: no-cache         ← caching instructions

BODY (only for POST, PUT, PATCH):
  JSON: {"name": "Alice", "age": 25}
  Form data: name=Alice&age=25
  Binary: file upload content`,
        ascii: `Full HTTP POST request:

  POST /api/login HTTP/1.1
  Host: example.com
  Content-Type: application/json
  Content-Length: 45
  Accept: application/json
  Connection: keep-alive
                                    ← blank line separates headers from body
  {"username": "alice", "password": "secret123"}
  
  ↑ Request line
          ↑ Headers
                                    ↑ Body (JSON payload)`,
      },
      {
        name: 'HTTP Methods — GET, POST, PUT, DELETE and More',
        body: `HTTP methods define the ACTION the client wants to perform.

━━━ GET ━━━
  PURPOSE: Retrieve/read a resource. Never modify anything.
  BODY: No request body (data goes in URL or query params).
  IDEMPOTENT: Yes. Calling GET 10 times = same result as calling it once.
  SAFE: Yes. GET should never change server state.
  EXAMPLE: GET /users/123 → fetch user with ID 123.
  CACHEABLE: Yes (browsers and proxies cache GET responses).

━━━ POST ━━━
  PURPOSE: Create a new resource or submit data.
  BODY: Has a request body.
  IDEMPOTENT: No. Calling POST 10 times creates 10 resources.
  SAFE: No. Changes server state.
  EXAMPLE: POST /users → create a new user with body data.

━━━ PUT ━━━
  PURPOSE: Replace a resource completely with new data.
  BODY: Complete new representation of the resource.
  IDEMPOTENT: Yes. PUT 10 times = same as PUT once (always sets to the same state).
  EXAMPLE: PUT /users/123 → replace all data of user 123.

━━━ PATCH ━━━
  PURPOSE: Partially update a resource (only the provided fields).
  BODY: Only the fields to change.
  IDEMPOTENT: Usually yes, but not guaranteed.
  EXAMPLE: PATCH /users/123 → update only the email field of user 123.

━━━ DELETE ━━━
  PURPOSE: Delete a resource.
  BODY: Usually empty.
  IDEMPOTENT: Yes. DELETE 10 times = same as DELETE once (resource is gone after first call).
  EXAMPLE: DELETE /users/123 → remove user 123.

━━━ HEAD ━━━
  Same as GET but returns ONLY HEADERS, no body.
  Used to check if a resource exists, its size, last modified date — without downloading it.

━━━ OPTIONS ━━━
  Ask the server what methods it allows for a URL.
  Used in CORS (Cross-Origin Resource Sharing) preflight requests.

━━━ CONNECT ━━━
  Establish a tunnel (used for HTTPS through HTTP proxy).`,
        ascii: `REST API method mapping:

  Resource: /users

  GET /users            → List all users
  POST /users           → Create new user
  GET /users/123        → Get user 123
  PUT /users/123        → Replace user 123 completely
  PATCH /users/123      → Update specific fields of user 123
  DELETE /users/123     → Delete user 123
  HEAD /users/123       → Check if user 123 exists (no body returned)`,
      },
      {
        name: 'HTTP Status Codes — Complete Reference',
        body: `Every HTTP response starts with a STATUS CODE — a 3-digit number indicating the outcome.

━━━ 1xx — INFORMATIONAL ━━━
  100 Continue:         Server received request headers, client should send the body.
  101 Switching Protocols: Upgrading from HTTP to WebSocket.

━━━ 2xx — SUCCESS ━━━
  200 OK:               Request succeeded. Response body contains requested data.
  201 Created:          Resource successfully created (after POST). Location header has new URL.
  202 Accepted:         Request accepted for processing (but processing not complete yet).
  204 No Content:       Success but no response body (common for DELETE, PUT with no return value).
  206 Partial Content:  Partial response (for Range requests, video streaming).

━━━ 3xx — REDIRECTION ━━━
  301 Moved Permanently: Resource has permanently moved to a new URL. Browser updates bookmark.
  302 Found:             Temporary redirect. Use new URL for this request only.
  304 Not Modified:      Cached version is still valid — don't re-download.
  307 Temporary Redirect: Like 302 but preserves the HTTP method.
  308 Permanent Redirect: Like 301 but preserves the HTTP method.

━━━ 4xx — CLIENT ERROR (your fault) ━━━
  400 Bad Request:       Server can't understand the request (malformed JSON, missing required field).
  401 Unauthorized:      Not authenticated. Need to log in or provide a valid token.
  403 Forbidden:         Authenticated but not authorized. You don't have permission for this resource.
  404 Not Found:         The requested resource doesn't exist at that URL.
  405 Method Not Allowed: The URL exists but doesn't support this HTTP method (e.g., GET on a POST-only endpoint).
  409 Conflict:          Request conflicts with current state (e.g., creating a user that already exists).
  410 Gone:              Resource existed but has been permanently deleted.
  422 Unprocessable Entity: Request body is valid JSON but fails business validation (invalid email format).
  429 Too Many Requests: Rate limit exceeded. Slow down.

━━━ 5xx — SERVER ERROR (server's fault) ━━━
  500 Internal Server Error: Something broke on the server. Check server logs.
  501 Not Implemented:    Server doesn't support the functionality required.
  502 Bad Gateway:        Server acting as gateway received an invalid response from upstream server.
  503 Service Unavailable: Server is overloaded or down for maintenance.
  504 Gateway Timeout:    Gateway didn't get a response in time from upstream server.`,
        ascii: `Status code quick reference:

  2xx SUCCESS:                4xx CLIENT ERROR:
  ─────────────               ─────────────────
  200 OK                      400 Bad Request
  201 Created                 401 Unauthorized  (not logged in)
  204 No Content              403 Forbidden     (logged in, no permission)
  206 Partial Content         404 Not Found
                              429 Too Many Requests
  3xx REDIRECT:               
  ─────────────               5xx SERVER ERROR:
  301 Moved Permanently       ─────────────────
  302 Found (temporary)       500 Internal Server Error
  304 Not Modified            502 Bad Gateway
                              503 Service Unavailable
                              504 Gateway Timeout`,
      },
      {
        name: 'HTTP is Stateless — Cookies and Sessions',
        body: `HTTP is STATELESS: each request is completely independent.
The server has no memory of previous requests from the same client.

Problem: if HTTP is stateless, how does a website know you're logged in?
After logging in with request #1 → request #2 (clicking another page) looks like it came from a stranger.

Solutions: Cookies and Sessions.

COOKIES:
  A cookie is a small piece of data sent by the server to the browser.
  Browser stores the cookie and sends it back with EVERY subsequent request to that domain.
  Server reads the cookie and recognizes you.
  
  Set by server: Set-Cookie: session_id=abc123; HttpOnly; Secure; Max-Age=86400
  Sent by browser: Cookie: session_id=abc123

  Cookie attributes:
    HttpOnly:  cookie cannot be accessed by JavaScript (prevents XSS theft)
    Secure:    cookie only sent over HTTPS
    SameSite:  Strict/Lax/None — controls cross-site cookie sending (CSRF protection)
    Max-Age:   how long the cookie lives (seconds). Expired cookies are deleted.
    Domain:    which domains receive this cookie

SESSIONS:
  Instead of storing all user data in a cookie (insecure — client can see/edit it):
  Server stores session data server-side and gives client only a SESSION ID.
  Client stores the session_id in a cookie.
  Each request: browser sends session_id → server looks up full session data in database/memory.
  
  More secure: even if session_id is stolen, an attacker only gets an ID, not raw data.`,
        ascii: `Cookie-based authentication flow:

  1. Login:
  Client → POST /login {username, password}
  Server verifies → creates session
  Server → 200 OK + Set-Cookie: session_id=abc123; HttpOnly; Secure

  2. Subsequent requests:
  Client → GET /dashboard
           Cookie: session_id=abc123   ← browser auto-adds
  Server → looks up session abc123 → "Alice is logged in" → returns dashboard

  3. Logout:
  Server → clears session from database
  Server → Set-Cookie: session_id=; Max-Age=0  ← tells browser to delete cookie`,
      },
      {
        name: 'HTTP Versions — 1.0, 1.1, 2, 3',
        body: `HTTP has evolved significantly since its creation. Each version solved problems in the previous.

━━━ HTTP/1.0 (1996) ━━━
  One TCP connection per request-response.
  Every GET request opens new TCP, does handshake, gets response, closes TCP.
  Inefficient: a web page with 100 resources = 100 separate TCP connections.
  No persistent connections, no pipelining.

━━━ HTTP/1.1 (1997, still widely used) ━━━
  Persistent connections (keep-alive) by default: reuse the same TCP connection for multiple requests.
  Pipelining: send multiple requests without waiting for each response (but responses still in order).
  Chunked transfer encoding: send large responses in chunks.
  Host header: required, enables virtual hosting (multiple websites on one IP).
  Cache control, content negotiation, range requests added.
  Problem: Head-of-line (HOL) blocking — if request 1 is slow, requests 2,3,4 must wait.

━━━ HTTP/2 (2015) ━━━
  Binary protocol: not text-based anymore. Smaller, faster to parse.
  Multiplexing: multiple requests and responses simultaneously over ONE TCP connection, interleaved.
  No head-of-line blocking at HTTP level (but still exists at TCP level).
  Header compression (HPACK): reduces overhead of repetitive headers.
  Server push: server can proactively send resources before browser asks.
  Same port (443 for HTTPS), backwards compatible.

━━━ HTTP/3 (2022, growing adoption) ━━━
  Based on QUIC instead of TCP.
  QUIC runs over UDP, implements reliability and multiplexing at the application level.
  No TCP head-of-line blocking at all (packet loss in one stream doesn't affect others).
  Faster connection setup: 0-RTT and 1-RTT handshakes vs TCP+TLS's 2+ RTT.
  Better performance on lossy networks (mobile, congested Wi-Fi).`,
        ascii: `HTTP/1.1 vs HTTP/2 connections:

HTTP/1.1 — sequential, one at a time:
  TCP Conn 1: [Request 1 ──── Response 1]
  TCP Conn 2:                              [Request 2 ── Response 2]
  TCP Conn 3:                                                        [Request 3 ─ Response 3]
  
  (Or pipelining on same connection but still ordered — HOL blocking)

HTTP/2 — multiplexed, simultaneous:
  One TCP connection:
  Stream 1: [Req1──────────────────────────────────────Response 1]
  Stream 2:      [Req2──────────Response 2]
  Stream 3:           [Req3─Response 3]
  Stream 4:                [Req4──────────────────Response 4]
  
  All 4 streams interleaved on ONE connection. No waiting!`,
      },
      {
        name: 'HTTPS — HTTP + Security (TLS/SSL)',
        body: `HTTPS = HTTP + TLS (Transport Layer Security).
Every communication is ENCRYPTED end-to-end between browser and server.

Why HTTPS is necessary:
  HTTP sends everything in plain text.
  Anyone on the network (your ISP, coffee shop Wi-Fi owner, anyone between you and server) can read:
    Your login credentials.
    Your credit card number.
    Your private messages.
  
  With HTTPS, all data is encrypted before sending. Even if intercepted — just gibberish.

What TLS provides:
  Confidentiality: data is encrypted — only sender and receiver can read it.
  Integrity: data cannot be modified in transit without detection (MAC/HMAC).
  Authentication: you know you're really talking to google.com (not an imposter via SSL certificates).

SSL vs TLS:
  SSL (Secure Sockets Layer) was the original name. SSL 1.0, 2.0, 3.0.
  SSL is now deprecated and insecure. TLS 1.0 and 1.1 also deprecated.
  Current standard: TLS 1.2 and TLS 1.3.
  The term "SSL" is still commonly used colloquially even when TLS is meant.

TLS Handshake (simplified):
  1. Client Hello: "I support TLS 1.3, here are my cipher suites"
  2. Server Hello: "Let's use TLS_AES_256_GCM_SHA384"
  3. Server Certificate: "Here's my certificate proving I am google.com"
  4. Client verifies certificate against trusted Certificate Authorities (CAs)
  5. Key exchange (Diffie-Hellman): both sides derive the same encryption key WITHOUT sending it
  6. Encrypted communication begins

Digital Certificates:
  Issued by trusted Certificate Authorities (CA): Let's Encrypt, DigiCert, Comodo.
  Contains: domain name, public key, validity period, CA digital signature.
  Browser has a built-in list of trusted CAs.
  If the certificate is signed by a trusted CA → the domain is verified.`,
        ascii: `HTTP vs HTTPS — what an attacker sees:

HTTP (no encryption):
  Network packet content:
  "GET /login HTTP/1.1\r\nHost: bank.com\r\n\r\n
   username=alice&password=MyBankPassword123"
  ← attacker reads your password in plaintext!

HTTPS (encrypted):
  Network packet content:
  "xK8#&@!3*Lm9pQ2$vR7&wN4^
   Gf5!kZ1@nH6*jM3$cP8&bY9^
   aW2!dT5&hV8^qX1$eS6@iU3*"
  ← attacker sees only gibberish.
  
  Certificate validation:
  Browser: "Is this really google.com?"
  Certificate: "Yes. Signed by DigiCert (trusted CA)"
  Browser trusts it → green padlock ✓`,
      },
    ],
    formulas: [
      { label: 'HTTP default port', formula: '80 (HTTP), 443 (HTTPS)' },
      { label: 'Idempotent methods', formula: 'GET, PUT, DELETE, HEAD, OPTIONS — same result if called multiple times' },
      { label: 'Safe methods', formula: 'GET, HEAD, OPTIONS — do not modify server state' },
      { label: 'TLS versions', formula: 'TLS 1.2 and 1.3 are current. SSL and TLS 1.0/1.1 are deprecated.' },
    ],
    freqTypes: [
      {
        type: '401 vs 403 — what is the difference?',
        approach: 'Authentication vs authorization distinction.',
        example: {
          q: 'A user makes a request and gets 401. Then logs in and makes the same request and gets 403. Explain.',
          steps: [
            '401 Unauthorized = not authenticated. Server says "I don\'t know who you are. Log in first."',
            'After login, server knows who you are (authenticated).',
            '403 Forbidden = authenticated but not authorized. "I know who you are, but you don\'t have permission to do this."',
            'Example: a regular user trying to access /admin endpoint.',
          ],
          answer: '401 = who are you? 403 = I know who you are, but you can\'t do this.',
        },
      },
      {
        type: 'What is the difference between PUT and PATCH?',
        approach: 'Full replacement vs partial update.',
        example: {
          q: 'User resource has: {name: "Alice", age: 25, email: "alice@x.com"}. You only want to update the email.',
          steps: [
            'PUT /users/1 requires sending the COMPLETE object: {name:"Alice", age:25, email:"new@x.com"}',
            'If you send only {email:"new@x.com"} with PUT → name and age get DELETED (replaced with empty).',
            'PATCH /users/1 with {email:"new@x.com"} → only email is updated, other fields unchanged.',
          ],
          answer: 'Use PATCH for partial updates. Use PUT only when replacing the entire resource.',
        },
      },
    ],
  },


  // ============================================================
  // 8. FTP, SMTP, ARP, DHCP
  // ============================================================
  ftp_smtp: {
    title: 'FTP, SMTP, ARP, DHCP',
    why: 'These four protocols are foundational application and network layer protocols. FTP transfers files. SMTP sends email. ARP maps IPs to MACs. DHCP automatically assigns IPs. All four appear in networking exams and interviews.',
    concepts: [
      {
        name: 'FTP — File Transfer Protocol',
        body: `FTP (File Transfer Protocol) transfers files between a client and a server over a network.
It is one of the oldest internet protocols (defined in RFC 959, 1985).

Two modes of FTP:
  Active Mode: Client tells server its IP and port. Server INITIATES data connection.
  Passive Mode: Server tells client which port to connect to. Client initiates BOTH connections.
  Passive mode needed when client is behind NAT/firewall (common today).

FTP uses TWO separate TCP connections:
  Control connection: port 21 — carries commands (login, list, retrieve, store).
  Data connection:    port 20 (active) or dynamic (passive) — carries actual file data.

Commands:
  USER, PASS — authenticate
  LIST — list directory contents
  RETR filename — retrieve (download) a file
  STOR filename — store (upload) a file
  PWD — print working directory
  CWD dirname — change directory
  QUIT — close session

Problems with FTP:
  INSECURE: username, password, and file contents all sent in PLAIN TEXT.
  Anyone can sniff the network and steal credentials.
  
Secure alternatives:
  FTPS (FTP Secure): FTP + SSL/TLS encryption.
  SFTP (SSH File Transfer Protocol): file transfer over SSH (completely different protocol despite similar name).
  SCP (Secure Copy): simpler file copy over SSH.`,
        ascii: `FTP active mode connection:

  Client                              Server (port 21)
     │──── TCP connect ─────────────►port 21 (control)
     │──── USER alice ──────────────►
     │◄─── 331 Password required ────
     │──── PASS secret ─────────────►
     │◄─── 230 Login OK ─────────────
     │──── PORT 192.168.1.5,12,34 ──►  ← "connect back to me here"
     │──── RETR file.txt ───────────►
     │◄─── TCP connect from server ──  port 20 → client port (data)
     │◄─── file contents ────────────
     
  Two connections:
  Control (port 21): commands and responses
  Data (port 20): actual file transfer`,
      },
      {
        name: 'SMTP — Simple Mail Transfer Protocol',
        body: `SMTP (Simple Mail Transfer Protocol) is the protocol for SENDING email between mail servers.

Important clarification of email protocols:
  SMTP (port 25/587/465): used to SEND email — from your client to your server, and from server to server.
  POP3 (port 110/995):    used to RECEIVE email. Downloads messages to local device. Deletes from server.
  IMAP (port 143/993):    used to ACCESS email. Messages stay on server. Synced across devices.

How email travels from alice@gmail.com to bob@yahoo.com:
  1. Alice's email client connects to Gmail's SMTP server (smtp.gmail.com, port 587).
  2. Gmail SMTP authenticates Alice, accepts the message.
  3. Gmail's SMTP server looks up MX record for yahoo.com.
  4. Gmail's SMTP connects to Yahoo's SMTP server (mx.yahoo.com, port 25).
  5. Gmail delivers the email to Yahoo's server.
  6. Bob's email client uses IMAP/POP3 to retrieve from Yahoo's server.

SMTP conversation:
  EHLO: "Hello, I'm client X" (extended HELO)
  MAIL FROM: sender's address
  RCPT TO: recipient's address
  DATA: start of message body, end with a line containing only "."
  QUIT: end session

Port 25: server-to-server SMTP (unencrypted, filtered by ISPs to prevent spam).
Port 587: client-to-server submission (with STARTTLS encryption, requires authentication).
Port 465: SMTP over SSL/TLS (legacy but still used).

Email security protocols:
  SPF (Sender Policy Framework): TXT DNS record listing authorized sending servers.
  DKIM (DomainKeys Identified Mail): cryptographic email signature added by sending server.
  DMARC: policy specifying what to do if SPF/DKIM fails (quarantine, reject, report).`,
        ascii: `Email delivery path:

  alice@gmail.com                              bob@yahoo.com
      │                                              │
  Alice's                 Internet                Bob's
  Email App ──SMTP──► Gmail SMTP ──SMTP──► Yahoo SMTP ◄──IMAP── Email App
             (587)        │                    │             (993)
                     (authenticates        (receives
                       Alice)               message,
                                           stores for Bob)
  
  Port 587: client → own mail server (authenticated submission)
  Port 25:  mail server → mail server (relay between domains)
  Port 993: IMAP over TLS to retrieve messages`,
      },
      {
        name: 'ARP — Address Resolution Protocol',
        body: `ARP (Address Resolution Protocol) resolves an IP address to a MAC address on the local network.

Why is this needed?
  The Network Layer (IP) routes packets using IP addresses.
  The Data Link Layer (Ethernet) delivers frames using MAC addresses.
  To send an Ethernet frame, the sender needs the RECIPIENT'S MAC ADDRESS.
  If you only know the recipient's IP address, how do you find its MAC?
  Answer: ARP.

ARP is a Layer 2.5 protocol — it bridges Layer 2 (Data Link) and Layer 3 (Network).

How ARP works:
  Device A knows: "I need to send a packet to 192.168.1.5. What's its MAC?"
  
  1. Device A sends an ARP REQUEST broadcast to the entire local network:
     "Who has IP 192.168.1.5? Tell 192.168.1.2 (my MAC)."
     Destination MAC: FF:FF:FF:FF:FF:FF (broadcast — everyone receives it).
  
  2. Every device on the network receives the broadcast.
  3. Device with IP 192.168.1.5 sends an ARP REPLY (unicast) to Device A:
     "I have 192.168.1.5. My MAC is AA:BB:CC:DD:EE:FF."
  
  4. Device A stores the result in its ARP CACHE (temporary table).
     ARP cache entry: 192.168.1.5 → AA:BB:CC:DD:EE:FF (expires after a few minutes).
  
  5. Device A builds the Ethernet frame with the correct destination MAC.

ARP Cache:
  To avoid broadcasting ARP every time, devices cache ARP results.
  Entries expire (default 2 minutes on most OS) to handle IP changes.
  View ARP cache: arp -a (Windows/Linux).

Gratuitous ARP:
  A device sends an ARP reply WITHOUT a prior request.
  Used to announce itself when it comes online, or to update other devices' caches.
  Also used by load balancers during failover.

ARP Spoofing (ARP Poisoning) — a security attack:
  Attacker sends fake ARP replies: "I have IP 192.168.1.1 (the gateway). My MAC is ATTACKER_MAC."
  Victim updates its ARP cache with the wrong MAC.
  All victim's traffic to the gateway now goes to the ATTACKER (man-in-the-middle attack).`,
        ascii: `ARP in action — finding MAC for 192.168.1.5:

  Device A (192.168.1.2)          Local Network (broadcast domain)
     │                            │
     │── ARP Request (broadcast)──►│──► Everyone on network
     │   "Who has 192.168.1.5?"   │   
     │                            │   Device B (192.168.1.5) receives it
     │                            │
     │◄── ARP Reply (unicast) ─────│◄── Device B
         "192.168.1.5 is at AA:BB:CC:DD:EE:FF"

  Device A's ARP cache (after):
  192.168.1.1  →  Router_MAC   (expires in 2 min)
  192.168.1.5  →  AA:BB:CC:DD:EE:FF  (expires in 2 min)`,
      },
      {
        name: 'DHCP — Dynamic Host Configuration Protocol',
        body: `DHCP (Dynamic Host Configuration Protocol) automatically assigns IP addresses and network configuration to devices.

Without DHCP:
  Every device needs manual IP configuration: IP address, subnet mask, default gateway, DNS servers.
  For 1,000 devices — 1,000 manual configurations. Any mistake causes problems.
  Impossible in networks with mobile devices joining and leaving constantly.

With DHCP:
  Device connects to network → automatically gets IP, subnet mask, gateway, DNS in seconds.
  Works for Wi-Fi, wired, VPN, any network.

DHCP DORA process (4 steps):
  D — DISCOVER: Client broadcasts "I need an IP address! Anyone there?"
  O — OFFER: DHCP server responds with an IP address offer.
  R — REQUEST: Client broadcasts "I accept this offer from THIS server."
  A — ACKNOWLEDGE: Server confirms "IP is yours. Lease expires in X hours."

DHCP uses UDP:
  Client port: 68. Server port: 67.
  Uses BROADCAST because client has no IP yet (can't unicast).

DHCP Lease:
  The IP is not permanent — it's a LEASE with a duration (typically 24 hours or 7 days).
  Before lease expires, client renews it (at 50% of lease time by default).
  If client doesn't renew, IP returns to the pool for reuse.
  This is how the same IP address can be used by different devices over time.

DHCP provides:
  IP address
  Subnet mask
  Default gateway (router)
  DNS server addresses
  Lease duration
  (optionally) NTP server, domain name, etc.`,
        ascii: `DHCP DORA process:

  Client (no IP)              DHCP Server (e.g., your router)
     │                              │
     │── DISCOVER (broadcast) ─────►│  "Anyone have an IP for me?"
     │   src: 0.0.0.0               │  dst: 255.255.255.255
     │                              │
     │◄── OFFER ────────────────────│  "Here, take 192.168.1.50/24,
     │                              │   gateway 192.168.1.1,
     │                              │   DNS 8.8.8.8, lease 24h"
     │                              │
     │── REQUEST (broadcast) ──────►│  "I'll take the offer from you"
     │                              │  (broadcast so other servers know)
     │                              │
     │◄── ACK ──────────────────────│  "Confirmed! 192.168.1.50 is yours
     │                              │   for 24 hours."
     │                              │
  Client now has:
  IP: 192.168.1.50
  Mask: 255.255.255.0
  Gateway: 192.168.1.1
  DNS: 8.8.8.8`,
      },
      {
        name: 'Protocol Summary Table',
        body: `Protocol  │ Layer  │ Port(s)        │ Transport│ Purpose
──────────┼────────┼────────────────┼──────────┼─────────────────────────────────────────
FTP       │ L7     │ 21(ctrl),20(data)│ TCP    │ File transfer (insecure)
FTPS      │ L7     │ 990/21         │ TCP      │ FTP over TLS (secure)
SFTP      │ L7     │ 22             │ TCP      │ File transfer over SSH (secure)
SMTP      │ L7     │ 25, 587, 465   │ TCP      │ Send email between servers/clients
POP3      │ L7     │ 110, 995(SSL)  │ TCP      │ Receive email (download and delete)
IMAP      │ L7     │ 143, 993(SSL)  │ TCP      │ Access email (stay on server)
HTTP      │ L7     │ 80             │ TCP      │ Web browsing (unencrypted)
HTTPS     │ L7     │ 443            │ TCP      │ Web browsing (TLS encrypted)
DNS       │ L7     │ 53             │ UDP/TCP  │ Domain name to IP resolution
DHCP      │ L7     │ 67(srv),68(clt)│ UDP      │ Auto IP address assignment
SSH       │ L7     │ 22             │ TCP      │ Secure remote login / tunneling
Telnet    │ L7     │ 23             │ TCP      │ Remote login (insecure, no encryption)
SNMP      │ L7     │ 161, 162       │ UDP      │ Network device monitoring
ARP       │ L2.5   │ N/A            │ N/A      │ IP → MAC address resolution
ICMP      │ L3     │ N/A            │ N/A      │ Error reporting, ping, traceroute`,
      },
    ],
    formulas: [
      { label: 'FTP ports', formula: 'Port 21 (control), Port 20 (active data), Dynamic port (passive data)' },
      { label: 'SMTP ports', formula: 'Port 25 (server-to-server), Port 587 (submission/TLS), Port 465 (SSL)' },
      { label: 'DHCP ports', formula: 'Server: UDP 67, Client: UDP 68' },
      { label: 'ARP broadcast MAC', formula: 'FF:FF:FF:FF:FF:FF — sent to all devices on local network' },
      { label: 'DHCP DORA', formula: 'Discover → Offer → Request → Acknowledge' },
    ],
    freqTypes: [
      {
        type: 'How does ARP work? What is an ARP spoofing attack?',
        approach: 'Explain normal operation, then how an attacker poisons the cache.',
        example: {
          q: 'Attacker sends a fake ARP reply saying "192.168.1.1 is at ATTACKER_MAC". What happens?',
          steps: [
            'Victim receives ARP reply, updates ARP cache: 192.168.1.1 → ATTACKER_MAC.',
            'Victim thinks gateway is at ATTACKER_MAC.',
            'All victim\'s internet-bound traffic goes to attacker instead of real router.',
            'Attacker reads/modifies traffic then forwards to real router (MITM).',
            'Victim has no idea — network still works but attacker sees everything.',
          ],
          answer: 'ARP spoofing = MITM attack via fake ARP replies. Fix: static ARP entries, ARP inspection on switches.',
        },
      },
    ],
  },


  // ============================================================
  // 9. FLOW CONTROL & CONGESTION CONTROL
  // ============================================================
  flow_congestion: {
    title: 'Flow & Congestion Control',
    why: 'Flow control and congestion control are how TCP ensures reliability without collapsing the network. These mechanisms are asked in depth in OS, CN, and system design interviews. Understanding the difference between the two is critical.',
    concepts: [
      {
        name: 'Two Different Problems — Two Different Solutions',
        body: `Before diving in, understand the CRITICAL DISTINCTION:

FLOW CONTROL solves the RECEIVER overload problem:
  "The sender is sending faster than the RECEIVER can process."
  The receiver's buffer fills up, incoming packets get dropped.
  Solution: Receiver tells sender to slow down — "sliding window."

CONGESTION CONTROL solves the NETWORK overload problem:
  "Too many senders are pumping data into the network simultaneously."
  Router buffers fill up, packets are dropped.
  Solution: Sender detects network congestion and self-limits — "congestion window."

Both use WINDOW-BASED rate limiting, but they address different problems.
TCP's actual send rate = min(flow_control_window, congestion_window).

Real-world analogy:
  Flow control: Your friend says "I'm reading your texts too fast, slow down!"
  Congestion control: The cellular tower is overloaded — everybody slow down or nobody gets through!`,
        ascii: `Where each problem occurs:

  Sender ──────────────────────────────► Receiver
  (fast)   [Router] [Router] [Router]    (slow)
                                           │
  Flow control:                            │
  Problem is HERE at the receiver. ────────┘
  Receiver's buffer is full.
  
  Congestion control:
  Problem is HERE in the network.
       │
  [Router] ← buffer overflowing. Too many senders.`,
      },
      {
        name: 'Flow Control — Sliding Window in Depth',
        body: `RECEIVE WINDOW (rwnd):
  The receiver advertises its available buffer space in the TCP WINDOW field of every ACK.
  The sender must not have more unacknowledged bytes in flight than rwnd.

How it works step by step:

1. Receiver's buffer = 65,536 bytes (initially all empty, all available).
   First ACK sent: Window = 65536.

2. Sender sends 16,384 bytes (16KB).
   Sender has 16,384 bytes in flight.

3. Receiver gets 16,384 bytes. Buffer now has 16,384 bytes waiting for app to read.
   Available buffer = 65,536 − 16,384 = 49,152.
   Next ACK: Window = 49152.
   
4. Application reads 8,192 bytes from buffer.
   Available buffer = 49,152 + 8,192 = 57,344.
   Next ACK: Window = 57344. (Sender can send 8KB more.)

5. Application is busy (slow). Buffer fills up.
   Sender sends more: available buffer = 0.
   ACK: Window = 0. Sender MUST STOP.

6. Zero-Window state:
   Sender pauses all data transmission.
   Sender sends ZERO-WINDOW PROBE packets periodically (small probes to check if window opened).
   When app reads data and buffer frees up: ACK with Window = something. Sender resumes.

WINDOW SCALING (RFC 7323):
  16-bit window = max 65,535 bytes.
  Modern high-bandwidth, high-latency links need larger windows (gigabits in flight).
  Window Scaling option: multiply the window field by a scale factor (up to 2^14).
  Maximum window with scaling: 65,535 × 2^14 = ~1 GB.`,
        ascii: `Flow control — zero window scenario:

  Time →
  
  Sender:  [sends 64KB] ──────────────► Receiver buffer: [64KB full]
           "Window=0 from receiver"     App not reading fast enough
           [PAUSED — cannot send]
           
  Meanwhile receiver's app reads 32KB:
  Receiver buffer: [32KB left]
  Receiver sends:  ACK + Window=32768  ← "32KB free now!"
  
  Sender:  [resumes, sends up to 32KB more]
           ──────────────────────────►
  
  Key point: Window = 0 → sender MUST pause (no data). Only zero-window probes allowed.`,
      },
      {
        name: 'Congestion Control — The Full Algorithm',
        body: `TCP detects network congestion by watching for:
  Timeout (retransmission timer expires): severe congestion signal.
  3 duplicate ACKs (fast retransmit): mild congestion signal.

TCP manages a CONGESTION WINDOW (cwnd) — self-imposed limit on bytes in flight.
Actual rate = min(cwnd, rwnd).

━━━ PHASE 1: SLOW START ━━━
  Objective: find the available bandwidth quickly but carefully.
  Initial cwnd = 1 MSS (Maximum Segment Size, typically 1460 bytes).
  
  For every ACK received: cwnd += 1 MSS.
  Result: cwnd DOUBLES every RTT. Exponential growth.
  
  cwnd: 1 → 2 → 4 → 8 → 16 → 32 ...
  
  Why "slow" start? Starts slow (cwnd=1) but grows fast (exponential).
  Historically, starting at full speed would collapse the network.
  
  Stop condition: cwnd reaches ssthresh (slow start threshold).
  Initial ssthresh is often 64KB or set by SYN-ACK.

━━━ PHASE 2: CONGESTION AVOIDANCE ━━━
  Objective: probe for more bandwidth carefully.
  cwnd grows LINEARLY: +1 MSS per RTT.
  Equation: cwnd += (MSS × MSS) / cwnd for each ACK (approximates +1 MSS per RTT).
  
  Continues until packet loss detected.

━━━ EVENT A: TIMEOUT (severe loss) ━━━
  ssthresh = cwnd / 2    (save half of current window as new threshold)
  cwnd = 1 MSS           (back to the beginning — dramatic response)
  Restart Slow Start from cwnd=1.

━━━ EVENT B: 3 DUPLICATE ACKs (mild loss — Fast Recovery) ━━━
  ssthresh = cwnd / 2
  cwnd = ssthresh + 3 MSS    (fast retransmit + enter fast recovery)
  Retransmit the lost segment immediately.
  For each additional duplicate ACK: cwnd += 1 MSS (inflate window).
  When new ACK arrives: cwnd = ssthresh, enter Congestion Avoidance.
  
  Fast Recovery was added in TCP Reno. It avoids the slow start restart for mild loss.`,
        ascii: `TCP Congestion Control state machine:

  cwnd
   │                      ╱ Congestion Avoidance (linear)
   │                    ╱
  ssthresh─────────────╱ ← switches to linear here
   │               ╱
   │             ╱ Slow Start (exponential)
   │           ╱
   │         ╱
   1 ──────╱─────────────────────────────────────► time
   
   Event A (timeout):         cwnd → 1, ssthresh = cwnd/2, restart slow start
   Event B (3 dup ACKs):      cwnd → ssthresh, skip slow start (fast recovery)

Example trace:
  RTT 1: cwnd=1   [Slow Start]
  RTT 2: cwnd=2
  RTT 3: cwnd=4
  RTT 4: cwnd=8
  RTT 5: cwnd=16 = ssthresh → switch to Congestion Avoidance
  RTT 6: cwnd=17
  RTT 7: cwnd=18
  ...
  RTT N: 3 dup ACKs! ssthresh=cwnd/2, cwnd=ssthresh (Fast Recovery)`,
      },
      {
        name: 'Flow Control vs Congestion Control — Side by Side',
        body: `Feature              │ Flow Control                  │ Congestion Control
─────────────────────│───────────────────────────────│─────────────────────────────────────────
Problem it solves    │ Receiver overload              │ Network overload
Who controls it      │ Receiver (tells sender limit)  │ Sender (self-imposes limit)
Mechanism            │ Receive window (rwnd)          │ Congestion window (cwnd)
Signal               │ Window field in every ACK      │ Packet loss (timeout or dup ACKs)
Reaction to problem  │ Sender stops when window=0     │ Sender reduces cwnd, slows down
Affected by          │ Receiver buffer size           │ Router queue depth, network bandwidth
Algorithm            │ Sliding window                 │ Slow Start + Congestion Avoidance + Fast Recovery
Actual send limit    │ min(cwnd, rwnd)               │ min(cwnd, rwnd)`,
      },
      {
        name: 'Other Flow Control Mechanisms (Data Link Layer)',
        body: `Flow control also exists at the Data Link Layer (Layer 2), not just TCP.

STOP AND WAIT:
  Sender sends ONE frame. Stops. Waits for ACK.
  After ACK received → sends next frame.
  Very simple but very inefficient: link is idle while waiting.
  Efficiency = T_transmission / (T_transmission + 2 × T_propagation)

SLIDING WINDOW (at Data Link Layer):
  Same concept as TCP but for frames on a single link.
  Sender can have up to W frames in flight without waiting for ACKs.
  
  Go-Back-N (GBN):
    Window size = N. If frame i is lost, ALL frames from i onward are retransmitted.
    Simple but wasteful (resends correct frames too).
    Receiver discards out-of-order frames.
    
  Selective Repeat (SR):
    Window size = N/2 (for correctness with sequence number space).
    Only the LOST frame is retransmitted. Out-of-order frames are buffered.
    More efficient but needs larger receiver buffers.`,
        ascii: `Stop and Wait vs Sliding Window efficiency:

Stop and Wait (W=1):
  ──────────                    ──────
  Sender  [Frame 1] ────────────► [ACK]
  Link:    ←── idle time ─────►

  Efficiency: low. RTT is mostly wasted.

Sliding Window (W=4):
  ──────────                         ──────
  [F1][F2][F3][F4] ─────────────────►
                   [ACK1][ACK2][ACK3] ◄─────
  [F5][F6][F7][F8] ─────────────────►
  
  4 frames in flight → 4× more efficient than stop-and-wait!`,
      },
    ],
    formulas: [
      { label: 'TCP send rate', formula: 'min(cwnd, rwnd)' },
      { label: 'Slow start growth', formula: 'cwnd doubles each RTT (exponential)' },
      { label: 'Congestion avoidance growth', formula: 'cwnd += 1 MSS per RTT (linear)' },
      { label: 'Timeout response', formula: 'ssthresh = cwnd/2, cwnd = 1 MSS' },
      { label: '3 dup ACK response', formula: 'ssthresh = cwnd/2, cwnd = ssthresh (fast recovery)' },
      { label: 'Stop and wait efficiency', formula: 'T_frame / (T_frame + 2 × T_propagation)' },
    ],
    freqTypes: [
      {
        type: 'What is the difference between flow control and congestion control?',
        approach: 'Identify what each protects, who controls it, and the mechanism.',
        example: {
          q: 'A TCP sender is throttled down. Is it flow control or congestion control? How do you tell?',
          steps: [
            'Check rwnd: if receiver advertised window=0, it\'s flow control (receiver is full).',
            'Check packet loss: if timeout or 3 dup ACKs triggered a cwnd reduction, it\'s congestion control.',
            'In practice, both can be active simultaneously — actual rate = min(cwnd, rwnd).',
            'Flow control = receiver-driven. Congestion control = network-driven, sender self-imposes.',
          ],
          answer: 'Flow control = receiver buffer full, receiver says stop. Congestion control = network dropping packets, sender backs off.',
        },
      },
    ],
  },


  // ============================================================
  // 10. NETWORK SECURITY BASICS
  // ============================================================
  network_security: {
    title: 'Network Security Basics',
    why: 'Network security is asked in every serious interview. Firewalls, encryption, common attacks (DoS, MITM, SQL injection), VPNs, and intrusion detection — you must know the principles, mechanisms, and defenses.',
    concepts: [
      {
        name: 'Why Network Security? The Threat Landscape',
        body: `The internet was designed for OPENNESS and CONNECTIVITY, not security.
In the early days, only universities and research labs used it — everyone was trusted.
Today, billions of devices connect from homes, offices, and hostile environments.

Categories of threats:

PASSIVE ATTACKS — attacker observes but doesn't modify:
  Eavesdropping (sniffing): capturing network traffic to steal sensitive data.
  Traffic analysis: even if encrypted, patterns reveal who communicates with whom, when, how much.

ACTIVE ATTACKS — attacker modifies or disrupts:
  Masquerade: pretend to be a different user or system.
  Replay attack: capture legitimate packets, replay them later.
  Man-in-the-Middle (MITM): intercept and possibly alter communication.
  Denial of Service (DoS): overwhelm a system to make it unavailable.
  Modification: alter data in transit.

INSIDER THREATS:
  Authorized users who misuse access intentionally or accidentally.
  Often harder to detect than external attacks.

Security goals (CIA Triad):
  Confidentiality: only authorized parties can read the data.
  Integrity: data hasn't been tampered with in transit or storage.
  Availability: systems and data are accessible when needed.

AAA Security framework:
  Authentication: prove who you are (password, certificate, biometric).
  Authorization: determine what you're allowed to do (access control lists, roles).
  Accounting: log what was done (audit trail).`,
        ascii: `CIA Triad:

               Confidentiality
              (only right people
                 can read data)
              /
             /
            ●
           / \\
          /   \\
         ●─────●
        /       \\
  Integrity   Availability
  (data not    (systems work
  tampered)     when needed)
  
  All three must be maintained simultaneously.
  A system that's confidential but unavailable (crashed) fails the CIA triad.`,
      },
      {
        name: 'Firewalls — Network Traffic Gatekeeper',
        body: `A firewall is a network security device (hardware or software) that monitors and controls incoming and outgoing network traffic based on predetermined security rules.

Think of a firewall as a security guard at the entrance of a building:
  "Only employees with valid badges (authorized traffic) may enter."
  "No one carrying weapons (malicious packets) gets through."

Where firewalls are placed:
  Between the internet and an internal network (perimeter firewall).
  Between network segments within an organization (internal segmentation).
  On individual computers (host-based firewall — Windows Firewall, iptables on Linux).

Types of firewalls:

PACKET FILTER FIREWALL (Stateless):
  Inspects each packet in isolation.
  Rules based on: source/destination IP, source/destination port, protocol (TCP/UDP).
  Does NOT remember previous packets — no connection state.
  Fast but limited. Cannot detect attacks spread across multiple packets.
  Example rule: "Block all TCP traffic to port 23 (Telnet). Allow port 22 (SSH)."

STATEFUL INSPECTION FIREWALL:
  Tracks the STATE of network connections.
  Maintains a state table: knows which TCP connections are established.
  Can block packets that don't belong to any known connection.
  Much more secure than stateless. Modern standard.
  Example: automatically allows return traffic for outbound connections.

APPLICATION LAYER FIREWALL (WAF — Web Application Firewall):
  Inspects the content of application-layer data (HTTP, SMTP, FTP).
  Can detect SQL injection, XSS, suspicious URL patterns.
  More CPU-intensive but much more powerful.
  Example: blocks HTTP requests containing "' OR 1=1" (SQL injection attempt).

NEXT-GENERATION FIREWALL (NGFW):
  Combines stateful inspection + application awareness + deep packet inspection + IDS/IPS.
  Can identify applications regardless of port (e.g., block Facebook even on port 443).

Firewall rules (ACLs — Access Control Lists):
  Ordered list of rules. First matching rule wins.
  Each rule: permit/deny + source_IP + destination_IP + protocol + port.
  Implicit deny at end: anything not explicitly permitted is denied.`,
        ascii: `Firewall placement:

  Internet ──────────────────────────────────────────────
                                │
                         ┌──────────────┐
                         │   Firewall   │  ← Perimeter firewall
                         │ (only port 80│
                         │ and 443 in)  │
                         └──────────────┘
                                │
                    Internal Network (DMZ)
                         ┌──────────────┐
                         │  Web Server  │
                         │  Mail Server │
                         └──────────────┘
                                │
                         ┌──────────────┐
                         │   Firewall   │  ← Internal firewall
                         └──────────────┘
                                │
                   ┌────────────────────────┐
                   │  Secure Internal LAN   │
                   │  HR, Finance, R&D      │
                   └────────────────────────┘`,
      },
      {
        name: 'Common Network Attacks',
        body: `━━━ DoS — Denial of Service ━━━
  Overwhelm a target system with so much traffic/requests that it cannot serve legitimate users.
  
  SYN Flood: Send millions of SYN packets but never complete the handshake.
    Server allocates memory for each half-open connection → runs out of memory → crashes.
  
  ICMP Flood (Ping Flood): Send millions of ICMP echo requests → consume bandwidth.
  
  HTTP Flood: Send millions of HTTP GET requests → exhaust web server resources.

━━━ DDoS — Distributed Denial of Service ━━━
  Same as DoS but the attack comes from THOUSANDS of compromised machines (botnet).
  Much harder to block — traffic from millions of different IPs.
  Modern DDoS attacks reach hundreds of Gbps.

━━━ Man-in-the-Middle (MITM) ━━━
  Attacker intercepts communication between two parties.
  Both parties think they're talking to each other — actually talking to the attacker.
  
  Methods: ARP spoofing, DNS spoofing, rogue Wi-Fi hotspot, SSL stripping.
  
  Defense: TLS/HTTPS (certificate verification prevents impersonation).

━━━ Phishing ━━━
  Fake emails/websites trick users into providing credentials.
  "Your bank account is suspended. Click here to verify." → fake bank login page.
  Defense: user education, email filtering, multi-factor authentication.

━━━ SQL Injection ━━━
  Attacker inserts SQL code into an input field, manipulating the database query.
  Input: ' OR '1'='1  → if unsanitized: SELECT * FROM users WHERE username='' OR '1'='1'
  Returns all users! Or: DROP TABLE users; — deletes the database!
  Defense: parameterized queries/prepared statements, input validation.

━━━ Cross-Site Scripting (XSS) ━━━
  Attacker injects malicious JavaScript into a web page that other users see.
  The script runs in victims' browsers, stealing cookies or performing actions.
  Defense: output encoding, Content Security Policy (CSP), input validation.

━━━ Port Scanning ━━━
  Systematically probe a host's ports to find which services are running.
  Not an attack by itself — reconnaissance. Tells attacker what to target.
  Defense: firewalls, hiding service banners, closing unnecessary ports.`,
        ascii: `SYN Flood attack:

  Attacker (spoofed IPs)          Target Server
     │── SYN (IP=1.1.1.1) ──────►│ allocates memory, waits for ACK
     │── SYN (IP=2.2.2.2) ──────►│ allocates memory, waits for ACK
     │── SYN (IP=3.3.3.3) ──────►│ allocates memory, waits for ACK
     │   (millions of SYNs!)      │
     │   (no ACKs ever sent)      │ MEMORY EXHAUSTED
                                  │ Cannot accept legitimate connections!
  
  Defense: SYN cookies — server sends a special SYN-ACK with a cookie
  encoded in the sequence number. No state stored until ACK arrives.`,
      },
      {
        name: 'Encryption in Networks',
        body: `Encryption transforms readable data (plaintext) into unreadable data (ciphertext) that only authorized parties can decrypt.

SYMMETRIC ENCRYPTION:
  Same key for encryption and decryption.
  Fast — suitable for bulk data encryption.
  Problem: how do two parties securely share the key over an insecure channel?
  Algorithms: AES (Advanced Encryption Standard — most used), DES (old, broken), 3DES.
  
  AES-128: 128-bit key. AES-256: 256-bit key. AES-256 is the gold standard.

ASYMMETRIC ENCRYPTION (Public Key Cryptography):
  Two keys: PUBLIC key (share with everyone) and PRIVATE key (keep secret).
  Encrypt with PUBLIC key → only PRIVATE key can decrypt.
  Sign with PRIVATE key → anyone with PUBLIC key can verify the signature.
  
  Much slower than symmetric. Used for:
  Key exchange (TLS handshake).
  Digital signatures (verify who sent data).
  Certificate verification.
  
  Algorithms: RSA, ECC (Elliptic Curve Cryptography), Diffie-Hellman.

HYBRID ENCRYPTION (what TLS actually does):
  Use asymmetric crypto to securely exchange a symmetric session key.
  Use symmetric crypto (AES) for all actual data (fast).
  Best of both worlds.

HASHING (NOT encryption — one-way):
  Hash function: any input → fixed-size output (digest).
  Cannot reverse: given hash, cannot recover original input.
  Same input → always same hash.
  Even tiny change → completely different hash.
  Used for: password storage, data integrity verification, digital signatures.
  Algorithms: SHA-256, SHA-3, MD5 (broken, don't use for security).`,
        ascii: `Encryption types:

Symmetric (AES):
  Plaintext ──[AES-256 + same key]──► Ciphertext
  Ciphertext ──[AES-256 + same key]──► Plaintext
  
  Key: "MySe1cretK3yXXXXXXXXXXXXXXXX"  ← both sides have this

Asymmetric (RSA):
  Encrypt:   Plaintext + Bob's_PUBLIC_key ──► Ciphertext (only Bob can read)
  Decrypt:   Ciphertext + Bob's_PRIVATE_key ──► Plaintext
  
  Sign:      Message + Alice's_PRIVATE_key ──► Signature
  Verify:    Message + Signature + Alice's_PUBLIC_key ──► Valid/Invalid

TLS hybrid approach:
  1. Asymmetric: client and server exchange a "pre-master secret" securely
  2. Both derive same symmetric session key from pre-master secret
  3. All data encrypted with AES (symmetric) using that session key`,
      },
      {
        name: 'VPN — Virtual Private Network',
        body: `A VPN creates an ENCRYPTED TUNNEL between your device and a VPN server.
All your internet traffic travels through this tunnel — encrypted and routed through the VPN server.

Why use a VPN?
  Privacy: your ISP sees encrypted traffic to VPN server — not your actual destinations.
  Security on public Wi-Fi: all traffic encrypted — coffee shop Wi-Fi owner cannot sniff it.
  Remote access: employees securely access company internal network from home.
  Geo-blocking bypass: appear to be in a different country (VPN server's location).

How it works:
  1. Your device establishes an encrypted connection to the VPN server.
  2. All your packets are ENCAPSULATED and ENCRYPTED before leaving your device.
  3. VPN server decrypts and forwards to actual destination.
  4. Response comes back to VPN server, re-encrypted, sent back to you.
  5. Your actual IP is hidden from destination websites — they see VPN server's IP.

VPN protocols:
  OpenVPN: open-source, highly configurable, very secure. Runs on UDP or TCP.
  WireGuard: modern, minimal code, very fast, strong cryptography. Default on many VPNs.
  IPSec: widely used for site-to-site VPNs. Two modes: tunnel (full packet) or transport (payload only).
  L2TP/IPSec: older combination. L2TP creates tunnel, IPSec provides encryption.
  PPTP: very old, insecure. Avoid.

Site-to-Site VPN:
  Connects two entire OFFICE NETWORKS over the internet securely.
  Employees at branch office can access HQ systems as if on the same LAN.
  Router-to-router encrypted tunnel.`,
        ascii: `VPN tunnel:

  Your Device                VPN Server           Internet
  192.168.1.5               203.0.113.10          
       │                         │
       │──── Encrypted Tunnel ───│──────────────────► www.google.com
       │     (all traffic inside)│                    (sees VPN server IP)
       
  Without VPN:
  Your Device → ISP (can read your traffic) → google.com (sees your IP)
  
  With VPN:
  Your Device → ISP (sees only encrypted blob to 203.0.113.10) → VPN Server → google.com (sees 203.0.113.10)
  
  Your real IP: hidden from google.com
  Your data: unreadable to ISP`,
      },
      {
        name: 'IDS and IPS — Intrusion Detection and Prevention',
        body: `INTRUSION DETECTION SYSTEM (IDS):
  Monitors network traffic for suspicious activity.
  DETECTS and ALERTS — does not block.
  Passive — sits out-of-band, reads a copy of traffic.
  
  Analogy: security camera. Records events and alerts, doesn't stop intruders.

INTRUSION PREVENTION SYSTEM (IPS):
  Same as IDS but can BLOCK suspicious traffic in real-time.
  Active — sits inline (all traffic flows through it).
  Blocks malicious packets before they reach the target.
  
  Analogy: security guard. Stops intruders at the door.

Detection methods:
  Signature-based: compare traffic against database of known attack patterns.
    Fast and accurate for known attacks.
    Cannot detect new (zero-day) attacks.
  
  Anomaly-based: learn normal behavior baseline, flag deviations.
    Can detect new attacks.
    More false positives (normal unusual behavior flagged as suspicious).
  
  Stateful protocol analysis: verify protocols follow their specifications.
    HTTP requests that don't follow HTTP spec? Flag it.

HIDS vs NIDS:
  HIDS (Host-based IDS): runs on individual hosts. Monitors system calls, log files, file changes.
  NIDS (Network-based IDS): monitors network traffic for all hosts. Deployed at network choke points.`,
        ascii: `IDS vs IPS placement:

  IDS (out-of-band):
  Traffic ──────────────────────────────────────► Server
               │ (copy of traffic)
               ▼
             IDS  → alert to admin
  (doesn't stop anything, just monitors)

  IPS (inline):
  Traffic ─────────────────────► IPS ──────────────► Server
                                  │
                  [suspicious?] ──► DROP packet
                  [normal?]     ──► FORWARD packet
  (actually blocks malicious traffic)`,
      },
    ],
    formulas: [
      { label: 'CIA Triad', formula: 'Confidentiality + Integrity + Availability' },
      { label: 'AAA Framework', formula: 'Authentication + Authorization + Accounting' },
      { label: 'Symmetric encryption speed', formula: 'AES: ~1 GB/s in software. RSA: ~10 KB/s. Hybrid = best of both.' },
      { label: 'Defense against SYN flood', formula: 'SYN cookies: stateless validation without memory allocation until ACK received' },
    ],
    freqTypes: [
      {
        type: 'What is a Man-in-the-Middle attack and how does HTTPS prevent it?',
        approach: 'Explain the attack, then how TLS certificates break it.',
        example: {
          q: 'Attacker intercepts traffic between browser and bank.com. How does HTTPS stop this?',
          steps: [
            'Without HTTPS: attacker sees everything in plaintext. Can read/modify.',
            'With HTTPS: attacker intercepts encrypted traffic — sees only gibberish.',
            'But attacker could set up fake TLS and present its own certificate for bank.com.',
            'Browser checks certificate: "Is this signed by a trusted CA?"',
            'Attacker doesn\'t have bank.com\'s private key → cannot forge a valid certificate.',
            'Browser gets an untrusted certificate error → warns user → MITM blocked.',
          ],
          answer: 'HTTPS prevents MITM via certificate authentication. Attacker cannot impersonate the server without a CA-signed certificate for that domain.',
        },
      },
      {
        type: 'Difference between IDS and IPS',
        approach: 'Detection only vs active blocking, inline vs out-of-band.',
        example: {
          q: 'Your company gets a network attack but the IDS alerts come minutes after damage is done. What\'s missing?',
          steps: [
            'IDS is passive — monitors and alerts but doesn\'t block traffic.',
            'By the time admin responds to IDS alert, attack has already succeeded.',
            'Solution: deploy IPS inline — blocks suspicious traffic in real-time automatically.',
            'Trade-off: IPS must be fast enough to handle full network throughput without adding latency.',
            'False positives from IPS blocking legitimate traffic = worse than IDS.',
          ],
          answer: 'IDS detects after the fact. IPS blocks in real-time. Need IPS for prevention, IDS for deeper monitoring.',
        },
      },
    ],
  },

};
