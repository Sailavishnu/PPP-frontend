export const CN_CONTENT = {
  osi_tcpip: {
    title: 'OSI Model & TCP/IP Model',
    why: 'The OSI and TCP/IP models are the backbone of every CN interview. "What happens when you type google.com?" traces through every layer. Know each layer, its function, protocols, and PDU name.',

    concepts: [
      {
        name: 'OSI Model — 7 Layers',
        body: `OSI (Open Systems Interconnection) is a conceptual framework that standardizes
how different network systems communicate. 7 layers, each with a specific role.

Mnemonic (top to bottom): All People Seem To Need Data Processing
Mnemonic (bottom to top): Please Do Not Throw Sausage Pizza Away

Layer 7 — Application  : interface for user applications. HTTP, FTP, SMTP, DNS.
Layer 6 — Presentation : data formatting, encryption, compression. SSL/TLS, JPEG, MPEG.
Layer 5 — Session      : manages sessions (start, maintain, end). NetBIOS, RPC.
Layer 4 — Transport    : end-to-end delivery, error recovery, flow control. TCP, UDP.
Layer 3 — Network      : logical addressing, routing between networks. IP, ICMP, ARP.
Layer 2 — Data Link    : framing, MAC addressing, error detection within a LAN. Ethernet, WiFi.
Layer 1 — Physical     : raw bit transmission over physical medium. Cables, hubs, repeaters.

Edge Case:
  In practice, OSI layers 5 and 6 are often handled by the application itself (not distinct protocol layers).
  SSL/TLS is technically Layer 6 (Presentation) but often described as between Layer 4 and 7.`,
        ascii: `┌──────────────────────────────────────────────────┐
│  Layer 7: Application  │ HTTP, FTP, SMTP, DNS     │
├──────────────────────────────────────────────────┤
│  Layer 6: Presentation │ SSL, JPEG, Encryption    │
├──────────────────────────────────────────────────┤
│  Layer 5: Session      │ NetBIOS, RPC             │
├──────────────────────────────────────────────────┤
│  Layer 4: Transport    │ TCP, UDP                 │  ← Segment
├──────────────────────────────────────────────────┤
│  Layer 3: Network      │ IP, ICMP, ARP            │  ← Packet
├──────────────────────────────────────────────────┤
│  Layer 2: Data Link    │ Ethernet, WiFi, MAC      │  ← Frame
├──────────────────────────────────────────────────┤
│  Layer 1: Physical     │ Cables, Hubs, Bits       │  ← Bits
└──────────────────────────────────────────────────┘`,
      },

      {
        name: 'TCP/IP Model — 4 Layers',
        body: `The TCP/IP model is the PRACTICAL model used by the internet.
Fewer layers than OSI — maps closely to real protocol implementations.

Layer 4 — Application  : combines OSI layers 5,6,7. HTTP, FTP, SMTP, DNS, DHCP.
Layer 3 — Transport    : same as OSI Layer 4. TCP, UDP.
Layer 2 — Internet     : same as OSI Layer 3. IP, ICMP, ARP.
Layer 1 — Network Access: combines OSI layers 1,2. Ethernet, WiFi, MAC.

TCP/IP is what actually runs on your machine.
OSI is used for understanding and troubleshooting — a conceptual reference model.

Edge Case:
  When someone says "Layer 3 device" or "Layer 4 firewall," they almost always mean OSI layers, not TCP/IP layers.
  Always clarify which model is being referenced in interviews.`,
        ascii: `OSI Model          TCP/IP Model
┌─────────────┐   ┌─────────────────────┐
│ Application │   │                     │
│ Presentation│──►│    Application      │
│ Session     │   │                     │
├─────────────┤   ├─────────────────────┤
│ Transport   │──►│    Transport        │
├─────────────┤   ├─────────────────────┤
│ Network     │──►│    Internet         │
├─────────────┤   ├─────────────────────┤
│ Data Link   │──►│    Network Access   │
│ Physical    │   │                     │
└─────────────┘   └─────────────────────┘`,
      },

      {
        name: 'Encapsulation & Decapsulation [EXTRA]',
        body: `Encapsulation: as data moves DOWN the layers from sender, each layer adds its OWN HEADER (and sometimes trailer).
Decapsulation: as data moves UP the layers at receiver, each layer REMOVES its header.

Each layer's unit of data is called a PDU (Protocol Data Unit):
  Application  → Message / Data
  Transport    → Segment  (adds TCP/UDP header: src port, dst port, seq no.)
  Network      → Packet   (adds IP header: src IP, dst IP, TTL)
  Data Link    → Frame    (adds MAC header + trailer: src MAC, dst MAC, FCS)
  Physical     → Bits

Edge Case:
  At each hop (router), only Layer 1-3 processing happens — routers strip and rebuild frames, but don't touch the TCP segment.
  The MAC address changes at EACH HOP. The IP address stays the same end-to-end.`,
        ascii: `Sender:
[Data]
[TCP Hdr | Data]                      ← Transport adds TCP header
[IP Hdr | TCP Hdr | Data]             ← Network adds IP header
[MAC Hdr | IP Hdr | TCP Hdr | Data | FCS] ← Data Link adds frame
[101001101...]                         ← Physical sends bits

Receiver (reverse — peel headers layer by layer):
[101001101...] → [MAC Hdr|IP Hdr|TCP Hdr|Data|FCS] → [IP Hdr|TCP Hdr|Data]
→ [TCP Hdr|Data] → [Data]`,
      },

      {
        name: 'OSI vs TCP/IP — Comparison [EXTRA]',
        body: `Feature              OSI Model                  TCP/IP Model
──────────────────────────────────────────────────────────────────
Layers               7                          4
Developed by         ISO (1984)                 DARPA (1970s)
Nature               Conceptual / theoretical   Practical / implemented
Protocol specific    No — generic               Yes — built around TCP/IP
Session/Presentation Separate layers            Merged into Application
Usage                Reference, troubleshooting Actual internet operation
Transport layer      Guarantees delivery        TCP (reliable), UDP (not)
Network layer        Routing + logical address  IP protocol
Adoption             Reference only             Universal

Edge Case:
  OSI was designed before protocols — protocol-independent.
  TCP/IP was designed WITH protocols — protocol-specific.
  Modern networking uses TCP/IP in practice, OSI for understanding.`,
      },
    ],

    formulas: [
      { label: 'OSI Layer 7',  formula: 'Application — HTTP, DNS, FTP, SMTP' },
      { label: 'OSI Layer 6',  formula: 'Presentation — Encryption, Compression, SSL' },
      { label: 'OSI Layer 5',  formula: 'Session — Session management, NetBIOS' },
      { label: 'OSI Layer 4',  formula: 'Transport — TCP, UDP. PDU: Segment' },
      { label: 'OSI Layer 3',  formula: 'Network — IP, ICMP. PDU: Packet' },
      { label: 'OSI Layer 2',  formula: 'Data Link — Ethernet, MAC. PDU: Frame' },
      { label: 'OSI Layer 1',  formula: 'Physical — Cables, Bits. PDU: Bits' },
      { label: 'MAC changes',  formula: 'At every hop (router). IP stays same end-to-end.' },
    ],

    freqTypes: [
      {
        type: 'What happens when you type www.google.com?',
        approach: 'Trace through DNS, TCP, HTTP — layer by layer.',
        example: {
          q: 'Explain what happens when you type google.com in a browser and press Enter.',
          steps: [
            '1. Browser checks cache for google.com IP. Not found → DNS resolution.',
            '2. DNS query: browser asks OS → OS asks local DNS resolver → root DNS → TLD (.com) DNS → Google\'s authoritative DNS → returns 142.250.x.x.',
            '3. Browser initiates TCP 3-way handshake with 142.250.x.x on port 443 (HTTPS): SYN → SYN-ACK → ACK.',
            '4. TLS handshake: exchange certs, agree on cipher, establish encrypted session.',
            '5. Browser sends HTTP GET / request inside encrypted TLS tunnel.',
            '6. Google server responds with HTTP 200 + HTML content.',
            '7. Browser parses HTML, requests CSS/JS/images (more HTTP requests).',
            '8. Browser renders the page.',
          ],
          answer: 'DNS → TCP handshake → TLS → HTTP GET → response → render. Involves all 7 OSI layers.',
        },
      },
    ],
  },


  // ============================================================
  transport_layer: {
    title: 'Transport Layer — TCP & UDP',
    why: 'TCP vs UDP is one of the most asked CN questions. You must explain the 3-way handshake, flow control, congestion control, and exactly when to use UDP over TCP.',

    concepts: [
      {
        name: 'Transport Layer Role',
        body: `The Transport Layer provides end-to-end communication between PROCESSES (not hosts).
Two processes on different machines communicate via transport layer.

Key responsibilities:
  Multiplexing/Demultiplexing : route data to correct process using PORT NUMBERS.
  Segmentation/Reassembly     : break large data into segments, reassemble at receiver.
  Error detection             : checksum on each segment.
  Flow Control (TCP)          : prevent sender from overwhelming receiver.
  Congestion Control (TCP)    : prevent sender from overwhelming the NETWORK.
  Reliability (TCP)           : guarantee delivery, order, no duplicates.`,
      },

      {
        name: 'Port Numbers & Sockets [EXTRA]',
        body: `Port Number: a 16-bit number (0–65535) that identifies a specific PROCESS on a host.
IP address identifies the HOST. Port identifies the PROCESS/SERVICE on that host.

Well-known ports (0–1023): assigned by IANA.
  HTTP  : 80      HTTPS: 443     FTP  : 21
  SSH   : 22      SMTP : 25      DNS  : 53
  DHCP  : 67/68   Telnet: 23     POP3 : 110

Registered ports (1024–49151): registered applications.
Dynamic/Private ports (49152–65535): used by clients as ephemeral ports.

Socket: combination of (IP address, Port, Protocol).
  Uniquely identifies an endpoint of a connection.
  A TCP connection is identified by: (src IP, src port, dst IP, dst port).

Edge Case:
  Multiple browser tabs to the same website → same dst IP:443, but different src ports.
  The OS uses different src ports (ephemeral) to distinguish connections.
  A server can handle thousands of connections on port 80 — each differentiated by client IP+port.`,
        ascii: `Socket:
Client: 192.168.1.5 : 54231 (ephemeral port)
Server: 142.250.0.1 : 443   (well-known port)

Connection = (192.168.1.5, 54231, 142.250.0.1, 443, TCP)
Different tab: (192.168.1.5, 54232, 142.250.0.1, 443, TCP) ← different src port`,
      },

      {
        name: 'TCP — Transmission Control Protocol',
        body: `TCP is a CONNECTION-ORIENTED, RELIABLE, ORDERED protocol.

Key properties:
  Connection-oriented : must establish connection (3-way handshake) before data transfer.
  Reliable            : guarantees delivery — uses ACKs, retransmission on timeout.
  Ordered             : segments arrive in order — sequence numbers used.
  Full-duplex         : data flows in both directions simultaneously.
  Flow control        : receiver advertises window size — limits sender speed.
  Congestion control  : adapts to network conditions — prevents network collapse.

TCP Header key fields:
  Source Port, Destination Port (16 bits each)
  Sequence Number    : byte number of first byte in this segment
  Acknowledgment No  : next byte expected from other side
  Window Size        : receiver's buffer space (flow control)
  Flags              : SYN, ACK, FIN, RST, PSH, URG

Edge Case:
  TCP sequence numbers are RANDOM at start (ISN — Initial Sequence Number) — prevents old stale segments from being accepted.
  TCP guarantees delivery of bytes, not messages — it is a BYTE STREAM protocol, not a message protocol.`,
      },

      {
        name: 'TCP 3-Way Handshake',
        body: `Establishes a TCP connection before data transfer.
Both sides synchronize sequence numbers and agree on connection parameters.

Step 1 — SYN:
  Client sends SYN segment. Sets SYN flag. Seq = client_ISN (random).
  "I want to connect. My starting sequence number is X."

Step 2 — SYN-ACK:
  Server receives SYN. Sends SYN-ACK. Sets SYN + ACK flags.
  Seq = server_ISN (random). ACK = client_ISN + 1.
  "I accept. My starting sequence number is Y. I expect your next byte to be X+1."

Step 3 — ACK:
  Client sends ACK. ACK = server_ISN + 1.
  "Got it. I expect your next byte to be Y+1."
  Connection ESTABLISHED. Data transfer can begin.

Edge Case:
  SYN flood attack: attacker sends many SYN packets, never completes handshake → server exhausts half-open connection table → DoS.
  Fix: SYN cookies — server encodes state in ISN, no half-open connection entry needed.
  The 3-way handshake adds 1 RTT (Round Trip Time) of latency before data. HTTP/3 uses QUIC to reduce this.`,
        ascii: `Client                        Server
  │                              │
  │──── SYN (seq=100) ──────────►│
  │                              │
  │◄─── SYN-ACK (seq=300,ack=101)│
  │                              │
  │──── ACK (ack=301) ──────────►│
  │                              │
  │══════ DATA TRANSFER ═════════│`,
      },

      {
        name: 'TCP Connection Termination — 4-Way Handshake',
        body: `TCP uses a 4-way handshake to close a connection gracefully.
Either side can initiate. Connection can be HALF-CLOSED (one side done sending, other still sending).

Step 1: Client sends FIN. "I'm done sending."
Step 2: Server sends ACK. "Got it." (Server may still have data to send.)
Step 3: Server sends FIN when it's done. "I'm done sending."
Step 4: Client sends ACK. Waits in TIME_WAIT state for 2×MSL (Max Segment Lifetime).

TIME_WAIT: ensures last ACK is received by server. If server retransmits FIN (ACK was lost), client can re-ACK.
Typical TIME_WAIT = 60–120 seconds.

Edge Case:
  RST (Reset): abrupt connection termination without 4-way — server crashes, port unreachable.
  TIME_WAIT can exhaust ephemeral ports on a high-traffic client — important in load testing.`,
        ascii: `Client                        Server
  │──── FIN ───────────────────►│  "Client done sending"
  │◄─── ACK ────────────────────│  "Server received"
  │                              │  (Server may send more data)
  │◄─── FIN ────────────────────│  "Server done sending"
  │──── ACK ───────────────────►│  "Client received"
  │ [TIME_WAIT: 2×MSL]          │  Connection closed`,
      },

      {
        name: 'Flow Control — Sliding Window',
        body: `Flow control prevents the SENDER from overwhelming the RECEIVER's buffer.
Receiver advertises its available buffer space in the Window Size field of each ACK.
Sender limits unacknowledged data to the receiver's window size.

Sliding Window:
  Sender can have multiple unacknowledged segments in flight simultaneously.
  Window "slides" forward as ACKs arrive.
  Window size = receiver's advertised buffer space.

Example:
  Receiver window = 10KB. Sender sends up to 10KB without waiting.
  As receiver processes and frees buffer, it advertises larger window → sender can send more.

Zero Window:
  Receiver buffer full → advertises window = 0 → sender must stop sending.
  Sender periodically sends Window Probe to check if buffer freed.

Edge Case:
  Silly Window Syndrome: receiver advertises tiny window (1 byte), sender sends tiny segments — very inefficient.
  Fix: Nagle's Algorithm (sender) + Delayed ACK (receiver) work together to coalesce small segments.`,
        ascii: `Sender window (size=4):
[sent+acked][sent+unacked][can send][cannot send yet]
     │            │            │
   Seq 1-4    Seq 5-8      Seq 9-12

As ACK for Seq 1-4 arrives → window slides right:
[────acked────][sent+unacked][can send][...]
               Seq 5-8      Seq 9-16`,
      },

      {
        name: 'TCP Congestion Control [EXTRA]',
        body: `Congestion control prevents the sender from overwhelming the NETWORK (not just receiver).
Network congestion: routers drop packets when queues full → retransmissions → more congestion → collapse.

TCP maintains a Congestion Window (cwnd) — limits unacknowledged data.
Effective send rate = min(cwnd, receiver_window).

Phases:

1. Slow Start:
   cwnd starts at 1 MSS (Max Segment Size, typically 1460 bytes).
   For each ACK received: cwnd += 1 MSS → doubles every RTT (exponential growth).
   Continues until cwnd reaches ssthresh (slow start threshold).

2. Congestion Avoidance:
   After ssthresh: cwnd += 1 MSS per RTT (linear growth — additive increase).
   AIMD: Additive Increase, Multiplicative Decrease.

3. On Packet Loss (timeout):
   ssthresh = cwnd / 2.
   cwnd resets to 1 MSS. Restart slow start.

4. On 3 Duplicate ACKs (fast retransmit):
   ssthresh = cwnd / 2.
   cwnd = ssthresh (not 1) → skip slow start, enter congestion avoidance directly.

Edge Case:
  TCP CUBIC (used in Linux): uses cubic function for cwnd growth — better for high-bandwidth long-delay networks.
  BBR (Bottleneck Bandwidth and RTT): Google's algorithm — models network, not just reacts to loss.`,
        ascii: `cwnd
  │         /
  │        / ← slow start (exponential)
  │ssthresh/─────────────── ← congestion avoidance (linear)
  │       /                \\
  │      /                  \\ ← packet loss: cwnd halved
  │─────                    └─ restart
  └──────────────────────────────── time`,
      },

      {
        name: 'UDP — User Datagram Protocol',
        body: `UDP is CONNECTIONLESS, UNRELIABLE, and has NO guaranteed ordering.
No handshake. No ACKs. No flow control. No congestion control.
Just: send the datagram, hope it arrives.

UDP Header (only 8 bytes vs TCP's 20):
  Source Port, Destination Port, Length, Checksum.

Why use UDP if it's unreliable?
  Speed: no handshake overhead, no retransmission delays.
  Low latency: data sent immediately without waiting for ACKs.
  Broadcasting/Multicasting: TCP is point-to-point only. UDP supports broadcast.
  Application controls reliability: some apps implement their own reliability (QUIC over UDP).

Real-world use cases:
  DNS         : single request-response, UDP port 53. Fast — no connection needed.
  Video call  : losing a frame is OK. Retransmitting a late frame makes it worse.
  Online gaming: old position data useless — send latest state, skip old.
  Live streaming: slight packet loss acceptable. Rebuffering is worse than glitch.
  DHCP        : broadcast-based — UDP only option.
  QUIC (HTTP/3): built on UDP, implements reliability in application layer.

Edge Case:
  UDP CAN still use checksums — but action on failure is application-specific (usually just drop).
  UDP does NOT guarantee that large datagrams arrive in order — application must handle.
  DNS uses TCP when response > 512 bytes (e.g., zone transfers).`,
      },

      {
        name: 'TCP vs UDP — Comparison',
        body: `Feature            TCP                           UDP
──────────────────────────────────────────────────────────────────
Connection         Connection-oriented           Connectionless
Reliability        Guaranteed delivery           Best-effort (no guarantee)
Order              In-order delivery             No ordering
Speed              Slower (overhead)             Faster (minimal overhead)
Header size        20 bytes (min)                8 bytes
Flow control       Yes (sliding window)          No
Congestion ctrl    Yes (AIMD, slow start)        No
Use cases          HTTP, FTP, SSH, email         DNS, video, gaming, DHCP
Error recovery     Retransmission                Application's responsibility
Broadcast          No (point-to-point)           Yes

Edge Case:
  HTTP/1.1 and HTTP/2 run over TCP.
  HTTP/3 runs over QUIC which runs over UDP — UDP with application-level reliability.`,
      },
    ],

    formulas: [
      { label: 'TCP header min size',         formula: '20 bytes' },
      { label: 'UDP header size',             formula: '8 bytes (src port, dst port, length, checksum)' },
      { label: 'Well-known ports range',      formula: '0 – 1023' },
      { label: 'Ephemeral ports range',       formula: '49152 – 65535' },
      { label: 'Slow start growth',           formula: 'cwnd doubles per RTT (exponential)' },
      { label: 'Congestion avoidance growth', formula: 'cwnd += 1 MSS per RTT (linear — AIMD)' },
      { label: 'Loss reaction (timeout)',      formula: 'ssthresh = cwnd/2, cwnd = 1 MSS' },
      { label: 'Loss reaction (3 dup ACK)',    formula: 'ssthresh = cwnd/2, cwnd = ssthresh (fast retransmit)' },
    ],

    freqTypes: [
      {
        type: 'TCP vs UDP — when to use which',
        approach: 'Map use case to requirement: reliability vs speed.',
        example: {
          q: 'Why does DNS use UDP instead of TCP?',
          steps: [
            'DNS queries are tiny (< 512 bytes) — fit in one UDP datagram.',
            'DNS is a single request-response — no ongoing session needed.',
            'TCP handshake adds 1 RTT overhead — too slow for every DNS lookup.',
            'If response lost, DNS client simply retries — application handles reliability.',
            'DNS uses TCP only for large responses (> 512 bytes) or zone transfers.',
          ],
          answer: 'UDP: faster, no connection overhead. Loss retried by client. One-shot query-response fits UDP perfectly.',
        },
      },
      {
        type: 'Explain TCP 3-way handshake with sequence numbers',
        approach: 'Draw the exchange. Explain SYN, SYN-ACK, ACK with seq/ack numbers.',
        example: {
          q: 'Explain the TCP 3-way handshake.',
          steps: [
            'Client: sends SYN, seq=100 (randomly chosen ISN).',
            'Server: receives SYN, sends SYN-ACK, seq=300 (server ISN), ack=101 (client ISN+1).',
            'Client: sends ACK, ack=301 (server ISN+1). Connection established.',
            'Data transfer begins. First data byte from client has seq=101.',
          ],
          answer: 'SYN → SYN-ACK → ACK. 3 messages. 1 RTT overhead. Syncs sequence numbers both ways.',
        },
      },
    ],
  },


  // ============================================================
  application_layer: {
    title: 'Application Layer Protocols',
    why: 'HTTP, HTTPS, DNS, DHCP, FTP, SMTP — every protocol here is fair game. "What happens when you type google.com" uses DNS + HTTP + TLS. Know the protocol mechanics, not just the name.',

    concepts: [
      {
        name: 'HTTP — HyperText Transfer Protocol',
        body: `HTTP is the foundation of data communication on the web.
Client-server model: client sends REQUEST, server sends RESPONSE.
Stateless: each request is independent — server doesn't remember previous requests.
Runs over TCP, port 80.

HTTP Methods:
  GET    : retrieve a resource. No body. Idempotent. Safe.
  POST   : submit data (form, file). Has body. Not idempotent.
  PUT    : replace entire resource. Idempotent.
  PATCH  : partially update resource. Not necessarily idempotent.
  DELETE : remove resource. Idempotent.
  HEAD   : like GET but returns only headers, no body.
  OPTIONS: returns allowed methods for a URL.

HTTP Status Codes:
  1xx: Informational  — 100 Continue
  2xx: Success        — 200 OK, 201 Created, 204 No Content
  3xx: Redirection    — 301 Moved Permanently, 302 Found, 304 Not Modified
  4xx: Client Error   — 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found
  5xx: Server Error   — 500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable

HTTP versions:
  HTTP/1.0: new TCP connection per request — slow.
  HTTP/1.1: persistent connections (keep-alive), pipelining.
  HTTP/2  : multiplexing multiple requests over ONE TCP connection (binary framing). Header compression.
  HTTP/3  : runs over QUIC (UDP) — reduces latency, handles packet loss better.

Edge Case:
  GET requests should NEVER change server state — they are safe and idempotent.
  Idempotent: calling same request N times = same result as calling once. PUT, DELETE, GET are idempotent. POST is not.
  HTTP is stateless — cookies and sessions are application-level workarounds.`,
        ascii: `HTTP Request:
GET /index.html HTTP/1.1
Host: www.example.com
Accept: text/html
Connection: keep-alive

HTTP Response:
HTTP/1.1 200 OK
Content-Type: text/html
Content-Length: 1234

<html>...</html>`,
      },

      {
        name: 'HTTPS & TLS/SSL [EXTRA]',
        body: `HTTPS = HTTP + TLS (Transport Layer Security).
TLS provides: Encryption (confidentiality), Authentication (server identity), Integrity (no tampering).
Runs on port 443.

TLS Handshake (simplified — TLS 1.3):
  1. Client Hello: client sends supported TLS versions, cipher suites, random number.
  2. Server Hello: server picks version + cipher suite. Sends its certificate (public key).
  3. Client verifies certificate against trusted CA (Certificate Authority) list in OS/browser.
  4. Key exchange: client and server derive shared session key (using ECDHE — no key sent over wire).
  5. Finished: both sides confirm with MAC. Encrypted data transfer begins.

Certificate chain:
  Server cert signed by Intermediate CA, signed by Root CA.
  Browser trusts Root CA → trusts Intermediate → trusts Server cert.

SSL vs TLS:
  SSL is the old name (SSL 2.0, 3.0 — both deprecated and broken).
  TLS 1.0, 1.1 deprecated. TLS 1.2 and 1.3 are current.
  "SSL certificate" is a common misnomer — they are TLS certificates.

Edge Case:
  Self-signed certificate: not signed by a trusted CA — browser shows warning.
  Certificate pinning: app hard-codes expected certificate — prevents MITM even with rogue CA.
  HSTS (HTTP Strict Transport Security): server tells browser to ALWAYS use HTTPS — prevents SSL stripping.`,
        ascii: `Client                              Server
  │── ClientHello (versions,ciphers) ──►│
  │                                     │
  │◄── ServerHello + Certificate ───────│
  │                                     │
  │ [Verify cert against trusted CA]    │
  │                                     │
  │── Key Exchange (ECDHE) ────────────►│
  │                                     │
  │◄─────────── Finished (MAC) ─────────│
  │──────────── Finished (MAC) ────────►│
  │                                     │
  │══════ Encrypted HTTP data ══════════│`,
      },

      {
        name: 'DNS — Domain Name System',
        body: `DNS translates human-readable domain names → IP addresses.
Distributed, hierarchical database — not a single server.
UDP port 53 (TCP for large responses).

DNS Resolution hierarchy:
  1. Browser cache.
  2. OS cache / hosts file.
  3. Recursive Resolver (your ISP's or 8.8.8.8).
  4. Root Name Server (13 root server clusters globally). Returns TLD server address.
  5. TLD Name Server (.com, .in, .org). Returns authoritative server address.
  6. Authoritative Name Server (Google's DNS for google.com). Returns IP.

DNS Record Types:
  A     : hostname → IPv4 address.
  AAAA  : hostname → IPv6 address.
  CNAME : alias → canonical name (e.g., www.google.com → google.com).
  MX    : mail exchange server for domain.
  NS    : name server for domain.
  TXT   : arbitrary text (used for SPF, DKIM — email authentication).
  PTR   : reverse DNS — IP → hostname.

TTL (Time To Live): how long a DNS response is cached. After TTL expires, re-query.

Edge Case:
  DNS poisoning / spoofing: attacker injects fake DNS responses → user directed to malicious site.
  Fix: DNSSEC (DNS Security Extensions) — cryptographically signs DNS records.
  Negative caching: "domain doesn't exist" is also cached for the TTL duration.`,
        ascii: `DNS Resolution:
Browser → Recursive Resolver
         Resolver → Root NS → ".com TLD NS"
         Resolver → .com TLD NS → "google.com Authoritative NS"
         Resolver → google.com NS → 142.250.x.x (A record)
         Resolver → Browser: 142.250.x.x
Browser → 142.250.x.x (connects to Google)`,
      },

      {
        name: 'DHCP — Dynamic Host Configuration Protocol',
        body: `DHCP automatically assigns IP addresses and network configuration to devices.
Without DHCP, every device needs a manually configured IP — impractical at scale.
UDP ports 67 (server) and 68 (client). Uses broadcast.

DHCP process — DORA:
  D — Discover : client broadcasts "I need an IP" to 255.255.255.255.
  O — Offer    : DHCP server offers an IP address + lease time.
  R — Request  : client broadcasts "I accept this offer."
  A — Ack      : server acknowledges, assigns IP. Client now has IP.

DHCP provides:
  IP address, Subnet mask, Default gateway, DNS server addresses, Lease duration.

Edge Case:
  DHCP lease: IP is assigned for a limited time. Client renews before expiry.
  If lease expires and not renewed → IP released back to pool.
  DHCP relay agent: forwards DHCP broadcast to server on another subnet.
  Rogue DHCP server: attacker sets up fake DHCP → gives wrong DNS → DNS hijack.`,
        ascii: `Client          Broadcast          DHCP Server
  │──DISCOVER──────────────────────►│
  │◄─────────────────────OFFER──────│ (offers 192.168.1.10)
  │──REQUEST───────────────────────►│ (accepts 192.168.1.10)
  │◄────────────────────────ACK─────│ (confirmed, lease=24hr)
  │ [Client uses 192.168.1.10]      │`,
      },

      {
        name: 'FTP — File Transfer Protocol',
        body: `FTP transfers files between client and server. TCP, ports 20 (data) and 21 (control).
Two channels:
  Control channel (port 21): commands and responses. Stays open throughout session.
  Data channel (port 20): actual file transfer. Opened per transfer.

Modes:
  Active mode: server connects BACK to client on data channel — problem with firewalls/NAT.
  Passive mode: server opens a random port, client connects — works through firewalls.

FTP is UNENCRYPTED — credentials sent in plaintext.
Secure alternatives: FTPS (FTP + TLS), SFTP (SSH File Transfer Protocol — different protocol entirely).

Edge Case:
  SFTP is NOT FTP over SSH — it is a completely separate protocol that happens to run over SSH.
  FTP is stateful — maintains a session. HTTP is stateless per request.`,
      },

      {
        name: 'SMTP, POP3, IMAP — Email Protocols',
        body: `SMTP (Simple Mail Transfer Protocol): sends email from client to server, and between servers.
  TCP, port 25 (server-to-server), 587 (submission with auth), 465 (SMTPS).
  Push protocol — pushes mail to server.

POP3 (Post Office Protocol 3): downloads email from server to client.
  TCP, port 110 (995 with TLS).
  Downloads and typically DELETES from server — email lives on local device.
  Simple. No sync across devices.

IMAP (Internet Message Access Protocol): accesses email on server without downloading permanently.
  TCP, port 143 (993 with TLS).
  Email stays on server. Client sees server state. Sync across all devices.
  Complex, more bandwidth than POP3, but far more practical today.

Edge Case:
  Gmail, Outlook use IMAP — email synced across phone, laptop, web.
  SMTP cannot retrieve email — only send. Retrieval is POP3 or IMAP.`,
        ascii: `Email flow:
Sender → SMTP (port 587) → Sender's mail server
Sender's mail server → SMTP (port 25) → Recipient's mail server
Recipient → IMAP (port 993) → reads email from Recipient's mail server`,
      },

      {
        name: 'ARP — Address Resolution Protocol [EXTRA]',
        body: `ARP resolves IP addresses to MAC addresses within a LOCAL NETWORK.
When Host A wants to send data to 192.168.1.5 on same subnet, it needs the MAC address.

ARP process:
  1. Host A broadcasts ARP Request: "Who has 192.168.1.5? Tell 192.168.1.1."
     Broadcast: FF:FF:FF:FF:FF:FF (all devices on LAN receive it).
  2. Host B (192.168.1.5) sends ARP Reply: "192.168.1.5 is at AA:BB:CC:DD:EE:FF."
     Unicast reply directly to Host A.
  3. Host A caches the mapping in its ARP table.

ARP cache: stores recent IP→MAC mappings. Expires after ~20 minutes.

ARP Spoofing (Poisoning):
  Attacker sends fake ARP replies claiming to be the gateway.
  Victim updates ARP cache with attacker's MAC → all traffic goes to attacker (MITM).

Edge Case:
  ARP is only for IPv4. IPv6 uses NDP (Neighbor Discovery Protocol) instead.
  Gratuitous ARP: host broadcasts its own IP→MAC mapping — used to update others' caches on IP change.
  ARP only works within the same subnet — cross-subnet needs routing.`,
        ascii: `Host A (192.168.1.1)           Host B (192.168.1.5)
  │                               │
  │ broadcast: "Who is 1.5?"     │
  │──────────────────────────────►│ (and all other hosts — ignored)
  │                               │
  │◄──────────────────────────────│ unicast: "I am 1.5, MAC=AA:BB:CC"
  │                               │
  [A caches: 192.168.1.5 → AA:BB:CC]`,
      },

      {
        name: 'ICMP, Ping & Traceroute [EXTRA]',
        body: `ICMP (Internet Control Message Protocol): used for network diagnostics and error reporting.
Not a transport protocol — no ports. Works at Network layer (Layer 3). Protocol number: 1.

ICMP message types:
  Type 0: Echo Reply    (ping response)
  Type 3: Destination Unreachable (port/host not reachable)
  Type 8: Echo Request  (ping)
  Type 11: Time Exceeded (TTL expired — used by traceroute)

Ping:
  Sends ICMP Echo Request to target. Target replies with Echo Reply.
  Measures RTT (Round Trip Time) and packet loss.
  Used to check if host is reachable.

Traceroute:
  Sends packets with incrementally increasing TTL (1, 2, 3, ...).
  TTL=1 → first router decrements to 0 → sends ICMP "Time Exceeded" → reveals first hop IP.
  TTL=2 → second router times out → reveals second hop.
  Continue until destination reached → reveals full path.

Edge Case:
  Many firewalls block ICMP — ping can fail even if host is reachable via HTTP.
  Traceroute uses UDP on Linux, ICMP on Windows (tracert).
  * * * in traceroute output means that hop doesn't respond to ICMP — not necessarily broken.`,
        ascii: `Traceroute to 8.8.8.8:
TTL=1: [Client]──►[Router1: TTL expires]──►ICMP "Time Exceeded" ← hop 1 revealed
TTL=2: [Client]──►[Router1]──►[Router2: TTL expires]──►ICMP ← hop 2 revealed
TTL=3: [Client]──►[R1]──►[R2]──►[8.8.8.8: Echo Reply] ← destination reached

Output:
  1  192.168.1.1    1ms
  2  10.0.0.1       5ms
  3  8.8.8.8        12ms`,
      },
    ],

    formulas: [
      { label: 'HTTP port',        formula: '80 (TCP)' },
      { label: 'HTTPS port',       formula: '443 (TCP + TLS)' },
      { label: 'DNS port',         formula: '53 (UDP primary, TCP for large)' },
      { label: 'DHCP ports',       formula: '67 (server), 68 (client) — UDP' },
      { label: 'FTP ports',        formula: '21 (control), 20 (data) — TCP' },
      { label: 'SMTP ports',       formula: '25 (server-server), 587 (submission), 465 (SMTPS)' },
      { label: 'POP3 port',        formula: '110 (995 with TLS) — TCP' },
      { label: 'IMAP port',        formula: '143 (993 with TLS) — TCP' },
      { label: 'SSH port',         formula: '22 — TCP' },
      { label: 'DHCP process',     formula: 'DORA: Discover → Offer → Request → Acknowledge' },
      { label: 'ARP',              formula: 'IP → MAC. Broadcast request, unicast reply. LAN only.' },
      { label: 'ICMP Ping',        formula: 'Echo Request (type 8) → Echo Reply (type 0)' },
      { label: 'Traceroute',       formula: 'Incrementing TTL. ICMP Time Exceeded reveals each hop.' },
    ],

    freqTypes: [
      {
        type: 'HTTP GET vs POST',
        approach: 'Safety, idempotency, data in URL vs body, caching.',
        example: {
          q: 'What is the difference between HTTP GET and POST?',
          steps: [
            'GET: data in URL query string. Visible in browser history. Cached. Bookmarkable. Max URL length ~2048 chars.',
            'POST: data in request body. Not visible in URL. Not cached by default. No length limit.',
            'GET is safe (no side effects) and idempotent. POST is neither.',
            'GET used for retrieving data. POST used for creating/submitting data.',
          ],
          answer: 'GET: URL params, idempotent, cached. POST: body, not idempotent, not cached.',
        },
      },
      {
        type: 'How does HTTPS prevent eavesdropping?',
        approach: 'Certificate → TLS handshake → session key → encrypted data.',
        example: {
          q: 'How does HTTPS protect data in transit?',
          steps: [
            'Server presents TLS certificate signed by trusted CA — proves identity.',
            'Client verifies cert against OS/browser trusted CA store.',
            'TLS handshake derives a shared SESSION KEY using asymmetric key exchange (ECDHE).',
            'The session key is never transmitted — derived independently by both sides.',
            'All HTTP data encrypted with session key using symmetric encryption (AES-256-GCM).',
            'Attacker can intercept packets but cannot decrypt without the session key.',
          ],
          answer: 'Certificate proves identity. Key exchange without transmitting key. Symmetric encryption for data.',
        },
      },
    ],
  },


  // ============================================================
  ip_addressing: {
    title: 'IP Addressing & Subnetting',
    why: 'IP addressing and subnetting come up in every network interview — especially at companies with infrastructure roles. You must be able to calculate network address, broadcast address, host range, and number of hosts from a CIDR notation.',

    concepts: [
      {
        name: 'IPv4 Address Structure',
        body: `IPv4 address: 32-bit number, written as 4 octets in dotted decimal notation.
Each octet: 0–255.
Total possible addresses: 2^32 = ~4.3 billion.

Parts:
  Network portion : identifies the network.
  Host portion    : identifies the specific device on that network.
Subnet mask determines how many bits are network vs host.

Binary representation is fundamental:
  192.168.1.1 = 11000000.10101000.00000001.00000001

Subnet mask: all 1s for network bits, all 0s for host bits.
  255.255.255.0 = 11111111.11111111.11111111.00000000
  Network bits = 24 (this is /24 CIDR notation).`,
        ascii: `192  .  168  .   1   .   1
11000000.10101000.00000001.00000001

Subnet: 255.255.255.0 = /24
Network bits: 24 (first 3 octets)
Host bits:     8 (last octet)
Hosts: 2^8 - 2 = 254 (subtract network + broadcast)`,
      },

      {
        name: 'Classful Addressing (Historical)',
        body: `Originally, IP addresses were divided into classes based on the first few bits.

Class A: 0xxxxxxx → first octet 1–126.   /8 default.  126 networks, 16M hosts each.
Class B: 10xxxxxx → first octet 128–191. /16 default. 16K networks, 65K hosts each.
Class C: 110xxxxx → first octet 192–223. /24 default. 2M networks, 254 hosts each.
Class D: 1110xxxx → 224–239. Multicast.
Class E: 1111xxxx → 240–255. Reserved/experimental.

Special:
  127.0.0.1 → Loopback (localhost) — traffic never leaves the machine.
  0.0.0.0   → Default route / unspecified.

Classful addressing wasted massive amounts of IP space.
Company needing 300 hosts → Class B (65K) → 65K-300 = ~65000 wasted.
→ Replaced by CIDR.

Edge Case:
  127.x.x.x entire block is loopback — though 127.0.0.1 is the conventional address.
  Class A 10.0.0.0, Class B 172.16.0.0–172.31.0.0, Class C 192.168.0.0 are PRIVATE ranges.`,
        ascii: `Class A: 1.x.x.x – 126.x.x.x       /8   → 16,777,214 hosts
Class B: 128.x.x.x – 191.x.x.x    /16  → 65,534 hosts
Class C: 192.x.x.x – 223.x.x.x    /24  → 254 hosts
Class D: 224.x.x.x – 239.x.x.x    Multicast
Class E: 240.x.x.x – 255.x.x.x    Reserved`,
      },

      {
        name: 'CIDR — Classless Inter-Domain Routing',
        body: `CIDR replaces classful addressing — allows any prefix length, not just /8, /16, /24.
Notation: IP_address/prefix_length.  Example: 192.168.1.0/26.

CIDR allows:
  Subnetting: divide a large network into smaller subnets.
  Supernetting (route aggregation): combine multiple small networks into one routing entry.

Subnet calculations from CIDR:
  Prefix length    → number of network bits.
  Host bits        = 32 - prefix length.
  Total addresses  = 2^(host bits).
  Usable hosts     = 2^(host bits) - 2.  (subtract network addr + broadcast addr)
  Network address  = IP AND subnet_mask.
  Broadcast address= network address OR (inverted subnet mask).

Edge Case:
  /31 networks: only 2 addresses — used for point-to-point links (no broadcast needed). RFC 3021.
  /32: single host address — used for loopback, host routes.
  /0: 0.0.0.0/0 = default route — matches everything.`,
        ascii: `192.168.1.64/26:
Prefix = 26, Host bits = 6
Total addresses  = 2^6 = 64
Usable hosts     = 64 - 2 = 62
Network address  = 192.168.1.64
Broadcast        = 192.168.1.127
Host range       = 192.168.1.65 – 192.168.1.126`,
      },

      {
        name: 'Subnetting — Worked Example [EXTRA]',
        body: `Problem: Divide 192.168.10.0/24 into 4 equal subnets.

Step 1: How many subnets needed? 4 → need 2 extra bits (2^2 = 4).
Step 2: New prefix = 24 + 2 = /26.
Step 3: Each subnet has 2^6 = 64 addresses, 62 usable hosts.
Step 4: List subnets:

Subnet 1: 192.168.10.0/26    → hosts: .1 – .62,   broadcast: .63
Subnet 2: 192.168.10.64/26   → hosts: .65 – .126,  broadcast: .127
Subnet 3: 192.168.10.128/26  → hosts: .129 – .190, broadcast: .191
Subnet 4: 192.168.10.192/26  → hosts: .193 – .254, broadcast: .255

Key formula:
  Subnets borrowed = bits borrowed.
  Number of subnets = 2^(bits borrowed).
  Hosts per subnet = 2^(remaining host bits) - 2.

Edge Case:
  VLSM (Variable Length Subnet Masking): different subnets can have different sizes.
  Example: one subnet needs 100 hosts (/25=126 hosts), another needs 10 hosts (/28=14 hosts).
  Start with largest subnet requirement, allocate from top of range.`,
        ascii: `192.168.10.0/24 → split into 4 × /26:

┌─────────────────────────────────────────────────────────┐
│ .0/26   [.0 ──────── .63 ]  (.0=net, .63=bcast)        │
│ .64/26  [.64 ─────── .127]  (.64=net, .127=bcast)      │
│ .128/26 [.128 ─────── .191] (.128=net, .191=bcast)     │
│ .192/26 [.192 ─────── .255] (.192=net, .255=bcast)     │
└─────────────────────────────────────────────────────────┘`,
      },

      {
        name: 'Private vs Public IP, NAT [EXTRA]',
        body: `Private IP ranges (RFC 1918) — not routable on the internet:
  10.0.0.0 – 10.255.255.255      /8   (Class A private)
  172.16.0.0 – 172.31.255.255   /12  (Class B private)
  192.168.0.0 – 192.168.255.255  /16  (Class C private)

Public IPs: assigned by IANA/ISPs. Globally unique and routable on internet.

NAT (Network Address Translation):
  Allows many devices with private IPs to share ONE public IP.
  Router translates private src IP+port → public IP+unique port on outbound.
  Maintains NAT table: (private IP:port) ↔ (public IP:port).
  Response comes back to public IP+port → router translates back to private IP.

Types:
  Static NAT    : one-to-one private↔public IP mapping.
  Dynamic NAT   : pool of public IPs, assigned dynamically.
  PAT/NAPT (most common): many-to-one using port numbers. Also called IP Masquerading.

Edge Case:
  NAT breaks end-to-end connectivity — hosts behind NAT cannot be directly reached from internet.
  Port forwarding: configure NAT to forward specific external port to internal host.
  IPv6 eliminates need for NAT — every device gets a globally unique address.`,
        ascii: `Private LAN                    Router (NAT)              Internet
192.168.1.10:5000 ──────────► 203.0.113.1:40001 ──────► Web server
192.168.1.11:5000 ──────────► 203.0.113.1:40002 ──────► Web server
(same private port, different NAT port — PAT)`,
      },

      {
        name: 'IPv6 [EXTRA]',
        body: `IPv6: 128-bit address. Written as 8 groups of 4 hex digits separated by colons.
  2001:0db8:85a3:0000:0000:8a2e:0370:7334

IPv6 address space: 2^128 = ~340 undecillion addresses. Essentially unlimited.

Simplification rules:
  Leading zeros in a group can be omitted: 0db8 → db8.
  Consecutive all-zero groups can be replaced with :: (only once):
  2001:db8:0:0:0:0:0:1 → 2001:db8::1

Special addresses:
  ::1           : loopback (equivalent to 127.0.0.1)
  ::            : unspecified (0.0.0.0 equivalent)
  fe80::/10     : link-local (auto-configured, not routable)
  ff00::/8      : multicast

Key improvements over IPv4:
  No NAT needed — every device gets unique global address.
  No broadcast — uses multicast instead.
  Built-in IPSec support.
  Simplified header (fixed 40 bytes vs variable IPv4).
  Auto-configuration (SLAAC — StateLess Address AutoConfiguration).

Edge Case:
  IPv4 and IPv6 are NOT compatible — dual-stack (both enabled) used during transition.
  Tunneling: IPv6 packets wrapped in IPv4 for transport across IPv4-only networks.`,
      },
    ],

    formulas: [
      { label: 'Total addresses in subnet',  formula: '2^(32 - prefix_length)' },
      { label: 'Usable hosts',               formula: '2^(host bits) - 2' },
      { label: 'Network address',            formula: 'IP AND subnet_mask' },
      { label: 'Broadcast address',          formula: 'Network address OR (NOT subnet_mask)' },
      { label: 'Number of subnets',          formula: '2^(borrowed bits)' },
      { label: 'Hosts per subnet',           formula: '2^(remaining host bits) - 2' },
      { label: '/24',                        formula: '256 addresses, 254 hosts, mask 255.255.255.0' },
      { label: '/25',                        formula: '128 addresses, 126 hosts' },
      { label: '/26',                        formula: '64 addresses, 62 hosts' },
      { label: '/27',                        formula: '32 addresses, 30 hosts' },
      { label: '/28',                        formula: '16 addresses, 14 hosts' },
      { label: '/30',                        formula: '4 addresses, 2 hosts (point-to-point)' },
    ],

    freqTypes: [
      {
        type: 'Subnet calculation from CIDR',
        approach: 'Extract prefix. Calculate host bits. Derive network/broadcast/host range.',
        example: {
          q: 'Given 172.16.5.130/28 — find network address, broadcast, host range, and number of hosts.',
          steps: [
            '/28 → 28 network bits, 4 host bits. Mask = 255.255.255.240.',
            'Block size = 2^4 = 16. Subnets in last octet: 0,16,32,48,...,128,144,...',
            '130 falls in 128–143 block.',
            'Network address: 172.16.5.128.',
            'Broadcast: 172.16.5.143.',
            'Host range: 172.16.5.129 – 172.16.5.142.',
            'Usable hosts: 2^4 - 2 = 14.',
          ],
          answer: 'Network: .128, Broadcast: .143, Hosts: .129–.142 (14 hosts).',
        },
      },
    ],
  },


  // ============================================================
  routing: {
    title: 'Routing & Switching',
    why: 'Routing determines how packets travel across networks. Distance vector vs link state, static vs dynamic routing, and how routers build their tables are tested in system design and CN interviews.',

    concepts: [
      {
        name: 'Routing Basics',
        body: `Routing: the process of selecting a path for traffic across multiple networks.
A router operates at Layer 3 (Network Layer). It forwards packets based on DESTINATION IP.

Routing Table: each router maintains a table mapping destination networks → next hop (and interface).
When a packet arrives:
  1. Extract destination IP.
  2. Look up routing table — longest prefix match wins.
  3. Forward to next hop interface.
  4. Decrement TTL. If TTL=0 → drop + send ICMP Time Exceeded.

Routing types:
  Static routing  : admin manually configures routes. Simple, no overhead, not scalable.
  Dynamic routing : routers exchange routing info using protocols (RIP, OSPF, BGP).

Longest Prefix Match:
  Multiple routes may match a destination. Most specific (longest prefix) wins.
  192.168.1.0/24 and 192.168.0.0/16 both match 192.168.1.5 → /24 wins.

Edge Case:
  Default route 0.0.0.0/0 matches everything — used when no more specific route found.
  Routing loop: packet bounces between routers forever — prevented by TTL decrements.`,
        ascii: `Routing Table (Router A):
┌──────────────────┬──────────────┬───────────┐
│ Destination      │ Next Hop     │ Interface │
├──────────────────┼──────────────┼───────────┤
│ 192.168.1.0/24   │ Direct       │ eth0      │
│ 10.0.0.0/8       │ 192.168.1.2  │ eth0      │
│ 172.16.0.0/12    │ 192.168.1.3  │ eth0      │
│ 0.0.0.0/0        │ 203.0.113.1  │ eth1      │ ← default route
└──────────────────┴──────────────┴───────────┘`,
      },

      {
        name: 'Switching vs Routing [EXTRA]',
        body: `Switching (Layer 2): forwards frames based on MAC address within the SAME network/LAN.
  Uses a MAC address table (CAM table).
  Switch learns MAC addresses by observing source MACs of incoming frames.
  Flooding: if dest MAC unknown, send frame out ALL ports except source.

Routing (Layer 3): forwards packets based on IP address BETWEEN different networks.
  Uses a routing table.
  Routers connect different networks. Switches connect devices within a network.

Devices:
  Hub    : Layer 1. Broadcasts all traffic to all ports. No intelligence. Collision domain.
  Switch : Layer 2. Forwards based on MAC. One collision domain per port.
  Router : Layer 3. Forwards based on IP. Connects networks. Separate broadcast domains.

Edge Case:
  A Layer 3 switch can do both switching (Layer 2) and routing (Layer 3) — common in enterprise networks.
  Router breaks broadcast domain. Switch does NOT — all switch ports are in same broadcast domain.
  VLAN (Virtual LAN): software-defined broadcast domain on a switch — requires routing to communicate between VLANs.`,
        ascii: `Hub: ALL ports get ALL traffic (collision domain)
Switch: only correct port gets traffic (learned MACs)
Router: separates networks (different broadcast domains)

Network A (192.168.1.0/24) ─[Router]─ Network B (10.0.0.0/8)
Switch A (LAN devices)               Switch B (LAN devices)`,
      },

      {
        name: 'Distance Vector Routing — RIP',
        body: `Distance Vector: each router knows the DISTANCE (hop count or metric) to destinations
and the DIRECTION (next hop). Does NOT know full topology.

Algorithm: Bellman-Ford.
Each router:
  1. Starts knowing only its directly connected networks.
  2. Shares its routing table with DIRECTLY CONNECTED neighbors.
  3. Updates table: if neighbor can reach X in N hops, I can reach X in N+1 hops.
  4. Repeats periodically.

RIP (Routing Information Protocol):
  Metric: hop count. Max 15 hops (16 = unreachable). Simple but limits scale.
  Updates every 30 seconds — slow convergence.
  Versions: RIPv1 (classful), RIPv2 (CIDR support, auth).

Problems:
  Count-to-infinity: routing loops where routers keep incrementing hop count.
  Fix: Split Horizon (don't advertise route back to where you learned it from).
       Route Poisoning (set metric to 16 immediately on failure).

Edge Case:
  Distance Vector has slow convergence — bad news (link failure) propagates slowly.
  Routers have routing table but NOT full network map.`,
        ascii: `Before failure:
A─1─B─1─C─1─D  A knows: D = 3 hops via B

After A-B link fails:
  A can't reach D.
  B still thinks A knows path to D... count-to-infinity begins.
  A=4 (via B), B=5 (via A), A=6...until 16

Fix: Split Horizon
  B won't tell A "I can reach D via A" — B learned it from A, won't advertise back.`,
      },

      {
        name: 'Link State Routing — OSPF [EXTRA]',
        body: `Link State: each router knows the FULL TOPOLOGY of the network.
Algorithm: Dijkstra's Shortest Path First.

Each router:
  1. Discovers neighbors and link costs via Hello packets.
  2. Creates a Link State Advertisement (LSA) describing its links.
  3. Floods LSA to ALL routers (not just neighbors).
  4. Every router builds identical Link State Database (LSDB).
  5. Runs Dijkstra on LSDB to compute shortest path to all destinations.

OSPF (Open Shortest Path First):
  Most widely used IGP (Interior Gateway Protocol) for enterprise networks.
  Metric: cost (based on interface bandwidth, not hop count).
  Fast convergence — topology changes flooded immediately.
  Supports VLSM, CIDR, authentication.
  Hierarchical: areas (Area 0 = backbone area must connect all others).

Advantage over Distance Vector:
  Faster convergence, no count-to-infinity, supports large networks.

Disadvantage:
  More complex, more memory/CPU (maintains full topology database).

Edge Case:
  OSPF DR (Designated Router): in multi-access networks, one router elected to reduce LSA flooding.
  OSPF hello interval: 10 seconds. Dead interval: 40 seconds — if neighbor not heard, declared down.`,
        ascii: `Link State Database (each router has identical copy):
Router A: links to B(cost=1), C(cost=5)
Router B: links to A(cost=1), D(cost=2)
Router C: links to A(cost=5), D(cost=1)
Router D: links to B(cost=2), C(cost=1)

Dijkstra from A:
  A→B: cost 1. A→C: cost 5. A→B→D: cost 3. A→C→D: cost 6.
  Best path to D: A→B→D (cost=3)`,
      },

      {
        name: 'BGP — Border Gateway Protocol [EXTRA]',
        body: `BGP is the routing protocol of the INTERNET.
Used between different Autonomous Systems (AS) — organizations, ISPs, cloud providers.
Path Vector protocol — knows the full AS path, not just distance.

AS (Autonomous System): a network under a single administrative control (e.g., Google AS15169, Cloudflare AS13335).
Each AS has a unique ASN (Autonomous System Number).

BGP selects routes based on POLICY, not just shortest path:
  Business relationships, traffic costs, SLAs, political decisions.
  Uses: AS path length, Local Preference, MED, communities.

iBGP: BGP within the same AS.
eBGP: BGP between different ASes.

Edge Case:
  BGP convergence is SLOW — minutes to hours for global propagation. Not suitable for interior routing.
  BGP hijacking: AS advertises someone else's IP prefix → traffic redirected. Historical incidents: Pakistan Telecom (2008), China Telecom (2010).
  RPKI (Resource Public Key Infrastructure): cryptographically validates BGP route origins — prevents hijacking.`,
        ascii: `Internet: interconnected ASes
  [Google AS15169]──eBGP──[ISP AS7018]──eBGP──[Cloudflare AS13335]
                              │
                           iBGP (within ISP)
                        [Router1]──[Router2]──[Router3]`,
      },

      {
        name: 'Distance Vector vs Link State — Comparison [EXTRA]',
        body: `Feature              Distance Vector          Link State
────────────────────────────────────────────────────────────────
Knowledge            Distance + direction     Full topology
Algorithm            Bellman-Ford             Dijkstra
Updates shared       Routing table            LSAs (Link State Ads)
Update to            Direct neighbors only    All routers (flooded)
Convergence          Slow                     Fast
Loop problem         Count-to-infinity        No loops (Dijkstra on full map)
Memory/CPU           Low                      High
Scale                Small networks           Large networks
Examples             RIP                      OSPF, IS-IS
Metric               Hop count (RIP)          Cost/bandwidth (OSPF)

Edge Case:
  Hybrid protocols exist: EIGRP (Cisco proprietary) — uses distance vector with some link-state features.
  OSPF is preferred for enterprise. BGP for inter-domain (internet).`,
      },
    ],

    formulas: [
      { label: 'Routing decision',            formula: 'Longest prefix match in routing table wins' },
      { label: 'TTL purpose',                 formula: 'Decremented at each hop. 0 → drop. Prevents infinite loops.' },
      { label: 'RIP max hops',                formula: '15 (16 = unreachable)' },
      { label: 'RIP update interval',         formula: 'Every 30 seconds' },
      { label: 'OSPF metric',                 formula: 'Cost = 10^8 / bandwidth (bps)' },
      { label: 'Distance Vector algorithm',   formula: 'Bellman-Ford' },
      { label: 'Link State algorithm',        formula: "Dijkstra's Shortest Path" },
      { label: 'BGP type',                    formula: 'Path Vector. Policy-based. Inter-AS routing.' },
    ],

    freqTypes: [
      {
        type: 'Distance Vector vs Link State — key differences',
        approach: 'Cover: knowledge, algorithm, convergence, loop risk, examples.',
        example: {
          q: 'What is the difference between distance vector and link state routing?',
          steps: [
            'Distance Vector: router knows only distances to destinations, not full topology. Shares routing table with neighbors. Bellman-Ford. Slow convergence. Risk of count-to-infinity. Example: RIP.',
            'Link State: each router knows full topology. Floods LSAs to all routers. Dijkstra. Fast convergence. No loops. Example: OSPF.',
            'DV: light on resources, scales poorly. LS: heavy on CPU/memory, scales well.',
          ],
          answer: 'DV = partial knowledge, slow, loops possible (RIP). LS = full topology, fast, loop-free (OSPF).',
        },
      },
      {
        type: 'What is NAT and why is it used?',
        approach: 'IPv4 exhaustion → private IPs → NAT → one public IP for many devices.',
        example: {
          q: 'What is NAT? Why was it introduced?',
          steps: [
            'IPv4 has only 4.3 billion addresses — not enough for all devices worldwide.',
            'Private IP ranges (10.x, 172.16-31.x, 192.168.x) used within networks.',
            'NAT at the router translates private IP:port → public IP:unique port.',
            'Router maintains NAT table. Responses translated back to private IP.',
            'Allows thousands of devices to share one public IP.',
            'IPv6 solves this permanently — no NAT needed.',
          ],
          answer: 'NAT: IP address conservation. Many private IPs share one public IP. Router translates using port numbers.',
        },
      },
    ],
  },



};
