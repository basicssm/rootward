import type { Module } from './types';

export const part2: Module[] = [
  // ───────────────────────────────────────────── 04
  {
    id: 'crypto',
    num: 4,
    icon: '🔐',
    xp: 200,
    minutes: 120,
    tier: 'core',
    title: { en: 'Crypto for Hackers', es: 'Criptografía para hackers' },
    tagline: {
      en: 'Encoding vs hashing vs encryption — and why passwords still get cracked.',
      es: 'Codificar vs hashear vs cifrar — y por qué las contraseñas se siguen crackeando.',
    },
    objectives: {
      en: ['Never confuse encoding, hashing and encryption again', 'Identify hash types at a glance', 'Understand salts and why fast hashes are bad for passwords', 'Know how TLS and JWTs work (and fail)'],
      es: ['No volver a confundir codificar, hashear y cifrar', 'Identificar tipos de hash de un vistazo', 'Entender las sales y por qué los hashes rápidos son malos para contraseñas', 'Saber cómo funcionan TLS y los JWT (y cómo fallan)'],
    },
    lessons: [
      {
        title: { en: 'The holy trinity', es: 'La santísima trinidad' },
        body: {
          en: `<table><tr><th></th><th>Reversible?</th><th>Key?</th><th>Purpose</th><th>Examples</th></tr>
<tr><td><strong>Encoding</strong></td><td>Yes, by anyone</td><td>No</td><td>Data representation</td><td>Base64, hex, URL-encoding</td></tr>
<tr><td><strong>Hashing</strong></td><td>No (one-way)</td><td>No</td><td>Integrity, password storage</td><td>SHA-256, bcrypt, argon2</td></tr>
<tr><td><strong>Encryption</strong></td><td>Yes, with the key</td><td>Yes</td><td>Confidentiality</td><td>AES, ChaCha20, RSA</td></tr></table>
<p>CTF reflex: when you see weird text, try to recognize it. <code>=</code> at the end → probably base64. Only <code>0-9a-f</code> → hex or a hash. <code>$2b$</code> → bcrypt. Three dot-separated base64url chunks → a JWT. <strong>CyberChef</strong> is the Swiss army knife for this.</p>`,
          es: `<table><tr><th></th><th>¿Reversible?</th><th>¿Clave?</th><th>Propósito</th><th>Ejemplos</th></tr>
<tr><td><strong>Codificar</strong></td><td>Sí, cualquiera</td><td>No</td><td>Representar datos</td><td>Base64, hex, URL-encoding</td></tr>
<tr><td><strong>Hashear</strong></td><td>No (una vía)</td><td>No</td><td>Integridad, guardar contraseñas</td><td>SHA-256, bcrypt, argon2</td></tr>
<tr><td><strong>Cifrar</strong></td><td>Sí, con la clave</td><td>Sí</td><td>Confidencialidad</td><td>AES, ChaCha20, RSA</td></tr></table>
<p>Reflejo de CTF: cuando veas texto raro, intenta reconocerlo. <code>=</code> al final → probablemente base64. Solo <code>0-9a-f</code> → hex o un hash. <code>$2b$</code> → bcrypt. Tres trozos base64url separados por puntos → un JWT. <strong>CyberChef</strong> es la navaja suiza para esto.</p>`,
        },
      },
      {
        title: { en: 'Password cracking, conceptually', es: 'Crackeo de contraseñas, en concepto' },
        body: {
          en: `<p>You can't “decrypt” a hash. You <strong>guess</strong>: hash candidate passwords and compare. Speed is everything:</p>
<ul>
<li><strong>MD5 / SHA-1 / NTLM</strong>: billions of guesses per second on one GPU. A leaked unsalted MD5 database is basically plaintext.</li>
<li><strong>bcrypt / scrypt / argon2</strong>: deliberately slow and salted → thousands per second. That's why you, as a developer, should always use them.</li>
<li><strong>Salt</strong>: random per-user value mixed in, so identical passwords give different hashes and precomputed “rainbow tables” are useless.</li>
</ul>
<p>Tools: <strong>hashcat</strong> (GPU) and <strong>John the Ripper</strong>, usually with the <code>rockyou.txt</code> wordlist (14M real leaked passwords). Takeaway for defense: length beats complexity, and MFA beats everything.</p>`,
          es: `<p>Un hash no se “descifra”. Se <strong>adivina</strong>: hasheas contraseñas candidatas y comparas. La velocidad lo es todo:</p>
<ul>
<li><strong>MD5 / SHA-1 / NTLM</strong>: miles de millones de intentos por segundo en una GPU. Una BD filtrada con MD5 sin sal es prácticamente texto plano.</li>
<li><strong>bcrypt / scrypt / argon2</strong>: lentos a propósito y con sal → miles por segundo. Por eso tú, como desarrollador, deberías usarlos siempre.</li>
<li><strong>Sal (salt)</strong>: valor aleatorio por usuario que se mezcla, así contraseñas iguales dan hashes distintos y las “rainbow tables” precalculadas no sirven.</li>
</ul>
<p>Herramientas: <strong>hashcat</strong> (GPU) y <strong>John the Ripper</strong>, normalmente con el diccionario <code>rockyou.txt</code> (14M de contraseñas reales filtradas). Lección defensiva: la longitud gana a la complejidad, y el MFA gana a todo.</p>`,
        },
      },
      {
        title: { en: 'TLS & JWT in 5 minutes', es: 'TLS y JWT en 5 minutos' },
        body: {
          en: `<p><strong>TLS</strong> uses asymmetric crypto (certificates, key exchange) to agree on a symmetric key, then encrypts traffic with AES/ChaCha20. Failures are almost never the math: expired/self-signed certs users click through, old protocol versions, or apps that disable certificate validation (<code>verify=False</code> 👀).</p>
<p><strong>JWT</strong> = <code>header.payload.signature</code>, each base64url. The payload is <em>readable by anyone</em> — it's signed, not encrypted. Classic bugs: servers accepting <code>"alg":"none"</code>, weak HMAC secrets that can be cracked offline, or confusing RS256/HS256. Decode one at jwt.io and you'll never forget it.</p>`,
          es: `<p><strong>TLS</strong> usa criptografía asimétrica (certificados, intercambio de claves) para acordar una clave simétrica y luego cifra el tráfico con AES/ChaCha20. Los fallos casi nunca están en las matemáticas: certificados caducados/autofirmados que el usuario acepta, versiones antiguas del protocolo o apps que desactivan la validación del certificado (<code>verify=False</code> 👀).</p>
<p><strong>JWT</strong> = <code>header.payload.firma</code>, cada parte en base64url. El payload <em>lo puede leer cualquiera</em> — está firmado, no cifrado. Bugs clásicos: servidores que aceptan <code>"alg":"none"</code>, secretos HMAC débiles que se crackean offline, o confundir RS256/HS256. Decodifica uno en jwt.io y no lo olvidarás nunca.</p>`,
        },
      },
    ],
    commands: [
      { cmd: 'echo -n "hello" | sha256sum', explain: { en: 'Hash a string', es: 'Hashear una cadena' } },
      { cmd: 'echo "aGVsbG8=" | base64 -d', explain: { en: 'Decode base64', es: 'Decodificar base64' } },
      { cmd: 'echo "uryyb" | tr "A-Za-z" "N-ZA-Mn-za-m"', explain: { en: 'ROT13 in pure shell', es: 'ROT13 en shell pura' } },
      { cmd: 'hashid \'$2b$12$...\'', explain: { en: 'Identify a hash type', es: 'Identificar un tipo de hash' } },
      { cmd: 'hashcat -m 0 hashes.txt rockyou.txt', explain: { en: 'Crack MD5 hashes (lab/CTF only)', es: 'Crackear hashes MD5 (solo lab/CTF)' } },
    ],
    lab: {
      en: `<ol><li>Open <strong>CyberChef</strong> and chain: To Base64 → ROT13 → From Base64. Understand why the output is garbage.</li><li>Create 3 MD5 hashes of weak passwords and crack them with John or hashcat + rockyou on Kali.</li><li>Now hash the same passwords with bcrypt and try again. Feel the difference.</li><li>TryHackMe: “Crack the Hash”, “Hashing - Crypto 101”, “JWT” rooms.</li></ol>`,
      es: `<ol><li>Abre <strong>CyberChef</strong> y encadena: To Base64 → ROT13 → From Base64. Entiende por qué la salida es basura.</li><li>Crea 3 hashes MD5 de contraseñas débiles y crackéalos con John o hashcat + rockyou en Kali.</li><li>Ahora hashea las mismas contraseñas con bcrypt y prueba otra vez. Nota la diferencia.</li><li>TryHackMe: salas “Crack the Hash”, “Hashing - Crypto 101” y “JWT”.</li></ol>`,
    },
    resources: [
      { name: 'CyberChef', url: 'https://gchq.github.io/CyberChef/', note: { en: 'The cyber Swiss army knife', es: 'La navaja suiza cibernética' } },
      { name: 'hashcat example hashes', url: 'https://hashcat.net/wiki/doku.php?id=example_hashes', note: { en: 'Identify any hash format', es: 'Identifica cualquier formato de hash' } },
      { name: 'CryptoHack', url: 'https://cryptohack.org', note: { en: 'Gamified crypto challenges', es: 'Retos de cripto gamificados' } },
      { name: 'jwt.io', url: 'https://jwt.io', note: { en: 'Decode JWTs', es: 'Decodificar JWTs' } },
    ],
    quiz: [
      {
        q: { en: 'Which is the right choice to store user passwords?', es: '¿Qué es lo correcto para guardar contraseñas de usuario?' },
        options: { en: ['AES-256', 'SHA-256', 'argon2id / bcrypt', 'Base64'], es: ['AES-256', 'SHA-256', 'argon2id / bcrypt', 'Base64'] },
        answer: 2,
        explain: { en: 'Slow, salted, purpose-built password hashes.', es: 'Hashes de contraseña lentos, con sal y diseñados para ello.' },
      },
      {
        q: { en: 'The payload of a JWT is…', es: 'El payload de un JWT está…' },
        options: { en: ['Encrypted', 'Signed but readable', 'Hashed', 'Compressed'], es: ['Cifrado', 'Firmado pero legible', 'Hasheado', 'Comprimido'] },
        answer: 1,
        explain: { en: 'Never put secrets in a JWT payload (unless it is a JWE).', es: 'Nunca metas secretos en el payload de un JWT (salvo que sea JWE).' },
      },
      {
        q: { en: 'What does a salt defeat?', es: '¿Contra qué protege una sal?' },
        options: { en: ['Keyloggers', 'Precomputed rainbow tables', 'Phishing', 'Weak passwords'], es: ['Keyloggers', 'Rainbow tables precalculadas', 'Phishing', 'Contraseñas débiles'] },
        answer: 1,
        explain: { en: 'Salts do not save a weak password from a targeted dictionary attack, but they kill precomputation.', es: 'La sal no salva una contraseña débil de un ataque de diccionario dirigido, pero mata el precálculo.' },
      },
    ],
    challenge: {
      title: { en: 'Onion Layers', es: 'Capas de cebolla' },
      prompt: {
        en: 'An intercepted message. Someone thought layering encodings was “encryption”. <strong>Peel all layers and submit the flag.</strong>',
        es: 'Un mensaje interceptado. Alguien pensó que apilar codificaciones era “cifrar”. <strong>Quita todas las capas y envía la flag.</strong>',
      },
      data: 'c3ludHtyYXBicXZhdF92Zl9hYmdfcmFwZWxjZ3ZiYX0=',
      hint: { en: 'Layer 1 ends with “=”. Layer 2 is a 13-letter rotation. The terminal has decode and rot13.', es: 'La capa 1 acaba en “=”. La capa 2 es una rotación de 13 letras. La terminal tiene decode y rot13.' },
      hash: '6432444c6c36f0202a342a68233b23673519edd1131b07ac8a716b02ab1a00be',
      xp: 130,
    },
  },

  // ───────────────────────────────────────────── 05
  {
    id: 'recon',
    num: 5,
    icon: '🛰',
    xp: 250,
    minutes: 150,
    tier: 'offense',
    title: { en: 'Recon & Enumeration', es: 'Reconocimiento y enumeración' },
    tagline: {
      en: '“Give me six hours to chop down a tree and I will spend the first four sharpening the axe.”',
      es: '“Dame seis horas para talar un árbol y pasaré las cuatro primeras afilando el hacha.”',
    },
    objectives: {
      en: ['Do passive recon (OSINT, DNS, certificate transparency)', 'Scan ports and services with nmap', 'Enumerate web content and subdomains', 'Turn versions into leads (searchsploit, CVE databases)'],
      es: ['Hacer reconocimiento pasivo (OSINT, DNS, certificate transparency)', 'Escanear puertos y servicios con nmap', 'Enumerar contenido web y subdominios', 'Convertir versiones en pistas (searchsploit, bases de CVE)'],
    },
    lessons: [
      {
        title: { en: 'Passive vs active', es: 'Pasivo vs activo' },
        body: {
          en: `<p><strong>Passive recon</strong> never touches the target: search engines, public DNS, <code>crt.sh</code> certificate logs (great for subdomains), GitHub leaks, LinkedIn for employee names and email formats, the Wayback Machine for old endpoints.</p>
<p><strong>Active recon</strong> sends packets to the target: port scans, directory brute-forcing, banner grabbing. This is what requires authorization — only do it against your lab, HTB/THM machines, or in-scope bug bounty assets.</p>
<div class="callout">In bug bounty, recon <em>is</em> the game: the bug is often on the forgotten <code>staging-old.target.com</code> nobody else found.</div>`,
          es: `<p><strong>El reconocimiento pasivo</strong> nunca toca el objetivo: buscadores, DNS público, los logs de certificados de <code>crt.sh</code> (geniales para subdominios), fugas en GitHub, LinkedIn para nombres de empleados y formato de emails, la Wayback Machine para endpoints antiguos.</p>
<p><strong>El reconocimiento activo</strong> envía paquetes al objetivo: escaneo de puertos, fuerza bruta de directorios, banner grabbing. Esto es lo que requiere autorización — hazlo solo contra tu lab, máquinas de HTB/THM o activos en alcance de un bug bounty.</p>
<div class="callout">En bug bounty, el recon <em>es</em> el juego: muchas veces el bug está en el <code>staging-old.target.com</code> olvidado que nadie más encontró.</div>`,
        },
      },
      {
        title: { en: 'nmap, the first command of every engagement', es: 'nmap, el primer comando de todo pentest' },
        body: {
          en: `<pre><code># Fast: all TCP ports
nmap -p- --min-rate 2000 -T4 10.10.11.23 -oN all-ports.txt

# Deep: versions + default scripts on what you found
nmap -sC -sV -p 21,22,80,445 10.10.11.23 -oN services.txt</code></pre>
<ul>
<li><code>-sV</code> detects versions → versions lead to known vulnerabilities.</li>
<li><code>-sC</code> runs safe default NSE scripts (anonymous FTP? SMB shares? HTTP titles?).</li>
<li><code>-oN</code> saves output. <strong>Always save output.</strong> Your report will need it.</li>
</ul>
<p>Methodology: wide (all ports) → deep (services) → per-service enumeration (web → dirs, SMB → shares, FTP → anonymous…).</p>`,
          es: `<pre><code># Rápido: todos los puertos TCP
nmap -p- --min-rate 2000 -T4 10.10.11.23 -oN all-ports.txt

# Profundo: versiones + scripts por defecto en lo encontrado
nmap -sC -sV -p 21,22,80,445 10.10.11.23 -oN services.txt</code></pre>
<ul>
<li><code>-sV</code> detecta versiones → las versiones llevan a vulnerabilidades conocidas.</li>
<li><code>-sC</code> ejecuta los scripts NSE seguros por defecto (¿FTP anónimo? ¿recursos SMB? ¿títulos HTTP?).</li>
<li><code>-oN</code> guarda la salida. <strong>Guarda siempre la salida.</strong> La necesitarás para el informe.</li>
</ul>
<p>Metodología: amplio (todos los puertos) → profundo (servicios) → enumeración por servicio (web → directorios, SMB → recursos, FTP → anónimo…).</p>`,
        },
      },
      {
        title: { en: 'Web enumeration', es: 'Enumeración web' },
        body: {
          en: `<p>Web servers hide content that isn't linked: <code>/admin</code>, <code>/backup.zip</code>, <code>/.git/</code>, <code>/api/v1/</code>. You find it by brute-forcing paths from wordlists (<strong>SecLists</strong>):</p>
<pre><code>ffuf -u http://10.10.11.23/FUZZ -w /usr/share/seclists/Discovery/Web-Content/common.txt
gobuster dir -u http://10.10.11.23 -w common.txt -x php,txt,bak</code></pre>
<p>Also check manually: <code>robots.txt</code>, <code>sitemap.xml</code>, JS files (API routes and keys!), HTML comments, response headers (<code>Server</code>, <code>X-Powered-By</code>), and tech fingerprinting with <strong>Wappalyzer</strong> or <code>whatweb</code>.</p>`,
          es: `<p>Los servidores web esconden contenido que no está enlazado: <code>/admin</code>, <code>/backup.zip</code>, <code>/.git/</code>, <code>/api/v1/</code>. Se encuentra haciendo fuerza bruta de rutas con diccionarios (<strong>SecLists</strong>):</p>
<pre><code>ffuf -u http://10.10.11.23/FUZZ -w /usr/share/seclists/Discovery/Web-Content/common.txt
gobuster dir -u http://10.10.11.23 -w common.txt -x php,txt,bak</code></pre>
<p>Revisa también a mano: <code>robots.txt</code>, <code>sitemap.xml</code>, ficheros JS (¡rutas de API y claves!), comentarios HTML, cabeceras de respuesta (<code>Server</code>, <code>X-Powered-By</code>) y fingerprinting de tecnologías con <strong>Wappalyzer</strong> o <code>whatweb</code>.</p>`,
        },
      },
    ],
    commands: [
      { cmd: 'nmap -sC -sV -oN scan.txt <target>', explain: { en: 'Service/version scan with default scripts', es: 'Escaneo de servicios/versiones con scripts por defecto' } },
      { cmd: 'nmap -p- --min-rate 2000 <target>', explain: { en: 'All 65535 TCP ports, fast', es: 'Los 65535 puertos TCP, rápido' } },
      { cmd: 'ffuf -u http://<target>/FUZZ -w common.txt', explain: { en: 'Directory discovery', es: 'Descubrimiento de directorios' } },
      { cmd: 'searchsploit vsftpd 2.3.4', explain: { en: 'Search the local Exploit-DB copy', es: 'Buscar en la copia local de Exploit-DB' } },
      { cmd: 'smbclient -L //<target> -N', explain: { en: 'List SMB shares anonymously', es: 'Listar recursos SMB de forma anónima' } },
    ],
    lab: {
      en: `<ol><li>Run the full nmap methodology against Metasploitable 2 in your host-only lab. Save all output.</li><li>For each service, write in your journal: version, any known CVE (searchsploit), and next step.</li><li>Run ffuf against DVWA/Juice Shop on localhost.</li><li>Use <code>crt.sh</code> to list subdomains of a company with a <em>public</em> bug bounty program (passive only).</li><li>TryHackMe: “Nmap”, “Content Discovery”, “Passive Reconnaissance” rooms.</li></ol>`,
      es: `<ol><li>Aplica la metodología completa de nmap contra Metasploitable 2 en tu lab host-only. Guarda toda la salida.</li><li>Para cada servicio, apunta en tu diario: versión, CVEs conocidos (searchsploit) y siguiente paso.</li><li>Lanza ffuf contra DVWA/Juice Shop en localhost.</li><li>Usa <code>crt.sh</code> para listar subdominios de una empresa con un programa de bug bounty <em>público</em> (solo pasivo).</li><li>TryHackMe: salas “Nmap”, “Content Discovery” y “Passive Reconnaissance”.</li></ol>`,
    },
    resources: [
      { name: 'Nmap Reference Guide', url: 'https://nmap.org/book/man.html', note: { en: 'Official docs', es: 'Documentación oficial' } },
      { name: 'SecLists', url: 'https://github.com/danielmiessler/SecLists', note: { en: 'The wordlist collection', es: 'La colección de diccionarios' } },
      { name: 'crt.sh', url: 'https://crt.sh', note: { en: 'Certificate transparency search', es: 'Búsqueda en certificate transparency' } },
      { name: 'HackTricks', url: 'https://book.hacktricks.wiki', note: { en: 'Per-port/service enumeration bible', es: 'La biblia de enumeración por puerto/servicio' } },
    ],
    quiz: [
      {
        q: { en: 'Which is passive recon?', es: '¿Cuál es reconocimiento pasivo?' },
        options: { en: ['nmap -sV', 'Searching crt.sh for subdomains', 'Directory brute-forcing', 'Banner grabbing with nc'], es: ['nmap -sV', 'Buscar subdominios en crt.sh', 'Fuerza bruta de directorios', 'Banner grabbing con nc'] },
        answer: 1,
        explain: { en: 'crt.sh queries public logs; the target never sees you.', es: 'crt.sh consulta logs públicos; el objetivo nunca te ve.' },
      },
      {
        q: { en: 'What does nmap -sV add?', es: '¿Qué añade nmap -sV?' },
        options: { en: ['UDP scan', 'Service version detection', 'OS detection', 'Stealth mode'], es: ['Escaneo UDP', 'Detección de versión del servicio', 'Detección de SO', 'Modo sigiloso'] },
        answer: 1,
        explain: { en: 'Versions are what you look up for known vulnerabilities.', es: 'Las versiones son lo que buscas en las bases de vulnerabilidades.' },
      },
    ],
    challenge: {
      title: { en: 'Read the Scan', es: 'Lee el escaneo' },
      prompt: {
        en: 'You scanned a lab box. One service runs a version that is <strong>famous for shipping with a backdoor</strong>. <strong>Which port number?</strong>',
        es: 'Has escaneado una máquina del lab. Un servicio ejecuta una versión <strong>famosa por venir con una puerta trasera</strong>. <strong>¿Qué número de puerto?</strong>',
      },
      data: `Nmap scan report for 192.168.56.101
PORT     STATE SERVICE     VERSION
21/tcp   open  ftp         vsftpd 2.3.4
22/tcp   open  ssh         OpenSSH 4.7p1 Debian 8ubuntu1
80/tcp   open  http        Apache httpd 2.2.8 ((Ubuntu) DAV/2)
139/tcp  open  netbios-ssn Samba smbd 3.X - 4.X
3306/tcp open  mysql       MySQL 5.0.51a-3ubuntu5
Service Info: OS: Linux`,
      hint: { en: 'Run searchsploit on each version, or search “&lt;service&gt; &lt;version&gt; backdoor”.', es: 'Pasa searchsploit a cada versión, o busca “&lt;servicio&gt; &lt;versión&gt; backdoor”.' },
      hash: '6f4b6612125fb3a0daecd2799dfd6c9c299424fd920f9b308110a2c1fbd8f443',
      xp: 130,
    },
  },

  // ───────────────────────────────────────────── 06
  {
    id: 'web',
    num: 6,
    icon: '🌐',
    xp: 350,
    minutes: 300,
    tier: 'offense',
    title: { en: 'Web Application Hacking', es: 'Hacking de aplicaciones web' },
    tagline: {
      en: 'OWASP Top 10, Burp Suite, and the bugs that pay bug bounties. Your developer brain shines here.',
      es: 'OWASP Top 10, Burp Suite y los bugs que pagan bug bounties. Aquí brilla tu cerebro de desarrollador.',
    },
    objectives: {
      en: ['Proxy traffic through Burp Suite', 'Understand and exploit (in labs) SQLi, XSS, IDOR, SSRF, auth flaws', 'Know the OWASP Top 10', 'Know the fix for each bug — you will write it in reports'],
      es: ['Pasar el tráfico por Burp Suite', 'Entender y explotar (en labs) SQLi, XSS, IDOR, SSRF y fallos de autenticación', 'Conocer el OWASP Top 10', 'Saber el arreglo de cada bug — lo escribirás en los informes'],
    },
    lessons: [
      {
        title: { en: 'Burp Suite: your new IDE', es: 'Burp Suite: tu nuevo IDE' },
        body: {
          en: `<p>Burp is an intercepting proxy: your browser → Burp → server. You can pause, read and <em>modify</em> every request. Core tabs:</p>
<ul>
<li><strong>Proxy</strong> — intercept & history of every request.</li>
<li><strong>Repeater</strong> — edit and resend one request again and again (you'll live here).</li>
<li><strong>Intruder</strong> — automate payload positions (fuzzing, enumeration).</li>
<li><strong>Decoder / Comparer</strong> — encode/decode, diff responses.</li>
</ul>
<div class="callout"><strong>Key insight:</strong> client-side validation is a UX feature, not a security control. Anything the browser enforces (hidden fields, disabled buttons, JS checks, prices in the form) can be changed in Burp.</div>`,
          es: `<p>Burp es un proxy de interceptación: tu navegador → Burp → servidor. Puedes pausar, leer y <em>modificar</em> cada petición. Pestañas clave:</p>
<ul>
<li><strong>Proxy</strong> — interceptar e historial de todas las peticiones.</li>
<li><strong>Repeater</strong> — editar y reenviar una petición una y otra vez (aquí vivirás).</li>
<li><strong>Intruder</strong> — automatizar posiciones de payload (fuzzing, enumeración).</li>
<li><strong>Decoder / Comparer</strong> — codificar/decodificar, comparar respuestas.</li>
</ul>
<div class="callout"><strong>Idea clave:</strong> la validación en el cliente es una función de UX, no un control de seguridad. Todo lo que impone el navegador (campos ocultos, botones deshabilitados, comprobaciones JS, precios en el formulario) se puede cambiar en Burp.</div>`,
        },
      },
      {
        title: { en: 'Injection: SQLi & XSS', es: 'Inyección: SQLi y XSS' },
        body: {
          en: `<p>Injection = data gets interpreted as code. You've seen the vulnerable pattern in code reviews:</p>
<pre><code>// ❌ vulnerable
db.query("SELECT * FROM users WHERE name = '" + name + "' AND pass = '" + pass + "'")
// input name:  admin'--
// becomes:     ... WHERE name = 'admin'--' AND pass = '...'   → password check commented out

// ✅ fix: parameterized queries
db.query("SELECT * FROM users WHERE name = ? AND pass = ?", [name, pass])</code></pre>
<p><strong>XSS</strong> is the same idea in the browser: user input rendered as HTML/JS. Types: <em>reflected</em> (in the URL), <em>stored</em> (saved in DB, hits every visitor), <em>DOM-based</em> (client-side JS sinks like <code>innerHTML</code>). Impact: session theft, actions as the victim. Fix: context-aware output encoding, frameworks' auto-escaping, CSP.</p>
<p>Test safely: the canonical PoC is just <code>&lt;script&gt;alert(document.domain)&lt;/script&gt;</code> in DVWA or Juice Shop. In bug bounties, prove impact without harming real users.</p>`,
          es: `<p>Inyección = los datos se interpretan como código. Ya has visto el patrón vulnerable en revisiones de código:</p>
<pre><code>// ❌ vulnerable
db.query("SELECT * FROM users WHERE name = '" + name + "' AND pass = '" + pass + "'")
// entrada name:  admin'--
// se convierte:  ... WHERE name = 'admin'--' AND pass = '...'   → comprobación de contraseña comentada

// ✅ arreglo: consultas parametrizadas
db.query("SELECT * FROM users WHERE name = ? AND pass = ?", [name, pass])</code></pre>
<p><strong>XSS</strong> es la misma idea en el navegador: entrada del usuario renderizada como HTML/JS. Tipos: <em>reflejado</em> (en la URL), <em>almacenado</em> (guardado en BD, afecta a todos los visitantes), <em>basado en DOM</em> (sinks de JS del cliente como <code>innerHTML</code>). Impacto: robo de sesión, acciones como la víctima. Arreglo: codificación de salida según contexto, auto-escape de los frameworks, CSP.</p>
<p>Prueba de forma segura: la PoC canónica es <code>&lt;script&gt;alert(document.domain)&lt;/script&gt;</code> en DVWA o Juice Shop. En bug bounty, demuestra el impacto sin perjudicar a usuarios reales.</p>`,
        },
      },
      {
        title: { en: 'Access control: IDOR & friends', es: 'Control de acceso: IDOR y compañía' },
        body: {
          en: `<p><strong>Broken Access Control</strong> is #1 in the OWASP Top 10 and the most common high-paying bug bounty class. It requires zero fancy payloads — just logic:</p>
<pre><code>GET /api/invoices/1001   → your invoice ✅
GET /api/invoices/1002   → someone else's invoice?! 🚨  (IDOR)</code></pre>
<ul>
<li><strong>IDOR</strong> — change an ID, access another user's object.</li>
<li><strong>Privilege escalation</strong> — call an admin endpoint as a normal user; set <code>"role":"admin"</code> in a profile update (mass assignment).</li>
<li><strong>SSRF</strong> — make the server fetch a URL you choose (e.g. internal <code>http://169.254.169.254/</code> cloud metadata).</li>
</ul>
<p>Fix: authorization checks <em>on the server</em> for every object, every request. Never trust IDs from the client.</p>`,
          es: `<p><strong>Broken Access Control</strong> es el nº1 del OWASP Top 10 y la clase de bug mejor pagada y más común en bug bounty. No requiere payloads sofisticados — solo lógica:</p>
<pre><code>GET /api/invoices/1001   → tu factura ✅
GET /api/invoices/1002   → ¡¿la factura de otro?! 🚨  (IDOR)</code></pre>
<ul>
<li><strong>IDOR</strong> — cambias un ID y accedes al objeto de otro usuario.</li>
<li><strong>Escalada de privilegios</strong> — llamar a un endpoint de admin como usuario normal; poner <code>"role":"admin"</code> al actualizar el perfil (mass assignment).</li>
<li><strong>SSRF</strong> — hacer que el servidor pida una URL que tú eliges (p. ej. los metadatos cloud internos en <code>http://169.254.169.254/</code>).</li>
</ul>
<p>Arreglo: comprobaciones de autorización <em>en el servidor</em> para cada objeto y cada petición. Nunca confíes en IDs que vienen del cliente.</p>`,
        },
      },
      {
        title: { en: 'OWASP Top 10 (2021) cheat sheet', es: 'Chuleta del OWASP Top 10 (2021)' },
        body: {
          en: `<ol>
<li><strong>A01 Broken Access Control</strong> — IDOR, missing authz.</li>
<li><strong>A02 Cryptographic Failures</strong> — cleartext, weak hashes.</li>
<li><strong>A03 Injection</strong> — SQLi, XSS, command injection.</li>
<li><strong>A04 Insecure Design</strong> — logic flaws by design.</li>
<li><strong>A05 Security Misconfiguration</strong> — default creds, verbose errors, open buckets.</li>
<li><strong>A06 Vulnerable & Outdated Components</strong> — old libraries with CVEs.</li>
<li><strong>A07 Identification & Auth Failures</strong> — weak sessions, no rate limiting.</li>
<li><strong>A08 Software & Data Integrity Failures</strong> — insecure deserialization, unsigned updates.</li>
<li><strong>A09 Logging & Monitoring Failures</strong> — attacks go unnoticed.</li>
<li><strong>A10 SSRF</strong>.</li>
</ol>
<p>Check owasp.org for the latest edition — the list is updated every few years.</p>`,
          es: `<ol>
<li><strong>A01 Control de acceso roto</strong> — IDOR, falta de autorización.</li>
<li><strong>A02 Fallos criptográficos</strong> — texto plano, hashes débiles.</li>
<li><strong>A03 Inyección</strong> — SQLi, XSS, inyección de comandos.</li>
<li><strong>A04 Diseño inseguro</strong> — fallos lógicos de diseño.</li>
<li><strong>A05 Mala configuración</strong> — credenciales por defecto, errores verbosos, buckets abiertos.</li>
<li><strong>A06 Componentes vulnerables y obsoletos</strong> — librerías viejas con CVEs.</li>
<li><strong>A07 Fallos de identificación y autenticación</strong> — sesiones débiles, sin rate limiting.</li>
<li><strong>A08 Fallos de integridad de software y datos</strong> — deserialización insegura, actualizaciones sin firmar.</li>
<li><strong>A09 Fallos de registro y monitorización</strong> — los ataques pasan desapercibidos.</li>
<li><strong>A10 SSRF</strong>.</li>
</ol>
<p>Consulta owasp.org para la última edición — la lista se actualiza cada pocos años.</p>`,
        },
      },
    ],
    commands: [
      { cmd: "sqlmap -u 'http://127.0.0.1:8080/vuln.php?id=1' --batch", explain: { en: 'Automated SQLi testing (lab only)', es: 'Pruebas automáticas de SQLi (solo lab)' } },
      { cmd: "curl -s http://127.0.0.1:3000/rest/products/search?q=test | jq", explain: { en: 'Inspect an API response', es: 'Inspeccionar una respuesta de API' } },
      { cmd: 'curl -H "X-Forwarded-For: 127.0.0.1" http://<target>/admin', explain: { en: 'Test header-based trust', es: 'Probar confianza basada en cabeceras' } },
    ],
    lab: {
      en: `<ol><li><strong>PortSwigger Web Security Academy</strong> (free, the best web hacking course in existence): do every “Apprentice” lab for SQLi, XSS, Access control, Authentication.</li><li>Install Burp Community, proxy Juice Shop through it and solve 10 challenges from its scoreboard.</li><li>DVWA: solve SQLi and XSS on “low” then “medium” security. Read the source code (“View Source”) to understand the fix at each level.</li></ol>`,
      es: `<ol><li><strong>PortSwigger Web Security Academy</strong> (gratis, el mejor curso de hacking web que existe): haz todos los labs “Apprentice” de SQLi, XSS, Access control y Authentication.</li><li>Instala Burp Community, pasa Juice Shop por él y resuelve 10 retos de su scoreboard.</li><li>DVWA: resuelve SQLi y XSS en seguridad “low” y luego “medium”. Lee el código (“View Source”) para entender el arreglo de cada nivel.</li></ol>`,
    },
    resources: [
      { name: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security', note: { en: 'Free, world-class labs. Start here.', es: 'Labs gratis de nivel mundial. Empieza aquí.' } },
      { name: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/', note: { en: 'The canonical list', es: 'La lista canónica' } },
      { name: 'PayloadsAllTheThings', url: 'https://github.com/swisskyrepo/PayloadsAllTheThings', note: { en: 'Payload reference per vuln class', es: 'Referencia de payloads por tipo de vulnerabilidad' } },
      { name: 'The Web Application Hacker\'s Handbook / Bug Bounty Bootcamp', url: 'https://nostarch.com/bug-bounty-bootcamp', note: { en: 'Books', es: 'Libros' } },
    ],
    quiz: [
      {
        q: { en: 'The correct fix for SQL injection is…', es: 'El arreglo correcto para la inyección SQL es…' },
        options: { en: ['Blacklisting quotes', 'Parameterized queries', 'A WAF', 'Client-side validation'], es: ['Filtrar comillas', 'Consultas parametrizadas', 'Un WAF', 'Validación en el cliente'] },
        answer: 1,
        explain: { en: 'Blacklists and WAFs are bypassable; parameterization separates code from data.', es: 'Las listas negras y los WAF se saltan; parametrizar separa código y datos.' },
      },
      {
        q: { en: 'Changing /api/orders/55 to /api/orders/56 shows another user\'s order. That is…', es: 'Cambiar /api/orders/55 por /api/orders/56 muestra el pedido de otro usuario. Eso es…' },
        options: { en: ['XSS', 'SSRF', 'IDOR', 'CSRF'], es: ['XSS', 'SSRF', 'IDOR', 'CSRF'] },
        answer: 2,
        explain: { en: 'Insecure Direct Object Reference — a broken access control bug.', es: 'Insecure Direct Object Reference — un fallo de control de acceso.' },
      },
      {
        q: { en: 'Stored XSS is more severe than reflected because…', es: 'El XSS almacenado es más grave que el reflejado porque…' },
        options: { en: ['It runs on the server', 'It hits every user who views the page, no click needed', 'It bypasses HTTPS', 'It needs admin rights'], es: ['Se ejecuta en el servidor', 'Afecta a todo el que vea la página, sin clic', 'Se salta HTTPS', 'Necesita permisos de admin'] },
        answer: 1,
        explain: { en: 'No crafted link needed; the payload is persisted.', es: 'No hace falta un enlace preparado; el payload está persistido.' },
      },
    ],
    challenge: {
      title: { en: 'Trust Issues', es: 'Problemas de confianza' },
      prompt: {
        en: 'Below is the admin panel of “NeonCorp”. The developer validated the password <strong>in the browser</strong>. Break in and submit the flag the panel reveals. Your weapons: DevTools (F12) → Sources / view-source.',
        es: 'Abajo tienes el panel de admin de “NeonCorp”. El desarrollador validó la contraseña <strong>en el navegador</strong>. Entra y envía la flag que muestra el panel. Tus armas: DevTools (F12) → Sources / ver código fuente.',
      },
      hint: { en: 'Search the page source for “neoncorp”. atob() decodes base64.', es: 'Busca “neoncorp” en el código fuente. atob() decodifica base64.' },
      hash: 'e04a0607fafd5e8952ec68c8121aab620b2986e34c173f6822edde0623539f6f',
      xp: 150,
      widget: 'login',
    },
  },

  // ───────────────────────────────────────────── 07
  {
    id: 'exploitation',
    num: 7,
    icon: '💥',
    xp: 300,
    minutes: 240,
    tier: 'offense',
    title: { en: 'Exploitation Fundamentals', es: 'Fundamentos de explotación' },
    tagline: {
      en: 'From “version X is vulnerable” to a shell — CVEs, public exploits and Metasploit, inside the lab.',
      es: 'De “la versión X es vulnerable” a una shell — CVEs, exploits públicos y Metasploit, dentro del lab.',
    },
    objectives: {
      en: ['Read CVEs and CVSS scores', 'Find and evaluate public exploits safely', 'Use Metasploit in a lab', 'Understand memory corruption at a conceptual level'],
      es: ['Leer CVEs y puntuaciones CVSS', 'Encontrar y evaluar exploits públicos con seguridad', 'Usar Metasploit en un lab', 'Entender la corrupción de memoria a nivel conceptual'],
    },
    lessons: [
      {
        title: { en: 'CVE, CWE, CVSS, KEV', es: 'CVE, CWE, CVSS, KEV' },
        body: {
          en: `<ul>
<li><strong>CVE</strong> — unique ID for a specific vulnerability in a specific product (<code>CVE-2014-0160</code> = Heartbleed).</li>
<li><strong>CWE</strong> — the <em>category</em> of weakness (<code>CWE-89</code> = SQL injection).</li>
<li><strong>CVSS</strong> — severity score 0–10: Low (0.1–3.9), Medium (4–6.9), High (7–8.9), Critical (9–10).</li>
<li><strong>CISA KEV</strong> — the list of vulnerabilities <em>actively exploited in the wild</em>. The most important prioritization signal for defenders.</li>
</ul>
<h4>Case study: Log4Shell (Dec 2021)</h4>
<p>Log4j, a Java logging library present in a massive number of products, would interpret special lookup strings inside <em>logged</em> data and fetch remote resources — so simply getting a string into a log (a username, a User-Agent header) could lead to remote code execution. CVSS 10.0. Lesson: <strong>dependencies are attack surface</strong>, and inputs travel much further than the form they came from.</p>`,
          es: `<ul>
<li><strong>CVE</strong> — ID único de una vulnerabilidad concreta en un producto concreto (<code>CVE-2014-0160</code> = Heartbleed).</li>
<li><strong>CWE</strong> — la <em>categoría</em> de debilidad (<code>CWE-89</code> = inyección SQL).</li>
<li><strong>CVSS</strong> — puntuación de gravedad 0–10: Baja (0.1–3.9), Media (4–6.9), Alta (7–8.9), Crítica (9–10).</li>
<li><strong>CISA KEV</strong> — la lista de vulnerabilidades <em>explotadas activamente</em>. La señal de priorización más importante para los defensores.</li>
</ul>
<h4>Caso de estudio: Log4Shell (dic. 2021)</h4>
<p>Log4j, una librería de logging de Java presente en una cantidad enorme de productos, interpretaba cadenas especiales de lookup dentro de los datos <em>registrados</em> y descargaba recursos remotos — así que con solo conseguir que una cadena acabara en un log (un nombre de usuario, una cabecera User-Agent) se podía llegar a ejecución remota de código. CVSS 10.0. Lección: <strong>las dependencias son superficie de ataque</strong>, y las entradas viajan mucho más lejos que el formulario del que salieron.</p>`,
        },
      },
      {
        title: { en: 'Public exploits: use with care', es: 'Exploits públicos: úsalos con cuidado' },
        body: {
          en: `<p>Sources: <strong>Exploit-DB</strong> (<code>searchsploit</code> offline), GitHub PoCs, vendor advisories, Metasploit modules.</p>
<div class="callout warn"><strong>Never run an exploit you haven't read.</strong> Fake “PoCs” on GitHub that backdoor the researcher's own machine are a real, recurring trick. Read the code, understand what it sends, change hardcoded IPs/ports, and run it only against lab targets.</div>
<p>Exploits often need tweaking: different paths, Python 2→3, offsets for a different version. That debugging is where your dev skills pay off.</p>`,
          es: `<p>Fuentes: <strong>Exploit-DB</strong> (<code>searchsploit</code> offline), PoCs en GitHub, avisos de fabricantes, módulos de Metasploit.</p>
<div class="callout warn"><strong>Nunca ejecutes un exploit que no hayas leído.</strong> Las “PoCs” falsas en GitHub que meten una puerta trasera en la máquina del propio investigador son un truco real y recurrente. Lee el código, entiende qué envía, cambia IPs/puertos hardcodeados y ejecútalo solo contra objetivos del lab.</div>
<p>Los exploits suelen necesitar ajustes: rutas distintas, Python 2→3, offsets para otra versión. Ese debugging es donde tus habilidades de dev dan frutos.</p>`,
        },
      },
      {
        title: { en: 'Metasploit in one screen', es: 'Metasploit en una pantalla' },
        body: {
          en: `<pre><code>msfconsole
msf6 > search vsftpd
msf6 > use exploit/unix/ftp/vsftpd_234_backdoor
msf6 > show options
msf6 > set RHOSTS 192.168.56.101     # your lab target
msf6 > run</code></pre>
<p>Concepts: <strong>exploit</strong> (the vulnerability trigger) vs <strong>payload</strong> (what runs afterwards, e.g. a shell or <em>Meterpreter</em>). Metasploit is great for learning and for known bugs — but certifications like OSCP limit its use on purpose, so also learn to do things by hand.</p>`,
          es: `<pre><code>msfconsole
msf6 > search vsftpd
msf6 > use exploit/unix/ftp/vsftpd_234_backdoor
msf6 > show options
msf6 > set RHOSTS 192.168.56.101     # tu objetivo del lab
msf6 > run</code></pre>
<p>Conceptos: <strong>exploit</strong> (lo que dispara la vulnerabilidad) vs <strong>payload</strong> (lo que se ejecuta después, p. ej. una shell o <em>Meterpreter</em>). Metasploit es genial para aprender y para bugs conocidos — pero certificaciones como OSCP limitan su uso a propósito, así que aprende también a hacerlo a mano.</p>`,
        },
      },
      {
        title: { en: 'Memory corruption, conceptually', es: 'Corrupción de memoria, en concepto' },
        body: {
          en: `<p>In C/C++, writing past the end of a buffer can overwrite adjacent memory — including the saved <strong>return address</strong> on the stack. Control that, and you control where the CPU jumps next. That's a <strong>buffer overflow</strong>.</p>
<p>Modern mitigations make it hard: <strong>ASLR</strong> (random addresses), <strong>DEP/NX</strong> (non-executable stack), <strong>stack canaries</strong>, <strong>CFI</strong>. Exploit devs chain techniques like ROP to get around them. It's a deep specialty (binary exploitation / “pwn”) — explore it later with pwn.college and ROP Emporium once the fundamentals are solid. And it's a great argument for memory-safe languages like Rust.</p>`,
          es: `<p>En C/C++, escribir más allá del final de un buffer puede sobrescribir la memoria contigua — incluida la <strong>dirección de retorno</strong> guardada en la pila. Si la controlas, controlas a dónde salta la CPU. Eso es un <strong>buffer overflow</strong>.</p>
<p>Las mitigaciones modernas lo complican: <strong>ASLR</strong> (direcciones aleatorias), <strong>DEP/NX</strong> (pila no ejecutable), <strong>stack canaries</strong>, <strong>CFI</strong>. Los desarrolladores de exploits encadenan técnicas como ROP para esquivarlas. Es una especialidad profunda (explotación de binarios / “pwn”) — explórala más adelante con pwn.college y ROP Emporium cuando tengas la base sólida. Y es un gran argumento a favor de lenguajes con seguridad de memoria como Rust.</p>`,
        },
      },
    ],
    commands: [
      { cmd: 'searchsploit -x 49757', explain: { en: 'Read an exploit before using it', es: 'Leer un exploit antes de usarlo' } },
      { cmd: 'msfconsole -q', explain: { en: 'Start Metasploit quietly', es: 'Arrancar Metasploit sin banner' } },
      { cmd: 'checksec --file=./binary', explain: { en: 'See which memory mitigations a binary has', es: 'Ver qué mitigaciones de memoria tiene un binario' } },
    ],
    lab: {
      en: `<ol><li>Exploit the vsftpd 2.3.4 backdoor on Metasploitable 2 with Metasploit. Then read the Metasploit module source to understand what it actually does.</li><li>Find one more Metasploitable service with a public exploit and get a shell.</li><li>HTB: complete 3 “Starting Point” machines. TryHackMe: “Metasploit” and “Blue” rooms.</li><li>Look up Log4Shell, Heartbleed and EternalBlue on NVD: note CVSS, CWE and whether they're in CISA KEV.</li></ol>`,
      es: `<ol><li>Explota la puerta trasera de vsftpd 2.3.4 en Metasploitable 2 con Metasploit. Luego lee el código del módulo para entender qué hace realmente.</li><li>Encuentra otro servicio de Metasploitable con exploit público y consigue una shell.</li><li>HTB: completa 3 máquinas de “Starting Point”. TryHackMe: salas “Metasploit” y “Blue”.</li><li>Busca Log4Shell, Heartbleed y EternalBlue en NVD: apunta CVSS, CWE y si están en CISA KEV.</li></ol>`,
    },
    resources: [
      { name: 'NVD', url: 'https://nvd.nist.gov', note: { en: 'Official CVE database', es: 'Base de datos oficial de CVE' } },
      { name: 'CISA KEV', url: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog', note: { en: 'Actively exploited vulns', es: 'Vulnerabilidades explotadas activamente' } },
      { name: 'Exploit-DB', url: 'https://www.exploit-db.com', note: { en: 'Public exploit archive', es: 'Archivo de exploits públicos' } },
      { name: 'pwn.college', url: 'https://pwn.college', note: { en: 'Free binary exploitation course', es: 'Curso gratis de explotación de binarios' } },
    ],
    quiz: [
      {
        q: { en: 'A CVSS score of 7.5 is…', es: 'Una puntuación CVSS de 7.5 es…' },
        options: { en: ['Medium', 'High', 'Critical', 'Low'], es: ['Media', 'Alta', 'Crítica', 'Baja'] },
        answer: 1,
        explain: { en: 'High = 7.0–8.9.', es: 'Alta = 7.0–8.9.' },
      },
      {
        q: { en: 'Exploit vs payload:', es: 'Exploit vs payload:' },
        options: { en: ['Same thing', 'Exploit triggers the bug; payload is what runs after', 'Payload triggers the bug', 'Payload is the report'], es: ['Lo mismo', 'El exploit dispara el bug; el payload es lo que se ejecuta después', 'El payload dispara el bug', 'El payload es el informe'] },
        answer: 1,
        explain: { en: 'Metasploit lets you combine any compatible exploit with any payload.', es: 'Metasploit permite combinar cualquier exploit con cualquier payload compatible.' },
      },
      {
        q: { en: 'ASLR mitigates memory corruption by…', es: 'ASLR mitiga la corrupción de memoria…' },
        options: { en: ['Encrypting memory', 'Randomizing memory addresses', 'Blocking network access', 'Zeroing the stack'], es: ['Cifrando la memoria', 'Aleatorizando direcciones de memoria', 'Bloqueando la red', 'Poniendo la pila a cero'] },
        answer: 1,
        explain: { en: 'Attackers no longer know where to jump.', es: 'El atacante ya no sabe a dónde saltar.' },
      },
    ],
    challenge: {
      title: { en: 'Name That CVE', es: 'Ponle nombre al CVE' },
      prompt: {
        en: 'December 2021. A Java logging library turns a logged string into remote code execution across half the internet. CVSS 10.0. <strong>Submit its CVE ID.</strong> (format: <code>CVE-YYYY-NNNNN</code>)',
        es: 'Diciembre de 2021. Una librería de logging de Java convierte una cadena registrada en ejecución remota de código en medio internet. CVSS 10.0. <strong>Envía su ID de CVE.</strong> (formato: <code>CVE-AAAA-NNNNN</code>)',
      },
      hint: { en: 'Nickname: Log4Shell. Search NVD.', es: 'Apodo: Log4Shell. Busca en NVD.' },
      hash: 'dd3eea1eb258fd1aefb153f34ef8c092afbc0b9cf124e135246b41e6548e8300',
      xp: 100,
    },
  },
];
