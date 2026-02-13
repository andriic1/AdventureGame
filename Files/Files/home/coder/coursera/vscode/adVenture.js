<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>DragonQuest — Text Adventure (JavaScript)</title>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@400;600;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">

  <style>
    :root{
      --bg0:#07060a;
      --bg1:#0d0a12;
      --ink:#efeaf7;
      --muted:#bfb5d6;
      --faint:rgba(239,234,247,.12);
      --fainter:rgba(239,234,247,.08);
      --glass:rgba(18, 13, 24, .55);
      --line:rgba(239,234,247,.16);

      --ember:#ff5a3d;
      --gold:#f6c86a;
      --moss:#79f2c0;
      --violet:#b891ff;
      --sky:#76b7ff;

      --shadow: 0 20px 60px rgba(0,0,0,.55);
      --shadow2: 0 10px 26px rgba(0,0,0,.35);
      --radius: 22px;
      --radius2: 16px;

      --mono: "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
      --display: "Unbounded", system-ui, -apple-system, Segoe UI, Roboto, "Helvetica Neue", Arial, "Noto Sans", "Liberation Sans", sans-serif;
    }

    *{ box-sizing:border-box; }
    html,body{ height:100%; }
    body{
      margin:0;
      color:var(--ink);
      font-family: var(--mono);
      background:
        radial-gradient(900px 500px at 10% 20%, rgba(184,145,255,.14), transparent 60%),
        radial-gradient(700px 540px at 88% 18%, rgba(118,183,255,.12), transparent 60%),
        radial-gradient(900px 700px at 60% 88%, rgba(255,90,61,.10), transparent 60%),
        linear-gradient(180deg, var(--bg0), var(--bg1));
      overflow-x:hidden;
    }

    /* Subtle "rune" texture using SVG data URI */
    .texture{
      position:fixed;
      inset:0;
      pointer-events:none;
      opacity:.16;
      mix-blend-mode: overlay;
      filter: blur(.1px);
      background-image:
        url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='420' height='420' viewBox='0 0 420 420'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23ffffff' stop-opacity='.10'/%3E%3Cstop offset='1' stop-color='%23ffffff' stop-opacity='.02'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='420' height='420' fill='none'/%3E%3Cg fill='none' stroke='url(%23g)' stroke-width='1'%3E%3Cpath d='M40 70h70v70H40z'/%3E%3Cpath d='M150 40l80 0 0 80 -80 0z'/%3E%3Cpath d='M280 70h90v90h-90z'/%3E%3Cpath d='M60 210c40-40 70-40 110 0s70 40 110 0 70-40 110 0'/%3E%3Cpath d='M70 320l80-60 60 60 70-60 70 60 60-60'/%3E%3Cpath d='M210 140v120'/%3E%3Cpath d='M120 150h180'/%3E%3Cpath d='M120 270h180'/%3E%3C/g%3E%3C/svg%3E");
      background-size: 420px 420px;
    }

    header{
      position:sticky;
      top:0;
      z-index:10;
      backdrop-filter: blur(10px);
      background: linear-gradient(180deg, rgba(7,6,10,.78), rgba(7,6,10,.36));
      border-bottom: 1px solid rgba(239,234,247,.10);
    }
    .topbar{
      max-width: 1160px;
      margin:0 auto;
      padding: 18px clamp(16px, 3vw, 26px);
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:14px;
    }
    .brand{
      display:flex;
      align-items:baseline;
      gap:10px;
      white-space:nowrap;
    }
    .brand h1{
      margin:0;
      font-family: var(--display);
      letter-spacing: .02em;
      font-weight: 800;
      font-size: clamp(18px, 2.2vw, 22px);
      text-transform: uppercase;
    }
    .brand .tag{
      color: var(--muted);
      font-size: 12px;
      letter-spacing:.08em;
      text-transform: uppercase;
      opacity:.95;
    }

    .meta{
      display:flex;
      align-items:center;
      gap:10px;
      flex-wrap:wrap;
      justify-content:flex-end;
    }
    .pill{
      display:flex;
      align-items:center;
      gap:8px;
      padding: 8px 10px;
      border-radius: 999px;
      background: rgba(18, 13, 24, .42);
      border: 1px solid rgba(239,234,247,.12);
      box-shadow: var(--shadow2);
      font-size: 12px;
      color: var(--muted);
    }
    .dot{
      width:8px; height:8px; border-radius:50%;
      background: var(--moss);
      box-shadow: 0 0 0 3px rgba(121,242,192,.14);
    }
    .dot.warn{ background: var(--gold); box-shadow: 0 0 0 3px rgba(246,200,106,.14); }
    .dot.danger{ background: var(--ember); box-shadow: 0 0 0 3px rgba(255,90,61,.14); }

    main{
      max-width: 1160px;
      margin: 0 auto;
      padding: 22px clamp(16px, 3vw, 26px) 30px;
      display:grid;
      grid-template-columns: 1.25fr .75fr;
      gap: 18px;
    }
    @media (max-width: 980px){
      main{ grid-template-columns: 1fr; }
    }

    .panel{
      border-radius: var(--radius);
      background: linear-gradient(180deg, rgba(18,13,24,.62), rgba(18,13,24,.40));
      border: 1px solid rgba(239,234,247,.12);
      box-shadow: var(--shadow);
      overflow:hidden;
      position:relative;
    }

    /* Hero inside the main panel */
    .hero{
      padding: 24px 22px 18px;
      border-bottom: 1px solid rgba(239,234,247,.10);
      position:relative;
      isolation:isolate;
    }
    .hero .gridlines{
      position:absolute; inset:-40px -40px -40px -40px;
      background:
        linear-gradient(to right, rgba(239,234,247,.06) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(239,234,247,.06) 1px, transparent 1px);
      background-size: 54px 54px;
      opacity:.55;
      mask-image: radial-gradient(50% 55% at 10% 20%, black 0 60%, transparent 70%),
                  radial-gradient(50% 55% at 80% 20%, black 0 55%, transparent 70%),
                  radial-gradient(60% 60% at 50% 80%, black 0 55%, transparent 72%);
      z-index:-1;
    }
    .hero .sigil{
      position:absolute;
      right:-110px;
      top:-120px;
      width: 380px;
      height: 380px;
      border-radius: 50%;
      background:
        radial-gradient(circle at 30% 30%, rgba(184,145,255,.35), transparent 55%),
        radial-gradient(circle at 70% 65%, rgba(255,90,61,.22), transparent 60%),
        radial-gradient(circle at 50% 50%, rgba(246,200,106,.16), transparent 62%);
      filter: blur(.2px);
      z-index:-1;
    }
    .hero .sigil::before{
      content:"";
      position:absolute;
      inset: 40px;
      border-radius: 50%;
      border: 1px dashed rgba(239,234,247,.22);
      transform: rotate(16deg);
    }
    .hero .sigil::after{
      content:"";
      position:absolute;
      inset: 96px;
      border-radius: 50%;
      border: 1px solid rgba(239,234,247,.12);
    }

    .hero h2{
      margin: 0 0 8px;
      font-family: var(--display);
      font-weight: 800;
      letter-spacing: .01em;
      text-transform: uppercase;
      font-size: clamp(22px, 2.8vw, 34px);
      line-height: 1.05;
    }
    .hero p{
      margin: 0;
      color: var(--muted);
      max-width: 70ch;
      font-size: 13.5px;
      line-height: 1.55;
    }
    .hero .hint{
      margin-top: 12px;
      display:flex;
      gap:10px;
      flex-wrap:wrap;
      align-items:center;
      color: rgba(239,234,247,.80);
      font-size: 12px;
    }
    kbd{
      font-family: var(--mono);
      font-size: 11px;
      padding: 2px 7px;
      border-radius: 8px;
      border: 1px solid rgba(239,234,247,.18);
      background: rgba(0,0,0,.25);
      color: rgba(239,234,247,.92);
      box-shadow: inset 0 0 0 1px rgba(255,255,255,.03);
    }

    .console{
      padding: 0;
      display:flex;
      flex-direction:column;
      min-height: 520px;
    }
    .log{
      padding: 18px 18px 10px;
      flex: 1;
      overflow:auto;
      scroll-behavior:smooth;
      background:
        radial-gradient(600px 300px at 20% 0%, rgba(118,183,255,.08), transparent 60%),
        radial-gradient(700px 360px at 80% 10%, rgba(184,145,255,.08), transparent 60%);
    }

    .line{
      margin: 0 0 10px;
      padding: 10px 12px;
      border-radius: 14px;
      border: 1px solid rgba(239,234,247,.10);
      background: rgba(0,0,0,.20);
      color: rgba(239,234,247,.92);
      line-height: 1.45;
      font-size: 13px;
      position:relative;
      animation: rise .5s ease both;
    }
    .line small{
      display:block;
      margin-top: 6px;
      color: rgba(239,234,247,.58);
      font-size: 11px;
      letter-spacing: .02em;
    }
    .line.system{
      background: rgba(118,183,255,.08);
      border-color: rgba(118,183,255,.18);
    }
    .line.warn{
      background: rgba(246,200,106,.08);
      border-color: rgba(246,200,106,.18);
    }
    .line.danger{
      background: rgba(255,90,61,.08);
      border-color: rgba(255,90,61,.18);
    }
    .line.success{
      background: rgba(121,242,192,.08);
      border-color: rgba(121,242,192,.18);
    }

    @keyframes rise{
      from{ opacity:0; transform: translateY(10px); }
      to{ opacity:1; transform: translateY(0); }
    }

    .inputRow{
      padding: 14px 14px;
      border-top: 1px solid rgba(239,234,247,.10);
      display:flex;
      gap:10px;
      align-items:center;
      background: linear-gradient(180deg, rgba(0,0,0,.10), rgba(0,0,0,.18));
    }
    .prompt{
      flex:1;
      display:flex;
      align-items:center;
      gap:10px;
      border-radius: 16px;
      border: 1px solid rgba(239,234,247,.14);
      background: rgba(0,0,0,.28);
      box-shadow: inset 0 0 0 1px rgba(255,255,255,.03);
      padding: 10px 12px;
    }
    .chev{
      color: rgba(239,234,247,.65);
      font-weight: 600;
      letter-spacing:.02em;
      user-select:none;
    }
    input[type="text"]{
      flex:1;
      border:0;
      outline:none;
      font-family: var(--mono);
      font-size: 13px;
      color: rgba(239,234,247,.92);
      background: transparent;
      padding: 4px 0;
      min-width: 0;
    }
    input::placeholder{ color: rgba(239,234,247,.45); }

    .btn{
      border: 1px solid rgba(239,234,247,.16);
      background: rgba(18,13,24,.44);
      color: rgba(239,234,247,.92);
      padding: 10px 12px;
      border-radius: 16px;
      font-family: var(--mono);
      font-size: 12.5px;
      cursor:pointer;
      transition: transform .12s ease, border-color .12s ease, background .12s ease, box-shadow .12s ease;
      box-shadow: var(--shadow2);
      user-select:none;
      white-space:nowrap;
    }
    .btn:hover{
      transform: translateY(-1px);
      border-color: rgba(239,234,247,.26);
      background: rgba(18,13,24,.55);
    }
    .btn:active{ transform: translateY(0px) scale(.98); }

    .btn.primary{
      border-color: rgba(246,200,106,.28);
      background:
        linear-gradient(180deg, rgba(246,200,106,.22), rgba(255,90,61,.16));
      box-shadow: 0 14px 36px rgba(0,0,0,.45), 0 0 0 4px rgba(246,200,106,.07);
    }
    .btn.primary:hover{
      border-color: rgba(246,200,106,.42);
      box-shadow: 0 16px 44px rgba(0,0,0,.55), 0 0 0 4px rgba(255,90,61,.08);
    }

    /* Sidebar */
    aside{
      display:flex;
      flex-direction:column;
      gap: 18px;
    }
    .stats{
      padding: 18px 18px 16px;
    }
    .stats h3, .help h3{
      margin:0 0 10px;
      font-family: var(--display);
      text-transform: uppercase;
      letter-spacing: .06em;
      font-weight: 800;
      font-size: 13px;
      color: rgba(239,234,247,.92);
    }

    .statgrid{
      display:grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }
    .stat{
      padding: 12px 12px;
      border-radius: 16px;
      border: 1px solid rgba(239,234,247,.10);
      background: rgba(0,0,0,.20);
      min-height: 62px;
    }
    .stat .label{
      color: rgba(239,234,247,.62);
      font-size: 11px;
      letter-spacing:.02em;
      text-transform: uppercase;
    }
    .stat .value{
      margin-top: 6px;
      font-family: var(--display);
      font-weight: 800;
      letter-spacing: .02em;
      font-size: 18px;
    }
    .stat .sub{
      margin-top: 2px;
      color: rgba(239,234,247,.58);
      font-size: 11px;
    }

    .inv{
      margin-top: 10px;
      padding-top: 10px;
      border-top: 1px solid rgba(239,234,247,.10);
      display:flex;
      gap:8px;
      flex-wrap:wrap;
    }
    .chip{
      padding: 7px 10px;
      border-radius: 999px;
      border: 1px solid rgba(239,234,247,.14);
      background: rgba(0,0,0,.20);
      color: rgba(239,234,247,.86);
      font-size: 12px;
    }
    .chip.empty{
      color: rgba(239,234,247,.55);
      border-style:dashed;
      background: rgba(0,0,0,.14);
    }

    .help{
      padding: 18px 18px 16px;
    }
    .help ul{
      margin:0;
      padding-left: 18px;
      color: rgba(239,234,247,.78);
      font-size: 12.5px;
      line-height: 1.55;
    }
    .help li{ margin: 8px 0; }
    .help code{
      font-family: var(--mono);
      font-size: 12px;
      padding: 1px 6px;
      border-radius: 8px;
      border: 1px solid rgba(239,234,247,.14);
      background: rgba(0,0,0,.22);
      color: rgba(239,234,247,.92);
      white-space:nowrap;
    }

    footer{
      max-width: 1160px;
      margin: 0 auto;
      padding: 0 clamp(16px, 3vw, 26px) 22px;
      color: rgba(239,234,247,.55);
      font-size: 12px;
      line-height: 1.5;
    }

    .reveal{ opacity:0; transform: translateY(10px); }
    .reveal.in{ opacity:1; transform: translateY(0); transition: opacity .5s ease, transform .5s ease; }

    .sr-only{
      position:absolute!important;
      width:1px!important;
      height:1px!important;
      padding:0!important;
      margin:-1px!important;
      overflow:hidden!important;
      clip:rect(0,0,0,0)!important;
      white-space:nowrap!important;
      border:0!important;
    }
  </style>
</head>
<body>
  <div class="texture" aria-hidden="true"></div>

  <header>
    <div class="topbar">
      <div class="brand">
        <h1>DragonQuest</h1>
        <div class="tag">Text adventure • browser JS</div>
      </div>

      <div class="meta">
        <div class="pill" title="Game status">
          <span id="statusDot" class="dot"></span>
          <span id="statusText">READY</span>
        </div>
        <button class="btn" id="btnNew" type="button" title="Start a new game">New Game</button>
        <button class="btn primary" id="btnHelp" type="button" title="Show command help">Commands</button>
      </div>
    </div>
  </header>

  <main>
    <section class="panel console reveal" aria-label="Game console">
      <div class="hero">
        <div class="gridlines" aria-hidden="true"></div>
        <div class="sigil" aria-hidden="true"></div>

        <h2>Defeat the dragon in the mountains.</h2>
        <p>
          You begin in a village with a few coins and no weapon. Visit the blacksmith, buy a magical sword,
          then brave the forest and caves. Monsters have armor that reduces your damage. The dragon’s scales
          are worse.
        </p>
        <div class="hint" aria-label="Keyboard hints">
          <span>Type commands like <kbd>help</kbd>, <kbd>go forest</kbd>, <kbd>buy sword</kbd>, <kbd>attack</kbd>.</span>
          <span>Press <kbd>Enter</kbd> to submit.</span>
        </div>
      </div>

      <div id="log" class="log" role="log" aria-live="polite" aria-relevant="additions text"></div>

      <div class="inputRow" aria-label="Command input">
        <div class="prompt">
          <span class="chev" aria-hidden="true">›</span>
          <label class="sr-only" for="cmd">Command</label>
          <input id="cmd" type="text" autocomplete="off" spellcheck="false" placeholder="Type a command… (e.g., 'help')" />
        </div>
        <button class="btn primary" id="btnSend" type="button">Send</button>
      </div>
    </section>

    <aside class="reveal" aria-label="Player status">
      <section class="panel stats">
        <h3>Adventurer</h3>
        <div class="statgrid" role="group" aria-label="Stats">
          <div class="stat">
            <div class="label">Name</div>
            <div class="value" id="uiName">—</div>
            <div class="sub" id="uiLoc">Location: —</div>
          </div>
          <div class="stat">
            <div class="label">Health</div>
            <div class="value" id="uiHP">100</div>
            <div class="sub" id="uiHPSub">Stable</div>
          </div>
          <div class="stat">
            <div class="label">Gold</div>
            <div class="value" id="uiGold">20</div>
            <div class="sub">Spend wisely</div>
          </div>
          <div class="stat">
            <div class="label">Damage</div>
            <div class="value" id="uiDmg">0</div>
            <div class="sub" id="uiWeapon">Weapon: None</div>
          </div>
        </div>

        <div class="inv" aria-label="Inventory" id="uiInv"></div>
      </section>

      <section class="panel help" id="helpPanel" hidden>
        <h3>Commands</h3>
        <ul>
          <li><code>name &lt;you&gt;</code> — set your adventurer name</li>
          <li><code>look</code> — describe your current location</li>
          <li><code>go village|forest|cave|mountains</code> — travel</li>
          <li><code>buy sword</code> — only in the village (blacksmith)</li>
          <li><code>attack</code> — fight the current enemy (if any)</li>
          <li><code>rest</code> — recover a little health (safer in village)</li>
          <li><code>stats</code> — show your stats</li>
          <li><code>help</code> — show this panel</li>
          <li><code>new</code> — restart the game</li>
        </ul>
      </section>
    </aside>
  </main>

  <footer>
    Built as a progression-based JavaScript mini-project. No external images; visuals are CSS and inline SVG texture.
  </footer>

  <script>
    // ===========================
    // DragonQuest — Working JS
    // ===========================

    const $ = (sel) => document.querySelector(sel);

    const ui = {
      log: $("#log"),
      cmd: $("#cmd"),
      btnSend: $("#btnSend"),
      btnNew: $("#btnNew"),
      btnHelp: $("#btnHelp"),
      helpPanel: $("#helpPanel"),
      statusDot: $("#statusDot"),
      statusText: $("#statusText"),

      name: $("#uiName"),
      loc: $("#uiLoc"),
      hp: $("#uiHP"),
      hpSub: $("#uiHPSub"),
      gold: $("#uiGold"),
      dmg: $("#uiDmg"),
      weapon: $("#uiWeapon"),
      inv: $("#uiInv"),
    };

    const rng = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

    const game = {
      running: true,
      turn: 0,
      location: "village",
      player: {
        name: "",
        hp: 100,
        maxHp: 100,
        gold: 20,
        baseDamage: 0, // defenseless until sword
        weapon: null,  // {name, damage}
        inventory: [],
      },
      world: {
        sword: { name: "Magical Sword", damage: 18, price: 15 },
        locations: {
          village: {
            title: "Village of Cinderbrook",
            desc: "Warm lanterns. A blacksmith’s anvil rings. The road splits toward the forest, cave, and mountains.",
            canRest: true
          },
          forest: {
            title: "Whispering Forest",
            desc: "Boughs knit a dark ceiling. Something watches from the ferns.",
            canRest: false
          },
          cave: {
            title: "Gloomjaw Cave",
            desc: "Cold air and scraped stone. Echoes carry the sound of claws.",
            canRest: false
          },
          mountains: {
            title: "Ashcap Mountains",
            desc: "Thin air, black rock. The dragon’s shadow passes across the ridges.",
            canRest: false
          }
        }
      },
      enemy: null, // {name, hp, maxHp, defense, minAtk, maxAtk, goldDrop, flavor}
      flags: {
        dragonDefeated: false
      }
    };

    function setStatus(kind, text){
      ui.statusText.textContent = text;
      ui.statusDot.className = "dot" + (kind ? " " + kind : "");
    }

    function addLine(text, kind="system"){
      const p = document.createElement("p");
      p.className = `line ${kind}`;
      p.innerHTML = text;
      const stamp = document.createElement("small");
      stamp.textContent = `Turn ${game.turn} • ${game.world.locations[game.location].title}`;
      p.appendChild(stamp);
      ui.log.appendChild(p);
      ui.log.scrollTop = ui.log.scrollHeight;
    }

    function syncUI(){
      const pl = game.player;
      ui.name.textContent = pl.name || "—";
      ui.loc.textContent = `Location: ${game.world.locations[game.location].title}`;
      ui.hp.textContent = String(pl.hp);
      ui.gold.textContent = String(pl.gold);

      const dmg = getPlayerDamage();
      ui.dmg.textContent = String(dmg);
      ui.weapon.textContent = `Weapon: ${pl.weapon ? pl.weapon.name : "None"}`;

      // HP sublabel
      const pct = pl.hp / pl.maxHp;
      ui.hpSub.textContent = pct > .7 ? "Stable" : pct > .35 ? "Wounded" : "Critical";

      // Inventory chips
      ui.inv.innerHTML = "";
      if (pl.inventory.length === 0){
        const chip = document.createElement("span");
        chip.className = "chip empty";
        chip.textContent = "Inventory empty";
        ui.inv.appendChild(chip);
      } else {
        pl.inventory.forEach(item => {
          const chip = document.createElement("span");
          chip.className = "chip";
          chip.textContent = item;
          ui.inv.appendChild(chip);
        });
      }

      // Status indicator
      if (!game.running){
        setStatus("danger", "GAME OVER");
      } else if (game.enemy && game.enemy.hp > 0){
        setStatus("warn", "IN COMBAT");
      } else {
        setStatus("", "READY");
      }
    }

    function getPlayerDamage(){
      // Defenseless until weapon purchased.
      // Could be expanded later with buffs, crits, etc.
      return game.player.weapon ? game.player.weapon.damage : game.player.baseDamage;
    }

    function describeLocation(){
      const loc = game.world.locations[game.location];
      let extra = "";
      if (game.location === "village" && !hasItem("Magical Sword")){
        extra = ` The blacksmith eyes you. “I’ve a <b>Magical Sword</b> for ${game.world.sword.price} gold. Say <b>buy sword</b>.”`;
      }
      if (game.enemy && game.enemy.hp > 0){
        extra += ` <b>${game.enemy.name}</b> stands before you (HP ${game.enemy.hp}/${game.enemy.maxHp}, DEF ${game.enemy.defense}).`;
      }
      addLine(`<b>${loc.title}</b><br>${loc.desc}${extra}`, "system");
    }

    function hasItem(name){
      return game.player.inventory.includes(name);
    }

    function spawnEnemyForLocation(){
      // Only spawn if none active
      if (game.enemy && game.enemy.hp > 0) return;

      const loc = game.location;

      if (loc === "village"){
        game.enemy = null;
        return;
      }

      if (loc === "forest"){
        const roll = rng(1, 100);
        if (roll <= 60){
          game.enemy = {
            name: "Barkhide Wolf",
            hp: rng(28, 36),
            maxHp: 0,
            defense: rng(3, 6),
            minAtk: 6,
            maxAtk: 11,
            goldDrop: rng(6, 10),
            flavor: "Its hide is tough with resin and splinters."
          };
        } else {
          game.enemy = {
            name: "Bandit Scout",
            hp: rng(24, 32),
            maxHp: 0,
            defense: rng(2, 5),
            minAtk: 5,
            maxAtk: 10,
            goldDrop: rng(8, 14),
            flavor: "Leather armor and a mean grin."
          };
        }
      }

      if (loc === "cave"){
        const roll = rng(1, 100);
        if (roll <= 55){
          game.enemy = {
            name: "Stoneback Troll",
            hp: rng(44, 58),
            maxHp: 0,
            defense: rng(7, 12),
            minAtk: 9,
            maxAtk: 15,
            goldDrop: rng(12, 20),
            flavor: "Rock plates jut from its shoulders like armor."
          };
        } else {
          game.enemy = {
            name: "Cave Wyrmling",
            hp: rng(36, 50),
            maxHp: 0,
            defense: rng(6, 10),
            minAtk: 8,
            maxAtk: 14,
            goldDrop: rng(14, 22),
            flavor: "A lesser drake with stubborn scales."
          };
        }
      }

      if (loc === "mountains"){
        // Dragon encounter is guaranteed once you arrive and haven't defeated it.
        if (!game.flags.dragonDefeated){
          game.enemy = {
            name: "The Ashcap Dragon",
            hp: 180,
            maxHp: 0,
            defense: 14,
            minAtk: 14,
            maxAtk: 24,
            goldDrop: 0,
            flavor: "Scale-armor like forged obsidian. Heat shimmers around its jaw."
          };
        } else {
          game.enemy = null;
        }
      }

      if (game.enemy){
        game.enemy.maxHp = game.enemy.hp;
        addLine(`A threat emerges: <b>${game.enemy.name}</b>. ${game.enemy.flavor} (DEF ${game.enemy.defense})`, "warn");
      }
    }

    function travel(to){
      const allowed = ["village","forest","cave","mountains"];
      if (!allowed.includes(to)){
        addLine(`You can’t go there. Try: <b>go village</b>, <b>go forest</b>, <b>go cave</b>, <b>go mountains</b>.`, "warn");
        return;
      }
      if (game.enemy && game.enemy.hp > 0){
        addLine(`You can’t flee while <b>${game.enemy.name}</b> blocks your path. Try <b>attack</b>.`, "danger");
        return;
      }
      game.location = to;
      game.turn++;
      describeLocation();
      spawnEnemyForLocation();
      syncUI();
    }

    function buySword(){
      if (game.location !== "village"){
        addLine("You need a blacksmith for that. Return to the <b>village</b>.", "warn");
        return;
      }
      if (hasItem(game.world.sword.name)){
        addLine("You already carry the Magical Sword. Its edge hums softly.", "system");
        return;
      }
      const {price, damage, name} = game.world.sword;
      if (game.player.gold < price){
        addLine(`The blacksmith shakes his head. “${price} gold.” You only have <b>${game.player.gold}</b>.`, "warn");
        return;
      }
      game.player.gold -= price;
      game.player.weapon = { name, damage };
      game.player.inventory.push(name);
      game.turn++;

      addLine(`You buy the <b>${name}</b>. Runes ignite along the blade.<br><b>Damage set to ${damage}</b>.`, "success");
      syncUI();
    }

    function rest(){
      const loc = game.world.locations[game.location];
      if (game.enemy && game.enemy.hp > 0){
        addLine("No rest now—danger is too close.", "danger");
        return;
      }
      const base = loc.canRest ? rng(14, 24) : rng(6, 12);
      const before = game.player.hp;
      game.player.hp = Math.min(game.player.maxHp, game.player.hp + base);
      game.turn++;
      addLine(`You rest and recover <b>${game.player.hp - before}</b> HP.`, "success");
      syncUI();
    }

    function attack(){
      if (!game.enemy || game.enemy.hp <= 0){
        addLine("There’s nothing to attack here.", "system");
        return;
      }

      const plDmg = getPlayerDamage();
      if (plDmg <= 0){
        addLine("You swing empty hands—your blows do nothing. You need a weapon. Try <b>go village</b> and <b>buy sword</b>.", "danger");
        // enemy still attacks
        enemyTurn();
        return;
      }

      game.turn++;

      // Player hits enemy; enemy defense reduces damage
      const raw = plDmg + rng(-2, 4); // small variability
      const effective = Math.max(0, raw - game.enemy.defense);
      game.enemy.hp = Math.max(0, game.enemy.hp - effective);

      addLine(`You strike <b>${game.enemy.name}</b> for <b>${effective}</b> damage <span style="color:rgba(239,234,247,.6)">(raw ${raw} − DEF ${game.enemy.defense})</span>.`, effective > 0 ? "success" : "warn");

      if (game.enemy.hp <= 0){
        onEnemyDefeated();
        syncUI();
        return;
      }

      // Enemy retaliates
      enemyTurn();
      syncUI();
    }

    function enemyTurn(){
      if (!game.enemy || game.enemy.hp <= 0) return;

      const dmg = rng(game.enemy.minAtk, game.enemy.maxAtk);

      // Simple mitigation: if you have sword, you "parry" a bit sometimes
      const parry = game.player.weapon ? rng(0, 3) : 0;
      const taken = Math.max(1, dmg - parry);

      game.player.hp = Math.max(0, game.player.hp - taken);

      const kind = taken >= 18 ? "danger" : "warn";
      addLine(`<b>${game.enemy.name}</b> hits you for <b>${taken}</b> damage${parry ? ` <span style="color:rgba(239,234,247,.6)">(parry −${parry})</span>` : ""}.`, kind);

      if (game.player.hp <= 0){
        game.running = false;
        addLine(`You fall. The quest ends here…<br><b>Type “new”</b> to begin again.`, "danger");
      }
    }

    function onEnemyDefeated(){
      addLine(`<b>${game.enemy.name}</b> collapses.`, "success");

      if (game.enemy.name === "The Ashcap Dragon"){
        game.flags.dragonDefeated = true;
        addLine(`<b>The dragon is slain.</b> The mountains exhale. You have completed <b>The Dragon’s Quest</b>.`, "success");
        addLine(`Type <b>new</b> to play again, or keep exploring.`, "system");
        game.enemy = null;
        return;
      }

      const drop = game.enemy.goldDrop || 0;
      if (drop > 0){
        game.player.gold += drop;
        addLine(`You loot <b>${drop}</b> gold.`, "system");
      }

      game.enemy = null;
    }

    function showStats(){
      const pl = game.player;
      const dmg = getPlayerDamage();
      const weapon = pl.weapon ? `${pl.weapon.name} (${pl.weapon.damage})` : "None";
      addLine(
        `<b>Stats</b><br>` +
        `Name: <b>${pl.name || "—"}</b><br>` +
        `HP: <b>${pl.hp}/${pl.maxHp}</b><br>` +
        `Gold: <b>${pl.gold}</b><br>` +
        `Damage: <b>${dmg}</b><br>` +
        `Weapon: <b>${weapon}</b><br>` +
        `Inventory: <b>${pl.inventory.length ? pl.inventory.join(", ") : "Empty"}</b>`,
        "system"
      );
    }

    function showHelp(){
      ui.helpPanel.hidden = !ui.helpPanel.hidden;
      if (!ui.helpPanel.hidden){
        addLine(`Commands panel opened. Try <b>go forest</b> or <b>buy sword</b>.`, "system");
      } else {
        addLine(`Commands panel hidden.`, "system");
      }
    }

    function setName(name){
      const trimmed = (name || "").trim();
      if (!trimmed){
        addLine(`Set your name like: <b>name Aria</b>`, "warn");
        return;
      }
      game.player.name = trimmed.slice(0, 24);
      game.turn++;
      addLine(`Your name is now <b>${game.player.name}</b>.`, "success");
      syncUI();
    }

    function resetGame(){
      game.running = true;
      game.turn = 0;
      game.location = "village";
      game.enemy = null;
      game.flags.dragonDefeated = false;

      game.player.hp = 100;
      game.player.maxHp = 100;
      game.player.gold = 20;
      game.player.baseDamage = 0;
      game.player.weapon = null;
      game.player.inventory = [];
      // Keep name if already set? We'll ask again in the console.
      // We'll keep the name if present.
      ui.log.innerHTML = "";
      ui.helpPanel.hidden = true;

      setStatus("", "READY");
      addLine("=================================", "system");
      addLine("<b>The Dragon’s Quest</b>", "system");
      addLine("=================================", "system");

      if (!game.player.name){
        addLine("What is your name, brave adventurer? Type: <b>name &lt;your name&gt;</b>", "system");
      } else {
        addLine(`Welcome back, <b>${game.player.name}</b>.`, "system");
      }
      addLine(`You start with <b>${game.player.gold}</b> gold. You are currently <b>defenseless</b> until you buy a weapon.`, "warn");
      describeLocation();
      syncUI();
    }

    function normalizeCommand(input){
      return input.trim().replace(/\s+/g, " ");
    }

    function handleCommand(raw){
      if (!game.running && !/^new\b/i.test(raw)){
        addLine(`Game over. Type <b>new</b> to restart.`, "danger");
        return;
      }

      const cmd = normalizeCommand(raw);
      if (!cmd) return;

      const lower = cmd.toLowerCase();

      // quick commands
      if (lower === "help" || lower === "?") return showHelp();
      if (lower === "new" || lower === "restart") return resetGame();
      if (lower === "look" || lower === "l") { game.turn++; describeLocation(); syncUI(); return; }
      if (lower === "attack" || lower === "a") return attack();
      if (lower === "rest" || lower === "sleep") return rest();
      if (lower === "stats" || lower === "inventory" || lower === "inv") return showStats();
      if (lower === "buy sword" || lower === "buy magical sword") return buySword();

      // name <x>
      if (lower.startsWith("name ")){
        return setName(cmd.slice(5));
      }

      // go <place>
      if (lower.startsWith("go ")){
        const dest = lower.slice(3).trim();
        return travel(dest);
      }

      // shortcuts
      if (["village","forest","cave","mountains"].includes(lower)){
        return travel(lower);
      }

      addLine(`I don’t understand: <b>${escapeHtml(cmd)}</b>. Type <b>help</b> to see commands.`, "warn");
    }

    function escapeHtml(str){
      return str.replace(/[&<>"']/g, (c) => ({
        "&":"&amp;",
        "<":"&lt;",
        ">":"&gt;",
        "\"":"&quot;",
        "'":"&#039;"
      }[c]));
    }

    // UI wiring
    ui.btnSend.addEventListener("click", () => {
      const value = ui.cmd.value;
      ui.cmd.value = "";
      ui.cmd.focus();
      handleCommand(value);
    });
    ui.cmd.addEventListener("keydown", (e) => {
      if (e.key === "Enter"){
        ui.btnSend.click();
      } else if (e.key === "Escape"){
        ui.cmd.value = "";
      }
    });

    ui.btnNew.addEventListener("click", resetGame);
    ui.btnHelp.addEventListener("click", showHelp);

    // Reveal animations on load
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) en.target.classList.add("in");
      });
    }, { threshold: 0.06 });
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));

    // Boot
    resetGame();

    // Nice: focus the input
    setTimeout(() => ui.cmd.focus(), 50);
  </script>
</body>
</html>