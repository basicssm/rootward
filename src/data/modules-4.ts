import type { Module } from './types';

export const part4: Module[] = [
  // ───────────────────────────────────────────── 12
  {
    id: 'wifi',
    num: 12,
    icon: '📡',
    xp: 300,
    minutes: 240,
    tier: 'offense',
    title: { en: 'Wireless / Wi-Fi Hacking', es: 'Hacking inalámbrico / Wi-Fi' },
    tagline: {
      en: 'Monitor mode, WPA2 handshakes, PMKID and evil twins — only against your own gear.',
      es: 'Modo monitor, handshakes WPA2, PMKID y gemelos malvados — solo contra tu propio equipo.',
    },
    objectives: {
      en: [
        'Understand 802.11, channels, BSSID/ESSID and monitor mode',
        'Capture a WPA2 handshake (and the PMKID shortcut)',
        'Crack it offline with hashcat and know why it works',
        'Recognize WPS, evil-twin and deauth attacks — and the defenses',
      ],
      es: [
        'Entender 802.11, canales, BSSID/ESSID y el modo monitor',
        'Capturar un handshake WPA2 (y el atajo PMKID)',
        'Crackearlo offline con hashcat y entender por qué funciona',
        'Reconocer ataques WPS, evil-twin y deauth — y sus defensas',
      ],
    },
    lessons: [
      {
        title: { en: 'Read this first: the law', es: 'Lee esto primero: la ley' },
        body: {
          en: `<div class="callout warn"><strong>Wi-Fi attacks hit the air around you, including your neighbours.</strong> Capturing, deauthenticating or cracking a network you do not own is illegal almost everywhere — even "just listening" to management frames can be an offence. Practice <strong>only</strong> on a router you own, a dedicated test AP, or a lab you control. Buy a cheap travel router (or use an old one) as your target. Do not point any of this at a network you did not set up yourself.</div>
<p>You also need hardware: a Wi-Fi adapter that supports <strong>monitor mode</strong> and <strong>packet injection</strong> (common chipsets: Atheros AR9271, Ralink RT3070/RT5370, Realtek RTL8812AU). Your laptop's built-in card usually will not do it, and it rarely works inside a VM — use USB passthrough or run Kali on bare metal.</p>`,
          es: `<div class="callout warn"><strong>Los ataques Wi-Fi afectan al aire a tu alrededor, incluidos tus vecinos.</strong> Capturar, desautenticar o crackear una red que no es tuya es ilegal en casi todo el mundo — incluso "solo escuchar" tramas de gestión puede ser delito. Practica <strong>solo</strong> en un router tuyo, un AP de pruebas dedicado o un lab que controles. Cómprate un router de viaje barato (o usa uno viejo) como objetivo. No apuntes nada de esto a una red que no hayas montado tú.</div>
<p>También necesitas hardware: un adaptador Wi-Fi que soporte <strong>modo monitor</strong> e <strong>inyección de paquetes</strong> (chipsets habituales: Atheros AR9271, Ralink RT3070/RT5370, Realtek RTL8812AU). La tarjeta integrada del portátil normalmente no sirve, y casi nunca funciona dentro de una VM — usa passthrough USB o Kali en bare metal.</p>`,
        },
      },
      {
        title: { en: 'How Wi-Fi & WPA2 actually work', es: 'Cómo funcionan Wi-Fi y WPA2 de verdad' },
        body: {
          en: `<ul>
<li><strong>AP</strong> (access point) broadcasts a network named by its <strong>ESSID</strong> and identified by its MAC, the <strong>BSSID</strong>, on a <strong>channel</strong> (1–13 on 2.4 GHz).</li>
<li><strong>Clients (STAtions)</strong> associate to the AP. Management frames (beacons, probes, auth, deauth) are <em>unencrypted</em> — that's the weak spot.</li>
<li><strong>WPA2-PSK</strong> derives keys from the Wi-Fi password via a <strong>4-way handshake</strong> (EAPOL frames) when a client joins. Those handshake frames contain enough to <em>verify</em> a password guess offline — not the password itself.</li>
</ul>
<p>So cracking WPA2 is the same idea as Module 04: you don't "decrypt" anything, you <strong>guess the passphrase</strong> and check it against the captured handshake. A strong, long Wi-Fi password is the whole defence.</p>`,
          es: `<ul>
<li><strong>El AP</strong> (punto de acceso) emite una red con nombre <strong>ESSID</strong>, identificada por su MAC (el <strong>BSSID</strong>), en un <strong>canal</strong> (1–13 en 2,4 GHz).</li>
<li><strong>Los clientes (STAtions)</strong> se asocian al AP. Las tramas de gestión (beacons, probes, auth, deauth) van <em>sin cifrar</em> — ese es el punto débil.</li>
<li><strong>WPA2-PSK</strong> deriva las claves a partir de la contraseña del Wi-Fi mediante un <strong>handshake de 4 pasos</strong> (tramas EAPOL) cuando un cliente se conecta. Esas tramas contienen lo suficiente para <em>verificar</em> una contraseña candidata offline — no la contraseña en sí.</li>
</ul>
<p>Así que crackear WPA2 es la misma idea que el Módulo 04: no "descifras" nada, <strong>adivinas la contraseña</strong> y la compruebas contra el handshake capturado. Una contraseña de Wi-Fi larga y fuerte es toda la defensa.</p>`,
        },
      },
      {
        title: { en: 'Capture → crack (the aircrack-ng flow)', es: 'Capturar → crackear (el flujo con aircrack-ng)' },
        body: {
          en: `<ol>
<li><strong>Monitor mode</strong>: <code>sudo airmon-ng start wlan0</code> → creates <code>wlan0mon</code>.</li>
<li><strong>Survey</strong>: <code>sudo airodump-ng wlan0mon</code> lists APs (BSSID, channel, ENC) and their clients.</li>
<li><strong>Focus & record</strong>: <code>sudo airodump-ng -c 6 --bssid AA:BB:CC:11:22:33 -w cap wlan0mon</code>.</li>
<li><strong>Force a handshake</strong> (optional): a brief <strong>deauth</strong> kicks a client off so it reconnects: <code>sudo aireplay-ng -0 3 -a &lt;BSSID&gt; wlan0mon</code>. airodump shows "WPA handshake" top-right when captured.</li>
<li><strong>Crack offline</strong>: convert and run hashcat mode 22000, or <code>aircrack-ng -w rockyou.txt cap.cap</code>.</li>
</ol>
<p><strong>PMKID attack</strong> (clientless): many APs leak a PMKID in a single frame, so you can skip the deauth entirely — capture with <code>hcxdumptool</code> and crack the <code>22000</code> hash. Faster and quieter, but still only on your own AP.</p>`,
          es: `<ol>
<li><strong>Modo monitor</strong>: <code>sudo airmon-ng start wlan0</code> → crea <code>wlan0mon</code>.</li>
<li><strong>Explorar</strong>: <code>sudo airodump-ng wlan0mon</code> lista los APs (BSSID, canal, ENC) y sus clientes.</li>
<li><strong>Enfocar y grabar</strong>: <code>sudo airodump-ng -c 6 --bssid AA:BB:CC:11:22:33 -w cap wlan0mon</code>.</li>
<li><strong>Forzar un handshake</strong> (opcional): un <strong>deauth</strong> breve echa a un cliente para que se reconecte: <code>sudo aireplay-ng -0 3 -a &lt;BSSID&gt; wlan0mon</code>. airodump muestra "WPA handshake" arriba a la derecha al capturarlo.</li>
<li><strong>Crackear offline</strong>: convierte y lanza hashcat modo 22000, o <code>aircrack-ng -w rockyou.txt cap.cap</code>.</li>
</ol>
<p><strong>Ataque PMKID</strong> (sin cliente): muchos APs filtran un PMKID en una sola trama, así que te saltas el deauth — captura con <code>hcxdumptool</code> y crackea el hash <code>22000</code>. Más rápido y silencioso, pero igualmente solo en tu propio AP.</p>`,
        },
      },
      {
        title: { en: 'WPS, evil twins & defense', es: 'WPS, gemelos malvados y defensa' },
        body: {
          en: `<ul>
<li><strong>WPS</strong> — the 8-digit PIN has a design flaw (brute-forceable in ~11k tries, or offline via "Pixie Dust"). <em>Turn WPS off</em> on your router.</li>
<li><strong>Evil twin / rogue AP</strong> — an attacker clones your ESSID with a stronger signal; victims connect and get a fake "router login" captive portal that phishes the Wi-Fi password (tools like Wifiphisher). No cracking needed — it attacks people, not crypto.</li>
<li><strong>Deauth / jamming</strong> — floods deauth frames to disrupt a network (a denial-of-service; illegal against others).</li>
</ul>
<h4>Defence checklist</h4>
<ul>
<li>Long random WPA2/<strong>WPA3</strong> passphrase (WPA3's SAE kills offline cracking).</li>
<li>Disable WPS. Keep firmware patched. Hide nothing in SSID names.</li>
<li>Use a guest network for IoT; segment (Module 10).</li>
<li>802.11w (Protected Management Frames) blocks basic deauth attacks.</li>
</ul>`,
          es: `<ul>
<li><strong>WPS</strong> — el PIN de 8 dígitos tiene un fallo de diseño (fuerza bruta en ~11k intentos, u offline con "Pixie Dust"). <em>Desactiva WPS</em> en tu router.</li>
<li><strong>Evil twin / AP falso</strong> — el atacante clona tu ESSID con más señal; las víctimas se conectan y reciben un "login del router" falso (captive portal) que roba la contraseña del Wi-Fi (herramientas como Wifiphisher). No hace falta crackear nada — ataca a las personas, no a la cripto.</li>
<li><strong>Deauth / jamming</strong> — inunda con tramas deauth para tumbar una red (un DoS; ilegal contra terceros).</li>
</ul>
<h4>Checklist de defensa</h4>
<ul>
<li>Contraseña WPA2/<strong>WPA3</strong> larga y aleatoria (el SAE de WPA3 elimina el crackeo offline).</li>
<li>Desactiva WPS. Mantén el firmware actualizado. No pongas pistas en el SSID.</li>
<li>Usa una red de invitados para el IoT; segmenta (Módulo 10).</li>
<li>802.11w (Protected Management Frames) bloquea los ataques deauth básicos.</li>
</ul>`,
        },
      },
    ],
    commands: [
      { cmd: 'sudo airmon-ng start wlan0', explain: { en: 'Enable monitor mode', es: 'Activar el modo monitor' } },
      { cmd: 'sudo airodump-ng wlan0mon', explain: { en: 'Survey nearby APs and clients', es: 'Explorar APs y clientes cercanos' } },
      { cmd: 'sudo airodump-ng -c 6 --bssid <BSSID> -w cap wlan0mon', explain: { en: 'Record one AP to capture its handshake', es: 'Grabar un AP para capturar su handshake' } },
      { cmd: 'sudo aireplay-ng -0 3 -a <BSSID> wlan0mon', explain: { en: 'Send 3 deauth frames (your AP only)', es: 'Enviar 3 tramas deauth (solo tu AP)' } },
      { cmd: 'hcxdumptool -i wlan0mon -o pmkid.pcapng', explain: { en: 'Clientless PMKID capture', es: 'Captura PMKID sin cliente' } },
      { cmd: 'hashcat -m 22000 cap.hc22000 rockyou.txt', explain: { en: 'Crack the WPA2 hash offline', es: 'Crackear el hash WPA2 offline' } },
    ],
    lab: {
      en: `<ol><li>Set up your <strong>own</strong> test AP (old router or travel router) with a weak password you choose (e.g. a word from rockyou) <em>on purpose</em>.</li><li>With a monitor-capable adapter on Kali: airmon-ng → airodump-ng → capture your own handshake (deauth your own phone to speed it up).</li><li>Crack it with hashcat/aircrack-ng. Then change the AP to a long random passphrase and watch the crack fail.</li><li>Disable WPS on your router and enable WPA3 if available.</li><li>TryHackMe: "Wifi Hacking 101". Hack The Box Academy: "Introduction to Wi-Fi attacks". No hardware? Practice the <em>cracking</em> step on sample <code>.cap</code>/<code>.pcap</code> files from the Aircrack-ng wiki.</li></ol>`,
      es: `<ol><li>Monta tu <strong>propio</strong> AP de pruebas (router viejo o de viaje) con una contraseña débil que elijas (p. ej. una palabra de rockyou) <em>a propósito</em>.</li><li>Con un adaptador en modo monitor en Kali: airmon-ng → airodump-ng → captura tu propio handshake (haz deauth a tu propio móvil para acelerarlo).</li><li>Crackéalo con hashcat/aircrack-ng. Luego cambia el AP a una contraseña larga y aleatoria y observa cómo el crackeo falla.</li><li>Desactiva WPS en tu router y activa WPA3 si está disponible.</li><li>TryHackMe: "Wifi Hacking 101". Hack The Box Academy: "Introduction to Wi-Fi attacks". ¿Sin hardware? Practica el paso de <em>crackeo</em> con ficheros <code>.cap</code>/<code>.pcap</code> de ejemplo de la wiki de Aircrack-ng.</li></ol>`,
    },
    resources: [
      { name: 'Aircrack-ng', url: 'https://www.aircrack-ng.org', note: { en: 'The wireless auditing suite + docs', es: 'La suite de auditoría inalámbrica + docs' } },
      { name: 'hcxtools / hcxdumptool', url: 'https://github.com/ZerBea/hcxdumptool', note: { en: 'PMKID capture & conversion', es: 'Captura y conversión de PMKID' } },
      { name: 'Hashcat mode 22000', url: 'https://hashcat.net/wiki/doku.php?id=cracking_wpawpa2', note: { en: 'WPA/WPA2 cracking reference', es: 'Referencia de crackeo WPA/WPA2' } },
      { name: 'Wifiphisher', url: 'https://github.com/wifiphisher/wifiphisher', note: { en: 'Evil-twin / rogue-AP framework (lab only)', es: 'Framework de evil-twin / AP falso (solo lab)' } },
      { name: 'Adapter compatibility', url: 'https://www.aircrack-ng.org/doku.php?id=compatibility_drivers', note: { en: 'Monitor-mode adapter list', es: 'Lista de adaptadores en modo monitor' } },
    ],
    quiz: [
      {
        q: { en: 'To crack WPA2-PSK offline you must capture…', es: 'Para crackear WPA2-PSK offline debes capturar…' },
        options: {
          en: ['The plaintext password', 'The 4-way handshake (or a PMKID)', 'The router firmware', 'The admin cookie'],
          es: ['La contraseña en claro', 'El handshake de 4 pasos (o un PMKID)', 'El firmware del router', 'La cookie de admin'],
        },
        answer: 1,
        explain: { en: 'The handshake/PMKID lets you verify guesses offline; you still have to guess the passphrase.', es: 'El handshake/PMKID permite verificar intentos offline; aún tienes que adivinar la contraseña.' },
      },
      {
        q: { en: 'An "evil twin" attack works by…', es: 'Un ataque "evil twin" funciona…' },
        options: {
          en: ['Breaking AES', 'Cloning the SSID and phishing the password via a fake portal', 'Guessing the WPS PIN', 'Flooding the channel'],
          es: ['Rompiendo AES', 'Clonando el SSID y robando la contraseña con un portal falso', 'Adivinando el PIN WPS', 'Saturando el canal'],
        },
        answer: 1,
        explain: { en: 'It attacks the human, not the crypto — no handshake cracking needed.', es: 'Ataca al humano, no a la cripto — no hace falta crackear ningún handshake.' },
      },
      {
        q: { en: 'The strongest single defence for your home Wi-Fi is…', es: 'La defensa individual más fuerte para tu Wi-Fi doméstico es…' },
        options: {
          en: ['Hiding the SSID', 'MAC filtering', 'A long random passphrase (ideally WPA3)', 'Lowering transmit power'],
          es: ['Ocultar el SSID', 'Filtrado MAC', 'Una contraseña larga y aleatoria (mejor WPA3)', 'Bajar la potencia de emisión'],
        },
        answer: 2,
        explain: { en: 'Hidden SSIDs and MAC filters are trivially bypassed; length defeats offline cracking, WPA3 removes it.', es: 'SSID oculto y filtro MAC se saltan fácil; la longitud vence el crackeo offline y WPA3 lo elimina.' },
      },
    ],
    challenge: {
      title: { en: 'Pick the Target', es: 'Elige el objetivo' },
      prompt: {
        en: 'This is <code>airodump-ng</code> running against <strong>your own lab</strong>. You want to capture a WPA2 handshake, so you need the WPA2 network that has an <strong>associated client with traffic</strong>. <strong>Submit that BSSID.</strong>',
        es: 'Esto es <code>airodump-ng</code> contra <strong>tu propio lab</strong>. Quieres capturar un handshake WPA2, así que necesitas la red WPA2 que tenga un <strong>cliente asociado con tráfico</strong>. <strong>Envía ese BSSID.</strong>',
      },
      data: ` CH  6 ][ Elapsed: 2 mins ][ 2026-12-12 03:14

 BSSID              PWR  Beacons  #Data  CH  ENC   CIPHER AUTH ESSID
 AA:BB:CC:11:22:33  -42     120     540   6  WPA2  CCMP   PSK  NeonCafe
 DE:AD:BE:EF:00:01  -71      44       0  11  WPA2  CCMP   PSK  HomeNet_5G
 00:11:22:33:44:55  -55      88      12   1  OPN              FreeWiFi

 BSSID              STATION            PWR   Frames  Probe
 AA:BB:CC:11:22:33  66:77:88:99:AA:BB  -48      610
 (not associated)   12:34:56:78:9A:BC  -66        4  AndroidAP`,
      hint: { en: 'Need: ENC = WPA2, #Data > 0, and a STATION associated to it. Only one row matches all three.', es: 'Necesitas: ENC = WPA2, #Data > 0 y una STATION asociada a él. Solo una fila cumple las tres.' },
      hash: '70a4382dafe7c924c44d319a8192c426b9c82534af1e33b34444062fdef04a7b',
      xp: 150,
    },
  },
];
