import type { Module } from './types';

export const part3: Module[] = [
  // ───────────────────────────────────────────── 08
  {
    id: 'privesc',
    num: 8,
    icon: '👑',
    xp: 300,
    minutes: 240,
    tier: 'offense',
    title: { en: 'Privilege Escalation', es: 'Escalada de privilegios' },
    tagline: {
      en: 'You have a shell. Now become root (Linux) or SYSTEM (Windows).',
      es: 'Ya tienes una shell. Ahora conviértete en root (Linux) o SYSTEM (Windows).',
    },
    objectives: {
      en: ['Enumerate a foothold systematically', 'Exploit SUID, sudo, cron and PATH on Linux', 'Understand Windows tokens, services and UAC', 'Use automated enum scripts wisely'],
      es: ['Enumerar un acceso inicial de forma sistemática', 'Explotar SUID, sudo, cron y PATH en Linux', 'Entender tokens, servicios y UAC en Windows', 'Usar scripts de enumeración automática con criterio'],
    },
    lessons: [
      {
        title: { en: 'Linux privesc: the usual suspects', es: 'Privesc en Linux: los sospechosos habituales' },
        body: {
          en: `<ul>
<li><strong>sudo rights</strong> — <code>sudo -l</code> lists what you can run as root. Many binaries can be abused to spawn a shell: check <strong>GTFOBins</strong>.</li>
<li><strong>SUID binaries</strong> — <code>find / -perm -4000 2>/dev/null</code>; again cross-reference GTFOBins.</li>
<li><strong>Cron jobs</strong> — a root cron running a script <em>you</em> can write = instant root.</li>
<li><strong>Writable PATH / weak scripts</strong> — if root runs <code>backup</code> without an absolute path and you control PATH, you win.</li>
<li><strong>Kernel exploits</strong> — old kernels have privesc CVEs (last resort, can crash the box).</li>
<li><strong>Credential reuse</strong> — passwords in config files, history, <code>.env</code>, databases.</li>
</ul>
<pre><code># GTFOBins idea: if you can "sudo find", you get a root shell:
sudo find . -exec /bin/sh \\; -quit</code></pre>`,
          es: `<ul>
<li><strong>Permisos sudo</strong> — <code>sudo -l</code> lista qué puedes ejecutar como root. Muchos binarios se pueden abusar para lanzar una shell: consulta <strong>GTFOBins</strong>.</li>
<li><strong>Binarios SUID</strong> — <code>find / -perm -4000 2>/dev/null</code>; de nuevo, cruza con GTFOBins.</li>
<li><strong>Tareas cron</strong> — un cron de root que ejecuta un script que <em>tú</em> puedes escribir = root instantáneo.</li>
<li><strong>PATH escribible / scripts débiles</strong> — si root ejecuta <code>backup</code> sin ruta absoluta y tú controlas el PATH, ganas.</li>
<li><strong>Exploits de kernel</strong> — los kernels viejos tienen CVEs de privesc (último recurso, pueden tumbar la máquina).</li>
<li><strong>Reutilización de credenciales</strong> — contraseñas en ficheros de config, historial, <code>.env</code>, bases de datos.</li>
</ul>
<pre><code># Idea de GTFOBins: si puedes "sudo find", consigues una shell root:
sudo find . -exec /bin/sh \\; -quit</code></pre>`,
        },
      },
      {
        title: { en: 'Windows privesc: the usual suspects', es: 'Privesc en Windows: los sospechosos habituales' },
        body: {
          en: `<ul>
<li><strong>Service misconfigurations</strong> — unquoted service paths, services whose binary you can replace, weak service permissions.</li>
<li><strong>Token privileges</strong> — <code>SeImpersonatePrivilege</code> (common on web/DB service accounts) → “Potato” attacks to get SYSTEM.</li>
<li><strong>AlwaysInstallElevated</strong> — a registry setting that runs MSI installers as SYSTEM.</li>
<li><strong>Stored credentials</strong> — <code>cmdkey</code>, unattended install files, Group Policy Preferences, registry.</li>
<li><strong>UAC bypasses</strong> — from a medium-integrity admin to high integrity.</li>
</ul>
<p>Enumerate with <strong>WinPEAS</strong>; parse privileges with <code>whoami /priv</code>. Learn the concepts, not just the tool output.</p>`,
          es: `<ul>
<li><strong>Servicios mal configurados</strong> — rutas de servicio sin comillas, servicios cuyo binario puedes reemplazar, permisos débiles de servicio.</li>
<li><strong>Privilegios de token</strong> — <code>SeImpersonatePrivilege</code> (común en cuentas de servicio web/BD) → ataques “Potato” para conseguir SYSTEM.</li>
<li><strong>AlwaysInstallElevated</strong> — un ajuste del registro que ejecuta instaladores MSI como SYSTEM.</li>
<li><strong>Credenciales guardadas</strong> — <code>cmdkey</code>, ficheros de instalación desatendida, Group Policy Preferences, registro.</li>
<li><strong>Bypass de UAC</strong> — de admin con integridad media a integridad alta.</li>
</ul>
<p>Enumera con <strong>WinPEAS</strong>; revisa privilegios con <code>whoami /priv</code>. Aprende los conceptos, no solo la salida de la herramienta.</p>`,
        },
      },
      {
        title: { en: 'Enumerate first, exploit second', es: 'Enumera primero, explota después' },
        body: {
          en: `<p>90% of privesc is enumeration. Automated scripts (<strong>linPEAS</strong> / <strong>WinPEAS</strong>) dump everything and highlight likely wins in red/yellow. But understand <em>why</em> each finding matters — in a real engagement or OSCP you must justify every step and sometimes do it manually.</p>
<p>Workflow: run linpeas → read the red → form a hypothesis → verify manually → exploit → document. Keep a checklist (HackTricks has excellent ones).</p>`,
          es: `<p>El 90% del privesc es enumeración. Los scripts automáticos (<strong>linPEAS</strong> / <strong>WinPEAS</strong>) vuelcan todo y resaltan en rojo/amarillo las probables vías. Pero entiende <em>por qué</em> importa cada hallazgo — en un pentest real o en el OSCP debes justificar cada paso y a veces hacerlo a mano.</p>
<p>Flujo: ejecuta linpeas → lee lo rojo → formula una hipótesis → verifica a mano → explota → documenta. Ten una checklist (las de HackTricks son excelentes).</p>`,
        },
      },
    ],
    commands: [
      { cmd: 'sudo -l', explain: { en: 'What can I run as root?', es: '¿Qué puedo ejecutar como root?' } },
      { cmd: 'find / -perm -4000 -type f 2>/dev/null', explain: { en: 'Find SUID binaries', es: 'Encontrar binarios SUID' } },
      { cmd: 'curl -L https://…/linpeas.sh | sh', explain: { en: 'Run linPEAS (lab only, read it first)', es: 'Ejecutar linPEAS (solo lab, léelo antes)' } },
      { cmd: 'whoami /priv', explain: { en: 'Windows: list token privileges', es: 'Windows: listar privilegios del token' } },
      { cmd: 'getcap -r / 2>/dev/null', explain: { en: 'Linux capabilities on binaries', es: 'Capabilities de Linux en binarios' } },
    ],
    lab: {
      en: `<ol><li>TryHackMe: “Linux PrivEsc” and “Windows PrivEsc” rooms (both are superb, step by step).</li><li>Bookmark <strong>GTFOBins</strong> and <strong>LOLBAS</strong>; for 5 binaries, learn one escalation each.</li><li>On a Metasploitable-style box, get a low-priv shell, run linpeas, and escalate to root. Document every step in your journal as if it were a report.</li></ol>`,
      es: `<ol><li>TryHackMe: salas “Linux PrivEsc” y “Windows PrivEsc” (ambas excelentes, paso a paso).</li><li>Guarda en marcadores <strong>GTFOBins</strong> y <strong>LOLBAS</strong>; para 5 binarios, aprende una escalada de cada uno.</li><li>En una máquina tipo Metasploitable, consigue una shell sin privilegios, ejecuta linpeas y escala a root. Documenta cada paso en tu diario como si fuera un informe.</li></ol>`,
    },
    resources: [
      { name: 'GTFOBins', url: 'https://gtfobins.github.io', note: { en: 'Abuse Unix binaries to escalate', es: 'Abusar de binarios Unix para escalar' } },
      { name: 'LOLBAS', url: 'https://lolbas-project.github.io', note: { en: 'Living-off-the-land Windows binaries', es: 'Binarios de Windows para living-off-the-land' } },
      { name: 'PEASS-ng (linPEAS/WinPEAS)', url: 'https://github.com/peass-ng/PEASS-ng', note: { en: 'Privilege escalation scanners', es: 'Escáneres de escalada de privilegios' } },
    ],
    quiz: [
      {
        q: { en: 'What is the very first command to run after a Linux foothold?', es: '¿Cuál es el primer comando tras un acceso inicial en Linux?' },
        options: { en: ['rm -rf /', 'sudo -l and id', 'shutdown', 'passwd'], es: ['rm -rf /', 'sudo -l e id', 'shutdown', 'passwd'] },
        answer: 1,
        explain: { en: 'Know who you are and what you can already do as root.', es: 'Saber quién eres y qué puedes hacer ya como root.' },
      },
      {
        q: { en: 'A writable script run by root via cron gives you…', es: 'Un script escribible que root ejecuta por cron te da…' },
        options: { en: ['Nothing', 'Code execution as root', 'Only read access', 'A DoS'], es: ['Nada', 'Ejecución de código como root', 'Solo lectura', 'Un DoS'] },
        answer: 1,
        explain: { en: 'Your code runs with root\'s privileges on the next tick.', es: 'Tu código se ejecuta con privilegios de root en el siguiente tick.' },
      },
    ],
    challenge: {
      title: { en: 'GTFO', es: 'GTFO' },
      prompt: {
        en: '<code>sudo -l</code> on a target shows you may run <strong>one</strong> command as root with no password. Which of these GTFOBins binaries gives you a trivial root shell? Submit just the binary name.<br><br><code class="mono">(root) NOPASSWD: /usr/bin/find</code>',
        es: '<code>sudo -l</code> en un objetivo muestra que puedes ejecutar <strong>un</strong> comando como root sin contraseña. ¿Cuál de estos binarios de GTFOBins te da una shell root trivial? Envía solo el nombre del binario.<br><br><code class="mono">(root) NOPASSWD: /usr/bin/find</code>',
      },
      hint: { en: 'It has an -exec flag… Look it up on GTFOBins. The answer is the binary name itself.', es: 'Tiene un flag -exec… Búscalo en GTFOBins. La respuesta es el nombre del binario.' },
      hash: 'e6640de835ad09fb0a7367ee2e0ba99d0142c139db0272146e35538bd07479fc',
      xp: 150,
    },
  },

  // ───────────────────────────────────────────── 09
  {
    id: 'ad',
    num: 9,
    icon: '🏢',
    xp: 350,
    minutes: 300,
    tier: 'offense',
    title: { en: 'Active Directory & Internal Pentest', es: 'Active Directory y pentest interno' },
    tagline: {
      en: 'Where 90% of real-world corporate compromises happen. The enterprise endgame.',
      es: 'Donde ocurre el 90% de los compromisos corporativos reales. El endgame empresarial.',
    },
    objectives: {
      en: ['Understand AD: domains, users, groups, Kerberos', 'Enumerate AD with BloodHound', 'Know Kerberoasting, AS-REP roasting, pass-the-hash', 'Grasp lateral movement and domain dominance'],
      es: ['Entender AD: dominios, usuarios, grupos, Kerberos', 'Enumerar AD con BloodHound', 'Conocer Kerberoasting, AS-REP roasting, pass-the-hash', 'Comprender el movimiento lateral y el dominio del dominio'],
    },
    lessons: [
      {
        title: { en: 'Why AD matters', es: 'Por qué importa AD' },
        body: {
          en: `<p>Almost every company runs Microsoft <strong>Active Directory</strong> to manage users, computers and permissions. Compromise the domain and you own every workstation and server. Internal pentests and red teams spend most of their time here.</p>
<p>Key objects: the <strong>Domain Controller</strong> (the brain), <strong>users</strong>, <strong>groups</strong> (Domain Admins = keys to the kingdom), <strong>GPOs</strong> (policies pushed to machines), and <strong>Kerberos</strong> (the authentication protocol based on tickets).</p>`,
          es: `<p>Casi todas las empresas usan Microsoft <strong>Active Directory</strong> para gestionar usuarios, equipos y permisos. Compromete el dominio y controlas todas las estaciones de trabajo y servidores. Los pentests internos y los red teams pasan aquí la mayor parte del tiempo.</p>
<p>Objetos clave: el <strong>Domain Controller</strong> (el cerebro), los <strong>usuarios</strong>, los <strong>grupos</strong> (Domain Admins = las llaves del reino), las <strong>GPO</strong> (políticas que se empujan a las máquinas) y <strong>Kerberos</strong> (el protocolo de autenticación basado en tickets).</p>`,
        },
      },
      {
        title: { en: 'The classic attack chain', es: 'La cadena de ataque clásica' },
        body: {
          en: `<ol>
<li><strong>Get a foothold</strong> — phishing, a web bug, or a cracked password.</li>
<li><strong>Enumerate</strong> — with <strong>BloodHound</strong>, which maps users/groups/permissions as a graph and finds the shortest path to Domain Admin.</li>
<li><strong>Kerberoasting</strong> — request service tickets (TGS) for service accounts; their encrypted part can be cracked offline to reveal the service account password.</li>
<li><strong>AS-REP roasting</strong> — users with “no pre-auth” leak crackable material.</li>
<li><strong>Pass-the-Hash / Pass-the-Ticket</strong> — reuse NTLM hashes or Kerberos tickets without ever knowing the plaintext password.</li>
<li><strong>Lateral movement</strong> — hop machine to machine (WinRM, SMB, PsExec) until you reach a Domain Admin session.</li>
<li><strong>Domain dominance</strong> — DCSync to dump all hashes; the “Golden Ticket” forges arbitrary Kerberos tickets.</li>
</ol>`,
          es: `<ol>
<li><strong>Conseguir un acceso inicial</strong> — phishing, un bug web o una contraseña crackeada.</li>
<li><strong>Enumerar</strong> — con <strong>BloodHound</strong>, que mapea usuarios/grupos/permisos como un grafo y encuentra el camino más corto a Domain Admin.</li>
<li><strong>Kerberoasting</strong> — pedir tickets de servicio (TGS) de cuentas de servicio; su parte cifrada se puede crackear offline para revelar la contraseña de la cuenta de servicio.</li>
<li><strong>AS-REP roasting</strong> — los usuarios con “sin preautenticación” filtran material crackeable.</li>
<li><strong>Pass-the-Hash / Pass-the-Ticket</strong> — reutilizar hashes NTLM o tickets Kerberos sin conocer nunca la contraseña en claro.</li>
<li><strong>Movimiento lateral</strong> — saltar de máquina en máquina (WinRM, SMB, PsExec) hasta llegar a una sesión de Domain Admin.</li>
<li><strong>Dominio del dominio</strong> — DCSync para volcar todos los hashes; el “Golden Ticket” falsifica tickets Kerberos arbitrarios.</li>
</ol>`,
        },
      },
      {
        title: { en: 'The toolbox', es: 'La caja de herramientas' },
        body: {
          en: `<ul>
<li><strong>BloodHound / SharpHound</strong> — attack-path graphing.</li>
<li><strong>Impacket</strong> — Python classes & scripts (secretsdump, GetUserSPNs, psexec, wmiexec).</li>
<li><strong>NetExec (nxc)</strong> — swiss-army for SMB/WinRM/LDAP spraying and enumeration.</li>
<li><strong>Mimikatz</strong> — extract credentials and tickets from Windows memory.</li>
<li><strong>Rubeus</strong> — Kerberos abuse on Windows.</li>
</ul>
<p>Defensive flip side (blue team): tiered admin, LAPS, disabling NTLM, Protected Users group, strong service-account passwords + gMSA, and detections in your SIEM for Kerberoasting and DCSync.</p>`,
          es: `<ul>
<li><strong>BloodHound / SharpHound</strong> — grafo de caminos de ataque.</li>
<li><strong>Impacket</strong> — clases y scripts en Python (secretsdump, GetUserSPNs, psexec, wmiexec).</li>
<li><strong>NetExec (nxc)</strong> — navaja suiza para spraying y enumeración de SMB/WinRM/LDAP.</li>
<li><strong>Mimikatz</strong> — extraer credenciales y tickets de la memoria de Windows.</li>
<li><strong>Rubeus</strong> — abuso de Kerberos en Windows.</li>
</ul>
<p>La cara defensiva (blue team): administración por niveles, LAPS, desactivar NTLM, grupo Protected Users, contraseñas fuertes de cuentas de servicio + gMSA, y detecciones en tu SIEM para Kerberoasting y DCSync.</p>`,
        },
      },
    ],
    commands: [
      { cmd: 'nxc smb 10.10.0.0/24 -u user -p pass', explain: { en: 'Spray creds / enumerate SMB hosts', es: 'Probar credenciales / enumerar hosts SMB' } },
      { cmd: 'impacket-GetUserSPNs -request domain/user:pass', explain: { en: 'Kerberoast: request crackable TGS', es: 'Kerberoast: pedir TGS crackeable' } },
      { cmd: 'impacket-secretsdump domain/user:pass@dc-ip', explain: { en: 'Dump hashes (post-DA, lab)', es: 'Volcar hashes (tras DA, lab)' } },
      { cmd: 'evil-winrm -i <ip> -u user -H <nthash>', explain: { en: 'Pass-the-hash shell over WinRM', es: 'Shell pass-the-hash por WinRM' } },
    ],
    lab: {
      en: `<ol><li>TryHackMe: the “<strong>Attacktive Directory</strong>” room and the “Holo”/“Throwback” networks; the whole “Hacking Active Directory” module.</li><li>HTB: the “Dante” prolab or AD-focused machines; the free “Active Directory 101” tracks.</li><li>Run BloodHound against the lab data and visually trace a path to Domain Admin.</li></ol>`,
      es: `<ol><li>TryHackMe: la sala “<strong>Attacktive Directory</strong>” y las redes “Holo”/“Throwback”; todo el módulo “Hacking Active Directory”.</li><li>HTB: el prolab “Dante” o máquinas centradas en AD; los tracks gratis de “Active Directory 101”.</li><li>Lanza BloodHound sobre los datos del lab y traza visualmente un camino hasta Domain Admin.</li></ol>`,
    },
    resources: [
      { name: 'BloodHound', url: 'https://bloodhound.specterops.io', note: { en: 'AD attack-path mapping', es: 'Mapeo de caminos de ataque en AD' } },
      { name: 'Impacket', url: 'https://github.com/fortra/impacket', note: { en: 'Essential AD scripts', es: 'Scripts esenciales de AD' } },
      { name: 'The Hacker Recipes', url: 'https://www.thehacker.recipes', note: { en: 'AD technique encyclopedia', es: 'Enciclopedia de técnicas de AD' } },
      { name: 'NetExec', url: 'https://www.netexec.wiki', note: { en: 'Network execution swiss-army', es: 'Navaja suiza de ejecución en red' } },
    ],
    quiz: [
      {
        q: { en: 'BloodHound is used to…', es: 'BloodHound se usa para…' },
        options: { en: ['Crack hashes', 'Graph the shortest path to Domain Admin', 'Scan ports', 'Phish users'], es: ['Crackear hashes', 'Grafiar el camino más corto a Domain Admin', 'Escanear puertos', 'Hacer phishing'] },
        answer: 1,
        explain: { en: 'It turns AD relationships into an attack graph.', es: 'Convierte las relaciones de AD en un grafo de ataque.' },
      },
      {
        q: { en: 'Kerberoasting targets…', es: 'El Kerberoasting ataca a…' },
        options: { en: ['Domain controllers directly', 'Service accounts via crackable TGS tickets', 'The firewall', 'DNS'], es: ['Los controladores de dominio directamente', 'Cuentas de servicio mediante tickets TGS crackeables', 'El firewall', 'El DNS'] },
        answer: 1,
        explain: { en: 'Any domain user can request a TGS and crack it offline — hence strong service-account passwords.', es: 'Cualquier usuario del dominio puede pedir un TGS y crackearlo offline — de ahí la importancia de contraseñas fuertes en cuentas de servicio.' },
      },
    ],
    challenge: {
      title: { en: 'Ticket to Ride', es: 'Billete para crackear' },
      prompt: {
        en: 'In Kerberoasting, which Kerberos ticket type do you request for a service account because its encrypted blob can be cracked offline? Submit the three-letter acronym.',
        es: 'En Kerberoasting, ¿qué tipo de ticket Kerberos pides para una cuenta de servicio porque su blob cifrado se puede crackear offline? Envía el acrónimo de tres letras.',
      },
      hint: { en: 'Ticket Granting Service. Not the TGT.', es: 'Ticket Granting Service. No es el TGT.' },
      hash: 'c46c8cd790f147592e5a55731abbab5950ae5d7fc0f638cc94d8bcbcc7b32bc9',
      xp: 150,
    },
  },

  // ───────────────────────────────────────────── 10
  {
    id: 'blue',
    num: 10,
    icon: '🛡',
    xp: 300,
    minutes: 240,
    tier: 'defense',
    title: { en: 'Blue Team & Defense', es: 'Blue team y defensa' },
    tagline: {
      en: 'Detect, respond, harden. To attack well, you must know how the defenders see you.',
      es: 'Detectar, responder, fortificar. Para atacar bien, debes saber cómo te ven los defensores.',
    },
    objectives: {
      en: ['Understand logging, SIEM and detection engineering', 'Read an attack through logs', 'Know the incident response lifecycle', 'Apply hardening and defense-in-depth'],
      es: ['Entender logging, SIEM e ingeniería de detección', 'Leer un ataque a través de los logs', 'Conocer el ciclo de respuesta a incidentes', 'Aplicar hardening y defensa en profundidad'],
    },
    lessons: [
      {
        title: { en: 'Visibility: logs, SIEM, EDR', es: 'Visibilidad: logs, SIEM, EDR' },
        body: {
          en: `<p>You can't defend what you can't see. Defenders centralize logs (auth, web, DNS, Windows Event Logs, <strong>Sysmon</strong>) into a <strong>SIEM</strong> (Splunk, Elastic, Microsoft Sentinel, Wazuh) and write <strong>detection rules</strong> (often as <strong>Sigma</strong>, mapped to MITRE ATT&amp;CK). <strong>EDR</strong> watches endpoint behavior for malicious patterns.</p>
<p>Detection engineering is the mirror of offense: for every attack you learned, there's a telemetry signal — a flood of 4625 failed logons (brute force), a 4769 spike (Kerberoasting), <code>whoami /priv</code> right after a web shell, unusual outbound connections (C2 / reverse shell).</p>`,
          es: `<p>No puedes defender lo que no ves. Los defensores centralizan logs (autenticación, web, DNS, Windows Event Logs, <strong>Sysmon</strong>) en un <strong>SIEM</strong> (Splunk, Elastic, Microsoft Sentinel, Wazuh) y escriben <strong>reglas de detección</strong> (a menudo en <strong>Sigma</strong>, mapeadas a MITRE ATT&amp;CK). El <strong>EDR</strong> vigila el comportamiento del endpoint buscando patrones maliciosos.</p>
<p>La ingeniería de detección es el espejo de la ofensiva: para cada ataque que aprendiste hay una señal de telemetría — una avalancha de 4625 (fuerza bruta), un pico de 4769 (Kerberoasting), un <code>whoami /priv</code> justo tras una web shell, conexiones salientes inusuales (C2 / reverse shell).</p>`,
        },
      },
      {
        title: { en: 'Incident response lifecycle', es: 'Ciclo de respuesta a incidentes' },
        body: {
          en: `<p>The NIST / SANS model, in order:</p>
<ol>
<li><strong>Preparation</strong> — tooling, playbooks, backups, drills.</li>
<li><strong>Identification</strong> — detect and confirm the incident.</li>
<li><strong>Containment</strong> — stop the bleeding (isolate hosts, disable accounts).</li>
<li><strong>Eradication</strong> — remove the attacker and the root cause.</li>
<li><strong>Recovery</strong> — restore clean systems, monitor for return.</li>
<li><strong>Lessons learned</strong> — blameless postmortem, improve defenses.</li>
</ol>
<p>Related: the <strong>cyber kill chain</strong> and the <strong>pyramid of pain</strong> (the higher up the indicator — TTPs — the more it hurts the adversary to change it).</p>`,
          es: `<p>El modelo NIST / SANS, en orden:</p>
<ol>
<li><strong>Preparación</strong> — herramientas, playbooks, copias de seguridad, simulacros.</li>
<li><strong>Identificación</strong> — detectar y confirmar el incidente.</li>
<li><strong>Contención</strong> — parar la hemorragia (aislar equipos, deshabilitar cuentas).</li>
<li><strong>Erradicación</strong> — eliminar al atacante y la causa raíz.</li>
<li><strong>Recuperación</strong> — restaurar sistemas limpios, vigilar que no vuelva.</li>
<li><strong>Lecciones aprendidas</strong> — postmortem sin culpables, mejorar las defensas.</li>
</ol>
<p>Relacionado: la <strong>cyber kill chain</strong> y la <strong>pirámide del dolor</strong> (cuanto más arriba el indicador — las TTPs — más le duele al adversario cambiarlo).</p>`,
        },
      },
      {
        title: { en: 'Hardening & defense-in-depth', es: 'Hardening y defensa en profundidad' },
        body: {
          en: `<ul>
<li><strong>Patch</strong> — prioritize CISA KEV and internet-facing services.</li>
<li><strong>Least privilege</strong> — no daily driver as admin; segment the network.</li>
<li><strong>MFA everywhere</strong> — kills the majority of credential attacks.</li>
<li><strong>Backups</strong> — offline, tested, 3-2-1. Your ransomware insurance.</li>
<li><strong>Baselines</strong> — CIS Benchmarks, disable legacy protocols, strong defaults.</li>
<li><strong>Assume breach</strong> — layer controls so one failure isn't game over.</li>
</ul>
<div class="callout">As an attacker you'll appreciate this: good defense doesn't need to be perfect — it just needs to make you <em>loud</em> and <em>slow</em> enough to get caught.</div>`,
          es: `<ul>
<li><strong>Parchear</strong> — prioriza CISA KEV y los servicios expuestos a internet.</li>
<li><strong>Mínimo privilegio</strong> — nada de usar a diario una cuenta de admin; segmenta la red.</li>
<li><strong>MFA en todas partes</strong> — elimina la mayoría de ataques a credenciales.</li>
<li><strong>Copias de seguridad</strong> — offline, probadas, 3-2-1. Tu seguro antirransomware.</li>
<li><strong>Líneas base</strong> — CIS Benchmarks, desactivar protocolos antiguos, valores por defecto fuertes.</li>
<li><strong>Asume la brecha</strong> — capas de controles para que un fallo no sea el fin de la partida.</li>
</ul>
<div class="callout">Como atacante lo agradecerás: una buena defensa no tiene que ser perfecta — solo tiene que hacerte lo bastante <em>ruidoso</em> y <em>lento</em> como para que te pillen.</div>`,
        },
      },
    ],
    commands: [
      { cmd: 'journalctl -u ssh --since "today"', explain: { en: 'Read SSH logs on Linux', es: 'Leer logs de SSH en Linux' } },
      { cmd: 'grep "Failed password" /var/log/auth.log | wc -l', explain: { en: 'Count brute-force attempts', es: 'Contar intentos de fuerza bruta' } },
      { cmd: 'Get-WinEvent -FilterHashtable @{LogName="Security";Id=4625}', explain: { en: 'Windows failed-logon events', es: 'Eventos de inicio de sesión fallido en Windows' } },
    ],
    lab: {
      en: `<ol><li>TryHackMe <strong>SOC Level 1</strong> path: “Splunk”, “Sysmon”, “Intro to SIEM”, “Investigating with Splunk”.</li><li><strong>Blue Team Labs Online</strong> and <strong>LetsDefend</strong> for guided investigations.</li><li>On Kali, brute-force SSH against a lab VM with hydra, then open that VM's <code>auth.log</code> and detect your own attack.</li><li>Write one Sigma rule for “multiple failed logons from one IP”.</li></ol>`,
      es: `<ol><li>Ruta <strong>SOC Level 1</strong> de TryHackMe: “Splunk”, “Sysmon”, “Intro to SIEM”, “Investigating with Splunk”.</li><li><strong>Blue Team Labs Online</strong> y <strong>LetsDefend</strong> para investigaciones guiadas.</li><li>En Kali, haz fuerza bruta de SSH contra una VM del lab con hydra, luego abre el <code>auth.log</code> de esa VM y detecta tu propio ataque.</li><li>Escribe una regla Sigma para “múltiples inicios de sesión fallidos desde una IP”.</li></ol>`,
    },
    resources: [
      { name: 'MITRE ATT&CK', url: 'https://attack.mitre.org', note: { en: 'Map detections to techniques', es: 'Mapea detecciones a técnicas' } },
      { name: 'LetsDefend', url: 'https://letsdefend.io', note: { en: 'Hands-on blue team platform', es: 'Plataforma práctica de blue team' } },
      { name: 'Sigma rules', url: 'https://github.com/SigmaHQ/sigma', note: { en: 'Generic detection rule format', es: 'Formato genérico de reglas de detección' } },
      { name: 'CIS Benchmarks', url: 'https://www.cisecurity.org/cis-benchmarks', note: { en: 'Hardening baselines', es: 'Líneas base de hardening' } },
    ],
    quiz: [
      {
        q: { en: 'Many Windows 4625 events from one IP suggest…', es: 'Muchos eventos 4625 de Windows desde una IP sugieren…' },
        options: { en: ['A patch', 'A brute-force / password-spray attack', 'Normal activity', 'A backup job'], es: ['Un parche', 'Un ataque de fuerza bruta / password spraying', 'Actividad normal', 'Una copia de seguridad'] },
        answer: 1,
        explain: { en: '4625 = failed logon. Many = someone guessing.', es: '4625 = inicio de sesión fallido. Muchos = alguien adivinando.' },
      },
      {
        q: { en: 'The correct order includes: Identification → ? → Eradication', es: 'El orden correcto incluye: Identificación → ? → Erradicación' },
        options: { en: ['Recovery', 'Containment', 'Preparation', 'Lessons learned'], es: ['Recuperación', 'Contención', 'Preparación', 'Lecciones aprendidas'] },
        answer: 1,
        explain: { en: 'Contain before you eradicate, so the attacker can\'t react.', es: 'Contén antes de erradicar, para que el atacante no reaccione.' },
      },
    ],
    challenge: {
      title: { en: 'Read the Logs', es: 'Lee los logs' },
      prompt: {
        en: 'An analyst gives you this auth log. One source IP is clearly brute-forcing SSH. <strong>Submit that IP address.</strong>',
        es: 'Un analista te pasa este log de autenticación. Una IP de origen está claramente haciendo fuerza bruta a SSH. <strong>Envía esa dirección IP.</strong>',
      },
      data: `Dec 11 02:14:01 web1 sshd[2210]: Failed password for root from 203.0.113.66 port 51022
Dec 11 02:14:02 web1 sshd[2211]: Failed password for root from 203.0.113.66 port 51024
Dec 11 02:14:03 web1 sshd[2212]: Failed password for admin from 203.0.113.66 port 51026
Dec 11 02:14:03 web1 sshd[2213]: Failed password for alice from 203.0.113.66 port 51028
Dec 11 02:15:10 web1 sshd[2240]: Accepted password for alice from 198.51.100.7 port 44512
Dec 11 02:14:05 web1 sshd[2214]: Failed password for postgres from 203.0.113.66 port 51030`,
      hint: { en: 'Which IP has many “Failed password” lines in seconds? Not the one that got “Accepted”.', es: '¿Qué IP tiene muchas líneas “Failed password” en segundos? No la que obtuvo “Accepted”.' },
      hash: 'a6353bfbe92ae34a8544b367820743d0175595f96dcad8b904c39583f24c3eec',
      xp: 150,
    },
  },

  // ───────────────────────────────────────────── 11
  {
    id: 'career',
    num: 11,
    icon: '🚀',
    xp: 250,
    minutes: 180,
    tier: 'pro',
    title: { en: 'Go Pro: Reports, Certs & Career', es: 'Nivel pro: informes, certis y carrera' },
    tagline: {
      en: 'Turn skills into results: CTFs, bug bounties, certifications and your first security job.',
      es: 'Convierte habilidades en resultados: CTFs, bug bounties, certificaciones y tu primer empleo en seguridad.',
    },
    objectives: {
      en: ['Write a professional pentest report', 'Pick a learning/cert path that fits your goals', 'Start in bug bounty responsibly', 'Build a portfolio and network'],
      es: ['Escribir un informe de pentest profesional', 'Elegir un camino de aprendizaje/certis acorde a tus metas', 'Empezar en bug bounty de forma responsable', 'Construir un portfolio y red de contactos'],
    },
    lessons: [
      {
        title: { en: 'The report is the product', es: 'El informe es el producto' },
        body: {
          en: `<p>Clients don't pay for shells; they pay for the <strong>report</strong>. A finding has:</p>
<ul>
<li><strong>Title & severity</strong> (CVSS + business context).</li>
<li><strong>Description</strong> — what the vuln is, in plain language.</li>
<li><strong>Steps to reproduce</strong> — exact, with requests/screenshots, so a dev can confirm it.</li>
<li><strong>Impact</strong> — what an attacker gains (tie it to the business).</li>
<li><strong>Remediation</strong> — the concrete fix (this is where your dev background is gold).</li>
<li><strong>References</strong> — OWASP, CWE, vendor docs.</li>
</ul>
<p>Keep an evidence trail as you work (that hacking journal!). Clear writing is a bigger career multiplier than any exploit.</p>`,
          es: `<p>Los clientes no pagan por shells; pagan por el <strong>informe</strong>. Un hallazgo tiene:</p>
<ul>
<li><strong>Título y gravedad</strong> (CVSS + contexto de negocio).</li>
<li><strong>Descripción</strong> — qué es la vulnerabilidad, en lenguaje claro.</li>
<li><strong>Pasos para reproducir</strong> — exactos, con peticiones/capturas, para que un dev lo confirme.</li>
<li><strong>Impacto</strong> — qué gana un atacante (vincúlalo al negocio).</li>
<li><strong>Remediación</strong> — el arreglo concreto (aquí tu experiencia de dev vale oro).</li>
<li><strong>Referencias</strong> — OWASP, CWE, docs del fabricante.</li>
</ul>
<p>Guarda evidencias mientras trabajas (¡ese diario de hacking!). Escribir claro multiplica tu carrera más que cualquier exploit.</p>`,
        },
      },
      {
        title: { en: 'Certifications: a map, not a rulebook', es: 'Certificaciones: un mapa, no un reglamento' },
        body: {
          en: `<ul>
<li><strong>Foundations</strong>: CompTIA Security+ (theory, HR-friendly), Google Cybersecurity Certificate.</li>
<li><strong>Practical offense</strong>: <strong>eJPT</strong> (great first practical), <strong>OSCP</strong> (the gold-standard 24h hands-on exam), HTB <strong>CPTS</strong>, PNPT.</li>
<li><strong>Web</strong>: Burp Suite Certified Practitioner (BSCP).</li>
<li><strong>Defense</strong>: BTL1/BTL2, CySA+, and vendor SOC tracks.</li>
</ul>
<p>Certs open HR doors, but <strong>demonstrated skill</strong> (CTF rankings, bug bounty reports, a blog, a GitHub) often matters more. Do both.</p>`,
          es: `<ul>
<li><strong>Fundamentos</strong>: CompTIA Security+ (teoría, bien visto por RR. HH.), Certificado de Ciberseguridad de Google.</li>
<li><strong>Ofensiva práctica</strong>: <strong>eJPT</strong> (gran primera práctica), <strong>OSCP</strong> (el examen práctico de 24h de referencia), <strong>CPTS</strong> de HTB, PNPT.</li>
<li><strong>Web</strong>: Burp Suite Certified Practitioner (BSCP).</li>
<li><strong>Defensa</strong>: BTL1/BTL2, CySA+ y tracks de SOC de fabricantes.</li>
</ul>
<p>Las certis abren puertas en RR. HH., pero la <strong>habilidad demostrada</strong> (rankings de CTF, informes de bug bounty, un blog, un GitHub) suele importar más. Haz ambas cosas.</p>`,
        },
      },
      {
        title: { en: 'Bug bounty & CTFs: earn while you learn', es: 'Bug bounty y CTFs: gana mientras aprendes' },
        body: {
          en: `<p><strong>Bug bounty</strong> (HackerOne, Bugcrowd, Intigriti, YesWeHack): real targets, real payouts. Rules: stay in scope, follow the policy, report responsibly, never test things you aren't authorized to. Start with programs that have wide scope and a VDP; master recon.</p>
<p><strong>CTFs</strong> (Capture The Flag): legal competitive puzzles across web, crypto, pwn, reversing, forensics. CTFtime lists events. They build speed, creativity and a network — and they're genuinely fun.</p>
<div class="callout"><strong>Responsible disclosure:</strong> found a bug on a site with no program? Report it privately to the vendor (security.txt, security@), give them time to fix, and don't exploit beyond proving it. That's how researchers build reputation — and stay out of court.</div>`,
          es: `<p><strong>Bug bounty</strong> (HackerOne, Bugcrowd, Intigriti, YesWeHack): objetivos reales, pagos reales. Reglas: no salgas del alcance, sigue la política, reporta de forma responsable, nunca pruebes cosas para las que no tienes permiso. Empieza con programas de alcance amplio y VDP; domina el recon.</p>
<p><strong>CTFs</strong> (Capture The Flag): retos competitivos y legales de web, cripto, pwn, reversing, forense. CTFtime lista los eventos. Dan velocidad, creatividad y red de contactos — y son muy divertidos.</p>
<div class="callout"><strong>Divulgación responsable:</strong> ¿encontraste un bug en un sitio sin programa? Repórtalo en privado al fabricante (security.txt, security@), dale tiempo para arreglarlo y no lo explotes más allá de demostrarlo. Así se construye reputación como investigador — y se evita acabar en un juzgado.</div>`,
        },
      },
    ],
    lab: {
      en: `<ol><li>Write a full report for one HTB/THM machine you rooted: findings, repro steps, impact, remediation. Use a template from the resources.</li><li>Create a HackerOne account, read 5 disclosed reports (hacktivity) to learn what good looks like.</li><li>Pick your next 6-month goal: eJPT, OSCP, BSCP or SOC L1 — and schedule it.</li><li>Join a CTF on CTFtime with a friend. Start a blog or GitHub to document your journey.</li></ol>`,
      es: `<ol><li>Escribe un informe completo de una máquina de HTB/THM que hayas rooteado: hallazgos, pasos de repro, impacto, remediación. Usa una plantilla de los recursos.</li><li>Crea una cuenta en HackerOne y lee 5 informes divulgados (hacktivity) para ver cómo es un buen reporte.</li><li>Elige tu meta a 6 meses: eJPT, OSCP, BSCP o SOC L1 — y planifícala.</li><li>Únete a un CTF en CTFtime con un amigo. Abre un blog o GitHub para documentar tu camino.</li></ol>`,
    },
    resources: [
      { name: 'HackerOne Hacktivity', url: 'https://hackerone.com/hacktivity', note: { en: 'Read real disclosed reports', es: 'Lee informes reales divulgados' } },
      { name: 'CTFtime', url: 'https://ctftime.org', note: { en: 'CTF calendar & rankings', es: 'Calendario y rankings de CTF' } },
      { name: 'Pentest report templates', url: 'https://github.com/juliocesarfort/public-pentesting-reports', note: { en: 'Real sample reports', es: 'Informes reales de ejemplo' } },
      { name: 'OSCP / OffSec', url: 'https://www.offsec.com/courses/pen-200/', note: { en: 'The classic offensive cert', es: 'La certi ofensiva clásica' } },
    ],
    quiz: [
      {
        q: { en: 'The most valuable part of a pentest deliverable is…', es: 'La parte más valiosa de un entregable de pentest es…' },
        options: { en: ['The number of shells', 'A clear report with remediation', 'The tools used', 'Screenshots of terminals'], es: ['El número de shells', 'Un informe claro con remediación', 'Las herramientas usadas', 'Capturas de terminales'] },
        answer: 1,
        explain: { en: 'Clients pay to understand and fix risk.', es: 'Los clientes pagan para entender y arreglar el riesgo.' },
      },
      {
        q: { en: 'Before testing a site with no bug bounty program, you should…', es: 'Antes de probar un sitio sin programa de bug bounty, deberías…' },
        options: { en: ['Just test, it\'s fine', 'Get authorization / use responsible disclosure', 'Use a VPN and go', 'Ask on Reddit'], es: ['Probar sin más, no pasa nada', 'Conseguir autorización / usar divulgación responsable', 'Usar una VPN y adelante', 'Preguntar en Reddit'] },
        answer: 1,
        explain: { en: 'No authorization = potential crime, regardless of intent.', es: 'Sin autorización = posible delito, da igual la intención.' },
      },
    ],
    challenge: {
      title: { en: 'Triage Like a Pro', es: 'Prioriza como un pro' },
      prompt: {
        en: 'You find unauthenticated remote code execution on a company\'s public server. Using CVSS severity bands, what is the <strong>one-word severity</strong> you assign? (Low / Medium / High / Critical)',
        es: 'Encuentras ejecución remota de código sin autenticación en el servidor público de una empresa. Según las bandas de gravedad de CVSS, ¿qué <strong>gravedad de una palabra</strong> le asignas? (Baja / Media / Alta / Crítica — responde en inglés: Low/Medium/High/Critical)',
      },
      hint: { en: 'Unauthenticated RCE on an exposed server is as bad as it gets: 9.0–10.0.', es: 'RCE sin autenticación en un servidor expuesto es lo peor posible: 9.0–10.0.' },
      hash: 'bfba7033571d606f3c2ff0415b3a26ddbfbf1f1884e5c391333a5470efbfe4a3',
      xp: 100,
    },
  },
];
