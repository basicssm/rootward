import type { Module } from './types';

export const part1: Module[] = [
  // ───────────────────────────────────────────── 00
  {
    id: 'mindset',
    num: 0,
    icon: '☯',
    xp: 150,
    minutes: 45,
    tier: 'init',
    title: { en: 'The Hacker Mindset & Ethics', es: 'Mentalidad hacker y ética' },
    tagline: {
      en: 'Before touching a keyboard: what hacking is, the rules of the game, and how not to end up in jail.',
      es: 'Antes de tocar el teclado: qué es hackear, las reglas del juego y cómo no acabar en la cárcel.',
    },
    objectives: {
      en: [
        'Understand the CIA triad and threat modeling',
        'Know the difference between red, blue and purple team',
        'Understand authorization, scope and rules of engagement',
        'Learn the attack lifecycle (kill chain / MITRE ATT&CK)',
      ],
      es: [
        'Entender la tríada CIA y el modelado de amenazas',
        'Conocer la diferencia entre red, blue y purple team',
        'Entender autorización, alcance y reglas de enfrentamiento',
        'Aprender el ciclo de vida de un ataque (kill chain / MITRE ATT&CK)',
      ],
    },
    lessons: [
      {
        title: { en: 'What “hacking” really means', es: 'Qué significa realmente “hackear”' },
        body: {
          en: `<p>A hacker is someone who understands a system <em>better than the people who built it</em> and makes it do things it was never meant to do. Security is the discipline of finding those gaps <strong>before</strong> someone malicious does.</p>
<p>As a developer you already have a superpower: you know how systems are <em>supposed</em> to work. Offensive security is the art of asking “what if the input isn't what I expect?” — over and over, at every layer.</p>
<div class="callout"><strong>Mental shift:</strong> developers think in <em>happy paths</em>. Attackers think in <em>edge cases, assumptions and trust boundaries</em>. Every time a system trusts something (a header, a cookie, a file name, a user ID), ask: who controls that value?</div>
<h4>The CIA triad</h4>
<ul>
<li><strong>Confidentiality</strong> — only authorized people can read data (broken by: data leaks, IDOR, sniffing).</li>
<li><strong>Integrity</strong> — data can't be altered undetected (broken by: tampering, injection, MITM).</li>
<li><strong>Availability</strong> — the system works when needed (broken by: DoS, ransomware).</li>
</ul>
<p>Every vulnerability you'll ever find breaks at least one of these three.</p>`,
          es: `<p>Un hacker es alguien que entiende un sistema <em>mejor que quienes lo construyeron</em> y consigue que haga cosas para las que nunca fue diseñado. La seguridad es la disciplina de encontrar esos huecos <strong>antes</strong> que alguien malintencionado.</p>
<p>Como desarrollador ya tienes un superpoder: sabes cómo <em>deberían</em> funcionar los sistemas. La seguridad ofensiva es el arte de preguntarse “¿y si la entrada no es la que espero?” — una y otra vez, en cada capa.</p>
<div class="callout"><strong>Cambio mental:</strong> los desarrolladores piensan en <em>caminos felices</em>. Los atacantes piensan en <em>casos límite, suposiciones y fronteras de confianza</em>. Cada vez que un sistema confía en algo (una cabecera, una cookie, un nombre de fichero, un ID de usuario), pregúntate: ¿quién controla ese valor?</div>
<h4>La tríada CIA</h4>
<ul>
<li><strong>Confidencialidad</strong> — solo quien está autorizado puede leer los datos (se rompe con: fugas, IDOR, sniffing).</li>
<li><strong>Integridad</strong> — los datos no pueden alterarse sin que se note (se rompe con: manipulación, inyección, MITM).</li>
<li><strong>Disponibilidad</strong> — el sistema funciona cuando se necesita (se rompe con: DoS, ransomware).</li>
</ul>
<p>Toda vulnerabilidad que encuentres romperá al menos una de las tres.</p>`,
        },
      },
      {
        title: { en: 'Hat colors & team colors', es: 'Colores de sombrero y de equipo' },
        body: {
          en: `<ul>
<li><strong>White hat</strong> — authorized, ethical. Pentesters, bug bounty hunters, researchers. <em>This is you.</em></li>
<li><strong>Black hat</strong> — unauthorized, malicious. Criminals.</li>
<li><strong>Grey hat</strong> — unauthorized but “well-intentioned”. Still illegal. Don't.</li>
</ul>
<ul>
<li><strong>Red team</strong> — emulates real adversaries to test an organization's defenses.</li>
<li><strong>Blue team</strong> — defends: monitoring, detection, incident response, hardening.</li>
<li><strong>Purple team</strong> — red and blue working together to improve detection.</li>
</ul>
<p>Career tip: the best attackers understand defense, and the best defenders understand attacks. This course trains both.</p>`,
          es: `<ul>
<li><strong>White hat</strong> — autorizado y ético. Pentesters, cazadores de bug bounty, investigadores. <em>Este eres tú.</em></li>
<li><strong>Black hat</strong> — sin autorización y con malas intenciones. Delincuentes.</li>
<li><strong>Grey hat</strong> — sin autorización pero “con buena intención”. Sigue siendo ilegal. No lo hagas.</li>
</ul>
<ul>
<li><strong>Red team</strong> — emula adversarios reales para poner a prueba las defensas de una organización.</li>
<li><strong>Blue team</strong> — defiende: monitorización, detección, respuesta a incidentes, bastionado.</li>
<li><strong>Purple team</strong> — red y blue trabajando juntos para mejorar la detección.</li>
</ul>
<p>Consejo profesional: los mejores atacantes entienden la defensa y los mejores defensores entienden los ataques. Este curso entrena ambas cosas.</p>`,
        },
      },
      {
        title: { en: 'The law: scope, authorization, rules of engagement', es: 'La ley: alcance, autorización y reglas de enfrentamiento' },
        body: {
          en: `<p>The single difference between a pentester and a criminal is <strong>written authorization</strong>. Laws like the US CFAA, the UK Computer Misuse Act or Spain's Código Penal (art. 197 bis) punish unauthorized access — even “just looking”, even with good intentions.</p>
<ul>
<li><strong>Scope</strong>: the exact list of targets (IPs, domains, apps) you may test. Out of scope = forbidden.</li>
<li><strong>Rules of Engagement (RoE)</strong>: what techniques are allowed, time windows, who to contact in an emergency.</li>
<li><strong>Bug bounty programs</strong>: public authorization with their own scope and safe-harbor rules. Read them fully.</li>
</ul>
<div class="callout warn"><strong>Golden rule:</strong> practice only on your own lab, on platforms built for it (Hack The Box, TryHackMe, PortSwigger Academy…) or on targets with explicit written permission. Never scan your employer's, school's or neighbor's network “to see what happens”.</div>`,
          es: `<p>La única diferencia entre un pentester y un delincuente es la <strong>autorización por escrito</strong>. Leyes como la CFAA en EE. UU., la Computer Misuse Act en Reino Unido o el Código Penal español (art. 197 bis) castigan el acceso no autorizado — aunque sea “solo mirar” y aunque tengas buena intención.</p>
<ul>
<li><strong>Alcance (scope)</strong>: la lista exacta de objetivos (IPs, dominios, apps) que puedes probar. Fuera de alcance = prohibido.</li>
<li><strong>Reglas de enfrentamiento (RoE)</strong>: qué técnicas se permiten, ventanas horarias, a quién llamar si algo se rompe.</li>
<li><strong>Programas de bug bounty</strong>: autorización pública con su propio alcance y reglas de safe harbor. Léelos enteros.</li>
</ul>
<div class="callout warn"><strong>Regla de oro:</strong> practica solo en tu propio laboratorio, en plataformas creadas para ello (Hack The Box, TryHackMe, PortSwigger Academy…) o en objetivos con permiso explícito por escrito. Nunca escanees la red de tu empresa, tu universidad o tu vecino “para ver qué pasa”.</div>`,
        },
      },
      {
        title: { en: 'The attack lifecycle', es: 'El ciclo de vida de un ataque' },
        body: {
          en: `<p>Real attacks (and pentests) follow a predictable flow. Learn it once and every later module slots into place:</p>
<ol>
<li><strong>Reconnaissance</strong> — gather information (Module 05).</li>
<li><strong>Enumeration / scanning</strong> — map services, versions, users.</li>
<li><strong>Initial access</strong> — exploit a weakness (Modules 06–07).</li>
<li><strong>Privilege escalation</strong> — from user to admin/root (Module 08).</li>
<li><strong>Lateral movement</strong> — pivot to other machines (Module 09).</li>
<li><strong>Objectives & reporting</strong> — prove impact, then document how to fix it (Module 11).</li>
</ol>
<p><strong>MITRE ATT&amp;CK</strong> is the industry encyclopedia of real adversary techniques (e.g. <code>T1110</code> = Brute Force). Defenders use it to map detections; attackers use it to emulate real groups. Bookmark it.</p>`,
          es: `<p>Los ataques reales (y los pentests) siguen un flujo predecible. Apréndelo una vez y todos los módulos posteriores encajarán:</p>
<ol>
<li><strong>Reconocimiento</strong> — recopilar información (Módulo 05).</li>
<li><strong>Enumeración / escaneo</strong> — mapear servicios, versiones, usuarios.</li>
<li><strong>Acceso inicial</strong> — explotar una debilidad (Módulos 06–07).</li>
<li><strong>Escalada de privilegios</strong> — de usuario a admin/root (Módulo 08).</li>
<li><strong>Movimiento lateral</strong> — pivotar a otras máquinas (Módulo 09).</li>
<li><strong>Objetivos e informe</strong> — demostrar impacto y documentar cómo arreglarlo (Módulo 11).</li>
</ol>
<p><strong>MITRE ATT&amp;CK</strong> es la enciclopedia del sector con técnicas reales de adversarios (p. ej. <code>T1110</code> = Fuerza bruta). Los defensores la usan para mapear detecciones; los atacantes, para emular grupos reales. Guárdala en marcadores.</p>`,
        },
      },
    ],
    lab: {
      en: `<ol><li>Create free accounts on <strong>TryHackMe</strong> and <strong>Hack The Box</strong>.</li><li>Open <a href="https://attack.mitre.org" target="_blank" rel="noopener">MITRE ATT&amp;CK</a> and find the technique ID for “Phishing”.</li><li>Read the scope and rules of any public program on HackerOne or Intigriti. Note 3 things that are explicitly forbidden.</li><li>Start a <em>hacking journal</em> (Obsidian, Notion, a git repo…). You'll document everything from now on — it's the #1 habit of good pentesters.</li></ol>`,
      es: `<ol><li>Crea cuentas gratuitas en <strong>TryHackMe</strong> y <strong>Hack The Box</strong>.</li><li>Abre <a href="https://attack.mitre.org" target="_blank" rel="noopener">MITRE ATT&amp;CK</a> y busca el ID de la técnica “Phishing”.</li><li>Lee el alcance y las reglas de cualquier programa público de HackerOne o Intigriti. Apunta 3 cosas que estén explícitamente prohibidas.</li><li>Empieza un <em>diario de hacking</em> (Obsidian, Notion, un repo git…). A partir de ahora lo documentarás todo — es el hábito nº1 de los buenos pentesters.</li></ol>`,
    },
    resources: [
      { name: 'MITRE ATT&CK', url: 'https://attack.mitre.org', note: { en: 'Adversary techniques knowledge base', es: 'Base de conocimiento de técnicas de adversarios' } },
      { name: 'TryHackMe — Pre Security path', url: 'https://tryhackme.com/path/outline/presecurity', note: { en: 'Guided, beginner-friendly', es: 'Guiado, ideal para empezar' } },
      { name: 'Darknet Diaries (podcast)', url: 'https://darknetdiaries.com', note: { en: 'True hacking stories — great motivation', es: 'Historias reales de hacking — mucha motivación' } },
    ],
    quiz: [
      {
        q: { en: 'What separates a pentester from a criminal?', es: '¿Qué separa a un pentester de un delincuente?' },
        options: { en: ['The tools they use', 'Written authorization', 'Good intentions', 'Using a VPN'], es: ['Las herramientas que usa', 'La autorización por escrito', 'La buena intención', 'Usar una VPN'] },
        answer: 1,
        explain: { en: 'Intentions do not matter legally. Authorization does.', es: 'Legalmente la intención no importa. La autorización sí.' },
      },
      {
        q: { en: 'A ransomware attack primarily breaks…', es: 'Un ataque de ransomware rompe principalmente…' },
        options: { en: ['Confidentiality', 'Integrity', 'Availability', 'Authentication'], es: ['Confidencialidad', 'Integridad', 'Disponibilidad', 'Autenticación'] },
        answer: 2,
        explain: { en: 'Encrypted files = unavailable data. Modern ransomware also steals data (confidentiality) as “double extortion”.', es: 'Ficheros cifrados = datos no disponibles. El ransomware moderno además roba datos (confidencialidad): “doble extorsión”.' },
      },
      {
        q: { en: 'Which team detects and responds to attacks?', es: '¿Qué equipo detecta y responde a los ataques?' },
        options: { en: ['Red team', 'Blue team', 'Black hat', 'Grey hat'], es: ['Red team', 'Blue team', 'Black hat', 'Grey hat'] },
        answer: 1,
        explain: { en: 'Blue = defense. Red = adversary emulation.', es: 'Blue = defensa. Red = emulación de adversarios.' },
      },
    ],
    challenge: {
      title: { en: 'View Source', es: 'Ver código fuente' },
      prompt: {
        en: 'Your first recon skill: hackers always read what developers forget to hide. A flag is hidden <strong>inside the HTML source of this very page</strong>. Find it (hint: Ctrl+U / ⌘+⌥+U, then search for “flag”).',
        es: 'Tu primera habilidad de reconocimiento: los hackers siempre leen lo que los desarrolladores olvidan ocultar. Hay una flag escondida <strong>en el código HTML de esta misma página</strong>. Encuéntrala (pista: Ctrl+U / ⌘+⌥+U y busca “flag”).',
      },
      hint: { en: 'Look for an HTML comment: &lt;!-- … --&gt;', es: 'Busca un comentario HTML: &lt;!-- … --&gt;' },
      hash: 'f8524b62c74b23e4c27d9d90a23c5f2d9e130a8a455a1cbdfa600eb8180a73b2',
      xp: 100,
      sourceSecret: 'TODO(dev): remove before prod -> flag{r00t_0f_3th1cs}',
    },
  },

  // ───────────────────────────────────────────── 01
  {
    id: 'lab-setup',
    num: 1,
    icon: '🧪',
    xp: 150,
    minutes: 90,
    tier: 'init',
    title: { en: 'Build Your Hacking Lab', es: 'Monta tu laboratorio' },
    tagline: {
      en: 'Virtual machines, isolated networks and the attacker distro. Your safe playground.',
      es: 'Máquinas virtuales, redes aisladas y la distro del atacante. Tu patio de juegos seguro.',
    },
    objectives: {
      en: ['Install a hypervisor and an attacker VM (Kali / Parrot)', 'Understand NAT, bridged and host-only networking', 'Deploy deliberately vulnerable targets', 'Use snapshots to never break anything for real'],
      es: ['Instalar un hipervisor y una VM atacante (Kali / Parrot)', 'Entender redes NAT, bridge y host-only', 'Desplegar objetivos vulnerables a propósito', 'Usar snapshots para no romper nada de verdad'],
    },
    lessons: [
      {
        title: { en: 'Architecture of a home lab', es: 'Arquitectura de un lab casero' },
        body: {
          en: `<pre><code>┌───────────── your host (macOS / Linux / Windows) ──────────────┐
│  Hypervisor: VirtualBox · VMware · UTM (Apple Silicon) · Proxmox│
│                                                                │
│   ┌──────────────┐   host-only net 192.168.56.0/24  ┌──────────┐│
│   │ Kali (attack)│◄───────────────────────────────►│ Target VM ││
│   │ .56.10       │                                  │ .56.101   ││
│   └──────┬───────┘                                  └──────────┘│
│          │ NAT (internet for updates only)                      │
└──────────┴─────────────────────────────────────────────────────┘</code></pre>
<ul>
<li><strong>Attacker VM</strong>: Kali Linux or Parrot OS — Debian with hundreds of security tools preinstalled.</li>
<li><strong>Targets</strong>: Metasploitable 2, DVWA, OWASP Juice Shop, VulnHub machines.</li>
<li><strong>Apple Silicon</strong>: use UTM or VMware Fusion with ARM images; many old x86 targets need emulation (slow) — prefer Docker targets or cloud labs (TryHackMe AttackBox).</li>
</ul>`,
          es: `<pre><code>┌──────────── tu host (macOS / Linux / Windows) ─────────────────┐
│  Hipervisor: VirtualBox · VMware · UTM (Apple Silicon) · Proxmox│
│                                                                │
│   ┌──────────────┐  red host-only 192.168.56.0/24   ┌──────────┐│
│   │ Kali (ataque)│◄───────────────────────────────►│ VM víctima││
│   │ .56.10       │                                  │ .56.101   ││
│   └──────┬───────┘                                  └──────────┘│
│          │ NAT (internet solo para actualizar)                  │
└──────────┴─────────────────────────────────────────────────────┘</code></pre>
<ul>
<li><strong>VM atacante</strong>: Kali Linux o Parrot OS — Debian con cientos de herramientas de seguridad preinstaladas.</li>
<li><strong>Objetivos</strong>: Metasploitable 2, DVWA, OWASP Juice Shop, máquinas de VulnHub.</li>
<li><strong>Apple Silicon</strong>: usa UTM o VMware Fusion con imágenes ARM; muchos objetivos x86 antiguos necesitan emulación (lenta) — mejor objetivos en Docker o labs en la nube (AttackBox de TryHackMe).</li>
</ul>`,
        },
      },
      {
        title: { en: 'Network modes, explained for devs', es: 'Modos de red, explicados para devs' },
        body: {
          en: `<ul>
<li><strong>NAT</strong> — VM reaches the internet through the host; nobody can reach the VM. Good for updates.</li>
<li><strong>Bridged</strong> — VM appears as a real device on your LAN. <em>Avoid with vulnerable VMs</em>: you'd expose them to your whole network.</li>
<li><strong>Host-only / internal</strong> — a private virtual switch: VMs talk to each other and to the host, nothing else. <strong>This is where targets live.</strong></li>
</ul>
<div class="callout"><strong>Snapshots</strong> are your “git commit” for machines. Snapshot every VM right after install. Broke something? Revert in 5 seconds.</div>`,
          es: `<ul>
<li><strong>NAT</strong> — la VM sale a internet a través del host; nadie puede llegar a la VM. Bien para actualizar.</li>
<li><strong>Bridge (puente)</strong> — la VM aparece como un dispositivo real de tu LAN. <em>Evítalo con VMs vulnerables</em>: las expondrías a toda tu red.</li>
<li><strong>Host-only / interna</strong> — un switch virtual privado: las VMs hablan entre sí y con el host, nada más. <strong>Aquí viven los objetivos.</strong></li>
</ul>
<div class="callout"><strong>Los snapshots</strong> son tu “git commit” de máquinas. Haz un snapshot de cada VM nada más instalarla. ¿Rompiste algo? Reviertes en 5 segundos.</div>`,
        },
      },
      {
        title: { en: 'Docker targets: the developer shortcut', es: 'Objetivos en Docker: el atajo del developer' },
        body: {
          en: `<p>You already know Docker, so the fastest way to get vulnerable web targets running locally is:</p>
<pre><code># OWASP Juice Shop — modern vulnerable web app (100+ challenges)
docker run --rm -p 127.0.0.1:3000:3000 bkimminich/juice-shop

# DVWA — classic “Damn Vulnerable Web Application”
docker run --rm -p 127.0.0.1:8080:80 vulnerables/web-dvwa</code></pre>
<p>Note the <code>127.0.0.1:</code> binding: the vulnerable app is reachable <strong>only from your machine</strong>, not from your Wi-Fi. Always bind vulnerable services to localhost.</p>`,
          es: `<p>Ya sabes Docker, así que la forma más rápida de tener objetivos web vulnerables en local es:</p>
<pre><code># OWASP Juice Shop — app web moderna vulnerable (100+ retos)
docker run --rm -p 127.0.0.1:3000:3000 bkimminich/juice-shop

# DVWA — la clásica “Damn Vulnerable Web Application”
docker run --rm -p 127.0.0.1:8080:80 vulnerables/web-dvwa</code></pre>
<p>Fíjate en el <code>127.0.0.1:</code>: la app vulnerable solo es accesible <strong>desde tu máquina</strong>, no desde tu Wi-Fi. Enlaza siempre los servicios vulnerables a localhost.</p>`,
        },
      },
    ],
    commands: [
      { cmd: 'ip a', explain: { en: 'Show network interfaces and IPs (Linux)', es: 'Ver interfaces de red e IPs (Linux)' } },
      { cmd: 'sudo apt update && sudo apt full-upgrade -y', explain: { en: 'Update Kali', es: 'Actualizar Kali' } },
      { cmd: 'ping -c 3 192.168.56.101', explain: { en: 'Check connectivity to the target', es: 'Comprobar conectividad con el objetivo' } },
      { cmd: 'docker run --rm -p 127.0.0.1:3000:3000 bkimminich/juice-shop', explain: { en: 'Run Juice Shop locally', es: 'Lanzar Juice Shop en local' } },
    ],
    lab: {
      en: `<ol><li>Install VirtualBox / VMware / UTM.</li><li>Download Kali (prebuilt VM image) from kali.org and import it. Change the default password.</li><li>Create a host-only network and attach Kali to it (plus NAT for updates).</li><li>Run Juice Shop with Docker (command above) and open <code>http://127.0.0.1:3000</code>.</li><li>Take a snapshot called <code>clean</code>.</li></ol>`,
      es: `<ol><li>Instala VirtualBox / VMware / UTM.</li><li>Descarga Kali (imagen de VM ya creada) desde kali.org e impórtala. Cambia la contraseña por defecto.</li><li>Crea una red host-only y conecta Kali a ella (más NAT para actualizar).</li><li>Lanza Juice Shop con Docker (comando de arriba) y abre <code>http://127.0.0.1:3000</code>.</li><li>Haz un snapshot llamado <code>clean</code>.</li></ol>`,
    },
    resources: [
      { name: 'Kali Linux', url: 'https://www.kali.org/get-kali/', note: { en: 'Attacker distro', es: 'Distro del atacante' } },
      { name: 'OWASP Juice Shop', url: 'https://owasp.org/www-project-juice-shop/', note: { en: 'Modern vulnerable web app', es: 'App web moderna vulnerable' } },
      { name: 'VulnHub', url: 'https://www.vulnhub.com', note: { en: 'Downloadable vulnerable VMs', es: 'VMs vulnerables descargables' } },
      { name: 'UTM', url: 'https://mac.getutm.app', note: { en: 'Hypervisor for Apple Silicon', es: 'Hipervisor para Apple Silicon' } },
    ],
    quiz: [
      {
        q: { en: 'Which network mode should a deliberately vulnerable VM use?', es: '¿Qué modo de red debe usar una VM vulnerable a propósito?' },
        options: { en: ['Bridged', 'Host-only / internal', 'Public IP', 'Any, it does not matter'], es: ['Bridge', 'Host-only / interna', 'IP pública', 'Cualquiera, da igual'] },
        answer: 1,
        explain: { en: 'Host-only keeps the vulnerable box isolated from your real network.', es: 'Host-only mantiene la máquina vulnerable aislada de tu red real.' },
      },
      {
        q: { en: 'Why bind Docker targets to 127.0.0.1?', es: '¿Por qué enlazar los objetivos Docker a 127.0.0.1?' },
        options: { en: ['Performance', 'So only your machine can reach them', 'Docker requires it', 'To enable HTTPS'], es: ['Rendimiento', 'Para que solo tu máquina pueda alcanzarlos', 'Docker lo exige', 'Para activar HTTPS'] },
        answer: 1,
        explain: { en: 'By default -p 3000:3000 listens on all interfaces, exposing the vulnerable app to your LAN.', es: 'Por defecto -p 3000:3000 escucha en todas las interfaces y expone la app vulnerable a tu LAN.' },
      },
    ],
    challenge: {
      title: { en: 'Subnet Math', es: 'Cálculo de subred' },
      prompt: {
        en: 'Your Kali VM shows the output below. What is the <strong>network address in CIDR notation</strong> of the lab network on eth1? (format: <code>x.x.x.x/nn</code>)',
        es: 'Tu VM Kali muestra la salida de abajo. ¿Cuál es la <strong>dirección de red en notación CIDR</strong> de la red del lab en eth1? (formato: <code>x.x.x.x/nn</code>)',
      },
      data: `kali@kali:~$ ip a show eth1
3: eth1: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP
    link/ether 08:00:27:4e:66:a1 brd ff:ff:ff:ff:ff:ff
    inet 192.168.56.101/24 brd 192.168.56.255 scope global dynamic eth1`,
      hint: { en: 'A /24 mask means the first 3 octets are the network; set the last octet to 0.', es: 'Una máscara /24 significa que los 3 primeros octetos son la red; pon el último a 0.' },
      hash: 'b3c48a53e056ef275ca9cd75536eddbedfaf546916437eae130e1f7d2da3c951',
      xp: 100,
    },
  },

  // ───────────────────────────────────────────── 02
  {
    id: 'linux',
    num: 2,
    icon: '🐧',
    xp: 200,
    minutes: 120,
    tier: 'core',
    title: { en: 'Linux for Hackers', es: 'Linux para hackers' },
    tagline: {
      en: 'Permissions, users, processes and the shell — through an attacker\'s eyes.',
      es: 'Permisos, usuarios, procesos y la shell — con ojos de atacante.',
    },
    objectives: {
      en: ['Read Linux permissions (rwx, SUID, SGID)', 'Understand /etc/passwd and /etc/shadow', 'Find interesting files fast with find/grep', 'Know what bind and reverse shells are'],
      es: ['Leer permisos de Linux (rwx, SUID, SGID)', 'Entender /etc/passwd y /etc/shadow', 'Encontrar ficheros interesantes rápido con find/grep', 'Saber qué son las bind y reverse shells'],
    },
    lessons: [
      {
        title: { en: 'Permissions: the attacker\'s view', es: 'Permisos: la visión del atacante' },
        body: {
          en: `<pre><code>-rwsr-xr-x 1 root root 54096 /usr/bin/passwd
│└┬┘└┬┘└┬┘
│ │  │  └── others: r-x
│ │  └───── group:  r-x
│ └──────── owner:  rws   ← 's' = SUID bit!
└────────── type: '-' file, 'd' dir, 'l' link</code></pre>
<p><strong>SUID</strong> means “run with the <em>owner's</em> privileges, not the caller's”. <code>passwd</code> needs it to write <code>/etc/shadow</code>. But if a SUID-root binary lets you run arbitrary commands or read arbitrary files, any user can become root. That's one of the most common privilege escalations you'll find in CTFs (Module 08).</p>
<p>Other things attackers look for: world-writable files owned by root, scripts run by cron as root, readable config files with passwords, SSH keys in home directories.</p>`,
          es: `<pre><code>-rwsr-xr-x 1 root root 54096 /usr/bin/passwd
│└┬┘└┬┘└┬┘
│ │  │  └── otros:       r-x
│ │  └───── grupo:       r-x
│ └──────── propietario: rws   ← ¡'s' = bit SUID!
└────────── tipo: '-' fichero, 'd' directorio, 'l' enlace</code></pre>
<p><strong>SUID</strong> significa “ejecutar con los privilegios del <em>propietario</em>, no de quien lo llama”. <code>passwd</code> lo necesita para escribir en <code>/etc/shadow</code>. Pero si un binario SUID-root te deja ejecutar comandos o leer ficheros arbitrarios, cualquier usuario puede convertirse en root. Es una de las escaladas de privilegios más comunes en CTFs (Módulo 08).</p>
<p>Otras cosas que buscan los atacantes: ficheros de root escribibles por todos, scripts que cron ejecuta como root, ficheros de configuración legibles con contraseñas, claves SSH en los home.</p>`,
        },
      },
      {
        title: { en: 'Users, passwd and shadow', es: 'Usuarios, passwd y shadow' },
        body: {
          en: `<pre><code>root:x:0:0:root:/root:/bin/bash
│    │ │ │ │    │     └ login shell
│    │ │ │ │    └ home
│    │ │ │ └ comment (GECOS)
│    │ │ └ GID
│    │ └ UID   ← 0 = root, whatever the name is!
│    └ 'x' = hash lives in /etc/shadow
└ username</code></pre>
<p>The kernel doesn't care about the name “root”: <strong>any account with UID 0 is root</strong>. Attackers who gain write access sometimes add a sneaky UID-0 user as a backdoor — and defenders hunt for exactly that.</p>
<p><code>/etc/shadow</code> stores password hashes (<code>$6$</code> = SHA-512-crypt, <code>$y$</code> = yescrypt) and is readable only by root.</p>`,
          es: `<pre><code>root:x:0:0:root:/root:/bin/bash
│    │ │ │ │    │     └ shell de login
│    │ │ │ │    └ home
│    │ │ │ └ comentario (GECOS)
│    │ │ └ GID
│    │ └ UID   ← ¡0 = root, se llame como se llame!
│    └ 'x' = el hash está en /etc/shadow
└ usuario</code></pre>
<p>Al kernel le da igual el nombre “root”: <strong>cualquier cuenta con UID 0 es root</strong>. Los atacantes con permisos de escritura a veces añaden un usuario UID 0 discreto como puerta trasera — y los defensores buscan justo eso.</p>
<p><code>/etc/shadow</code> guarda los hashes de contraseña (<code>$6$</code> = SHA-512-crypt, <code>$y$</code> = yescrypt) y solo root puede leerlo.</p>`,
        },
      },
      {
        title: { en: 'Shells: bind vs reverse', es: 'Shells: bind vs reverse' },
        body: {
          en: `<p>Once you exploit something, you want an interactive shell on the target. Two shapes:</p>
<ul>
<li><strong>Bind shell</strong> — the target opens a port and waits; you connect to it. Usually blocked by firewalls.</li>
<li><strong>Reverse shell</strong> — the target connects <em>back</em> to you. Outbound traffic is usually allowed, so this is the norm.</li>
</ul>
<pre><code># On your attacker box, in your lab: wait for the incoming connection
nc -lvnp 4444</code></pre>
<p>The one-liners that make the target connect back are catalogued per language on references like <em>revshells.com</em> or PayloadsAllTheThings — you'll use them in HTB/THM boxes. Once you get a shell, “upgrade” it to a full TTY with <code>python3 -c 'import pty; pty.spawn("/bin/bash")'</code>.</p>`,
          es: `<p>Cuando explotas algo, quieres una shell interactiva en el objetivo. Dos formas:</p>
<ul>
<li><strong>Bind shell</strong> — el objetivo abre un puerto y espera; tú te conectas. Los firewalls suelen bloquearlo.</li>
<li><strong>Reverse shell</strong> — el objetivo se conecta <em>de vuelta</em> a ti. El tráfico saliente suele estar permitido, así que es lo habitual.</li>
</ul>
<pre><code># En tu máquina atacante, dentro de tu lab: espera la conexión entrante
nc -lvnp 4444</code></pre>
<p>Los one-liners que hacen que el objetivo se conecte de vuelta están catalogados por lenguaje en referencias como <em>revshells.com</em> o PayloadsAllTheThings — los usarás en máquinas de HTB/THM. Cuando consigas una shell, “mejórala” a una TTY completa con <code>python3 -c 'import pty; pty.spawn("/bin/bash")'</code>.</p>`,
        },
      },
    ],
    commands: [
      { cmd: 'id; whoami; hostname', explain: { en: 'Who am I and where?', es: '¿Quién soy y dónde?' } },
      { cmd: 'find / -perm -4000 -type f 2>/dev/null', explain: { en: 'List SUID binaries', es: 'Listar binarios SUID' } },
      { cmd: 'grep -rni "password" /etc /var/www 2>/dev/null', explain: { en: 'Hunt for hardcoded passwords', es: 'Buscar contraseñas hardcodeadas' } },
      { cmd: 'awk -F: \'$3 == 0 {print $1}\' /etc/passwd', explain: { en: 'Every account with UID 0', es: 'Todas las cuentas con UID 0' } },
      { cmd: 'ps aux; ss -tulpn', explain: { en: 'Running processes and listening ports', es: 'Procesos en ejecución y puertos a la escucha' } },
      { cmd: 'cat /etc/crontab; ls -la /etc/cron.*', explain: { en: 'Scheduled jobs (often run as root)', es: 'Tareas programadas (a menudo como root)' } },
    ],
    lab: {
      en: `<ol><li>Play <strong>OverTheWire: Bandit</strong> levels 0 → 15 (SSH wargame, 100% legal, perfect Linux training).</li><li>On your Kali VM, run every command in the cheatsheet and write down what each output means.</li><li>TryHackMe rooms: “Linux Fundamentals 1–3”.</li></ol>`,
      es: `<ol><li>Juega <strong>OverTheWire: Bandit</strong> niveles 0 → 15 (wargame por SSH, 100% legal, entrenamiento perfecto de Linux).</li><li>En tu Kali, ejecuta todos los comandos de la chuleta y apunta qué significa cada salida.</li><li>Salas de TryHackMe: “Linux Fundamentals 1–3”.</li></ol>`,
    },
    resources: [
      { name: 'OverTheWire Bandit', url: 'https://overthewire.org/wargames/bandit/', note: { en: 'The classic Linux wargame', es: 'El wargame clásico de Linux' } },
      { name: 'explainshell', url: 'https://explainshell.com', note: { en: 'Paste any command, get it explained', es: 'Pega un comando y te lo explica' } },
      { name: 'Linux Journey', url: 'https://linuxjourney.com', note: { en: 'Free Linux fundamentals', es: 'Fundamentos de Linux gratis' } },
    ],
    quiz: [
      {
        q: { en: 'What does the “s” in -rwsr-xr-x mean?', es: '¿Qué significa la “s” en -rwsr-xr-x?' },
        options: { en: ['Symbolic link', 'SUID: runs with owner privileges', 'Sticky bit', 'Socket'], es: ['Enlace simbólico', 'SUID: se ejecuta con privilegios del propietario', 'Sticky bit', 'Socket'] },
        answer: 1,
        explain: { en: 'SUID on a root-owned binary = it runs as root.', es: 'SUID en un binario de root = se ejecuta como root.' },
      },
      {
        q: { en: 'Why are reverse shells more common than bind shells?', es: '¿Por qué son más comunes las reverse shells que las bind?' },
        options: { en: ['They are encrypted', 'Firewalls usually allow outbound traffic', 'They are faster', 'They need root'], es: ['Van cifradas', 'Los firewalls suelen permitir tráfico saliente', 'Son más rápidas', 'Necesitan root'] },
        answer: 1,
        explain: { en: 'Inbound connections to random ports are blocked; outbound often is not.', es: 'Las conexiones entrantes a puertos raros se bloquean; las salientes muchas veces no.' },
      },
      {
        q: { en: 'Which file holds password hashes on modern Linux?', es: '¿Qué fichero guarda los hashes de contraseña en Linux moderno?' },
        options: { en: ['/etc/passwd', '/etc/shadow', '/etc/hosts', '/root/.bashrc'], es: ['/etc/passwd', '/etc/shadow', '/etc/hosts', '/root/.bashrc'] },
        answer: 1,
        explain: { en: '/etc/passwd is world-readable; hashes moved to /etc/shadow decades ago.', es: '/etc/passwd lo puede leer cualquiera; los hashes se movieron a /etc/shadow hace décadas.' },
      },
    ],
    challenge: {
      title: { en: 'The Hidden Root', es: 'El root oculto' },
      prompt: {
        en: 'During an incident response you dump <code>/etc/passwd</code>. Someone planted a backdoor account. <strong>Which username is secretly root?</strong>',
        es: 'Durante una respuesta a incidentes vuelcas <code>/etc/passwd</code>. Alguien ha plantado una cuenta puerta trasera. <strong>¿Qué usuario es root en secreto?</strong>',
      },
      data: `root:x:0:0:root:/root:/bin/bash
daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin
backup:x:34:34:backup:/var/backups:/usr/sbin/nologin
postgres:x:109:117:PostgreSQL administrator:/var/lib/postgresql:/bin/bash
backup_svc:x:0:0:Backup Service:/var/backups:/bin/bash
alice:x:1000:1000:Alice,,,:/home/alice:/bin/bash`,
      hint: { en: 'Look at the third field (UID).', es: 'Mira el tercer campo (UID).' },
      hash: '1ad04d8eba8539514ced2c12bdbc56f6f9f1d2816334d45947565f1770656f20',
      xp: 120,
    },
  },

  // ───────────────────────────────────────────── 03
  {
    id: 'networking',
    num: 3,
    icon: '🕸',
    xp: 200,
    minutes: 150,
    tier: 'core',
    title: { en: 'Networking & Packets', es: 'Redes y paquetes' },
    tagline: {
      en: 'TCP/IP, DNS, HTTP and Wireshark. If you can see the packets, you can see the truth.',
      es: 'TCP/IP, DNS, HTTP y Wireshark. Si ves los paquetes, ves la verdad.',
    },
    objectives: {
      en: ['Map the OSI/TCP-IP model to real attacks', 'Understand the TCP handshake and common ports', 'Read HTTP requests/responses raw', 'Capture and analyze traffic with Wireshark'],
      es: ['Relacionar el modelo OSI/TCP-IP con ataques reales', 'Entender el handshake TCP y los puertos comunes', 'Leer peticiones/respuestas HTTP en crudo', 'Capturar y analizar tráfico con Wireshark'],
    },
    lessons: [
      {
        title: { en: 'Layers & where attacks live', es: 'Capas y dónde viven los ataques' },
        body: {
          en: `<table><tr><th>Layer</th><th>Examples</th><th>Attacks</th></tr>
<tr><td>7 Application</td><td>HTTP, DNS, SMTP, SMB</td><td>SQLi, XSS, phishing, DNS spoofing</td></tr>
<tr><td>4 Transport</td><td>TCP, UDP</td><td>Port scanning, SYN flood</td></tr>
<tr><td>3 Network</td><td>IP, ICMP</td><td>IP spoofing, ping sweeps</td></tr>
<tr><td>2 Data link</td><td>Ethernet, ARP, Wi-Fi</td><td>ARP spoofing / MITM, MAC flooding</td></tr></table>
<p><strong>TCP 3-way handshake</strong>: <code>SYN → SYN/ACK → ACK</code>. Port scanners abuse this: a SYN/ACK reply means “open”, RST means “closed”, silence means “filtered” (firewall).</p>`,
          es: `<table><tr><th>Capa</th><th>Ejemplos</th><th>Ataques</th></tr>
<tr><td>7 Aplicación</td><td>HTTP, DNS, SMTP, SMB</td><td>SQLi, XSS, phishing, DNS spoofing</td></tr>
<tr><td>4 Transporte</td><td>TCP, UDP</td><td>Escaneo de puertos, SYN flood</td></tr>
<tr><td>3 Red</td><td>IP, ICMP</td><td>IP spoofing, barridos de ping</td></tr>
<tr><td>2 Enlace</td><td>Ethernet, ARP, Wi-Fi</td><td>ARP spoofing / MITM, MAC flooding</td></tr></table>
<p><strong>Handshake TCP de 3 pasos</strong>: <code>SYN → SYN/ACK → ACK</code>. Los escáneres de puertos lo aprovechan: un SYN/ACK significa “abierto”, RST “cerrado” y el silencio “filtrado” (firewall).</p>`,
        },
      },
      {
        title: { en: 'Ports you must know by heart', es: 'Puertos que debes saberte de memoria' },
        body: {
          en: `<table><tr><th>Port</th><th>Service</th><th>Why attackers care</th></tr>
<tr><td>21</td><td>FTP</td><td>Anonymous login, cleartext creds</td></tr>
<tr><td>22</td><td>SSH</td><td>Weak passwords, leaked keys</td></tr>
<tr><td>25/587</td><td>SMTP</td><td>User enumeration, open relays</td></tr>
<tr><td>53</td><td>DNS</td><td>Zone transfers leak internal hosts</td></tr>
<tr><td>80/443</td><td>HTTP(S)</td><td>The biggest attack surface on earth</td></tr>
<tr><td>139/445</td><td>SMB</td><td>Shares, null sessions, famous RCEs (EternalBlue)</td></tr>
<tr><td>389/636</td><td>LDAP</td><td>Active Directory enumeration</td></tr>
<tr><td>3306/5432</td><td>MySQL/Postgres</td><td>Exposed DBs, default creds</td></tr>
<tr><td>3389</td><td>RDP</td><td>Brute force, ransomware entry point</td></tr>
<tr><td>6379</td><td>Redis</td><td>Often no auth at all</td></tr></table>`,
          es: `<table><tr><th>Puerto</th><th>Servicio</th><th>Por qué le importa al atacante</th></tr>
<tr><td>21</td><td>FTP</td><td>Login anónimo, credenciales en claro</td></tr>
<tr><td>22</td><td>SSH</td><td>Contraseñas débiles, claves filtradas</td></tr>
<tr><td>25/587</td><td>SMTP</td><td>Enumeración de usuarios, open relays</td></tr>
<tr><td>53</td><td>DNS</td><td>Las transferencias de zona filtran hosts internos</td></tr>
<tr><td>80/443</td><td>HTTP(S)</td><td>La mayor superficie de ataque del planeta</td></tr>
<tr><td>139/445</td><td>SMB</td><td>Recursos compartidos, null sessions, RCEs famosos (EternalBlue)</td></tr>
<tr><td>389/636</td><td>LDAP</td><td>Enumeración de Active Directory</td></tr>
<tr><td>3306/5432</td><td>MySQL/Postgres</td><td>BDs expuestas, credenciales por defecto</td></tr>
<tr><td>3389</td><td>RDP</td><td>Fuerza bruta, puerta de entrada de ransomware</td></tr>
<tr><td>6379</td><td>Redis</td><td>A menudo sin autenticación</td></tr></table>`,
        },
      },
      {
        title: { en: 'HTTP raw & why cleartext is deadly', es: 'HTTP en crudo y por qué el texto plano es letal' },
        body: {
          en: `<pre><code>GET /admin HTTP/1.1
Host: intranet.lab
Cookie: session=eyJ1c2VyIjoiYWxpY2UifQ
Authorization: Basic YWxpY2U6c3VwZXJzZWNyZXQ=</code></pre>
<p>Everything here is attacker-controlled input to the server — headers, cookies, path, body. And over plain HTTP anyone on the path (same Wi-Fi, a compromised router) can read it. <code>Basic</code> auth is just <strong>base64</strong>, which is an <em>encoding</em>, not encryption: <code>echo YWxpY2U6c3VwZXJzZWNyZXQ= | base64 -d</code> → <code>alice:supersecret</code>.</p>
<p>In Wireshark, use filters like <code>http.request</code>, <code>tcp.port == 21</code>, <code>dns</code>, and “Follow → TCP Stream” to reconstruct full conversations.</p>`,
          es: `<pre><code>GET /admin HTTP/1.1
Host: intranet.lab
Cookie: session=eyJ1c2VyIjoiYWxpY2UifQ
Authorization: Basic YWxpY2U6c3VwZXJzZWNyZXQ=</code></pre>
<p>Todo esto es entrada controlada por el atacante que llega al servidor — cabeceras, cookies, ruta, cuerpo. Y sobre HTTP plano cualquiera en el camino (misma Wi-Fi, un router comprometido) puede leerlo. La autenticación <code>Basic</code> es solo <strong>base64</strong>, que es una <em>codificación</em>, no un cifrado: <code>echo YWxpY2U6c3VwZXJzZWNyZXQ= | base64 -d</code> → <code>alice:supersecret</code>.</p>
<p>En Wireshark usa filtros como <code>http.request</code>, <code>tcp.port == 21</code>, <code>dns</code>, y “Follow → TCP Stream” para reconstruir conversaciones completas.</p>`,
        },
      },
    ],
    commands: [
      { cmd: 'dig example.com ANY +noall +answer', explain: { en: 'Query DNS records', es: 'Consultar registros DNS' } },
      { cmd: 'curl -v http://127.0.0.1:3000/', explain: { en: 'See raw HTTP request and response headers', es: 'Ver cabeceras HTTP de petición y respuesta en crudo' } },
      { cmd: 'sudo tcpdump -i eth1 -w lab.pcap', explain: { en: 'Capture lab traffic to a file', es: 'Capturar el tráfico del lab a un fichero' } },
      { cmd: 'nc -v 192.168.56.101 21', explain: { en: 'Manually talk to a service (banner grabbing)', es: 'Hablar a mano con un servicio (banner grabbing)' } },
    ],
    lab: {
      en: `<ol><li>Open Wireshark on Kali, capture on your lab interface, then browse Juice Shop over HTTP. Find your own login request and read the password in cleartext.</li><li>Use “Follow TCP Stream”.</li><li>TryHackMe: “Wireshark: The Basics” and “Network Fundamentals” module.</li><li>Download sample captures from Wireshark's wiki and practice filters.</li></ol>`,
      es: `<ol><li>Abre Wireshark en Kali, captura en la interfaz del lab y navega Juice Shop por HTTP. Encuentra tu propia petición de login y lee la contraseña en claro.</li><li>Usa “Follow TCP Stream”.</li><li>TryHackMe: “Wireshark: The Basics” y el módulo “Network Fundamentals”.</li><li>Descarga capturas de ejemplo de la wiki de Wireshark y practica filtros.</li></ol>`,
    },
    resources: [
      { name: 'Wireshark', url: 'https://www.wireshark.org', note: { en: 'The packet analyzer', es: 'El analizador de paquetes' } },
      { name: 'Wireshark sample captures', url: 'https://wiki.wireshark.org/SampleCaptures', note: { en: 'Real pcaps to practice', es: 'Pcaps reales para practicar' } },
      { name: 'Practical Packet Analysis (book)', url: 'https://nostarch.com/packetanalysis3', note: { en: 'Best book on the topic', es: 'El mejor libro del tema' } },
    ],
    quiz: [
      {
        q: { en: 'A port scan sends SYN and gets RST back. The port is…', es: 'Un escaneo envía SYN y recibe RST. El puerto está…' },
        options: { en: ['Open', 'Closed', 'Filtered', 'Encrypted'], es: ['Abierto', 'Cerrado', 'Filtrado', 'Cifrado'] },
        answer: 1,
        explain: { en: 'RST = host is there but nothing listens. No reply = filtered.', es: 'RST = el host existe pero nada escucha. Sin respuesta = filtrado.' },
      },
      {
        q: { en: 'Base64 is…', es: 'Base64 es…' },
        options: { en: ['Encryption', 'Hashing', 'Encoding', 'Compression'], es: ['Cifrado', 'Hashing', 'Codificación', 'Compresión'] },
        answer: 2,
        explain: { en: 'Anyone can decode it. No key involved.', es: 'Cualquiera puede decodificarlo. No hay clave.' },
      },
      {
        q: { en: 'SMB typically runs on port…', es: 'SMB suele ir en el puerto…' },
        options: { en: ['22', '445', '3389', '8080'], es: ['22', '445', '3389', '8080'] },
        answer: 1,
        explain: { en: '445 (and 139 for legacy NetBIOS).', es: '445 (y 139 para NetBIOS antiguo).' },
      },
    ],
    challenge: {
      title: { en: 'Sniffed Credentials', es: 'Credenciales esnifadas' },
      prompt: {
        en: 'You captured this request on a lab network (Wireshark → Follow TCP Stream). <strong>What is the admin\'s password?</strong>',
        es: 'Has capturado esta petición en una red de laboratorio (Wireshark → Follow TCP Stream). <strong>¿Cuál es la contraseña del admin?</strong>',
      },
      data: `GET /dashboard HTTP/1.1
Host: 192.168.56.101
User-Agent: Mozilla/5.0 (X11; Linux x86_64)
Authorization: Basic YWRtaW46TjNvbl9DMXR5XzIwNzc=
Accept: */*
Connection: keep-alive`,
      hint: { en: 'Basic auth = base64("user:password"). Try the hidden terminal: decode &lt;string&gt;', es: 'Basic auth = base64("usuario:contraseña"). Prueba la terminal oculta: decode &lt;cadena&gt;' },
      hash: 'e64901b17101a333b89705b2d69f2de98dcd5a66eeb48c91d4d627aa0d513c27',
      xp: 120,
    },
  },
];
