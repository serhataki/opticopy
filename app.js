/* OptiMind – app.js  (Backend gerektirmez, tamamen bağımsız çalışır) */

/* ── STATE ── */
var S = {
  user: null, goals: [], cats: [],
  dark: false, selIcon: '📚', selColor: '#6C63FF',
  selGoalEmoji: 'hedef',
  editId: null, streak: 0, earnedCount: 0
};

/* ── DEMO HESAP ── */
var DEMO = { email: 'serhat[at]mail.com', pass: '123456', name: 'Serhat Akın' };

/* ── AVATARLAR ── */
var AVATARS = [
  {id:'astro', label:'Astronot',
   svg:'<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="a0bg" cx="50%" cy="40%"><stop offset="0%" stop-color="#1a1a4e"/><stop offset="100%" stop-color="#0a0a1a"/></radialGradient><radialGradient id="a0glow" cx="50%" cy="50%"><stop offset="0%" stop-color="#4488ff" stop-opacity="0.4"/><stop offset="100%" stop-color="#4488ff" stop-opacity="0"/></radialGradient></defs><rect width="80" height="80" rx="20" fill="url(#a0bg)"/><circle cx="40" cy="40" r="28" fill="url(#a0glow)"/><circle cx="15" cy="18" r="1.5" fill="#fff" opacity=".7"/><circle cx="62" cy="12" r="1" fill="#fff" opacity=".5"/><circle cx="68" cy="35" r="1.5" fill="#4488ff" opacity=".8"/><circle cx="10" cy="55" r="1" fill="#fff" opacity=".4"/><circle cx="58" cy="65" r="1.2" fill="#aaccff" opacity=".6"/><ellipse cx="40" cy="44" rx="18" ry="16" fill="#c8d8f0"/><ellipse cx="40" cy="43" rx="15" ry="13" fill="#dde8f8"/><rect x="28" y="32" width="24" height="18" rx="9" fill="#1a2a4a"/><ellipse cx="40" cy="41" rx="10" ry="8" fill="#0a1830" opacity=".9"/><ellipse cx="40" cy="41" rx="7" ry="5.5" fill="#4488ff" opacity=".5"/><ellipse cx="40" cy="41" rx="4" ry="3" fill="#88bbff" opacity=".6"/><circle cx="37" cy="39" r="1.5" fill="#fff" opacity=".7"/><rect x="28" y="56" width="24" height="12" rx="6" fill="#c0d0e8"/><rect x="22" y="46" width="8" height="15" rx="4" fill="#c8d8f0"/><rect x="50" y="46" width="8" height="15" rx="4" fill="#c8d8f0"/><rect x="22" y="38" width="6" height="3" rx="1.5" fill="#4488ff" opacity=".6"/><rect x="52" y="38" width="6" height="3" rx="1.5" fill="#4488ff" opacity=".6"/></svg>'},

  {id:'samurai', label:'Samuray',
   svg:'<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="a1bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#1a0505"/><stop offset="100%" stop-color="#3d0000"/></linearGradient></defs><rect width="80" height="80" rx="20" fill="url(#a1bg)"/><path d="M20 5 L40 2 L60 5 L62 22 L40 28 L18 22 Z" fill="#8b0000" opacity=".9"/><path d="M22 6 L40 3.5 L58 6 L59 20 L40 25 L21 20 Z" fill="#cc0000" opacity=".5"/><circle cx="40" cy="8" r="3" fill="#ffd700"/><circle cx="40" cy="36" r="14" fill="#f5c99a"/><ellipse cx="35" cy="33" rx="3.5" ry="4" fill="#1a0505"/><ellipse cx="45" cy="33" rx="3.5" ry="4" fill="#1a0505"/><ellipse cx="35" cy="33" rx="2.2" ry="2.8" fill="#cc2200"/><ellipse cx="45" cy="33" rx="2.2" ry="2.8" fill="#cc2200"/><circle cx="35" cy="32" r="1" fill="#fff" opacity=".8"/><circle cx="45" cy="32" r="1" fill="#fff" opacity=".8"/><path d="M33 42 Q40 46 47 42" stroke="#8b0000" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M22 26 Q28 18 34 24" stroke="#8b0000" stroke-width="2.5" fill="none"/><path d="M58 26 Q52 18 46 24" stroke="#8b0000" stroke-width="2.5" fill="none"/><rect x="12" y="52" width="56" height="22" rx="8" fill="#8b0000"/><path d="M12 58 Q40 52 68 58" stroke="#cc0000" stroke-width="1.5" fill="none"/><line x1="8" y1="40" x2="72" y2="40" stroke="#cc0000" stroke-width="1" opacity=".3"/></svg>'},

  {id:'hacker', label:'Hacker',
   svg:'<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="a2bg" cx="50%" cy="50%"><stop offset="0%" stop-color="#001a00"/><stop offset="100%" stop-color="#000a00"/></radialGradient></defs><rect width="80" height="80" rx="20" fill="url(#a2bg)"/><text x="8" y="16" fill="#00ff41" font-size="7" font-family="monospace" opacity=".4">01101</text><text x="50" y="22" fill="#00ff41" font-size="6" font-family="monospace" opacity=".3">1010</text><text x="5" y="70" fill="#00ff41" font-size="6" font-family="monospace" opacity=".3">0110</text><text x="55" y="72" fill="#00ff41" font-size="7" font-family="monospace" opacity=".4">1001</text><circle cx="40" cy="35" r="15" fill="#0a200a"/><circle cx="40" cy="35" r="15" fill="none" stroke="#00ff41" stroke-width="1.2" opacity=".8"/><ellipse cx="34" cy="32" rx="4.5" ry="5" fill="#001a00"/><ellipse cx="46" cy="32" rx="4.5" ry="5" fill="#001a00"/><ellipse cx="34" cy="32" rx="3" ry="3.8" fill="#00ff41" opacity=".9"/><ellipse cx="46" cy="32" rx="3" ry="3.8" fill="#00ff41" opacity=".9"/><circle cx="34" cy="31" r="1.5" fill="#aaffaa" opacity=".9"/><circle cx="46" cy="31" r="1.5" fill="#aaffaa" opacity=".9"/><path d="M31 40 Q40 44 49 40" stroke="#00ff41" stroke-width="1.5" fill="none"/><rect x="28" y="25" width="24" height="5" rx="2.5" fill="#001a00" stroke="#00ff41" stroke-width=".8" opacity=".8"/><rect x="14" y="52" width="52" height="22" rx="8" fill="#0a200a" stroke="#00ff41" stroke-width="1"/><text x="22" y="66" fill="#00ff41" font-size="9" font-family="monospace">&gt;_run</text></svg>'},

  {id:'witch', label:'Cadı',
   svg:'<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="a3bg" cx="40%" cy="30%"><stop offset="0%" stop-color="#1a0a2e"/><stop offset="100%" stop-color="#0a0515"/></radialGradient></defs><rect width="80" height="80" rx="20" fill="url(#a3bg)"/><polygon points="40,2 24,28 56,28" fill="#2d1060"/><polygon points="40,2 24,28 56,28" fill="none" stroke="#9333ea" stroke-width="1.5"/><rect x="20" y="26" width="40" height="5" rx="2.5" fill="#7c3aed"/><circle cx="12" cy="20" r="2.5" fill="#a855f7" opacity=".7"/><circle cx="68" cy="28" r="2" fill="#e879f9" opacity=".8"/><circle cx="72" cy="15" r="1.5" fill="#fff" opacity=".5"/><circle cx="40" cy="42" r="13" fill="#f3d5b5"/><ellipse cx="35" cy="39" rx="3.2" ry="3.8" fill="#1a0a2e"/><ellipse cx="45" cy="39" rx="3.2" ry="3.8" fill="#1a0a2e"/><ellipse cx="35" cy="39" rx="2" ry="2.5" fill="#a855f7"/><ellipse cx="45" cy="39" rx="2" ry="2.5" fill="#a855f7"/><circle cx="35" cy="38" r="1" fill="#e0c0ff" opacity=".9"/><circle cx="45" cy="38" r="1" fill="#e0c0ff" opacity=".9"/><path d="M33 47 Q40 52 47 47" stroke="#7c3aed" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M30 34 Q26 28 28 24" stroke="#d4a0ff" stroke-width="1.5" fill="none"/><path d="M50 34 Q54 28 52 24" stroke="#d4a0ff" stroke-width="1.5" fill="none"/><circle cx="28" cy="22" r="3" fill="#7c3aed" opacity=".8"/><circle cx="52" cy="22" r="3" fill="#7c3aed" opacity=".8"/><rect x="14" y="56" width="52" height="20" rx="9" fill="#2d1060"/><path d="M14 62 Q40 56 66 62" stroke="#7c3aed" stroke-width="1.2" fill="none"/></svg>'},

  {id:'robot2', label:'Siber Robot',
   svg:'<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="a4bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#0f1729"/><stop offset="100%" stop-color="#050a14"/></linearGradient></defs><rect width="80" height="80" rx="20" fill="url(#a4bg)"/><rect x="22" y="14" width="36" height="28" rx="6" fill="#1a2840"/><rect x="22" y="14" width="36" height="28" rx="6" fill="none" stroke="#00d4ff" stroke-width="1.2"/><rect x="24" y="16" width="32" height="24" rx="5" fill="#0d1a2e"/><rect x="28" y="20" width="10" height="8" rx="3" fill="#00d4ff" opacity=".15"/><rect x="28" y="20" width="10" height="8" rx="3" fill="none" stroke="#00d4ff" stroke-width="1"/><rect x="42" y="20" width="10" height="8" rx="3" fill="#ff00aa" opacity=".15"/><rect x="42" y="20" width="10" height="8" rx="3" fill="none" stroke="#ff00aa" stroke-width="1"/><circle cx="33" cy="24" r="2.5" fill="#00d4ff" opacity=".9"/><circle cx="47" cy="24" r="2.5" fill="#ff00aa" opacity=".9"/><rect x="28" y="31" width="24" height="3" rx="1.5" fill="#00d4ff" opacity=".4"/><rect x="16" y="18" width="6" height="10" rx="3" fill="#1a2840" stroke="#00d4ff" stroke-width="1"/><rect x="58" y="18" width="6" height="10" rx="3" fill="#1a2840" stroke="#ff00aa" stroke-width="1"/><circle cx="19" cy="20" r="1.5" fill="#00d4ff"/><circle cx="61" cy="20" r="1.5" fill="#ff00aa"/><rect x="30" y="10" width="6" height="6" rx="3" fill="#1a2840" stroke="#00d4ff" stroke-width="1"/><circle cx="33" cy="13" r="2" fill="#00d4ff" opacity=".7"/><rect x="14" y="44" width="52" height="22" rx="7" fill="#1a2840"/><rect x="14" y="44" width="52" height="22" rx="7" fill="none" stroke="#00d4ff" stroke-width=".8" opacity=".5"/><rect x="20" y="49" width="18" height="4" rx="2" fill="#00d4ff" opacity=".5"/><rect x="42" y="49" width="18" height="4" rx="2" fill="#ff00aa" opacity=".5"/><rect x="24" y="56" width="32" height="3" rx="1.5" fill="#00d4ff" opacity=".25"/></svg>'},

  {id:'ninja2', label:'Gece Ninja',
   svg:'<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="a5bg" cx="50%" cy="40%"><stop offset="0%" stop-color="#0a0a0a"/><stop offset="100%" stop-color="#050505"/></radialGradient></defs><rect width="80" height="80" rx="20" fill="url(#a5bg)"/><path d="M15 20 Q40 8 65 20 L62 36 Q40 28 18 36 Z" fill="#111111"/><path d="M15 20 Q40 8 65 20" stroke="#00ffcc" stroke-width="1.5" fill="none" opacity=".7"/><circle cx="40" cy="36" r="14" fill="#1a1a1a"/><rect x="22" y="30" width="36" height="9" rx="4.5" fill="#0a0a0a"/><rect x="23" y="31" width="34" height="7" rx="3.5" fill="#111"/><ellipse cx="33" cy="34.5" rx="4" ry="3.5" fill="#0a0a0a"/><ellipse cx="47" cy="34.5" rx="4" ry="3.5" fill="#0a0a0a"/><ellipse cx="33" cy="34.5" rx="2.5" ry="2.2" fill="#00ffcc"/><ellipse cx="47" cy="34.5" rx="2.5" ry="2.2" fill="#00ffcc"/><circle cx="33" cy="33.5" r="1" fill="#aaffee" opacity=".9"/><circle cx="47" cy="33.5" r="1" fill="#aaffee" opacity=".9"/><line x1="28" y1="34.5" x2="22" y2="34.5" stroke="#00ffcc" stroke-width=".8" opacity=".4"/><line x1="52" y1="34.5" x2="58" y2="34.5" stroke="#00ffcc" stroke-width=".8" opacity=".4"/><rect x="14" y="52" width="52" height="22" rx="8" fill="#111"/><rect x="14" y="52" width="52" height="22" rx="8" fill="none" stroke="#00ffcc" stroke-width="1" opacity=".5"/><line x1="30" y1="52" x2="30" y2="74" stroke="#00ffcc" stroke-width=".6" opacity=".2"/><line x1="50" y1="52" x2="50" y2="74" stroke="#00ffcc" stroke-width=".6" opacity=".2"/></svg>'},

  {id:'explorer', label:'Kaşif',
   svg:'<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="a6bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#1a0f00"/><stop offset="100%" stop-color="#3d2200"/></linearGradient></defs><rect width="80" height="80" rx="20" fill="url(#a6bg)"/><path d="M18 26 Q40 16 62 26 L60 30 Q40 22 20 30 Z" fill="#5c3d11"/><path d="M16 28 Q40 18 64 28" stroke="#c8a465" stroke-width="2.5" fill="none" stroke-linecap="round"/><rect x="22" y="26" width="36" height="5" rx="2.5" fill="#8b5e2a"/><circle cx="40" cy="42" r="15" fill="#f4c17a"/><path d="M29 32 Q28 26 32 24" stroke="#c8a465" stroke-width="2" fill="none"/><path d="M51 32 Q52 26 48 24" stroke="#c8a465" stroke-width="2" fill="none"/><ellipse cx="35" cy="39" rx="3.5" ry="4" fill="#3d2200"/><ellipse cx="45" cy="39" rx="3.5" ry="4" fill="#3d2200"/><ellipse cx="35" cy="39" rx="2.2" ry="2.6" fill="#8b4513"/><ellipse cx="45" cy="39" rx="2.2" ry="2.6" fill="#8b4513"/><circle cx="35" cy="38" r="1" fill="#fff" opacity=".8"/><circle cx="45" cy="38" r="1" fill="#fff" opacity=".8"/><path d="M33 48 Q40 53 47 48" stroke="#8b4513" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M28 44 Q24 42 24 46 Q24 50 28 50" stroke="#f4c17a" stroke-width="2" fill="none"/><path d="M52 44 Q56 42 56 46 Q56 50 52 50" stroke="#f4c17a" stroke-width="2" fill="none"/><rect x="14" y="58" width="52" height="18" rx="8" fill="#5c3d11"/></svg>'},

  {id:'mage', label:'Büyü Ustası',
   svg:'<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="a7bg" cx="50%" cy="30%"><stop offset="0%" stop-color="#120028"/><stop offset="100%" stop-color="#06000f"/></radialGradient></defs><rect width="80" height="80" rx="20" fill="url(#a7bg)"/><polygon points="40,3 26,30 54,30" fill="#4a0080"/><polygon points="40,3 26,30 54,30" fill="none" stroke="#d946ef" stroke-width="1.5"/><circle cx="40" cy="3" r="3" fill="#d946ef"/><circle cx="22" cy="14" r="2" fill="#a855f7" opacity=".8"/><circle cx="58" cy="18" r="2.5" fill="#d946ef" opacity=".7"/><circle cx="12" cy="38" r="1.5" fill="#e879f9" opacity=".6"/><circle cx="68" cy="44" r="1.5" fill="#a855f7" opacity=".5"/><circle cx="40" cy="43" r="14" fill="#2a0045"/><path d="M28 38 Q32 30 36 36" stroke="#d946ef" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M52 38 Q48 30 44 36" stroke="#d946ef" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="33" cy="39" r="4" fill="#120028"/><circle cx="47" cy="39" r="4" fill="#120028"/><circle cx="33" cy="39" r="2.5" fill="#d946ef" opacity=".8"/><circle cx="47" cy="39" r="2.5" fill="#a855f7" opacity=".8"/><circle cx="32" cy="38" r="1.2" fill="#f5d0fe" opacity=".9"/><circle cx="46" cy="38" r="1.2" fill="#f5d0fe" opacity=".9"/><path d="M33 49 Q40 54 47 49" stroke="#d946ef" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="14" y="58" width="52" height="19" rx="9" fill="#3b0066"/><circle cx="22" cy="67" r="2" fill="#d946ef" opacity=".6"/><circle cx="58" cy="67" r="2" fill="#a855f7" opacity=".6"/><line x1="26" y1="67" x2="54" y2="67" stroke="#d946ef" stroke-width="1" opacity=".3"/></svg>'},

  {id:'detective', label:'Dedektif',
   svg:'<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="a8bg" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#0f0f0f"/><stop offset="100%" stop-color="#1a1a1a"/></linearGradient></defs><rect width="80" height="80" rx="20" fill="url(#a8bg)"/><path d="M14 24 Q40 12 66 24 L64 28 Q40 17 16 28 Z" fill="#1a1a1a"/><path d="M13 25 Q40 13 67 25" stroke="#888" stroke-width="3" fill="none"/><rect x="20" y="23" width="40" height="6" rx="3" fill="#333"/><path d="M26 22 Q26 16 40 15 Q54 16 54 22" fill="#222"/><path d="M26 22 Q26 16 40 15 Q54 16 54 22" fill="none" stroke="#555" stroke-width="1.2"/><circle cx="40" cy="40" r="13" fill="#d4a97a"/><rect x="26" y="32" width="28" height="5" rx="2.5" fill="#1a1a1a"/><ellipse cx="34" cy="36" rx="4" ry="3.5" fill="#0f0f0f"/><ellipse cx="46" cy="36" rx="4" ry="3.5" fill="#0f0f0f"/><ellipse cx="34" cy="36" rx="2.5" ry="2.2" fill="#8b6914"/><ellipse cx="46" cy="36" rx="2.5" ry="2.2" fill="#8b6914"/><circle cx="34" cy="35" r="1" fill="#fff" opacity=".7"/><circle cx="46" cy="35" r="1" fill="#fff" opacity=".7"/><path d="M34 46 Q40 50 46 46" stroke="#8b4513" stroke-width="1.8" fill="none" stroke-linecap="round"/><rect x="13" y="55" width="54" height="20" rx="8" fill="#1a1a1a"/><path d="M13 62 Q40 57 67 62" stroke="#555" stroke-width="1.2" fill="none"/><path d="M18 60 Q22 56 18 68" stroke="#444" stroke-width="1.5" fill="none"/></svg>'},

  {id:'pilot', label:'Pilot',
   svg:'<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="a9bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#001a33"/><stop offset="100%" stop-color="#003366"/></linearGradient></defs><rect width="80" height="80" rx="20" fill="url(#a9bg)"/><path d="M20 22 Q40 14 60 22 L58 28 Q40 21 22 28 Z" fill="#003366"/><path d="M18 23 Q40 14 62 23" stroke="#4488cc" stroke-width="2.5" fill="none"/><circle cx="40" cy="18" r="3" fill="#ffd700"/><rect x="20" y="21" width="40" height="6" rx="3" fill="#004080"/><circle cx="40" cy="40" r="14" fill="#e8c99a"/><ellipse cx="34" cy="36" rx="4" ry="4.5" fill="#001a33"/><ellipse cx="46" cy="36" rx="4" ry="4.5" fill="#001a33"/><ellipse cx="34" cy="36" rx="2.5" ry="3" fill="#1a66cc"/><ellipse cx="46" cy="36" rx="2.5" ry="3" fill="#1a66cc"/><circle cx="34" cy="35" r="1.2" fill="#aaccff" opacity=".9"/><circle cx="46" cy="35" r="1.2" fill="#aaccff" opacity=".9"/><path d="M33 46 Q40 51 47 46" stroke="#663300" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M30 33 Q26 26 30 22" stroke="#e8c99a" stroke-width="1.8" fill="#003366"/><path d="M50 33 Q54 26 50 22" stroke="#e8c99a" stroke-width="1.8" fill="#003366"/><rect x="13" y="56" width="54" height="20" rx="8" fill="#003366"/><path d="M22 62 L28 58 L34 62 L40 58 L46 62 L52 58 L58 62" stroke="#4488cc" stroke-width="1.2" fill="none" opacity=".6"/><circle cx="40" cy="67" r="2.5" fill="#ffd700" opacity=".7"/></svg>'},

  {id:'queen', label:'Kraliçe',
   svg:'<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="aabg" cx="50%" cy="30%"><stop offset="0%" stop-color="#1a0a00"/><stop offset="100%" stop-color="#3d1a00"/></radialGradient></defs><rect width="80" height="80" rx="20" fill="url(#aabg)"/><path d="M22 26 L28 10 L40 18 L52 10 L58 26 L50 24 L40 30 L30 24 Z" fill="#b8860b"/><path d="M22 26 L28 10 L40 18 L52 10 L58 26 L50 24 L40 30 L30 24 Z" fill="none" stroke="#ffd700" stroke-width="1.2"/><circle cx="28" cy="10" r="3" fill="#ff4444"/><circle cx="40" cy="18" r="3" fill="#4444ff"/><circle cx="52" cy="10" r="3" fill="#44ff44"/><circle cx="40" cy="40" r="14" fill="#f5c17a"/><ellipse cx="35" cy="37" rx="3.5" ry="4" fill="#1a0a00"/><ellipse cx="45" cy="37" rx="3.5" ry="4" fill="#1a0a00"/><ellipse cx="35" cy="37" rx="2.2" ry="2.6" fill="#b8860b"/><ellipse cx="45" cy="37" rx="2.2" ry="2.6" fill="#b8860b"/><circle cx="35" cy="36" r="1" fill="#fffde0" opacity=".9"/><circle cx="45" cy="36" r="1" fill="#fffde0" opacity=".9"/><path d="M33 46 Q40 51 47 46" stroke="#8b5e2a" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M28 32 Q22 26 24 20" stroke="#f5c17a" stroke-width="1.8" fill="none"/><path d="M52 32 Q58 26 56 20" stroke="#f5c17a" stroke-width="1.8" fill="none"/><rect x="14" y="56" width="52" height="20" rx="8" fill="#b8860b"/><path d="M14 62 Q40 56 66 62" stroke="#ffd700" stroke-width="1.2" fill="none"/><circle cx="25" cy="67" r="2" fill="#ffd700" opacity=".7"/><circle cx="40" cy="67" r="2.5" fill="#ffd700" opacity=".8"/><circle cx="55" cy="67" r="2" fill="#ffd700" opacity=".7"/></svg>'},

  {id:'scientist', label:'Bilim İnsanı',
   svg:'<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="abbg" cx="50%" cy="40%"><stop offset="0%" stop-color="#001a1a"/><stop offset="100%" stop-color="#00332a"/></radialGradient></defs><rect width="80" height="80" rx="20" fill="url(#abbg)"/><path d="M28 8 L28 22 L20 36 Q20 44 40 44 Q60 44 60 36 L52 22 L52 8 Z" fill="#0a2a2a" stroke="#00cc99" stroke-width="1.2"/><ellipse cx="34" cy="16" rx="4" ry="5" fill="#00cc99" opacity=".2"/><ellipse cx="46" cy="16" rx="4" ry="5" fill="#00cc99" opacity=".2"/><ellipse cx="34" cy="16" rx="3" ry="4" fill="none" stroke="#00cc99" stroke-width="1"/><ellipse cx="46" cy="16" rx="3" ry="4" fill="none" stroke="#00cc99" stroke-width="1"/><circle cx="40" cy="42" r="13" fill="#c8e8e0"/><ellipse cx="35" cy="39" rx="3.5" ry="4" fill="#001a1a"/><ellipse cx="45" cy="39" rx="3.5" ry="4" fill="#001a1a"/><ellipse cx="35" cy="39" rx="2.2" ry="2.6" fill="#00cc99"/><ellipse cx="45" cy="39" rx="2.2" ry="2.6" fill="#00cc99"/><circle cx="35" cy="38" r="1" fill="#aaffee" opacity=".9"/><circle cx="45" cy="38" r="1" fill="#aaffee" opacity=".9"/><path d="M33 48 Q40 53 47 48" stroke="#00664d" stroke-width="1.8" fill="none" stroke-linecap="round"/><rect x="13" y="57" width="54" height="19" rx="8" fill="#0a2a2a"/><rect x="13" y="57" width="54" height="19" rx="8" fill="none" stroke="#00cc99" stroke-width="1"/><text x="22" y="70" fill="#00cc99" font-size="9" font-family="monospace">H₂O</text><circle cx="56" cy="66" r="4" fill="none" stroke="#00cc99" stroke-width="1"/><line x1="53" y1="63" x2="59" y2="69" stroke="#00cc99" stroke-width="1.2"/></svg>'},

  {id:'doktor', label:'Doktor',
   svg:'<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="d1bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#e8f4ff"/><stop offset="100%" stop-color="#c8e8ff"/></linearGradient></defs><rect width="80" height="80" rx="20" fill="url(#d1bg)"/><circle cx="40" cy="32" r="14" fill="#f5d5b0"/><ellipse cx="35" cy="29" rx="3" ry="3.5" fill="#1a0a00"/><ellipse cx="45" cy="29" rx="3" ry="3.5" fill="#1a0a00"/><ellipse cx="35" cy="29" rx="1.8" ry="2.2" fill="#3366cc"/><ellipse cx="45" cy="29" rx="1.8" ry="2.2" fill="#3366cc"/><circle cx="35" cy="28" r=".9" fill="#fff" opacity=".8"/><circle cx="45" cy="28" r=".9" fill="#fff" opacity=".8"/><path d="M33 38 Q40 43 47 38" stroke="#8b4513" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M28 20 Q28 14 40 13 Q52 14 52 20" fill="#f0f0f0" stroke="#ccc" stroke-width="1"/><rect x="14" y="48" width="52" height="28" rx="9" fill="#ffffff"/><rect x="14" y="48" width="52" height="28" rx="9" fill="none" stroke="#3399ff" stroke-width="1.5"/><line x1="40" y1="52" x2="40" y2="72" stroke="#ff3333" stroke-width="2.5" stroke-linecap="round"/><line x1="30" y1="62" x2="50" y2="62" stroke="#ff3333" stroke-width="2.5" stroke-linecap="round"/><path d="M22 50 Q20 46 24 44 Q28 42 30 46" stroke="#aaaaaa" stroke-width="1.5" fill="none"/><circle cx="26" cy="44" r="2" fill="#aaaaaa" opacity=".6"/></svg>'},

  {id:'muhendis', label:'Mühendis',
   svg:'<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="d2bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#1a1a2e"/><stop offset="100%" stop-color="#16213e"/></linearGradient></defs><rect width="80" height="80" rx="20" fill="url(#d2bg)"/><path d="M24 22 L24 34 L32 40 L40 38 L48 40 L56 34 L56 22 Q48 16 40 15 Q32 16 24 22Z" fill="#2a3a5e"/><path d="M24 22 L56 22" stroke="#4a6a9e" stroke-width="1.2"/><circle cx="40" cy="32" r="13" fill="#e8c89a"/><ellipse cx="35" cy="29" rx="3" ry="3.5" fill="#1a1a2e"/><ellipse cx="45" cy="29" rx="3" ry="3.5" fill="#1a1a2e"/><ellipse cx="35" cy="29" rx="1.8" ry="2.2" fill="#4a8aff"/><ellipse cx="45" cy="29" rx="1.8" ry="2.2" fill="#4a8aff"/><circle cx="35" cy="28" r=".9" fill="#aaccff" opacity=".9"/><circle cx="45" cy="28" r=".9" fill="#aaccff" opacity=".9"/><path d="M33 37 Q40 42 47 37" stroke="#663300" stroke-width="1.8" fill="none" stroke-linecap="round"/><rect x="14" y="52" width="52" height="24" rx="8" fill="#2a3a5e"/><path d="M22 58 L58 58" stroke="#4a6a9e" stroke-width="1"/><path d="M24 64 L30 60 L36 64 L42 60 L48 64 L54 60" stroke="#4a8aff" stroke-width="1.2" fill="none" opacity=".7"/><circle cx="58" cy="56" r="4" fill="none" stroke="#ffa500" stroke-width="1.5"/><path d="M55 56 L58 53 L61 56" stroke="#ffa500" stroke-width="1.2" fill="none"/></svg>'},

  {id:'ogretmen', label:'Öğretmen',
   svg:'<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="d3bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fff8ee"/><stop offset="100%" stop-color="#ffeedd"/></linearGradient></defs><rect width="80" height="80" rx="20" fill="url(#d3bg)"/><circle cx="40" cy="30" r="13" fill="#f5c17a"/><path d="M28 18 Q28 12 40 11 Q52 12 52 18" fill="#8b4513" stroke="#663300" stroke-width="1"/><ellipse cx="35" cy="27" rx="3" ry="3.5" fill="#1a0a00"/><ellipse cx="45" cy="27" rx="3" ry="3.5" fill="#1a0a00"/><ellipse cx="35" cy="27" rx="1.8" ry="2.2" fill="#cc6600"/><ellipse cx="45" cy="27" rx="1.8" ry="2.2" fill="#cc6600"/><circle cx="35" cy="26" r=".9" fill="#fff" opacity=".8"/><circle cx="45" cy="26" r=".9" fill="#fff" opacity=".8"/><path d="M33 35 Q40 40 47 35" stroke="#8b4513" stroke-width="1.8" fill="none" stroke-linecap="round"/><rect x="14" y="46" width="52" height="28" rx="9" fill="#1a6644"/><rect x="18" y="50" width="44" height="20" rx="4" fill="#1d7a50" opacity=".6"/><line x1="22" y1="56" x2="42" y2="56" stroke="#ffffff" stroke-width="1.5" opacity=".8"/><line x1="22" y1="61" x2="36" y2="61" stroke="#ffffff" stroke-width="1.5" opacity=".6"/><circle cx="54" cy="60" r="5" fill="#ffdd44" opacity=".9"/><line x1="54" y1="55" x2="54" y2="58" stroke="#1a6644" stroke-width="1.5"/><line x1="51" y1="57" x2="53" y2="59" stroke="#1a6644" stroke-width="1.5"/></svg>'},

  {id:'avukat', label:'Avukat',
   svg:'<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="d4bg" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#0a0a14"/><stop offset="100%" stop-color="#14141e"/></linearGradient></defs><rect width="80" height="80" rx="20" fill="url(#d4bg)"/><circle cx="40" cy="31" r="13" fill="#e8c890"/><path d="M28 20 Q28 14 40 13 Q52 14 52 20" fill="#111111" stroke="#222" stroke-width="1"/><path d="M30 20 Q30 16 40 15 Q50 16 50 20" fill="#1a1a1a"/><ellipse cx="35" cy="28" rx="3" ry="3.5" fill="#0a0a14"/><ellipse cx="45" cy="28" rx="3" ry="3.5" fill="#0a0a14"/><ellipse cx="35" cy="28" rx="1.8" ry="2.2" fill="#667788"/><ellipse cx="45" cy="28" rx="1.8" ry="2.2" fill="#667788"/><circle cx="35" cy="27" r=".9" fill="#bbccdd" opacity=".9"/><circle cx="45" cy="27" r=".9" fill="#bbccdd" opacity=".9"/><path d="M33 37 Q40 42 47 37" stroke="#663300" stroke-width="1.8" fill="none" stroke-linecap="round"/><rect x="14" y="46" width="52" height="28" rx="9" fill="#111111"/><rect x="14" y="46" width="52" height="28" rx="9" fill="none" stroke="#888" stroke-width="1"/><rect x="20" y="52" width="14" height="16" rx="2" fill="#2a2a3a"/><rect x="36" y="52" width="9" height="16" rx="2" fill="#2a2a3a"/><rect x="47" y="52" width="9" height="16" rx="2" fill="#2a2a3a"/><line x1="20" y1="60" x2="34" y2="60" stroke="#555" stroke-width=".8"/><path d="M58 50 L58 58 L54 62 L58 66 L62 62 L58 58" fill="none" stroke="#ffd700" stroke-width="1.5"/></svg>'},

  {id:'sporcu', label:'Sporcu',
   svg:'<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="d5bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#ff6600"/><stop offset="100%" stop-color="#cc3300"/></linearGradient></defs><rect width="80" height="80" rx="20" fill="url(#d5bg)"/><path d="M24 22 Q40 14 56 22 L54 28 Q40 20 26 28 Z" fill="#cc4400"/><path d="M22 23 Q40 14 58 23" stroke="#ffaa44" stroke-width="2.5" fill="none"/><circle cx="40" cy="34" r="13" fill="#f5c080"/><ellipse cx="35" cy="31" rx="3" ry="3.5" fill="#1a0a00"/><ellipse cx="45" cy="31" rx="3" ry="3.5" fill="#1a0a00"/><ellipse cx="35" cy="31" rx="1.8" ry="2.2" fill="#cc3300"/><ellipse cx="45" cy="31" rx="1.8" ry="2.2" fill="#cc3300"/><circle cx="35" cy="30" r=".9" fill="#fff" opacity=".8"/><circle cx="45" cy="30" r=".9" fill="#fff" opacity=".8"/><path d="M33 39 Q40 44 47 39" stroke="#663300" stroke-width="1.8" fill="none" stroke-linecap="round"/><rect x="14" y="50" width="52" height="26" rx="8" fill="#cc4400"/><path d="M14 58 Q40 52 66 58" stroke="#ff8833" stroke-width="1.2" fill="none"/><rect x="24" y="55" width="32" height="5" rx="2.5" fill="#ff7722" opacity=".5"/><circle cx="22" cy="64" r="3" fill="#ffcc00" opacity=".8"/><circle cx="40" cy="66" r="3.5" fill="#ffcc00" opacity=".9"/><circle cx="58" cy="64" r="3" fill="#ffcc00" opacity=".8"/></svg>'},

  {id:'asci', label:'Aşçı',
   svg:'<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="d6bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fff5e6"/><stop offset="100%" stop-color="#ffeedd"/></linearGradient></defs><rect width="80" height="80" rx="20" fill="url(#d6bg)"/><ellipse cx="40" cy="18" rx="14" ry="10" fill="#fff"/><ellipse cx="40" cy="20" rx="13" ry="8" fill="#f8f8f8" stroke="#ddd" stroke-width="1"/><circle cx="40" cy="30" r="13" fill="#f5c17a"/><ellipse cx="35" cy="27" rx="3" ry="3.5" fill="#1a0a00"/><ellipse cx="45" cy="27" rx="3" ry="3.5" fill="#1a0a00"/><ellipse cx="35" cy="27" rx="1.8" ry="2.2" fill="#884400"/><ellipse cx="45" cy="27" rx="1.8" ry="2.2" fill="#884400"/><circle cx="35" cy="26" r=".9" fill="#fff" opacity=".8"/><circle cx="45" cy="26" r=".9" fill="#fff" opacity=".8"/><path d="M33 35 Q40 40 47 35" stroke="#884400" stroke-width="1.8" fill="none" stroke-linecap="round"/><rect x="14" y="46" width="52" height="28" rx="9" fill="#ffffff" stroke="#ddd" stroke-width="1.5"/><path d="M24 52 Q28 48 32 52 Q36 56 40 52 Q44 48 48 52 Q52 56 56 52" stroke="#ff6633" stroke-width="2" fill="none"/><ellipse cx="40" cy="64" rx="12" ry="5" fill="#ff9944" opacity=".3"/><circle cx="40" cy="59" r="3" fill="#ff6622" opacity=".7"/></svg>'},

  {id:'muzisyen', label:'Müzisyen',
   svg:'<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="d7bg" cx="50%" cy="40%"><stop offset="0%" stop-color="#1a0033"/><stop offset="100%" stop-color="#0a001a"/></radialGradient></defs><rect width="80" height="80" rx="20" fill="url(#d7bg)"/><path d="M22 24 Q22 14 40 13 Q58 14 58 24 L56 28 Q40 22 24 28 Z" fill="#2a0044"/><path d="M20 25 Q40 14 60 25" stroke="#cc44ff" stroke-width="2" fill="none"/><circle cx="40" cy="34" r="13" fill="#f0c8a0"/><ellipse cx="35" cy="31" rx="3" ry="3.5" fill="#1a0033"/><ellipse cx="45" cy="31" rx="3" ry="3.5" fill="#1a0033"/><ellipse cx="35" cy="31" rx="1.8" ry="2.2" fill="#9933cc"/><ellipse cx="45" cy="31" rx="1.8" ry="2.2" fill="#9933cc"/><circle cx="35" cy="30" r=".9" fill="#ddaaff" opacity=".9"/><circle cx="45" cy="30" r=".9" fill="#ddaaff" opacity=".9"/><path d="M33 39 Q40 44 47 39" stroke="#6600aa" stroke-width="1.8" fill="none" stroke-linecap="round"/><rect x="14" y="50" width="52" height="26" rx="8" fill="#2a0044"/><circle cx="26" cy="63" r="5" fill="#1a0033" stroke="#cc44ff" stroke-width="1.2"/><circle cx="26" cy="63" r="3" fill="#cc44ff" opacity=".5"/><path d="M31 58 L31 63"/><line x1="31" y1="56" x2="31" y2="64" stroke="#cc44ff" stroke-width="1.5"/><line x1="38" y1="54" x2="38" y2="70" stroke="#cc44ff" stroke-width="1" opacity=".5"/><line x1="44" y1="56" x2="44" y2="70" stroke="#cc44ff" stroke-width="1" opacity=".5"/><line x1="50" y1="58" x2="50" y2="70" stroke="#cc44ff" stroke-width="1" opacity=".5"/><line x1="56" y1="60" x2="56" y2="70" stroke="#cc44ff" stroke-width="1" opacity=".5"/></svg>'},

  {id:'mimar', label:'Mimar',
   svg:'<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="d8bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#1a1a2e"/><stop offset="100%" stop-color="#0f1a2e"/></linearGradient></defs><rect width="80" height="80" rx="20" fill="url(#d8bg)"/><circle cx="40" cy="30" r="13" fill="#e8c890"/><path d="M27 18 Q27 12 40 11 Q53 12 53 18 L51 20 Q40 15 29 20 Z" fill="#ffdd44"/><path d="M27 18 L53 18" stroke="#ffa500" stroke-width="1.5"/><ellipse cx="35" cy="27" rx="3" ry="3.5" fill="#1a1a2e"/><ellipse cx="45" cy="27" rx="3" ry="3.5" fill="#1a1a2e"/><ellipse cx="35" cy="27" rx="1.8" ry="2.2" fill="#336699"/><ellipse cx="45" cy="27" rx="1.8" ry="2.2" fill="#336699"/><circle cx="35" cy="26" r=".9" fill="#aaccee" opacity=".9"/><circle cx="45" cy="26" r=".9" fill="#aaccee" opacity=".9"/><path d="M33 35 Q40 40 47 35" stroke="#663300" stroke-width="1.8" fill="none" stroke-linecap="round"/><rect x="14" y="46" width="52" height="28" rx="9" fill="#1a2a4a"/><path d="M20 68 L20 52 L30 52 L30 62 L38 62 L38 56 L46 56 L46 62 L54 62 L54 52 L60 52 L60 68 Z" fill="none" stroke="#4488cc" stroke-width="1.2"/><line x1="20" y1="68" x2="60" y2="68" stroke="#4488cc" stroke-width="1.5"/><line x1="40" y1="48" x2="40" y2="52" stroke="#ffdd44" stroke-width="1" opacity=".6"/></svg>'},

  {id:'gazeteci', label:'Gazeteci',
   svg:'<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="d9bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#1a0a00"/><stop offset="100%" stop-color="#2a1400"/></linearGradient></defs><rect width="80" height="80" rx="20" fill="url(#d9bg)"/><circle cx="40" cy="30" r="13" fill="#f5c880"/><path d="M27 20 Q27 12 40 11 Q53 12 53 20 L51 22 Q44 18 36 18 L29 22 Z" fill="#3d2200"/><path d="M27 20 L53 20" stroke="#8b4513" stroke-width="1.5"/><ellipse cx="35" cy="27" rx="3" ry="3.5" fill="#1a0a00"/><ellipse cx="45" cy="27" rx="3" ry="3.5" fill="#1a0a00"/><ellipse cx="35" cy="27" rx="1.8" ry="2.2" fill="#884400"/><ellipse cx="45" cy="27" rx="1.8" ry="2.2" fill="#884400"/><circle cx="35" cy="26" r=".9" fill="#fff" opacity=".8"/><circle cx="45" cy="26" r=".9" fill="#fff" opacity=".8"/><path d="M33 36 Q40 41 47 36" stroke="#663300" stroke-width="1.8" fill="none" stroke-linecap="round"/><rect x="14" y="46" width="52" height="28" rx="9" fill="#2a1a00"/><rect x="18" y="50" width="44" height="20" rx="3" fill="#fff" opacity=".9"/><line x1="22" y1="55" x2="44" y2="55" stroke="#333" stroke-width="1.5"/><line x1="22" y1="59" x2="40" y2="59" stroke="#333" stroke-width="1"/><line x1="22" y1="63" x2="36" y2="63" stroke="#333" stroke-width="1"/><rect x="46" y="53" width="12" height="9" rx="1.5" fill="#3366cc" opacity=".7"/><text x="48" y="61" fill="#fff" font-size="7" font-family="sans-serif">📷</text></svg>'},

  {id:'finansci', label:'Finansçı',
   svg:'<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="d10bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#001a0a"/><stop offset="100%" stop-color="#002a10"/></linearGradient></defs><rect width="80" height="80" rx="20" fill="url(#d10bg)"/><circle cx="40" cy="30" r="13" fill="#e8d0a0"/><path d="M27 18 Q27 12 40 11 Q53 12 53 18" fill="#1a2a1a" stroke="#333" stroke-width="1"/><path d="M29 18 Q29 14 40 13 Q51 14 51 18" fill="#2a3a2a"/><ellipse cx="35" cy="27" rx="3" ry="3.5" fill="#001a0a"/><ellipse cx="45" cy="27" rx="3" ry="3.5" fill="#001a0a"/><ellipse cx="35" cy="27" rx="1.8" ry="2.2" fill="#007733"/><ellipse cx="45" cy="27" rx="1.8" ry="2.2" fill="#007733"/><circle cx="35" cy="26" r=".9" fill="#aaffcc" opacity=".9"/><circle cx="45" cy="26" r=".9" fill="#aaffcc" opacity=".9"/><path d="M33 36 Q40 41 47 36" stroke="#554400" stroke-width="1.8" fill="none" stroke-linecap="round"/><rect x="14" y="46" width="52" height="28" rx="9" fill="#1a2a1a"/><rect x="14" y="46" width="52" height="28" rx="9" fill="none" stroke="#00aa44" stroke-width="1"/><rect x="20" y="54" width="6" height="10" rx="1.5" fill="#00aa44" opacity=".6"/><rect x="29" y="50" width="6" height="14" rx="1.5" fill="#00aa44" opacity=".8"/><rect x="38" y="52" width="6" height="12" rx="1.5" fill="#00cc55" opacity=".9"/><rect x="47" y="48" width="6" height="16" rx="1.5" fill="#00ff66" opacity=".9"/><polyline points="20,54 32,50 41,52 50,48" stroke="#00ff66" stroke-width="1.5" fill="none"/><circle cx="50" cy="48" r="2" fill="#00ff66"/></svg>'},

  {id:'psikolog', label:'Psikolog',
   svg:'<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="d11bg" cx="50%" cy="40%"><stop offset="0%" stop-color="#1a0a2e"/><stop offset="100%" stop-color="#0f0520"/></radialGradient></defs><rect width="80" height="80" rx="20" fill="url(#d11bg)"/><circle cx="40" cy="30" r="13" fill="#f0c8b0"/><path d="M28 18 Q32 10 40 9 Q48 10 52 18 Q50 22 44 21 Q40 20 36 21 Q30 22 28 18Z" fill="#4a0080" stroke="#6a00aa" stroke-width="1"/><ellipse cx="35" cy="27" rx="3" ry="3.5" fill="#1a0a2e"/><ellipse cx="45" cy="27" rx="3" ry="3.5" fill="#1a0a2e"/><ellipse cx="35" cy="27" rx="1.8" ry="2.2" fill="#7733cc"/><ellipse cx="45" cy="27" rx="1.8" ry="2.2" fill="#7733cc"/><circle cx="35" cy="26" r=".9" fill="#ddaaff" opacity=".9"/><circle cx="45" cy="26" r=".9" fill="#ddaaff" opacity=".9"/><path d="M33 36 Q40 42 47 36" stroke="#4a0080" stroke-width="1.8" fill="none" stroke-linecap="round"/><rect x="14" y="46" width="52" height="28" rx="9" fill="#2a1044"/><path d="M24 52 Q24 60 32 60 Q40 60 40 52 Q40 60 48 60 Q56 60 56 52" stroke="#aa66ff" stroke-width="1.5" fill="none"/><circle cx="40" cy="64" r="5" fill="none" stroke="#aa66ff" stroke-width="1.2"/><line x1="40" y1="59" x2="40" y2="62" stroke="#aa66ff" stroke-width="1.2"/><line x1="38" y1="60.5" x2="42" y2="60.5" stroke="#aa66ff" stroke-width="1.2"/></svg>'},
];

/* ── ROZETLER (30) ── */
var BADGES = [
  {id:'b1', name:'İlk Adım',           e:'🎯', d:'İlk hedefinizi oluşturdunuz',           f:function(s){return s.goals.length>=1}},
  {id:'b2', name:'Hedef Avcısı',        e:'🏹', d:'5 hedef oluşturdunuz',                  f:function(s){return s.goals.length>=5}},
  {id:'b3', name:'Hedef Ustası',        e:'🥇', d:'10 hedef oluşturdunuz',                 f:function(s){return s.goals.length>=10}},
  {id:'b4', name:'Hedef İmparatorluğu', e:'👑', d:'20 hedef oluşturdunuz',                 f:function(s){return s.goals.length>=20}},
  {id:'b5', name:'Mega Planlayıcı',     e:'🚀', d:'50 hedef oluşturdunuz',                 f:function(s){return s.goals.length>=50}},
  {id:'b6', name:'Başarı',              e:'✅', d:'İlk hedefinizi tamamladınız',           f:function(s){return cDone(s)>=1}},
  {id:'b7', name:'Kararlı',             e:'💪', d:'5 hedef tamamladınız',                  f:function(s){return cDone(s)>=5}},
  {id:'b8', name:'Efsane',              e:'🏆', d:'10 hedef tamamladınız',                 f:function(s){return cDone(s)>=10}},
  {id:'b9', name:'Zafer Savaşçısı',     e:'⚔️', d:'20 hedef tamamladınız',                f:function(s){return cDone(s)>=20}},
  {id:'b10',name:'Yarı Yüzyıl',         e:'🌟', d:'50 hedef tamamladınız',                 f:function(s){return cDone(s)>=50}},
  {id:'b11',name:'100 Zafer',           e:'👸', d:'100 hedef tamamladınız',                f:function(s){return cDone(s)>=100}},
  {id:'b12',name:'Organizatör',         e:'📁', d:'İlk kategorinizi oluşturdunuz',         f:function(s){return s.cats.length>=1}},
  {id:'b13',name:'Sistem Yapıcı',       e:'📊', d:'5 kategori oluşturdunuz',               f:function(s){return s.cats.length>=5}},
  {id:'b14',name:'Kategori Uzmanı',     e:'🗂️', d:'10 kategori oluşturdunuz',             f:function(s){return s.cats.length>=10}},
  {id:'b15',name:'Düzenli',             e:'🔥', d:'3 hedefi aynı günde tamamladınız',      f:function(s){return todayDone(s)>=3}},
  {id:'b16',name:'Haftalık Kral',       e:'🎖️', d:'7 hedef tamamladınız',                 f:function(s){return cDone(s)>=7}},
  {id:'b17',name:'Aylık Devler',        e:'💥', d:'30 hedef tamamladınız',                 f:function(s){return cDone(s)>=30}},
  {id:'b18',name:'Mükemmeliyetçi',      e:'⭐', d:'Bir kategorinin tümünü tamamladınız',   f:function(s){return catFull(s)>=1}},
  {id:'b19',name:'Kusursuzluk Ustası',  e:'✨', d:'3 kategorinin tümünü tamamladınız',     f:function(s){return catFull(s)>=3}},
  {id:'b20',name:'Hız Canavarı',        e:'⚡', d:'5 hedefi 1 günde tamamladınız',         f:function(s){return todayDone(s)>=5}},
  {id:'b21',name:'Geri Dönüş',          e:'🔄', d:'Bekleyen hedefi tamamladınız',          f:function(s){return s.goals.some(function(g){return g.wasAban&&g.st==='completed'})}},
  {id:'b22',name:'Erken Kuş',           e:'🌅', d:'Bitiş tarihinden önce tamamladınız',    f:function(s){return s.goals.some(function(g){return g.early})}},
  {id:'b23',name:'Azimli',              e:'🦾', d:'15 hedef tamamladınız',                 f:function(s){return cDone(s)>=15}},
  {id:'b24',name:'Vizyon Sahibi',       e:'🔭', d:'30 hedef oluşturdunuz',                 f:function(s){return s.goals.length>=30}},
  {id:'b25',name:'Planlama Gurusu',     e:'📋', d:'5 farklı kategoride hedef oluşturdunuz',f:function(s){return new Set(s.goals.map(function(g){return g.cat}).filter(Boolean)).size>=5}},
  {id:'b26',name:'İlk Haftam',          e:'📅', d:'İlk gün hedef tamamladınız',            f:function(s){return cDone(s)>=1}},
  {id:'b27',name:'Motivasyon Bombası',  e:'💣', d:'Aynı günde 3 hedef eklediniz',          f:function(s){return todayAdded(s)>=3}},
  {id:'b28',name:'Süper Kahraman',      e:'🦸', d:'25 hedef tamamladınız',                 f:function(s){return cDone(s)>=25}},
  {id:'b29',name:'Efsanevi Koşucu',     e:'🏃', d:'%75 başarı oranına ulaştınız',          f:function(s){var t=s.goals.length,d=cDone(s);return t>0&&d/t>=.75}},
  {id:'b30',name:'OptiMind Ustası',     e:'🧠', d:'Her kategoride en az 1 hedef tamamladınız',f:function(s){return s.cats.length>0&&s.cats.every(function(c){return s.goals.some(function(g){return g.cat===c.id&&g.st==='completed'})})}},
];
function cDone(s){return s.goals.filter(function(g){return g.st==='completed'}).length}
function todayDone(s){var t=new Date().toDateString();return s.goals.filter(function(g){return g.compAt&&new Date(g.compAt).toDateString()===t}).length}
function todayAdded(s){var t=new Date().toDateString();return s.goals.filter(function(g){return g.creAt&&new Date(g.creAt).toDateString()===t}).length}
function catFull(s){return s.cats.filter(function(c){var cg=s.goals.filter(function(g){return g.cat===c.id});return cg.length>0&&cg.every(function(g){return g.st==='completed'})}).length}

var GOAL_ICONS = [
  {id:'hedef',    label:'Hedef',         bg:'#FF6B6B,#EF4444', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="7.5"/><circle cx="10" cy="10" r="4.5"/><circle cx="10" cy="10" r="1.8" fill="white" stroke="none"/><line x1="15" y1="5" x2="11.5" y2="8.5" stroke-width="1.4"/><polyline points="13.5,5 15,5 15,6.5" stroke-width="1.4"/></svg>'},
  {id:'guc',      label:'Güç',           bg:'#F97316,#FACC15', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h6l1 4H6L7 4z" fill="white" opacity=".3"/><path d="M7 4h6l1 4H6L7 4z"/><path d="M6 8l-1 8h10l-1-8"/><line x1="10" y1="11" x2="10" y2="14"/><line x1="8" y1="12.5" x2="12" y2="12.5"/></svg>'},
  {id:'kitap',    label:'Kitap',         bg:'#6C63FF,#A78BFA', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3h5a2 2 0 0 1 2 2v11a1.5 1.5 0 0 0-1.5-1.5H4V3z" fill="white" opacity=".2"/><path d="M16 3h-5a2 2 0 0 0-2 2v11a1.5 1.5 0 0 1 1.5-1.5H16V3z"/><path d="M4 3h5a2 2 0 0 1 2 2v11a1.5 1.5 0 0 0-1.5-1.5H4V3z"/><line x1="7" y1="7" x2="9" y2="7" stroke-width="1.2"/><line x1="7" y1="9.5" x2="9" y2="9.5" stroke-width="1.2"/></svg>'},
  {id:'zafer',    label:'Zafer',         bg:'#F59E0B,#FDE68A', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h10v6a5 5 0 0 1-10 0V4z"/><path d="M5 7H3a2 2 0 0 0 0 4l2 .5"/><path d="M15 7h2a2 2 0 0 1 0 4l-2 .5"/><line x1="10" y1="15" x2="10" y2="18"/><line x1="7" y1="18" x2="13" y2="18"/></svg>'},
  {id:'fikir',    label:'Fikir',         bg:'#EAB308,#FEF08A', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3a5 5 0 0 1 3 9h-6a5 5 0 0 1 3-9z" fill="white" opacity=".25"/><path d="M10 3a5 5 0 0 1 3 9h-6a5 5 0 0 1 3-9z"/><line x1="8" y1="13" x2="12" y2="13"/><line x1="8.5" y1="15" x2="11.5" y2="15"/><line x1="9" y1="17" x2="11" y2="17"/><line x1="10" y1="1" x2="10" y2="2.5"/><line x1="4" y1="3" x2="5" y2="4"/><line x1="16" y1="3" x2="15" y2="4"/></svg>'},
  {id:'bitki',    label:'Büyüme',        bg:'#22C55E,#86EFAC', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10 17V9"/><path d="M10 9c0-4 4-7 7-6-1 3-4 5-7 6z" fill="white" opacity=".3"/><path d="M10 9c0-4 4-7 7-6-1 3-4 5-7 6z"/><path d="M10 13c0-3-3-5-6-4 1 2 3 4 6 4z" fill="white" opacity=".3"/><path d="M10 13c0-3-3-5-6-4 1 2 3 4 6 4z"/><line x1="7" y1="18" x2="13" y2="18"/></svg>'},
  {id:'ates',     label:'Azim',          bg:'#EF4444,#FF6B6B', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2c0 3-2 5-2 7.5S10 14 10 14s2-2 2-4.5S10 2 10 2z" fill="white" opacity=".4"/><path d="M10 2c0 3-2 5-2 7.5S10 14 10 14s2-2 2-4.5S10 2 10 2z"/><path d="M6.5 7C4 9 3.5 12 5 14"/><path d="M13.5 7C16 9 16.5 12 15 14"/><circle cx="10" cy="17" r="1.5" fill="white" stroke="none"/></svg>'},
  {id:'yildiz',   label:'Başarı',        bg:'#8B5CF6,#C084FC', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><polygon points="10,2 12.5,7.5 18.5,8 14,12.5 15.5,18.5 10,15.5 4.5,18.5 6,12.5 1.5,8 7.5,7.5" fill="white" opacity=".3"/><polygon points="10,2 12.5,7.5 18.5,8 14,12.5 15.5,18.5 10,15.5 4.5,18.5 6,12.5 1.5,8 7.5,7.5"/></svg>'},
  {id:'roket',    label:'Hız',           bg:'#3B82F6,#60A5FA', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2c3 2 5 5 5 9H5c0-4 2-7 5-9z" fill="white" opacity=".25"/><path d="M10 2c3 2 5 5 5 9H5c0-4 2-7 5-9z"/><path d="M7 11l-2 4 2-1 1 2 2-4"/><path d="M13 11l2 4-2-1-1 2-2-4"/><circle cx="10" cy="8" r="1.5" fill="white" stroke="none"/></svg>'},
  {id:'tik',      label:'Tamamla',       bg:'#10B981,#34D399', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="7.5" fill="white" opacity=".2"/><circle cx="10" cy="10" r="7.5"/><polyline points="6.5,10.5 9,13 14,7.5" stroke-width="2"/></svg>'},
  {id:'palet',    label:'Yaratıcılık',   bg:'#EC4899,#F472B6', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3a7 7 0 1 0 4.9 11.9L13 13a3 3 0 0 1-3-5" fill="none"/><circle cx="7" cy="8" r="1.2" fill="white" stroke="none"/><circle cx="8" cy="12" r="1.2" fill="white" stroke="none"/><circle cx="12" cy="13" r="1.2" fill="white" stroke="none"/><circle cx="14" cy="9" r="1.2" fill="white" stroke="none"/></svg>'},
  {id:'nota',     label:'Müzik',         bg:'#F43F5E,#FB7185', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="15" r="2.2"/><circle cx="14" cy="13" r="2.2"/><line x1="8.2" y1="15" x2="8.2" y2="5"/><line x1="16.2" y1="13" x2="16.2" y2="3"/><polyline points="8.2,5 16.2,3"/></svg>'},
  {id:'koscu',    label:'Spor',          bg:'#F97316,#FCD34D', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="4" r="1.8"/><path d="M9 8l2-3 3 2-1 3-3 1"/><path d="M8 9l-2 4 2 4"/><path d="M11 10l3 3-2 4"/><line x1="4" y1="16" x2="8" y2="16"/></svg>'},
  {id:'evrak',    label:'İş',            bg:'#0EA5E9,#38BDF8', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="14" height="13" rx="1.5" fill="white" opacity=".15"/><rect x="3" y="4" width="14" height="13" rx="1.5"/><line x1="7" y1="9" x2="13" y2="9"/><line x1="7" y1="12" x2="11" y2="12"/><path d="M7 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1"/></svg>'},
  {id:'dunya',    label:'Dünya',         bg:'#14B8A6,#5EEAD4', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="7.5"/><path d="M2.5 10h15"/><path d="M10 2.5c-2.5 2.5-3.5 5-3.5 7.5s1 5 3.5 7.5"/><path d="M10 2.5c2.5 2.5 3.5 5 3.5 7.5s-1 5-3.5 7.5"/></svg>'},
  {id:'el',       label:'İşbirliği',     bg:'#F59E0B,#FDE68A', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 9V6a1 1 0 0 1 2 0v3"/><path d="M9 7V5a1 1 0 0 1 2 0v2"/><path d="M11 7V6a1 1 0 0 1 2 0v4"/><path d="M13 8a1 1 0 0 1 2 0v3l-1 4H8l-3-3a1 1 0 0 1 1.5-1.5L7 12V9a1 1 0 0 1 1 0"/></svg>'},
  {id:'beyin',    label:'Akıl',          bg:'#7C3AED,#A78BFA', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4c-3.3 0-6 2.2-6 5a4.5 4.5 0 0 0 2 3.7V15h8v-2.3A4.5 4.5 0 0 0 16 9c0-2.8-2.7-5-6-5z" fill="white" opacity=".2"/><path d="M10 4c-3.3 0-6 2.2-6 5a4.5 4.5 0 0 0 2 3.7V15h8v-2.3A4.5 4.5 0 0 0 16 9c0-2.8-2.7-5-6-5z"/><line x1="8" y1="15" x2="12" y2="15"/><path d="M8 9c0-1 1-2 2-2"/><path d="M13 8a2 2 0 0 0-1.5-.5"/></svg>'},
  {id:'para',     label:'Para',          bg:'#16A34A,#4ADE80', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="7.5" fill="white" opacity=".15"/><circle cx="10" cy="10" r="7.5"/><path d="M10 6v1m0 6v1"/><path d="M7.5 8.5a2.5 1.5 0 0 1 5 0c0 1-1 1.5-2.5 2s-2.5 1-2.5 2a2.5 1.5 0 0 0 5 0"/></svg>'},
  {id:'kalp',     label:'Sağlık',        bg:'#EF4444,#FCA5A5', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10 16s-7-4.5-7-9a4 4 0 0 1 7-2.65A4 4 0 0 1 17 7c0 4.5-7 9-7 9z" fill="white" opacity=".3"/><path d="M10 16s-7-4.5-7-9a4 4 0 0 1 7-2.65A4 4 0 0 1 17 7c0 4.5-7 9-7 9z"/><polyline points="6,8 8,8 9,6.5 11,10 12,8 14,8" stroke-width="1.3"/></svg>'},
  {id:'kalkan',   label:'Koruma',        bg:'#1D4ED8,#60A5FA', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2l7 3v5c0 4-3.5 7-7 8C6.5 17 3 14 3 10V5l7-3z" fill="white" opacity=".2"/><path d="M10 2l7 3v5c0 4-3.5 7-7 8C6.5 17 3 14 3 10V5l7-3z"/><polyline points="7,10 9,12.5 13,7.5" stroke-width="2"/></svg>'},
  {id:'sapka',    label:'Eğitim',        bg:'#6C63FF,#818CF8', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3L2 7l8 4 8-4-8-4z" fill="white" opacity=".3"/><path d="M10 3L2 7l8 4 8-4-8-4z"/><path d="M5 9.2V14c0 1.7 2.2 3 5 3s5-1.3 5-3V9.2"/><line x1="16" y1="7" x2="16" y2="13"/></svg>'},
  {id:'ev',       label:'Ev',            bg:'#F97316,#FED7AA', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l7-6 7 6" /><path d="M5 9v8h10V9" fill="white" opacity=".2"/><path d="M5 9v8h10V9"/><rect x="7.5" y="13" width="5" height="4" rx=".5"/></svg>'},
  {id:'bisiklet', label:'Egzersiz',      bg:'#0EA5E9,#7DD3FC', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="14" r="3"/><circle cx="15" cy="14" r="3"/><path d="M5 14l3-6h4l2 6"/><path d="M8 8l4-4 2 4"/><circle cx="14" cy="4" r="1.2" fill="white" stroke="none"/></svg>'},
  {id:'mikrofon', label:'Sunum',         bg:'#EC4899,#FBCFE8', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="7.5" y="2" width="5" height="9" rx="2.5" fill="white" opacity=".3"/><rect x="7.5" y="2" width="5" height="9" rx="2.5"/><path d="M4 11a6 6 0 0 0 12 0"/><line x1="10" y1="17" x2="10" y2="19"/><line x1="7" y1="19" x2="13" y2="19"/></svg>'},
  {id:'kamera',   label:'Fotoğraf',      bg:'#374151,#9CA3AF', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="16" height="11" rx="1.5" fill="white" opacity=".2"/><rect x="2" y="6" width="16" height="11" rx="1.5"/><circle cx="10" cy="12" r="3"/><path d="M7 6l1.5-2.5h3L13 6"/><circle cx="15.5" cy="9" r=".9" fill="white" stroke="none"/></svg>'},
  {id:'kalem',    label:'Yazı',          bg:'#78716C,#D6D3D1', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3l3 3-9 9H5v-3L14 3z" fill="white" opacity=".25"/><path d="M14 3l3 3-9 9H5v-3L14 3z"/><line x1="12" y1="5" x2="15" y2="8" stroke-width="1.4"/><line x1="3" y1="18" x2="8" y2="18"/></svg>'},
  {id:'ucak',     label:'Seyahat',       bg:'#0EA5E9,#BAE6FD', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8l-5 3V4l-1.5-.5L9 8H4l-1 1.5L7 11l-1.5 4L7 16l3-3.5 5 2 2-1-2-5.5z" fill="white" opacity=".3"/><path d="M17 8l-5 3V4l-1.5-.5L9 8H4l-1 1.5L7 11l-1.5 4L7 16l3-3.5 5 2 2-1-2-5.5z"/></svg>'},
  {id:'takvim',   label:'Plan',          bg:'#6366F1,#A5B4FC', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="14" height="13" rx="1.5" fill="white" opacity=".15"/><rect x="3" y="4" width="14" height="13" rx="1.5"/><line x1="3" y1="9" x2="17" y2="9"/><line x1="7" y1="2" x2="7" y2="6"/><line x1="13" y1="2" x2="13" y2="6"/><line x1="7" y1="13" x2="7" y2="15"/><line x1="10" y1="12" x2="10" y2="15"/><line x1="13" y1="13" x2="13" y2="15"/></svg>'},
  {id:'saat',     label:'Zaman',         bg:'#06B6D4,#67E8F9', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="7.5" fill="white" opacity=".15"/><circle cx="10" cy="10" r="7.5"/><polyline points="10,5.5 10,10.5 13.5,12.5"/></svg>'},
  {id:'cevap',    label:'Cevap',         bg:'#8B5CF6,#DDD6FE', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h10a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H7l-3 3V6a1 1 0 0 1 1-1z" fill="white" opacity=".25"/><path d="M3 5h10a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H7l-3 3V6a1 1 0 0 1 1-1z"/><line x1="6.5" y1="8.5" x2="10.5" y2="8.5"/><line x1="6.5" y1="10.5" x2="9" y2="10.5"/></svg>'},
  {id:'grafik',   label:'İlerleme',      bg:'#059669,#6EE7B7', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,15 6.5,9 9.5,12 13,6 17,8.5"/><line x1="3" y1="17.5" x2="17" y2="17.5"/><circle cx="17" cy="8.5" r="1.5" fill="white" stroke="none"/></svg>'},
  {id:'kagit',    label:'Rapor',         bg:'#64748B,#94A3B8', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 2h7l4 4v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z" fill="white" opacity=".2"/><path d="M5 2h7l4 4v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z"/><polyline points="12,2 12,6 16,6"/><line x1="7" y1="10" x2="13" y2="10"/><line x1="7" y1="13" x2="11" y2="13"/></svg>'},
  {id:'bilgisayar',label:'Yazılım',      bg:'#1D4ED8,#93C5FD', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="16" height="11" rx="1.5" fill="white" opacity=".2"/><rect x="2" y="3" width="16" height="11" rx="1.5"/><line x1="6" y1="18" x2="14" y2="18"/><line x1="10" y1="14" x2="10" y2="18"/><polyline points="6.5,9 8.5,7 10.5,9 12.5,6" stroke-width="1.4"/></svg>'},
  {id:'kalp2',    label:'Motivasyon',    bg:'#EF4444,#FECACA', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10 16s-7-4.5-7-9a4 4 0 0 1 7-2.65A4 4 0 0 1 17 7c0 4.5-7 9-7 9z" fill="white" opacity=".3"/><path d="M10 16s-7-4.5-7-9a4 4 0 0 1 7-2.65A4 4 0 0 1 17 7c0 4.5-7 9-7 9z"/><path d="M10 6v4m-2-2h4" stroke-width="1.4"/></svg>'},
  {id:'anahtar',  label:'Başarı Anahtarı', bg:'#F59E0B,#FEF3C7', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="8" r="4" fill="white" opacity=".25"/><circle cx="7.5" cy="8" r="4"/><path d="M10.5 10.5l6.5 6.5"/><line x1="14" y1="14" x2="14" y2="16.5"/><line x1="16" y1="14" x2="16" y2="16"/></svg>'},
  {id:'gunes',    label:'Sabah',         bg:'#F97316,#FED7AA', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="3.5" fill="white" opacity=".3"/><circle cx="10" cy="10" r="3.5"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="10" y1="16" x2="10" y2="18"/><line x1="2" y1="10" x2="4" y2="10"/><line x1="16" y1="10" x2="18" y2="10"/><line x1="4.5" y1="4.5" x2="6" y2="6"/><line x1="14" y1="14" x2="15.5" y2="15.5"/><line x1="15.5" y1="4.5" x2="14" y2="6"/><line x1="6" y1="14" x2="4.5" y2="15.5"/></svg>'},
  {id:'ay',       label:'Akşam',         bg:'#4F46E5,#A5B4FC', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14 10.5A6.5 6.5 0 0 1 7 17a6.5 6.5 0 0 1 0-13A4.5 4.5 0 0 0 14 10.5z" fill="white" opacity=".3"/><path d="M14 10.5A6.5 6.5 0 0 1 7 17a6.5 6.5 0 0 1 0-13A4.5 4.5 0 0 0 14 10.5z"/><circle cx="15" cy="4" r=".8" fill="white" stroke="none"/><circle cx="17" cy="7" r=".6" fill="white" stroke="none"/><circle cx="16" cy="10" r=".5" fill="white" stroke="none"/></svg>'},
  {id:'meditasyon2',label:'Meditasyon',  bg:'#A855F7,#D8B4FE', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="5" r="2"/><path d="M7 9c0 0-2 .5-2 3l2 1"/><path d="M13 9c0 0 2 .5 2 3l-2 1"/><path d="M7 13l1 4h4l1-4"/><circle cx="10" cy="2" r=".8" fill="white" stroke="none"/><line x1="7.5" y1="11.5" x2="12.5" y2="11.5" stroke-width="1.3"/></svg>'},
  {id:'telefon',  label:'Dijital',       bg:'#374151,#6B7280', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="8" height="16" rx="1.5" fill="white" opacity=".2"/><rect x="6" y="2" width="8" height="16" rx="1.5"/><line x1="9" y1="15.5" x2="11" y2="15.5" stroke-width="2"/><line x1="8" y1="6" x2="12" y2="6"/><line x1="8" y1="8.5" x2="12" y2="8.5"/><line x1="8" y1="11" x2="10" y2="11"/></svg>'},
  {id:'gonul',    label:'Gönüllü',       bg:'#EF4444,#FCA5A5', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10 15s-6-3-6-7.5a3.5 3.5 0 0 1 6-2.5A3.5 3.5 0 0 1 16 7.5C16 12 10 15 10 15z" fill="white" opacity=".3"/><path d="M10 15s-6-3-6-7.5a3.5 3.5 0 0 1 6-2.5A3.5 3.5 0 0 1 16 7.5C16 12 10 15 10 15z"/><path d="M10 8v4m-2-2h4" stroke-width="1.4"/></svg>'},
  {id:'cevre',    label:'Doğa',          bg:'#16A34A,#4ADE80', svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3c3.5 0 6.5 2.5 6.5 6.5 0 5.5-6.5 8.5-6.5 8.5S3.5 15 3.5 9.5C3.5 5.5 6.5 3 10 3z" fill="white" opacity=".2"/><path d="M10 3c3.5 0 6.5 2.5 6.5 6.5 0 5.5-6.5 8.5-6.5 8.5S3.5 15 3.5 9.5C3.5 5.5 6.5 3 10 3z"/><line x1="10" y1="10" x2="10" y2="18"/><path d="M10 10c-2-2-4-2-4-5" stroke-width="1.4"/><path d="M10 10c2-2 4-2 4-5" stroke-width="1.4"/></svg>'},
];

function getGoalIcon(iconId) {
  var found = GOAL_ICONS.find(function(ic){ return ic.id === iconId; });
  return found || GOAL_ICONS[0];
}

/* ══ 40 KATEGORİ İKONU ══ */
var CAT_ICONS = [
  {id:'saglik',    label:'Sağlık',               bg:'#EF4444,#FF6B6B',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 17s-7-4.5-7-9a4 4 0 0 1 7-2.65A4 4 0 0 1 17 8c0 4.5-7 9-7 9z"/><polyline points="6,9 8,9 9,7 11,11 12,9 14,9" stroke-width="1.3"/></svg>'},
  {id:'spor',      label:'Spor',                 bg:'#F97316,#FACC15',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="10" x2="3" y2="10"/><line x1="17" y1="10" x2="15" y2="10"/><rect x="5" y="7.5" width="4" height="5" rx="1.5"/><rect x="11" y="7.5" width="4" height="5" rx="1.5"/><line x1="9" y1="10" x2="11" y2="10"/></svg>'},
  {id:'egitim',    label:'Eğitim',               bg:'#6C63FF,#A78BFA',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3L2 7l8 4 8-4-8-4z"/><path d="M5 9v5c0 1.5 2.2 3 5 3s5-1.5 5-3V9"/><line x1="16" y1="7" x2="16" y2="13"/></svg>'},
  {id:'kariyer',   label:'Kariyer',              bg:'#0EA5E9,#38BDF8',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="16" height="10" rx="1.5"/><path d="M7 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/><line x1="10" y1="11" x2="10" y2="13"/><polyline points="7,11 10,13 13,11"/></svg>'},
  {id:'finans',    label:'Finans',               bg:'#10B981,#34D399',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="7.5"/><path d="M10 6v1m0 6v1"/><path d="M7.5 8.5a2.5 1.5 0 0 1 5 0c0 1-1 1.5-2.5 2s-2.5 1-2.5 2a2.5 1.5 0 0 0 5 0"/></svg>'},
  {id:'gelisim',   label:'Kişisel Gelişim',      bg:'#8B5CF6,#C084FC',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="6" r="2.8"/><path d="M4 17c0-3.3 2.7-6 6-6s6 2.7 6 6"/><polyline points="13,10 16,7 19,10"/><line x1="16" y1="7" x2="16" y2="13"/></svg>'},
  {id:'sosyal',    label:'Sosyal',               bg:'#EC4899,#F472B6',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h10a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H7l-3 3V6a1 1 0 0 1 1-1z"/><path d="M14 7h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1l-2 2V8"/></svg>'},
  {id:'hobi',      label:'Hobi',                 bg:'#F59E0B,#FDE68A',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h6l2 4H5L7 3z"/><path d="M5 7l2 10h6l2-10"/><line x1="8" y1="7" x2="8.5" y2="17"/><line x1="12" y1="7" x2="11.5" y2="17"/><line x1="5" y1="12" x2="15" y2="12"/></svg>'},
  {id:'zaman',     label:'Zaman Yönetimi',       bg:'#06B6D4,#67E8F9',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10.5" r="7"/><polyline points="10,6 10,11 13,13"/><polyline points="13.5,4.5 15.5,2.5 17.5,4.5" stroke-width="1.3"/></svg>'},
  {id:'teknoloji', label:'Teknoloji',            bg:'#3B82F6,#60A5FA',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="14" height="14" rx="2"/><circle cx="10" cy="10" r="2"/><line x1="10" y1="3" x2="10" y2="8"/><line x1="10" y1="12" x2="10" y2="17"/><line x1="3" y1="10" x2="8" y2="10"/><line x1="12" y1="10" x2="17" y2="10"/></svg>'},
  {id:'aile',      label:'Aile',                 bg:'#EF4444,#FCA5A5',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17V9l7-6 7 6v8H3z"/><rect x="7.5" y="11" width="5" height="6" rx="1"/><circle cx="7" cy="7.5" r="1.2" fill="white" stroke="none"/><circle cx="13" cy="7.5" r="1.2" fill="white" stroke="none"/></svg>'},
  {id:'arkadaslik',label:'Arkadaşlık',           bg:'#F97316,#FB923C',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="6" r="2.5"/><path d="M2 17c0-2.8 2.2-5 5-5s5 2.2 5 5"/><circle cx="15" cy="7" r="2"/><path d="M12 17c0-2 1.3-3.7 3-4.2"/></svg>'},
  {id:'beslenme',  label:'Beslenme',             bg:'#22C55E,#86EFAC',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6z"/><path d="M10 3c0 0-2-2-4-1" stroke-width="1.3"/><line x1="10" y1="15" x2="10" y2="18"/><line x1="7" y1="18" x2="13" y2="18"/></svg>'},
  {id:'uyku',      label:'Uyku',                 bg:'#6366F1,#818CF8',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 10a5.5 5.5 0 0 1-7.4-7.4A7 7 0 1 0 14 10z"/><line x1="14" y1="3" x2="16" y2="3"/><line x1="16" y1="3" x2="14" y2="5"/><line x1="14" y1="5" x2="17" y2="5"/></svg>'},
  {id:'meditasyon',label:'Meditasyon',           bg:'#A855F7,#D8B4FE',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="5" r="2"/><path d="M7 9c0 0-2 .5-2 3l2 1"/><path d="M13 9c0 0 2 .5 2 3l-2 1"/><path d="M7 13l1 4h4l1-4"/><path d="M8 13c0 0 1 1 2 1s2-1 2-1"/></svg>'},
  {id:'okuma',     label:'Okuma',                bg:'#0EA5E9,#7DD3FC',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h6a2 2 0 0 1 2 2v11a1.5 1.5 0 0 0-1.5-1.5H3V4z"/><path d="M17 4h-6a2 2 0 0 0-2 2v11a1.5 1.5 0 0 1 1.5-1.5H17V4z"/></svg>'},
  {id:'yazma',     label:'Yazma',                bg:'#78716C,#A8A29E',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3l3 3-9 9H5v-3L14 3z"/><line x1="12" y1="5" x2="15" y2="8"/></svg>'},
  {id:'dil',       label:'Dil Öğrenme',          bg:'#14B8A6,#5EEAD4',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="7.5"/><path d="M2.5 10h15"/><path d="M10 2.5c-2 2.5-3 5-3 7.5s1 5 3 7.5"/><path d="M10 2.5c2 2.5 3 5 3 7.5s-1 5-3 7.5"/></svg>'},
  {id:'yazilim',   label:'Yazılım',              bg:'#1D4ED8,#60A5FA',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="6,8 3,10 6,12"/><polyline points="14,8 17,10 14,12"/><line x1="11" y1="6" x2="9" y2="14"/></svg>'},
  {id:'proje',     label:'Proje Geliştirme',     bg:'#7C3AED,#A78BFA',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2l1.8 5.5H17l-4.5 3.3 1.7 5.2L10 13l-4.2 3 1.7-5.2L3 7.5h5.2L10 2z"/></svg>'},
  {id:'isvursu',   label:'İş Başvurusu',         bg:'#0369A1,#38BDF8',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="16" height="12" rx="1.5"/><polyline points="2,8 10,13 18,8"/><line x1="6" y1="3" x2="6" y2="5"/><line x1="14" y1="3" x2="14" y2="5"/></svg>'},
  {id:'staj',      label:'Staj',                 bg:'#0891B2,#67E8F9',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="14" height="11" rx="1.5"/><path d="M7 6V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1"/><circle cx="10" cy="12" r="2"/><line x1="10" y1="9" x2="10" y2="10"/><line x1="10" y1="14" x2="10" y2="15"/></svg>'},
  {id:'girisim',   label:'Girişimcilik',         bg:'#F59E0B,#FCD34D',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2c-2 4-3 7-3 9a3 3 0 0 0 6 0c0-2-1-5-3-9z"/><path d="M7 11c-2.5 0-4 1-4 3l2 1"/><path d="M13 11c2.5 0 4 1 4 3l-2 1"/><line x1="10" y1="14" x2="10" y2="17"/></svg>'},
  {id:'tasarim',   label:'Tasarım',              bg:'#EC4899,#FB7185',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="5" r="2"/><circle cx="15" cy="5" r="2"/><circle cx="15" cy="15" r="2"/><circle cx="5" cy="15" r="2"/><circle cx="10" cy="10" r="2"/><line x1="7" y1="5" x2="13" y2="5"/><line x1="15" y1="7" x2="15" y2="13"/><line x1="13" y1="15" x2="7" y2="15"/><line x1="5" y1="13" x2="5" y2="7"/></svg>'},
  {id:'sanat',     label:'Sanat',                bg:'#A855F7,#E879F9',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="7.5"/><circle cx="7" cy="8" r="1.2" fill="white" stroke="none"/><circle cx="13" cy="8" r="1.2" fill="white" stroke="none"/><circle cx="10" cy="12" r="1.2" fill="white" stroke="none"/><circle cx="7" cy="13.5" r="1" fill="white" stroke="none"/><circle cx="13" cy="13.5" r="1" fill="white" stroke="none"/></svg>'},
  {id:'muzik',     label:'Müzik',                bg:'#EF4444,#F87171',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="6.5" cy="15" r="2"/><circle cx="14.5" cy="13" r="2"/><line x1="8.5" y1="15" x2="8.5" y2="6"/><line x1="16.5" y1="13" x2="16.5" y2="4"/><polyline points="8.5,6 16.5,4"/></svg>'},
  {id:'fotograf',  label:'Fotoğrafçılık',        bg:'#374151,#6B7280',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="16" height="11" rx="1.5"/><path d="M7 6l1.5-2.5h3L13 6"/><circle cx="10" cy="12" r="2.5"/><circle cx="15.5" cy="9" r=".8" fill="white" stroke="none"/></svg>'},
  {id:'seyahat',   label:'Seyahat',              bg:'#0EA5E9,#38BDF8',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4L4 10l4.5 1.5L10 16l2-4 4-8z"/><line x1="9" y1="11" x2="5" y2="15"/></svg>'},
  {id:'evduzeni',  label:'Ev Düzeni',            bg:'#F97316,#FED7AA',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l7-6 7 6"/><path d="M5 9v8h10V9"/><rect x="7.5" y="13" width="5" height="4" rx=".5"/><line x1="7.5" y1="11" x2="12.5" y2="11"/></svg>'},
  {id:'temizlik',  label:'Temizlik',             bg:'#06B6D4,#A5F3FC',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3l9 9-3 3-9-9 3-3z"/><line x1="5" y1="12" x2="3" y2="17"/><line x1="3" y1="17" x2="8" y2="15"/><circle cx="15" cy="5" r="1" fill="white" stroke="none"/></svg>'},
  {id:'alisveris', label:'Alışveriş',            bg:'#EC4899,#FBCFE8',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L4 7h12l-2-5H6z"/><path d="M4 7l1 9h10l1-9"/><circle cx="8" cy="12" r="1" fill="white" stroke="none"/><circle cx="12" cy="12" r="1" fill="white" stroke="none"/></svg>'},
  {id:'tasarruf',  label:'Tasarruf',             bg:'#10B981,#6EE7B7',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 7A4.5 4.5 0 0 0 5.5 9H4a2 2 0 0 0 0 4h.5v2.5a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1V13H16a2 2 0 0 0 0-4h-1.5V8"/><circle cx="12" cy="11" r="1" fill="white" stroke="none"/></svg>'},
  {id:'yatirim',   label:'Yatırım',              bg:'#059669,#34D399',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,15 7,9 10,12 14,6 17,9"/><polyline points="14,6 17,6 17,9"/><line x1="3" y1="18" x2="17" y2="18"/></svg>'},
  {id:'motivasyon',label:'Motivasyon',           bg:'#F59E0B,#FCD34D',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2c0 3-1.5 5-1.5 7.5S10 14 10 14s1.5-2 1.5-4.5S10 2 10 2z" fill="white" stroke="none" opacity=".5"/><path d="M10 2c0 3-1.5 5-1.5 7.5S10 14 10 14s1.5-2 1.5-4.5S10 2 10 2z"/><path d="M6.5 6C4 8 3.5 11 5 13"/><path d="M13.5 6C16 8 16.5 11 15 13"/><circle cx="10" cy="17" r="1.5"/></svg>'},
  {id:'gunluk',    label:'Günlük Rutin',         bg:'#6C63FF,#818CF8',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="14" height="13" rx="1.5"/><line x1="7" y1="2" x2="7" y2="6"/><line x1="13" y1="2" x2="13" y2="6"/><line x1="3" y1="9" x2="17" y2="9"/><polyline points="7,13 9,15 13,11"/></svg>'},
  {id:'sabah',     label:'Sabah Rutini',         bg:'#F97316,#FDBA74',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14c1-3.3 3.9-5 7-5s6 1.7 7 5"/><circle cx="10" cy="7" r="3"/><line x1="10" y1="2" x2="10" y2="3.5"/><line x1="15.5" y1="4.5" x2="14.4" y2="5.6"/><line x1="4.5" y1="4.5" x2="5.6" y2="5.6"/><line x1="3" y1="14" x2="17" y2="14"/></svg>'},
  {id:'aksam',     label:'Akşam Rutini',         bg:'#4F46E5,#818CF8',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M13 5.5A6 6 0 0 1 8 17a6 6 0 0 1 0-12 4 4 0 0 0 5 .5z"/><circle cx="15" cy="4" r=".8" fill="white" stroke="none"/><circle cx="17" cy="8" r=".6" fill="white" stroke="none"/><circle cx="16" cy="12" r=".5" fill="white" stroke="none"/></svg>'},
  {id:'dijital',   label:'Dijital Detoks',       bg:'#64748B,#94A3B8',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="8" height="14" rx="1.5"/><line x1="9" y1="17" x2="11" y2="17"/><line x1="4" y1="5" x2="16" y2="15" stroke-width="2" stroke="#FF6B6B"/><line x1="4" y1="15" x2="16" y2="5" stroke-width="2" stroke="#FF6B6B"/></svg>'},
  {id:'gonulluluk',label:'Gönüllülük',           bg:'#EF4444,#FCA5A5',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 16s-6-3-6-7.5a3.5 3.5 0 0 1 6-2.45A3.5 3.5 0 0 1 16 8.5C16 13 10 16 10 16z" fill="white" opacity=".3"/><path d="M10 16s-6-3-6-7.5a3.5 3.5 0 0 1 6-2.45A3.5 3.5 0 0 1 16 8.5C16 13 10 16 10 16z"/><path d="M10 9v4m-2-2h4" stroke-width="1.4"/></svg>'},
  {id:'cevre',     label:'Çevre & Sürdürülebilirlik', bg:'#16A34A,#4ADE80',
   svg:'<svg viewBox="0 0 20 20" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3c3.3 0 6 2 6 6 0 5-6 9-6 9S4 14 4 9c0-4 2.7-6 6-6z"/><path d="M10 3c0 4-3 6-3 6"/><path d="M10 3c0 4 3 6 3 6"/><line x1="10" y1="9" x2="10" y2="18"/></svg>'},
];

function getCatIcon(iconId) {
  var found = CAT_ICONS.find(function(ic){ return ic.id === iconId; });
  return found || CAT_ICONS[0];
}
function catIconHTML(iconId, size) {
  var ic = getCatIcon(iconId);
  var s = size || 28;
  return '<span style="display:inline-flex;align-items:center;justify-content:center;width:'+s+'px;height:'+s+'px;border-radius:'+(s*0.35)+'px;background:linear-gradient(135deg,'+ic.bg+');flex-shrink:0">'+ic.svg+'</span>';
}

var COLORS = ['#6C63FF','#00C9A7','#FF8C42','#EF4444','#8B5CF6','#EC4899','#06B6D4','#10B981','#F59E0B','#3B82F6'];
var S_editCatId = null; // kategori düzenleme için

/* ══════════════════════════════════════
   AUTH
══════════════════════════════════════ */
function switchTab(t){
  $('form-login').style.display = t==='login'?'flex':'none';
  $('form-reg').style.display   = t==='reg'  ?'flex':'none';
  $('tab-login').className = 'atab'+(t==='login'?' on':'');
  $('tab-reg').className   = 'atab'+(t==='reg'  ?' on':'');
}
function doLogin(){
  var e=val('li-email'), p=val('li-pass'), errEl=$('li-err');
  errEl.style.display='none';
  if(!e||!p){showErr(errEl,'E-posta ve şifre giriniz');return;}

  var users=JSON.parse(localStorage.getItem('om_users')||'[]');

  // Demo hesap ilk kez girişte om_users'a otomatik ekle
  if(!users.find(function(u){return u.email===DEMO.email})){
    users.push({name:DEMO.name, email:DEMO.email, pass:DEMO.pass, avatar:'galaxy', bio:''});
    localStorage.setItem('om_users', JSON.stringify(users));
  }

  // Artık tüm kullanıcılar om_users üzerinden kontrol ediliyor
  var found = users.find(function(u){return u.email===e && u.pass===p});
  if(!found){showErr(errEl,'E-posta veya şifre hatalı');return;}

  S.user = JSON.parse(JSON.stringify(found)); // deep copy
  S.goals=[]; S.cats=[]; S.streak=0;
  loadUserData();
  boot();
}
function doReg(){
  var n=val('rg-name'), e=val('rg-email'), p=val('rg-pass'), p2=val('rg-pass2'), errEl=$('rg-err');
  errEl.style.display='none';
  if(!n||!e||!p||!p2){showErr(errEl,'Tüm alanları doldurun');return;}
  if(p.length<6){showErr(errEl,'Şifre en az 6 karakter olmalı');return;}
  if(p!==p2){showErr(errEl,'Şifreler eşleşmiyor!');return;}

  var stored=JSON.parse(localStorage.getItem('om_users')||'[]');
  // Demo hesabı listede yoksa ekle
  if(!stored.find(function(u){return u.email===DEMO.email})){
    stored.push({name:DEMO.name,email:DEMO.email,pass:DEMO.pass,avatar:'galaxy',bio:''});
  }
  if(stored.find(function(u){return u.email===e})){showErr(errEl,'Bu e-posta zaten kayıtlı');return;}

  S.user={name:n,email:e,pass:p,avatar:'astro',bio:''};
  stored.push(JSON.parse(JSON.stringify(S.user)));
  localStorage.setItem('om_users',JSON.stringify(stored));
  S.goals=[]; S.cats=[]; S.streak=0;
  boot();
}
function doLogout(){
  saveUserData();
  $('app').style.display='none';
  $('auth').style.display='flex';
  S.user=null; S.goals=[]; S.cats=[]; S.streak=0;
}
function delAccount(){
  if(!confirm('Hesabınızı silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.'))return;
  var stored=JSON.parse(localStorage.getItem('om_users')||'[]');
  localStorage.setItem('om_users',JSON.stringify(stored.filter(function(u){return u.email!==S.user.email})));
  localStorage.removeItem('om_data_'+S.user.email);
  doLogout();
  toast('Hesabınız silindi 🗑️');
}
function showErr(el,msg){el.textContent=msg;el.style.display='block';}

/* ── Veri Kaydetme / Yükleme ── */
function saveUserData(){
  if(!S.user)return;
  // Kullanıcı verisini kaydet
  localStorage.setItem('om_data_'+S.user.email, JSON.stringify({goals:S.goals,cats:S.cats,streak:S.streak,user:S.user}));
  // om_users listesini de güncelle (şifre/eposta değişimleri için kritik)
  var users=JSON.parse(localStorage.getItem('om_users')||'[]');
  var idx=users.findIndex(function(u){return u.email===S.user.email});
  if(idx>=0) users[idx]=JSON.parse(JSON.stringify(S.user));
  localStorage.setItem('om_users',JSON.stringify(users));
}
function loadUserData(){
  if(!S.user)return;
  var d=JSON.parse(localStorage.getItem('om_data_'+S.user.email)||'null');
  if(d){S.goals=d.goals||[];S.cats=d.cats||[];S.streak=d.streak||0;if(d.user)S.user=d.user;}
}

/* ══════════════════════════════════════
   BOOT
══════════════════════════════════════ */
function boot(){
  $('auth').style.display='none';
  $('app').style.display='block';
  setText('wname','Merhaba, '+S.user.name.split(' ')[0]+' 👋');
  setText('pname',S.user.name);
  setText('pemail',S.user.email);
  $('pn-inp').value=S.user.name;
  $('pe-inp').value=S.user.email;
  $('pb-inp').value=S.user.bio||'';
  renderAvGrid(); setAvDisp(S.user.avatar||'galaxy');
  renderIcons(); renderColors();
  renderAll();
  gotoPage('dashboard',document.querySelector('.nl.on'));
}

/* ══════════════════════════════════════
   SAYFA YÖNETİMİ
══════════════════════════════════════ */
function gotoPage(id,btn){
  document.querySelectorAll('.page').forEach(function(p){p.classList.remove('on')});
  $('pg-'+id).classList.add('on');
  document.querySelectorAll('.nl').forEach(function(b){b.classList.remove('on')});
  if(btn)btn.classList.add('on');
  renderAll();
}
function renderAll(){
  checkFutureGoals();
  saveUserData();
  updateStats(); updateRings();
  renderGoals(); renderCats();
  renderDashGoals(); renderDashBadges();
  renderProgress(); renderBadges(); renderProfStats();
  /* Streak göster */
  if(S.streak>=3){$('streak-bar').style.display='flex';}
}

/* ── İSTATİSTİKLER ── */
function updateStats(){
  var tot=S.goals.length, d=cDone(S), act=S.goals.filter(function(g){return g.st==='active'}).length;
  var rate=tot>0?Math.round(d/tot*100):0;
  setText('d-tot',tot); setText('d-done',d); setText('d-act',act); setText('d-rate','%'+rate);
}
function updateRings(){
  var tot=S.goals.length, d=cDone(S), rate=tot>0?Math.round(d/tot*100):0;
  var off=351.9-(351.9*rate/100);
  ['rc1','rc2'].forEach(function(id){var el=$(id);if(el)el.style.strokeDashoffset=off});
  setText('rp1',rate+'%'); setText('rp2',rate+'%');
}

/* ══════════════════════════════════════
   HEDEFLER
══════════════════════════════════════ */
function checkFutureGoals(){
  var today=new Date(); today.setHours(0,0,0,0);
  var activated=false;
  S.goals.forEach(function(g){
    if(g.st==='future'&&g.startDate){
      var sd=new Date(g.startDate); sd.setHours(0,0,0,0);
      if(sd<=today){g.st='active';activated=true;toast('🔓 "'+g.title+'" artık aktif!');}
    }
  });
  if(activated)saveUserData();
}
function renderGoals(){
  checkFutureGoals();
  var q=(($('g-search')||{}).value||'').toLowerCase();
  var f=(($('g-filter')||{}).value)||'all';
  var list=$('goals-list'); if(!list)return;
  var fl=S.goals.filter(function(g){
    var matchQ=g.title.toLowerCase().includes(q)||(g.desc||'').toLowerCase().includes(q);
    var matchF=(f==='all')
      ||(f==='yarim'&&g.st!=='completed'&&g.st!=='future'&&(g.prog||0)>0&&(g.prog||0)<100)
      ||(f==='future'&&g.st==='future')
      ||(f!=='yarim'&&f!=='future'&&g.st===f);
    return matchQ&&matchF;
  });
  if(!fl.length){list.innerHTML=empty('🎯','Hedef bulunamadı','Yeni bir hedef ekleyerek başlayın!');return;}
  list.innerHTML=fl.map(function(g){
    var cat=S.cats.find(function(c){return c.id===g.cat});
    var pr=g.prog||0;
    var catIc=cat?getCatIcon(cat.icon||'saglik'):null;
    var goalIc=getGoalIcon(g.emoji||'hedef');
    var icoStyle='background:linear-gradient(135deg,'+goalIc.bg+')';
    var ico=goalIc.svg;
    var isFuture=g.st==='future';
    var sb=g.st==='completed'?'<span class="bs bc">✅ Tamamlandı</span>'
          :isFuture?'<span class="bs bf">🔒 '+g.startDate+' aktif</span>'
          :g.st==='active'?'<span class="bs ba">🔵 Aktif</span>'
          :'<span class="bs bp">⏳ Bekleyen</span>';
    return '<div class="gc'+(isFuture?' future-goal':'')+'">'
      +'<div class="gico" style="'+icoStyle+'">'+ico+'</div>'
      +'<div class="ginfo"><div class="gname">'+g.title+'</div>'
      +'<div class="gmeta">'+sb
      +(g.date?'<span>📅 '+g.date+'</span>':'')
      +(cat?'<span>'+cat.name+'</span>':'')
      +'</div></div>'
      +'<div class="gprog"><div class="plbl">'+pr+'%</div><div class="pbw"><div class="pb" style="width:'+pr+'%"></div></div></div>'
      +'<div class="gacts">'
      +(!isFuture&&g.st!=='completed'?'<button class="ab c" onclick="completeGoal(\''+g.id+'\')" title="Tamamla">✓</button>':'')
      +'<button class="ab e" onclick="editGoal(\''+g.id+'\')" title="Düzenle">✏️</button>'
      +'<button class="ab d" onclick="deleteGoal(\''+g.id+'\')" title="Sil">🗑️</button>'
      +'</div></div>';
  }).join('');
}
function renderDashGoals(){
  var el=$('d-glist'); if(!el)return;
  var r=S.goals.slice(-3).reverse();
  if(!r.length){el.innerHTML=emptyBtn('🎯','Henüz hedef eklenmemiş','openGoalModal()','İlk Hedefini Ekle');return;}
  el.innerHTML=r.map(function(g){
    var pr=g.prog||0;
    return '<div style="display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--border)">'
      +(function(){var gi=getGoalIcon(g.emoji||'hedef');return '<span style="display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:8px;background:linear-gradient(135deg,'+gi.bg+');flex-shrink:0">'+gi.svg+'</span>';})()
      +'<div style="flex:1"><div style="font-weight:700;font-size:13px">'+g.title+'</div>'
      +'<div class="pbw" style="margin-top:4px"><div class="pb" style="width:'+pr+'%"></div></div></div>'
      +'<span style="font-size:12px;font-weight:700;color:var(--p)">'+pr+'%</span></div>';
  }).join('');
}
function openGoalModal(eid){
  S.editId=eid||null;
  var sel=$('gi-cat');
  sel.innerHTML='<option value="">Kategori Seçin</option>'+S.cats.map(function(c){return '<option value="'+c.id+'">'+(function(){var ic=getCatIcon(c.icon||'saglik');return ic.label+' – '+c.name;})() +'</option>'}).join('');
  if(eid){
    var g=S.goals.find(function(x){return x.id===eid});
    if(g){
      S.selGoalEmoji=g.emoji||'hedef';
      $('gi-title').value=g.title;
      $('gi-desc').value=g.desc||'';
      sel.value=g.cat||'';
      $('gi-date').value=g.date||'';
      $('gi-startdate').value=g.startDate||'';
      $('gi-prog').value=g.prog||0;
      $('gi-pv').textContent=g.prog||0;
      setText('gm-title','Hedefi Düzenle');
      setText('gm-btn','Değişiklikleri Kaydet');
    }
  } else {
    S.selGoalEmoji='hedef';
    $('gi-title').value='';$('gi-desc').value='';sel.value='';
    $('gi-date').value='';$('gi-startdate').value='';
    $('gi-prog').value=0;$('gi-pv').textContent=0;
    setText('gm-title','Yeni Hedef');setText('gm-btn','Hedef Oluştur');
  }
  renderGoalEmojiPicker();
  openOv('gm-overlay');
}
function saveGoal(){
  var title=val('gi-title').trim(); if(!title){toast('Hedef başlığı gerekli!');return;}
  var prog=parseInt($('gi-prog').value)||0;
  var startDate=val('gi-startdate');
  var today=new Date(); today.setHours(0,0,0,0);
  var isFutureGoal=startDate&&(new Date(startDate)>today);
  if(S.editId){
    var g=S.goals.find(function(x){return x.id===S.editId});
    if(g){
      g.emoji=S.selGoalEmoji||'hedef';
      g.title=title;g.desc=val('gi-desc');g.cat=$('gi-cat').value;
      g.date=val('gi-date');g.startDate=startDate||null;g.prog=prog;
      if(isFutureGoal){g.st='future';}
      else if(prog===100&&g.st!=='completed'){g.st='completed';g.compAt=new Date().toISOString();}
      else if(g.st==='future'){g.st='active';}
    }
    toast('Hedef güncellendi ✅');
  } else {
    var st=isFutureGoal?'future':(prog===100?'completed':'active');
    S.goals.push({
      id:'g'+Date.now(),
      emoji:S.selGoalEmoji||'hedef',
      title:title,desc:val('gi-desc'),
      cat:$('gi-cat').value,
      date:val('gi-date'),
      startDate:startDate||null,
      prog:prog,st:st,
      creAt:new Date().toISOString(),
      compAt:prog===100?new Date().toISOString():null,
      early:false,wasAban:false
    });
    toast(isFutureGoal?'📅 Hedef planlandı! '+startDate+' tarihinde aktif olacak.':'Hedef eklendi 🎯');
  }
  closeOv('gm-overlay'); renderAll(); checkBadges();
}
/* Hedef emoji picker */
function renderGoalEmojiPicker(){
  S.selGoalEmoji = S.selGoalEmoji || 'hedef';
  var bar=$('gi-emoji-bar'), grid=$('gi-emoji-grid');
  if(!bar) return;
  var ic = getGoalIcon(S.selGoalEmoji);
  bar.innerHTML =
    '<div class="goal-ico-current" onclick="toggleEmojiGrid()" title="İkon değiştir">'
    + '<span style="display:flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:12px;background:linear-gradient(135deg,'+ic.bg+')">'
    + ic.svg+'</span>'
    + '<span style="font-size:12px;font-weight:700;color:var(--muted);margin-left:10px">'+ic.label+'</span>'
    + '<span style="font-size:12px;color:var(--muted);margin-left:6px">▾</span>'
    + '</div>';
  grid.innerHTML = GOAL_ICONS.map(function(ic2){
    var sel = (ic2.id === S.selGoalEmoji);
    var div = document.createElement('div');
    div.className = 'goal-ico-opt' + (sel ? ' on' : '');
    div.title = ic2.label;
    div.setAttribute('onclick','pickGoalEmoji("'+ic2.id+'")');
    div.innerHTML =
      '<span style="display:flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:10px;background:linear-gradient(135deg,'+ic2.bg+')">'
      + ic2.svg + '</span>'
      + '<span style="font-size:9px;font-weight:700;color:var(--muted);text-align:center;line-height:1.2;max-width:50px">'
      + ic2.label.toUpperCase() + '</span>';
    return div.outerHTML;
  }).join('');
}
function toggleEmojiGrid(){
  var grid=$('gi-emoji-grid');
  grid.style.display = grid.style.display==='none' ? 'flex' : 'none';
}
function pickGoalEmoji(id){
  S.selGoalEmoji = id;
  $('gi-emoji-grid').style.display = 'none';
  renderGoalEmojiPicker();
}

/* gi-cat value helper */
function val(id){var el=$(id);return el?el.value:'';}

function completeGoal(id){
  var g=S.goals.find(function(x){return x.id===id});
  if(g){g.st='completed';g.prog=100;g.compAt=new Date().toISOString();S.streak++;toast('Tamamlandı! 🎉');renderAll();checkBadges();}
}
function editGoal(id){openGoalModal(id);}
function deleteGoal(id){
  if(!confirm('Bu hedefi silmek istediğinizden emin misiniz?'))return;
  S.goals=S.goals.filter(function(g){return g.id!==id});
  toast('Hedef silindi 🗑️'); renderAll();
}

/* ══════════════════════════════════════
   KATEGORİLER
══════════════════════════════════════ */
function renderCats(){
  var grid=$('cats-grid'), emp=$('cats-empty'); if(!grid)return;
  if(!S.cats.length){grid.innerHTML='';if(emp)emp.style.display='block';return;}
  if(emp)emp.style.display='none';
  grid.innerHTML=S.cats.map(function(c){
    var gc=S.goals.filter(function(g){return g.cat===c.id}).length;
    var ic=getCatIcon(c.icon||'saglik');
    var iconHTML='<span style="display:flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:14px;background:linear-gradient(135deg,'+ic.bg+');margin:0 auto 8px">'+ic.svg.replace('viewBox="0 0 20 20"','viewBox="0 0 20 20" width="24" height="24"')+'</span>';
    return '<div class="cc" style="border-color:'+c.color+'44">'
      +'<button class="cdel" onclick="deleteCat(\''+c.id+'\')" title="Sil">✕</button>'
      +'<button class="cedit" onclick="editCat(\''+c.id+'\')" title="Düzenle">✏️</button>'
      +iconHTML
      +'<div class="cname">'+c.name+'</div>'
      +'<div class="ccount">'+gc+' hedef</div>'
      +'<div style="width:100%;height:4px;background:'+c.color+'22;border-radius:99px;margin-top:7px"><div style="height:100%;background:'+c.color+';border-radius:99px;width:'+Math.min(gc*20,100)+'%"></div></div></div>';
  }).join('');
  var sel=$('gi-cat');
  if(sel){var v=sel.value;sel.innerHTML='<option value="">Kategori Seçin</option>'+S.cats.map(function(c){
    var ic=getCatIcon(c.icon||'saglik');
    return '<option value="'+c.id+'">'+(function(){var ic=getCatIcon(c.icon||'saglik');return ic.label+' – '+c.name;})() +'</option>';
  }).join('');sel.value=v;}
}
function renderIcons(){
  var g=$('ci-icons');
  if(!g)return;
  g.innerHTML=CAT_ICONS.map(function(ic){
    var sel=(S.selIcon===ic.id);
    var div=document.createElement('div');
    div.className='cat-icon-opt'+(sel?' on':'');
    div.title=ic.label;
    div.setAttribute('onclick','selIcon("'+ic.id+'")');
    div.innerHTML='<span style="display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:10px;background:linear-gradient(135deg,'+ic.bg+')">'+ic.svg+'</span>'
      +'<span style="font-size:9.5px;font-weight:700;color:var(--muted);text-align:center;line-height:1.2;max-width:52px">'+ic.label.toUpperCase()+'</span>';
    return div.outerHTML;
  }).join('');
}
function selIcon(id){S.selIcon=id;renderIcons();}
function renderColors(){var g=$('ci-colors');if(!g)return;g.innerHTML=COLORS.map(function(c){return '<div class="copt'+(S.selColor===c?' on':'')+'" style="background:'+c+'" onclick="selColor(\''+c+'\')"></div>'}).join('');}
function selColor(c){S.selColor=c;renderColors();}
function openCatModal(){
  S_editCatId=null;
  $('ci-name').value='';
  $('cm-title').textContent='Yeni Kategori';
  $('cm-btn').textContent='Kategori Oluştur';
  S.selIcon='saglik';S.selColor='#6C63FF';
  renderIcons();renderColors();
  openOv('cm-overlay');
}
function editCat(id){
  var c=S.cats.find(function(x){return x.id===id});
  if(!c)return;
  S_editCatId=id;
  $('ci-name').value=c.name;
  $('cm-title').textContent='Kategoriyi Düzenle';
  $('cm-btn').textContent='Değişiklikleri Kaydet';
  S.selIcon=c.icon||'saglik';S.selColor=c.color;
  renderIcons();renderColors();
  openOv('cm-overlay');
}
function saveCat(){
  var name=val('ci-name').trim();if(!name){toast('Kategori adı gerekli!');return;}
  if(S_editCatId){
    var c=S.cats.find(function(x){return x.id===S_editCatId});
    if(c){c.name=name;c.icon=S.selIcon;c.color=S.selColor;}
    closeOv('cm-overlay');toast('Kategori güncellendi ✅');
  } else {
    S.cats.push({id:'c'+Date.now(),name:name,icon:S.selIcon,color:S.selColor});
    closeOv('cm-overlay');toast('Kategori oluşturuldu 📁');
  }
  S_editCatId=null;
  renderAll();checkBadges();
}
function deleteCat(id){
  if(!confirm('Bu kategoriyi silmek istediğinizden emin misiniz?'))return;
  S.cats=S.cats.filter(function(c){return c.id!==id});
  S.goals.forEach(function(g){if(g.cat===id)g.cat='';});
  toast('Kategori silindi 🗑️');renderAll();
}

/* ══════════════════════════════════════
   İLERLEME
══════════════════════════════════════ */
function renderProgress(){
  var tot=S.goals.length,d=cDone(S),act=S.goals.filter(function(g){return g.st==='active'}).length,rate=tot>0?Math.round(d/tot*100):0;
  setText('p-tot',tot);setText('p-done',d);setText('p-act',act);setText('p-rate','%'+rate);
  var now=new Date(),wa=new Date(now-7*86400000);
  setText('w-new',S.goals.filter(function(g){return new Date(g.creAt)>=wa}).length);
  setText('w-done',S.goals.filter(function(g){return g.compAt&&new Date(g.compAt)>=wa}).length);

  // Grafik verisi (son 7 gün)
  var days=['Pzt','Sal','Çrş','Prş','Cum','Cmt','Paz'];
  var cols=['#6C63FF','#8B85FF','#00C9A7','#FF8C42','#FFD166','#EF4444','#10B981'];
  var vals=[];
  var dates=[];
  for(var i=0;i<7;i++){
    var d2=new Date(now);
    d2.setDate(d2.getDate()-6+i);
    dates.push(d2.toDateString());
    vals.push(S.goals.filter(function(g){return g.compAt&&new Date(g.compAt).toDateString()===d2.toDateString();}).length);
  }
  var mx=Math.max.apply(null,vals.concat([1]));

  // Sütun grafik
  var cb=$('chart-b');
  if(cb) cb.innerHTML=vals.map(function(v,i){
    return '<div class="cbar" data-date="'+dates[i]+'" data-day="'+days[i]+'" data-val="'+v+'" '
      +'onclick="showDayDetail(\''+dates[i]+'\',\''+days[i]+'\')" '
      +'title="'+days[i]+': '+v+' hedef" '
      +'style="height:'+(v/mx*100)+'%;background:'+cols[i]+';cursor:pointer;position:relative" '
      +'onmouseover="this.style.opacity=\'.75\'" onmouseout="this.style.opacity=\'1\'"></div>';
  }).join('');

  // Çizgi grafik
  drawLineChart(vals, dates, days, cols, mx);

  // Etiketler
  var cl=$('chart-l');
  if(cl) cl.innerHTML=days.map(function(d){return '<div class="clbl">'+d+'</div>';}).join('');

  // Kategori bazlı
  var cp=$('cat-prog');
  if(cp){
    if(!S.cats.length){cp.innerHTML='<p style="color:var(--muted);font-size:13.5px">Henüz kategorili hedef bulunmuyor</p>';return;}
    cp.innerHTML=S.cats.map(function(c){
      var cg=S.goals.filter(function(g){return g.cat===c.id}),cd=cg.filter(function(g){return g.st==='completed'}).length,pct=cg.length?Math.round(cd/cg.length*100):0;
      var catIc2=getCatIcon(c.icon||'saglik');
      var iconSpan='<span style="display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:6px;background:linear-gradient(135deg,'+catIc2.bg+');margin-right:6px;vertical-align:middle">'+catIc2.svg.replace('stroke-width="1.6"','stroke-width="1.8"')+'</span>';
      return '<div style="margin-bottom:13px"><div style="display:flex;justify-content:space-between;margin-bottom:5px;align-items:center">'
        +'<span style="font-weight:700;font-size:13.5px;display:flex;align-items:center">'+iconSpan+c.name+'</span>'
        +'<span style="font-size:12.5px;color:var(--muted)">'+cd+'/'+cg.length+' ('+pct+'%)</span></div>'
        +'<div class="pbw"><div class="pb" style="width:'+pct+'%;background:'+c.color+'"></div></div></div>';
    }).join('');
  }
}

/* ══════════════════════════════════════
   ROZETLER
══════════════════════════════════════ */
function renderBadges(){
  var grid=$('bgrid');if(!grid)return;
  var earned=BADGES.filter(function(b){return b.f(S)}).length;
  setText('bcnt',earned+' / 30 rozet kazanıldı');
  grid.innerHTML=BADGES.map(function(b){
    var is=b.f(S);
    return '<div class="bcard'+(is?' earned':'')+'"><div class="bemi">'+b.e+'</div><div class="bname">'+b.name+'</div><div class="bdesc">'+b.d+'</div><div class="bpt">'+(is?'✅ Kazanıldı':'Devam ediyor...')+'</div></div>';
  }).join('');
}
function renderDashBadges(){
  var el=$('d-blist');if(!el)return;
  var earned=BADGES.filter(function(b){return b.f(S)});
  if(!earned.length){el.innerHTML='<div class="empty"><div class="ei">🏆</div><p>Henüz rozet kazanılmamış</p><p style="font-size:12px">Hedeflerini tamamlayarak rozet kazan!</p></div>';return;}
  el.innerHTML='<div style="display:flex;flex-wrap:wrap;gap:8px;padding:6px 0">'+earned.slice(0,6).map(function(b){return '<div style="display:flex;flex-direction:column;align-items:center;gap:3px;width:55px"><span style="font-size:26px">'+b.e+'</span><span style="font-size:10px;font-weight:700;text-align:center;color:var(--muted)">'+b.name+'</span></div>'}).join('')+'</div>';
}
function checkBadges(){
  var n=BADGES.filter(function(b){return b.f(S)}).length;
  if(n>S.earnedCount){var nb=BADGES.filter(function(b){return b.f(S)})[n-1];toast('🏆 Yeni rozet: '+nb.name+' '+nb.e);S.earnedCount=n;}
}

/* ══════════════════════════════════════
   PROFİL
══════════════════════════════════════ */
function renderProfStats(){
  var d=cDone(S),b=BADGES.filter(function(b){return b.f(S)}).length,rate=S.goals.length>0?Math.round(d/S.goals.length*100):0;
  setText('ps-g',S.goals.length);setText('ps-b',b);setText('ps-r','%'+rate);
}
function saveProfile(){
  var n=val('pn-inp').trim();
  var newEmail=val('pe-inp').trim();
  if(!n){toast('Ad soyad gerekli!');return;}
  if(!newEmail||!newEmail.includes('@')){toast('Geçerli bir e-posta girin!');return;}

  var oldEmail=S.user.email;

  // E-posta değiştiyse yeni e-posta başka hesapta kayıtlı mı kontrol et
  if(newEmail!==oldEmail){
    var users2=JSON.parse(localStorage.getItem('om_users')||'[]');
    if(users2.find(function(u){return u.email===newEmail})){toast('Bu e-posta zaten kayıtlı!');return;}
    // Eski anahtardaki veriyi sil, yeni anahtara taşı
    localStorage.removeItem('om_data_'+oldEmail);
    // om_users'da email güncelle
    var uidx=users2.findIndex(function(u){return u.email===oldEmail});
    if(uidx>=0){users2[uidx].email=newEmail;localStorage.setItem('om_users',JSON.stringify(users2));}
  }

  S.user.name=n;
  S.user.email=newEmail;
  S.user.bio=val('pb-inp');
  setText('pname',n);
  setText('pemail',newEmail);
  setText('wname','Merhaba, '+n.split(' ')[0]+' 👋');
  saveUserData();
  toast('Profil güncellendi ✅');
}
function changePass(){
  var c=val('cp-inp'),n=val('np-inp');
  if(!c||!n){toast('Şifre alanlarını doldurun');return;}
  if(c!==S.user.pass){toast('Mevcut şifre yanlış!');return;}
  if(n.length<6){toast('Yeni şifre en az 6 karakter olmalı');return;}
  S.user.pass=n;
  $('cp-inp').value='';$('np-inp').value='';
  saveUserData(); // om_users da güncellenir
  toast('Şifre değiştirildi 🔑');
}

/* ══════════════════════════════════════
   AVATAR
══════════════════════════════════════ */
function renderAvGrid(){
  var g=$('av-grid');if(!g)return;
  g.innerHTML=AVATARS.map(function(a){
    return '<div class="av-wrap"><div class="av-opt'+(S.user&&S.user.avatar===a.id?' on':'')+'" onclick="pickAv(\''+a.id+'\')" title="'+a.label+'">'+a.svg+'</div><div class="av-label">'+a.label+'</div></div>';
  }).join('');
}
function setAvDisp(id){
  var a=AVATARS.find(function(x){return x.id===id})||AVATARS[0];
  var el=$('av-disp');if(el)el.innerHTML=a.svg;
}
function pickAv(id){S.user.avatar=id;setAvDisp(id);renderAvGrid();saveUserData();}

/* ══════════════════════════════════════
   YARDIMCILAR
══════════════════════════════════════ */
function $(id){return document.getElementById(id);}
function setText(id,v){var el=$(id);if(el)el.textContent=v;}
function openOv(id){$(id).classList.add('on');}
function closeOv(id){$(id).classList.remove('on');}
function empty(ico,t,s){return '<div class="empty"><div class="ei">'+ico+'</div><p>'+t+'</p><p style="font-size:12px">'+s+'</p></div>';}
function emptyBtn(ico,t,fn,btn){return '<div class="empty"><div class="ei">'+ico+'</div><p>'+t+'</p><button class="btno" onclick="'+fn+'">'+btn+'</button></div>';}
function toast(msg){
  var t=$('toast');
  t.textContent=msg;
  t.classList.add('on');
  clearTimeout(t._t);
  t._t=setTimeout(function(){t.classList.remove('on');},3200);
}
/* ── Grafik modu ── */
var chartMode='bar';
function setChartMode(mode){
  chartMode=mode;
  $('btn-bar').classList.toggle('on',mode==='bar');
  $('btn-line').classList.toggle('on',mode==='line');
  var cb=$('chart-b'), ls=$('chart-line-svg');
  if(cb) cb.style.display=mode==='bar'?'flex':'none';
  if(ls) ls.style.display=mode==='line'?'block':'none';
}
function drawLineChart(vals,dates,days,cols,mx){
  var svg=$('chart-line-svg');
  if(!svg)return;
  var W=svg.clientWidth||300, H=88, pad=12;
  var n=vals.length;
  if(n<2){svg.innerHTML='<text x="50%" y="50%" text-anchor="middle" fill="var(--muted)" font-size="12">Veri yok</text>';return;}
  // Nokta koordinatları
  var pts=vals.map(function(v,i){
    return {
      x: pad + i*(W-2*pad)/(n-1),
      y: H - pad - (mx>0?(v/mx)*(H-2*pad):0),
      v:v, date:dates[i], day:days[i]
    };
  });
  // Gradient defs
  var d='<defs><linearGradient id="lcg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6C63FF" stop-opacity=".3"/><stop offset="100%" stop-color="#6C63FF" stop-opacity="0"/></linearGradient></defs>';
  // Fill area
  var fillPath='M'+pts[0].x+','+(H-pad);
  pts.forEach(function(p){fillPath+=' L'+p.x+','+p.y;});
  fillPath+=' L'+pts[pts.length-1].x+','+(H-pad)+' Z';
  d+='<path d="'+fillPath+'" fill="url(#lcg)"/>';
  // Line
  var linePath='M'+pts.map(function(p){return p.x+','+p.y;}).join(' L');
  d+='<path d="'+linePath+'" fill="none" stroke="#6C63FF" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>';
  // Dots
  pts.forEach(function(p){
    d+='<circle class="lc-point" cx="'+p.x+'" cy="'+p.y+'" r="5" fill="#6C63FF" stroke="#fff" stroke-width="2"'
      +' onclick="showDayDetail(\''+p.date+'\',\''+p.day+'\')"'
      +' onmouseover="this.setAttribute(\'r\',7)" onmouseout="this.setAttribute(\'r\',5)">'
      +'<title>'+p.day+': '+p.v+' hedef</title></circle>';
    if(p.v>0){
      d+='<text x="'+p.x+'" y="'+(p.y-9)+'" text-anchor="middle" fill="var(--p)" font-size="10" font-weight="700">'+p.v+'</text>';
    }
  });
  svg.innerHTML=d;
  svg.style.display=chartMode==='line'?'block':'none';
}
/* ── Gün detayı modal ── */
function showDayDetail(dateStr,dayName){
  var goalsOnDay=S.goals.filter(function(g){
    return g.compAt&&new Date(g.compAt).toDateString()===dateStr;
  });
  var addedOnDay=S.goals.filter(function(g){
    return g.creAt&&new Date(g.creAt).toDateString()===dateStr;
  });
  var d=new Date(dateStr);
  var fmt=d.getDate()+'.'+(d.getMonth()+1)+'.'+d.getFullYear();
  setText('day-modal-title','📅 '+dayName+' – '+fmt);
  var body=$('day-modal-body');
  if(!body)return;
  var html='';
  if(goalsOnDay.length){
    html+='<div style="font-weight:800;font-size:14px;margin-bottom:10px;color:var(--s)">✅ O Gün Tamamlanan ('+goalsOnDay.length+')</div>';
    html+=goalsOnDay.map(function(g){
      var cat=S.cats.find(function(c){return c.id===g.cat});
      var dmIc=cat?getCatIcon(cat.icon||'saglik'):null;
      var dmStyle=dmIc?'background:linear-gradient(135deg,'+dmIc.bg+')':'background:#EEF2FF';
      return '<div class="dm-goal"><div class="dm-ico" style="'+dmStyle+'">'+(function(){var gi=getGoalIcon(g.emoji||'hedef');return gi.svg;})()+'</div>'
        +'<div class="dm-info"><div class="dm-name">'+g.title+'</div>'
        +'<div class="dm-meta">'+(cat?cat.name:'Kategori yok')+'</div></div>'
        +'<span class="bs bc">✅ Tamamlandı</span></div>';
    }).join('');
  }
  if(addedOnDay.length){
    html+='<div style="font-weight:800;font-size:14px;margin:14px 0 10px;color:var(--p)">➕ O Gün Eklenen ('+addedOnDay.length+')</div>';
    html+=addedOnDay.map(function(g){
      var cat=S.cats.find(function(c){return c.id===g.cat});
      var sb=g.st==='completed'?'<span class="bs bc">✅</span>':g.st==='active'?'<span class="bs ba">🔵</span>':'<span class="bs bp">⏳</span>';
      var dmIc2=cat?getCatIcon(cat.icon||'saglik'):null;
      var dmStyle2=dmIc2?'background:linear-gradient(135deg,'+dmIc2.bg+')':'background:#EEF2FF';
      var dmSvg2=(function(){var gi=getGoalIcon(g.emoji||'hedef');return gi.svg;})();
      return '<div class="dm-goal"><div class="dm-ico" style="'+dmStyle2+'">'+dmSvg2+'</div>'
        +'<div class="dm-info"><div class="dm-name">'+g.title+'</div>'
        +'<div class="dm-meta">'+(cat?cat.name:'Kategori yok')+'</div></div>'+sb+'</div>';
    }).join('');
  }
  if(!goalsOnDay.length&&!addedOnDay.length){
    html='<div class="empty"><div class="ei">📅</div><p>Bu gün için kayıt bulunamadı</p></div>';
  }
  body.innerHTML=html;
  openOv('day-overlay');
}
function toggleDark(){
  S.dark=!S.dark;
  document.body.classList.toggle('dark',S.dark);
  $('dark-btn').innerHTML=S.dark?'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>':'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
}
document.querySelectorAll('.overlay').forEach(function(o){
  o.addEventListener('click',function(e){if(e.target===o)o.classList.remove('on');});
});
// Sayfa yüklendiğinde gelecek hedefleri kontrol et
if(typeof checkFutureGoals==='function') checkFutureGoals();