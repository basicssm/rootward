import type { L } from './types';

export interface Tool {
  name: string;
  url: string;
  desc: L;
}

export interface ArsenalGroup {
  title: L;
  tools: Tool[];
}

export const ARSENAL: ArsenalGroup[] = [
  {
    title: { en: 'Learning platforms (start here)', es: 'Plataformas de aprendizaje (empieza aquí)' },
    tools: [
      { name: 'TryHackMe', url: 'https://tryhackme.com', desc: { en: 'Guided, beginner-first rooms with in-browser machines.', es: 'Salas guiadas para principiantes con máquinas en el navegador.' } },
      { name: 'Hack The Box', url: 'https://www.hackthebox.com', desc: { en: 'Realistic machines & Academy modules. Starting Point is free.', es: 'Máquinas realistas y módulos Academy. Starting Point es gratis.' } },
      { name: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security', desc: { en: 'The best free web-hacking course anywhere.', es: 'El mejor curso gratis de hacking web que existe.' } },
      { name: 'OverTheWire', url: 'https://overthewire.org/wargames/', desc: { en: 'Classic SSH wargames (Bandit → Linux mastery).', es: 'Wargames clásicos por SSH (Bandit → dominio de Linux).' } },
      { name: 'pwn.college', url: 'https://pwn.college', desc: { en: 'Free, deep binary exploitation & systems security.', es: 'Explotación de binarios y seguridad de sistemas, gratis y a fondo.' } },
      { name: 'CryptoHack', url: 'https://cryptohack.org', desc: { en: 'Gamified cryptography challenges.', es: 'Retos de criptografía gamificados.' } },
      { name: 'picoCTF', url: 'https://picoctf.org', desc: { en: 'Beginner-friendly CTF with years of archived challenges.', es: 'CTF ideal para empezar, con años de retos archivados.' } },
      { name: 'Hacker101', url: 'https://www.hacker101.com', desc: { en: 'Free web security training by HackerOne, with CTF.', es: 'Formación gratuita de seguridad web de HackerOne, con CTF.' } },
      { name: 'PentesterLab', url: 'https://pentesterlab.com', desc: { en: 'Hands-on web exploitation exercises.', es: 'Ejercicios prácticos de explotación web.' } },
    ],
  },
  {
    title: { en: 'Recon & scanning', es: 'Reconocimiento y escaneo' },
    tools: [
      { name: 'Nmap', url: 'https://nmap.org', desc: { en: 'Port & service scanner. The first command of every engagement.', es: 'Escáner de puertos y servicios. El primer comando de todo pentest.' } },
      { name: 'ffuf', url: 'https://github.com/ffuf/ffuf', desc: { en: 'Fast web fuzzer for directories, params, vhosts.', es: 'Fuzzer web rápido para directorios, parámetros y vhosts.' } },
      { name: 'Amass', url: 'https://github.com/owasp-amass/amass', desc: { en: 'Subdomain enumeration & attack-surface mapping.', es: 'Enumeración de subdominios y mapeo de superficie de ataque.' } },
      { name: 'SecLists', url: 'https://github.com/danielmiessler/SecLists', desc: { en: 'The wordlist collection for everything.', es: 'La colección de diccionarios para todo.' } },
      { name: 'crt.sh', url: 'https://crt.sh', desc: { en: 'Certificate transparency search (passive subdomains).', es: 'Búsqueda en certificate transparency (subdominios pasivos).' } },
    ],
  },
  {
    title: { en: 'Web & APIs', es: 'Web y APIs' },
    tools: [
      { name: 'Burp Suite', url: 'https://portswigger.net/burp', desc: { en: 'Intercepting proxy — your web-hacking cockpit.', es: 'Proxy de interceptación — tu cabina de hacking web.' } },
      { name: 'OWASP ZAP', url: 'https://www.zaproxy.org', desc: { en: 'Free, open-source Burp alternative.', es: 'Alternativa a Burp, libre y gratuita.' } },
      { name: 'sqlmap', url: 'https://sqlmap.org', desc: { en: 'Automated SQL injection (labs/authorized only).', es: 'Inyección SQL automática (solo labs/autorizado).' } },
      { name: 'Postman', url: 'https://www.postman.com', desc: { en: 'Craft & replay API requests.', es: 'Crear y reenviar peticiones de API.' } },
    ],
  },
  {
    title: { en: 'Exploitation & post-ex', es: 'Explotación y post-explotación' },
    tools: [
      { name: 'Metasploit', url: 'https://www.metasploit.com', desc: { en: 'Exploit framework for known vulnerabilities.', es: 'Framework de exploits para vulnerabilidades conocidas.' } },
      { name: 'Exploit-DB', url: 'https://www.exploit-db.com', desc: { en: 'Public exploit archive (searchsploit offline).', es: 'Archivo de exploits públicos (searchsploit offline).' } },
      { name: 'Impacket', url: 'https://github.com/fortra/impacket', desc: { en: 'Python toolkit for network protocols & AD.', es: 'Toolkit en Python para protocolos de red y AD.' } },
      { name: 'BloodHound', url: 'https://bloodhound.specterops.io', desc: { en: 'Graph attack paths in Active Directory.', es: 'Grafo de caminos de ataque en Active Directory.' } },
      { name: 'GTFOBins / LOLBAS', url: 'https://gtfobins.github.io', desc: { en: 'Living-off-the-land binaries for privesc.', es: 'Binarios living-off-the-land para privesc.' } },
    ],
  },
  {
    title: { en: 'Crypto & data', es: 'Cripto y datos' },
    tools: [
      { name: 'CyberChef', url: 'https://gchq.github.io/CyberChef/', desc: { en: 'Encode/decode/analyze anything — the cyber Swiss army knife.', es: 'Codificar/decodificar/analizar lo que sea — la navaja suiza cibernética.' } },
      { name: 'hashcat', url: 'https://hashcat.net/hashcat/', desc: { en: 'GPU password/hash cracker.', es: 'Crackeador de contraseñas/hashes por GPU.' } },
      { name: 'John the Ripper', url: 'https://www.openwall.com/john/', desc: { en: 'The classic CPU cracker.', es: 'El crackeador clásico por CPU.' } },
    ],
  },
  {
    title: { en: 'Blue team & forensics', es: 'Blue team y forense' },
    tools: [
      { name: 'Wireshark', url: 'https://www.wireshark.org', desc: { en: 'Packet capture & analysis.', es: 'Captura y análisis de paquetes.' } },
      { name: 'Wazuh', url: 'https://wazuh.com', desc: { en: 'Free, open-source SIEM/XDR.', es: 'SIEM/XDR libre y gratuito.' } },
      { name: 'Sigma', url: 'https://github.com/SigmaHQ/sigma', desc: { en: 'Generic, shareable detection rules.', es: 'Reglas de detección genéricas y compartibles.' } },
      { name: 'CISA KEV', url: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog', desc: { en: 'Vulnerabilities actively exploited in the wild.', es: 'Vulnerabilidades explotadas activamente.' } },
    ],
  },
  {
    title: { en: 'References & community', es: 'Referencias y comunidad' },
    tools: [
      { name: 'HackTricks', url: 'https://book.hacktricks.wiki', desc: { en: 'Per-service enumeration & exploitation bible.', es: 'La biblia de enumeración y explotación por servicio.' } },
      { name: 'PayloadsAllTheThings', url: 'https://github.com/swisskyrepo/PayloadsAllTheThings', desc: { en: 'Payloads & bypasses for every vuln class.', es: 'Payloads y bypasses para cada tipo de vulnerabilidad.' } },
      { name: 'OWASP', url: 'https://owasp.org', desc: { en: 'Top 10, cheat sheets, testing guides.', es: 'Top 10, cheat sheets, guías de testing.' } },
      { name: 'MITRE ATT&CK', url: 'https://attack.mitre.org', desc: { en: 'Encyclopedia of adversary techniques.', es: 'Enciclopedia de técnicas de adversarios.' } },
      { name: 'CTFtime', url: 'https://ctftime.org', desc: { en: 'CTF calendar, teams & rankings.', es: 'Calendario, equipos y rankings de CTF.' } },
      { name: 'Darknet Diaries', url: 'https://darknetdiaries.com', desc: { en: 'True cybercrime stories (podcast).', es: 'Historias reales de cibercrimen (podcast).' } },
    ],
  },
  {
    title: { en: 'Roadmaps & awesome-lists (GitHub)', es: 'Roadmaps y awesome-lists (GitHub)' },
    tools: [
      { name: 'Hack-with-Github / Awesome-Hacking', url: 'https://github.com/Hack-with-Github/Awesome-Hacking', desc: { en: 'The umbrella index: reversing, OSINT, malware, web and more.', es: 'El índice paraguas: reversing, OSINT, malware, web y más.' } },
      { name: 'enaqx / awesome-pentest', url: 'https://github.com/enaqx/awesome-pentest', desc: { en: 'Huge curated penetration-testing reference.', es: 'Enorme referencia curada de pentesting.' } },
      { name: 'apsdehal / awesome-ctf', url: 'https://github.com/apsdehal/awesome-ctf', desc: { en: 'CTF frameworks, tools and wargames.', es: 'Frameworks, herramientas y wargames de CTF.' } },
      { name: 'devploit / awesome-ctf-resources', url: 'https://github.com/devploit/awesome-ctf-resources', desc: { en: 'Resources for new and experienced CTF players.', es: 'Recursos para jugadores de CTF novatos y veteranos.' } },
      { name: 'trimstray / the-book-of-secret-knowledge', url: 'https://github.com/trimstray/the-book-of-secret-knowledge', desc: { en: 'Massive collection of tools, cheatsheets and manuals.', es: 'Enorme colección de herramientas, cheatsheets y manuales.' } },
      { name: 'OWASP / CheatSheetSeries', url: 'https://github.com/OWASP/CheatSheetSeries', desc: { en: 'Concise, authoritative appsec cheat sheets.', es: 'Cheat sheets de appsec concisas y de referencia.' } },
      { name: 'OWASP Web Security Testing Guide', url: 'https://owasp.org/www-project-web-security-testing-guide/', desc: { en: 'The methodology for testing web apps.', es: 'La metodología para testear apps web.' } },
      { name: 'Sundowndev / hacker-roadmap', url: 'https://github.com/Sundowndev/hacker-roadmap', desc: { en: 'Classic beginner roadmap (archived, still useful).', es: 'Roadmap clásico para principiantes (archivado, aún útil).' } },
      { name: 'vitalysim / Awesome-Hacking-Resources', url: 'https://github.com/vitalysim/Awesome-Hacking-Resources', desc: { en: 'Beginner-oriented learning resources.', es: 'Recursos de aprendizaje orientados a principiantes.' } },
    ],
  },
];
