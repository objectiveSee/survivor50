import { useState, useEffect } from "react";

const BASE = "https://entertainmentnow.com/wp-content/uploads/2026/01/";

const PLAYERS = [
  // Cila tribe (orange)
  { name: "Cirie Fields", seasons: "S12, 16, 20, 34", tribe: "Cila", photo: BASE + "survivor-season-50-cast-spoilers-first-photos-cirie-fields.jpg?w=506" },
  { name: "Ozzy Lusth", seasons: "S13, 16, 23, 34", tribe: "Cila", photo: BASE + "survivor-season-50-cast-spoilers-first-photos-ozzy-lutsh.jpg?w=482" },
  { name: "Rick Devens", seasons: "S38", tribe: "Cila", photo: BASE + "survivor-season-50-cast-spoilers-first-photos-rick-devens.jpg?w=506" },
  { name: "Christian Hubicki", seasons: "S37", tribe: "Cila", photo: BASE + "survivor-season-50-cast-spoilers-first-photos-christian-hubicki.jpg?w=506" },
  { name: "Emily Flippen", seasons: "S45", tribe: "Cila", photo: BASE + "survivor-season-50-cast-spoilers-first-photos-emily-flippen.jpg?w=502" },
  { name: "Joe Hunter", seasons: "S48", tribe: "Cila", photo: BASE + "survivor-season-50-cast-spoilers-first-photos-joe-hunter.jpg?w=506" },
  { name: "Jenna Lewis-Dougherty", seasons: "S1, 8", tribe: "Cila", photo: BASE + "survivor-season-50-cast-spoilers-first-photos-jenna-lewis-dougherty.jpg?w=506" },
  { name: "Savannah Louie", seasons: "S49 \uD83D\uDC51", tribe: "Cila", photo: BASE + "survivor-season-50-cast-spoilers-first-photos-savannah-louie.jpg?w=900" },
  // Kalo tribe (green)
  { name: "Charlie Davis", seasons: "S46", tribe: "Kalo", photo: BASE + "survivor-season-50-cast-spoilers-first-photos-charlie-davis.jpg?w=482" },
  { name: "Tiffany Ervin", seasons: "S46", tribe: "Kalo", photo: BASE + "survivor-season-50-cast-spoilers-first-photos-tiffany-ervin.jpg?w=506" },
  { name: "Chrissy Hofbeck", seasons: "S35", tribe: "Kalo", photo: BASE + "survivor-season-50-cast-spoilers-first-photos-chrissy-hofbeck.jpg?w=506" },
  { name: "Kamilla Karthigesu", seasons: "S48", tribe: "Kalo", photo: BASE + "survivor-season-50-cast-spoilers-first-photos-kamilla-karthigesu.jpg?w=900" },
  { name: "Dee Valladares", seasons: "S45 \uD83D\uDC51", tribe: "Kalo", photo: BASE + "survivor-season-50-cast-spoilers-first-photos-dee-valladares.jpg?w=945" },
  { name: "Coach Wade", seasons: "S18, 20, 23", tribe: "Kalo", photo: BASE + "survivor-season-50-cast-spoilers-first-photos-benjamin-coach-wade.jpg?w=506" },
  { name: "Mike White", seasons: "S37", tribe: "Kalo", photo: BASE + "survivor-season-50-cast-spoilers-first-photos-mike-white.jpg?w=498" },
  { name: "Jonathan Young", seasons: "S42", tribe: "Kalo", photo: BASE + "survivor-season-50-cast-spoilers-first-photos-jonathan-young.jpg?w=506" },
  // Vatu tribe (purple)
  { name: "Aubry Bracco", seasons: "S32, 34, 38", tribe: "Vatu", photo: BASE + "survivor-season-50-cast-spoilers-first-photos-aubry-bracco.jpg?w=506" },
  { name: "Q Burdette", seasons: "S46", tribe: "Vatu", photo: BASE + "survivor-season-50-cast-spoilers-first-photos-quintavius-q-burdette.jpg?w=900" },
  { name: "Colby Donaldson", seasons: "S2, 8, 20", tribe: "Vatu", photo: BASE + "survivor-season-50-cast-spoilers-first-photos-colby-donaldson.jpg?w=482" },
  { name: "Kyle Fraser", seasons: "S48 \uD83D\uDC51", tribe: "Vatu", photo: BASE + "survivor-season-50-cast-spoilers-first-photos-kyle-fraser.jpg?w=506" },
  { name: "Angelina Keeley", seasons: "S37", tribe: "Vatu", photo: BASE + "survivor-season-50-cast-spoilers-first-photos-angelina-keeley.jpg?w=900" },
  { name: "Stephenie Kendrick", seasons: "S10, 11, 20", tribe: "Vatu", photo: BASE + "survivor-season-50-cast-spoilers-first-photos-stephanie-lagrossa-kendrick.jpg?w=506" },
  { name: "Genevieve Mushaluk", seasons: "S47", tribe: "Vatu", photo: BASE + "survivor-season-50-cast-spoilers-first-photos-genevieve-mushaluk.jpg?w=482" },
  { name: "Rizo Velovic", seasons: "S49", tribe: "Vatu", photo: BASE + "survivor-season-50-cast-spoilers-first-photos-rizo-velovic.jpg?w=482" },
];

const TRIBE_COLORS = {
  Cila: { bg: "#E8622A", glow: "#FF8C5A", text: "#C04010" },
  Kalo: { bg: "#2D9B6F", glow: "#5ECBA1", text: "#1B6B4A" },
  Vatu: { bg: "#7B4FBF", glow: "#A87DE0", text: "#5A2EA0" },
};

const DEFAULT_MANAGERS = ["Alex", "Sam", "Jordan", "Riley"];
const POSITION_COLORS = ["#E63946", "#2196F3", "#FF9800", "#4CAF50", "#9C27B0", "#00BCD4", "#FF5722", "#8BC34A"];
const TOTAL_CASTAWAYS = PLAYERS.length;

function buildDraftOrder(numManagers) {
  const rounds = Math.floor(TOTAL_CASTAWAYS / numManagers);
  const order = [];
  for (let round = 0; round < rounds; round++) {
    const indices = Array.from({length: numManagers}, (_, i) => i);
    const seq = round % 2 === 0 ? indices : [...indices].reverse();
    seq.forEach(m => order.push({ manager: m, round: round + 1 }));
  }
  return order;
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const STORAGE_KEY = "survivor50-draft-v4";

function loadState() {
  try { const r = localStorage.getItem(STORAGE_KEY); return r ? JSON.parse(r) : null; }
  catch { return null; }
}
function saveState(s) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); }
  catch(e) { console.error(e); }
}

export default function App() {
  const [picks, setPicks] = useState({});
  const [locked, setLocked] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState("draft");
  const [justPicked, setJustPicked] = useState(null);
  const [filterTribe, setFilterTribe] = useState("All");
  const [managerOrder, setManagerOrder] = useState(DEFAULT_MANAGERS);
  const [draftStarted, setDraftStarted] = useState(false);

  useEffect(() => {
    const s = loadState();
    if (s) {
      setPicks(s.picks || {});
      setLocked(s.locked || false);
      if (s.managerOrder) setManagerOrder(s.managerOrder);
      if (s.draftStarted) setDraftStarted(true);
    }
    setLoaded(true);
  }, []);

  const MANAGERS = managerOrder;
  const numManagers = MANAGERS.length;
  const MANAGER_COLORS = POSITION_COLORS.slice(0, numManagers);
  const DRAFT_ORDER = buildDraftOrder(numManagers);
  const totalPicks = DRAFT_ORDER.length;
  const picksPerManager = numManagers > 0 ? Math.floor(TOTAL_CASTAWAYS / numManagers) : 0;

  const picksCount = Object.keys(picks).length;
  const currentTurnIndex = picksCount < totalPicks ? picksCount : null;
  const currentTurn = currentTurnIndex !== null ? DRAFT_ORDER[currentTurnIndex] : null;

  function addManager() {
    if (numManagers >= 8) return;
    const newOrder = [...managerOrder, `Player ${numManagers + 1}`];
    setManagerOrder(newOrder);
    saveState({ picks: {}, locked: false, managerOrder: newOrder, draftStarted: false });
  }

  function removeManager(index) {
    if (numManagers <= 2) return;
    const newOrder = managerOrder.filter((_, i) => i !== index);
    setManagerOrder(newOrder);
    saveState({ picks: {}, locked: false, managerOrder: newOrder, draftStarted: false });
  }

  function shuffleOrder() {
    const newOrder = shuffleArray(managerOrder);
    setManagerOrder(newOrder);
    saveState({ picks: {}, locked: false, managerOrder: newOrder, draftStarted: false });
  }

  function startDraft() {
    setDraftStarted(true);
    saveState({ picks: {}, locked: false, managerOrder, draftStarted: true });
  }

  function draftPlayer(name) {
    if (locked || picksCount >= totalPicks) return;
    const newPicks = { ...picks, [name]: currentTurnIndex };
    setPicks(newPicks);
    setJustPicked(name);
    setTimeout(() => setJustPicked(null), 700);
    const newLocked = Object.keys(newPicks).length >= totalPicks;
    setLocked(newLocked);
    saveState({ picks: newPicks, locked: newLocked, managerOrder, draftStarted: true });
  }

  function undoLast() {
    if (picksCount === 0) return;
    const entries = Object.entries(picks).sort((a,b) => a[1]-b[1]);
    const key = entries[entries.length-1][0];
    const newPicks = { ...picks };
    delete newPicks[key];
    setPicks(newPicks);
    setLocked(false);
    saveState({ picks: newPicks, locked: false, managerOrder, draftStarted: true });
  }

  function resetDraft() {
    if (!confirm("Reset the entire draft?")) return;
    setPicks({}); setLocked(false); setDraftStarted(false);
    saveState({ picks: {}, locked: false, managerOrder, draftStarted: false });
  }

  const available = PLAYERS.filter(p => !(p.name in picks));
  const drafted = PLAYERS.filter(p => p.name in picks).sort((a,b) => picks[a.name]-picks[b.name]);
  const managerRosters = MANAGERS.map((_,mi) =>
    PLAYERS.filter(p => { const i = picks[p.name]; return i !== undefined && DRAFT_ORDER[i]?.manager === mi; })
           .sort((a,b) => picks[a.name]-picks[b.name])
  );
  const visible = filterTribe === "All" ? available : available.filter(p => p.tribe === filterTribe);

  if (!loaded) return (
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",height:"100vh",background:"#080D1A",color:"#FFD700",fontFamily:"serif",fontSize:22}}>
      Loading...
    </div>
  );

  return (
    <div style={{fontFamily:"Georgia,serif",background:"#080D1A",minHeight:"100vh",color:"#F0E6D3",paddingBottom:72}}>

      {/* HEADER */}
      <div style={{background:"linear-gradient(160deg,#12082E,#08142E 60%,#120828)",borderBottom:"2px solid #FFD70030",position:"sticky",top:0,zIndex:100,boxShadow:"0 4px 24px #000c"}}>
        <div style={{textAlign:"center",padding:"14px 16px 0"}}>
          <div style={{color:"#FFD70066",fontSize:9,letterSpacing:5,textTransform:"uppercase",fontFamily:"sans-serif",marginBottom:2}}>Season 50 · In the Hands of the Fans</div>
          <div style={{fontSize:20,fontWeight:"bold",color:"#FFD700",textShadow:"0 0 24px #FFD70066"}}>🏝️ SURVIVOR DRAFT 🏝️</div>
        </div>

        <div style={{textAlign:"center",padding:"8px 16px 0"}}>
          {!draftStarted ? null : !locked && currentTurn ? (
            <div style={{display:"inline-flex",alignItems:"center",gap:8,background:`${MANAGER_COLORS[currentTurn.manager]}18`,border:`1.5px solid ${MANAGER_COLORS[currentTurn.manager]}55`,borderRadius:24,padding:"5px 16px"}}>
              <div style={{width:8,height:8,borderRadius:"50%",background:MANAGER_COLORS[currentTurn.manager],boxShadow:`0 0 8px ${MANAGER_COLORS[currentTurn.manager]}`}} />
              <span style={{fontFamily:"sans-serif",fontSize:12,fontWeight:"bold",color:MANAGER_COLORS[currentTurn.manager]}}>
                Pick #{picksCount+1} · Rd {currentTurn.round} · {MANAGERS[currentTurn.manager]}'s Turn
              </span>
            </div>
          ) : locked ? (
            <div style={{display:"inline-block",background:"#FFD70018",border:"1.5px solid #FFD70055",borderRadius:24,padding:"5px 16px"}}>
              <span style={{fontFamily:"sans-serif",fontSize:12,fontWeight:"bold",color:"#FFD700"}}>🔒 Draft Complete!</span>
            </div>
          ) : null}
        </div>

        {draftStarted && (
        <div style={{padding:"8px 16px 0"}}>
          <div style={{background:"#ffffff10",borderRadius:4,height:4,overflow:"hidden"}}>
            <div style={{background:"linear-gradient(90deg,#FFD700,#FF8C00)",height:"100%",width:`${(picksCount/totalPicks)*100}%`,borderRadius:4,transition:"width 0.4s"}} />
          </div>
          <div style={{fontFamily:"sans-serif",fontSize:9,color:"#ffffff33",textAlign:"center",marginTop:3}}>{picksCount} / {totalPicks} picks</div>
        </div>
        )}

        <div style={{display:draftStarted?"flex":"none",justifyContent:"center",padding:"8px 16px 0"}}>
          {[["draft","🎯 Draft"],["board","📋 Board"]].map(([t,label]) => (
            <button key={t} onClick={()=>setTab(t)} style={{background:tab===t?"#FFD700":"transparent",color:tab===t?"#080D1A":"#FFD70066",border:"none",borderRadius:"8px 8px 0 0",padding:"8px 22px",fontFamily:"sans-serif",fontSize:12,fontWeight:"bold",cursor:"pointer",textTransform:"uppercase",letterSpacing:1,transition:"all 0.15s"}}>
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* SHUFFLE / PRE-DRAFT SCREEN */}
      {!draftStarted && (
        <div style={{maxWidth:500,margin:"0 auto",padding:"40px 16px 0",textAlign:"center"}}>
          <div style={{fontFamily:"sans-serif",fontSize:11,color:"#FFD70066",letterSpacing:4,textTransform:"uppercase",marginBottom:12}}>Draft Order</div>

          <div style={{fontFamily:"sans-serif",fontSize:11,color:"#ffffff33",marginBottom:14}}>
            {picksPerManager} picks each · {totalPicks} total · {TOTAL_CASTAWAYS - totalPicks > 0 ? `${TOTAL_CASTAWAYS - totalPicks} undrafted` : "all drafted"}
          </div>

          <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:16}}>
            {MANAGERS.map((mgr, i) => {
              const color = POSITION_COLORS[i];
              return (
                <div key={i} style={{display:"flex",alignItems:"center",gap:14,background:`${color}12`,border:`1.5px solid ${color}40`,borderRadius:14,padding:"14px 20px",transition:"all 0.3s"}}>
                  <div style={{width:36,height:36,borderRadius:"50%",background:color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:"bold",color:"#fff",fontFamily:"sans-serif",flexShrink:0}}>
                    {i + 1}
                  </div>
                  <div style={{flex:1,textAlign:"left"}}>
                    <input
                      value={mgr}
                      onChange={e => {
                        const newOrder = [...managerOrder];
                        newOrder[i] = e.target.value;
                        setManagerOrder(newOrder);
                        saveState({ picks: {}, locked: false, managerOrder: newOrder, draftStarted: false });
                      }}
                      style={{fontFamily:"sans-serif",fontWeight:"bold",fontSize:18,color:color,background:"transparent",border:"none",borderBottom:`1.5px solid ${color}40`,outline:"none",width:"100%",padding:"2px 0"}}
                      placeholder={`Manager ${i + 1}`}
                    />
                    <div style={{fontFamily:"sans-serif",fontSize:11,color:"#666",marginTop:4}}>
                      Picks: {DRAFT_ORDER.filter(d => d.manager === i).map((d, j) => {
                        const pickNum = DRAFT_ORDER.indexOf(d) + 1;
                        return `#${pickNum}`;
                      }).join(", ")}
                    </div>
                  </div>
                  {numManagers > 2 && (
                    <button onClick={() => removeManager(i)}
                      style={{width:28,height:28,borderRadius:"50%",background:"#ff444420",border:"1px solid #ff444440",color:"#ff6666",fontSize:16,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,lineHeight:1,padding:0}}>
                      ×
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {numManagers < 8 && (
            <button onClick={addManager}
              style={{width:"100%",background:"#ffffff08",border:"1.5px dashed #ffffff25",borderRadius:14,padding:"14px",fontFamily:"sans-serif",fontSize:14,color:"#ffffff44",cursor:"pointer",marginBottom:16,transition:"all 0.15s"}}>
              + Add Manager
            </button>
          )}

          <div style={{display:"flex",gap:10,justifyContent:"center"}}>
            <button onClick={shuffleOrder}
              style={{background:"#ffffff10",border:"1.5px solid #FFD70040",color:"#FFD700",borderRadius:12,padding:"12px 28px",fontFamily:"sans-serif",fontSize:14,fontWeight:"bold",cursor:"pointer",transition:"all 0.15s"}}>
              🔀 Shuffle Order
            </button>
            <button onClick={startDraft}
              style={{background:"linear-gradient(135deg,#FFD700,#FF8C00)",border:"none",color:"#080D1A",borderRadius:12,padding:"12px 28px",fontFamily:"sans-serif",fontSize:14,fontWeight:"bold",cursor:"pointer",transition:"all 0.15s"}}>
              🏁 Start Draft
            </button>
          </div>
        </div>
      )}

      <div style={{maxWidth:1200,margin:"0 auto",padding:"12px 16px 0",display:draftStarted?"block":"none"}}>

        {/* DRAFT TAB */}
        {tab==="draft" && (
          <>
            {/* Manager mini-cards */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",gap:8,marginBottom:14}}>
              {MANAGERS.map((mgr,mi) => (
                <div key={mgr} style={{background:`${MANAGER_COLORS[mi]}10`,border:`1px solid ${MANAGER_COLORS[mi]}28`,borderLeft:`3px solid ${MANAGER_COLORS[mi]}`,borderRadius:10,padding:"8px 10px"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:5}}>
                    <span style={{fontFamily:"sans-serif",fontWeight:"bold",color:MANAGER_COLORS[mi],fontSize:13}}>{mgr}</span>
                    <span style={{fontFamily:"sans-serif",fontSize:10,color:"#666"}}>{managerRosters[mi].length}/{picksPerManager}</span>
                  </div>
                  <div style={{display:"flex",gap:3,flexWrap:"wrap"}}>
                    {managerRosters[mi].map(p => (
                      <img key={p.name} src={p.photo} alt={p.name} title={p.name}
                        style={{width:28,height:28,borderRadius:"50%",objectFit:"cover",objectPosition:"top",border:`2px solid ${MANAGER_COLORS[mi]}55`}} />
                    ))}
                    {Array.from({length:Math.max(0, picksPerManager-managerRosters[mi].length)}).map((_,i) => (
                      <div key={i} style={{width:28,height:28,borderRadius:"50%",background:"#ffffff08",border:"1.5px dashed #ffffff15"}} />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {!locked && (
              <>
                {/* Tribe filter */}
                <div style={{display:"flex",gap:6,justifyContent:"center",marginBottom:10}}>
                  {["All","Cila","Kalo","Vatu"].map(t => {
                    const tc = t==="All" ? null : TRIBE_COLORS[t];
                    const active = filterTribe===t;
                    return (
                      <button key={t} onClick={()=>setFilterTribe(t)}
                        style={{background:active?(tc?tc.bg:"#FFD700"):"#ffffff10",color:active?"#fff":"#888",border:"none",borderRadius:16,padding:"5px 13px",fontFamily:"sans-serif",fontSize:11,fontWeight:"bold",cursor:"pointer",boxShadow:active&&tc?`0 0 10px ${tc.glow}44`:"none",transition:"all 0.15s"}}>
                        {t}{t!=="All"?` (${available.filter(p=>p.tribe===t).length})`:""}
                      </button>
                    );
                  })}
                </div>

                <div style={{fontFamily:"sans-serif",fontSize:9,color:"#FFD70044",letterSpacing:3,textTransform:"uppercase",marginBottom:8,textAlign:"center"}}>
                  Tap a player to draft them
                </div>

                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(140px, 1fr))",gap:8}}>
                  {visible.map(p => {
                    const tc = TRIBE_COLORS[p.tribe];
                    const hot = justPicked===p.name;
                    return (
                      <button key={p.name} onClick={()=>draftPlayer(p.name)}
                        style={{background:hot?tc.bg:`${tc.bg}12`,border:`1.5px solid ${hot?tc.glow:tc.bg+"38"}`,borderRadius:12,padding:0,cursor:"pointer",overflow:"hidden",textAlign:"left",transform:hot?"scale(1.04)":"scale(1)",transition:"all 0.18s",boxShadow:hot?`0 0 18px ${tc.glow}77`:"none"}}>
                        <div style={{position:"relative"}}>
                          <img src={p.photo} alt={p.name}
                            style={{width:"100%",aspectRatio:"3/4",objectFit:"cover",objectPosition:"top",display:"block"}} />
                          {/* tribe badge */}
                          <div style={{position:"absolute",top:6,right:6,background:tc.bg,color:"#fff",fontSize:8,fontFamily:"sans-serif",fontWeight:"bold",borderRadius:8,padding:"2px 6px",letterSpacing:1,textTransform:"uppercase",boxShadow:`0 0 8px ${tc.bg}88`}}>
                            {p.tribe}
                          </div>
                          {/* name overlay */}
                          <div style={{position:"absolute",bottom:0,left:0,right:0,background:"linear-gradient(transparent,#000000dd)",padding:"20px 8px 8px"}}>
                            <div style={{fontFamily:"sans-serif",fontSize:11,fontWeight:"bold",color:"#fff",lineHeight:1.2}}>{p.name}</div>
                            <div style={{fontFamily:"sans-serif",fontSize:9,color:tc.glow,marginTop:2}}>{p.seasons}</div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {locked && (
              <div style={{textAlign:"center",padding:"30px 0"}}>
                <div style={{fontSize:50}}>🎉</div>
                <div style={{fontFamily:"sans-serif",fontSize:18,color:"#FFD700",fontWeight:"bold",marginTop:8}}>Draft Complete!</div>
                <div style={{fontFamily:"sans-serif",fontSize:12,color:"#666",marginTop:6}}>Check the Board tab to see rosters</div>
              </div>
            )}
          </>
        )}

        {/* BOARD TAB */}
        {tab==="board" && (
          <>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(280px, 1fr))",gap:12}}>
            {MANAGERS.map((mgr,mi) => (
              <div key={mgr} style={{marginBottom:0,background:`${MANAGER_COLORS[mi]}0C`,border:`1px solid ${MANAGER_COLORS[mi]}28`,borderRadius:14,overflow:"hidden"}}>
                <div style={{background:`${MANAGER_COLORS[mi]}18`,padding:"10px 14px",display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:`1px solid ${MANAGER_COLORS[mi]}22`}}>
                  <span style={{fontFamily:"sans-serif",fontWeight:"bold",color:MANAGER_COLORS[mi],fontSize:16}}>{mgr}</span>
                  <span style={{fontFamily:"sans-serif",fontSize:11,color:"#666"}}>{managerRosters[mi].length}/{picksPerManager} players</span>
                </div>

                {/* Photo strip */}
                <div style={{display:"flex"}}>
                  {managerRosters[mi].map(p => {
                    const tc = TRIBE_COLORS[p.tribe];
                    return (
                      <div key={p.name} style={{flex:1,position:"relative",overflow:"hidden",borderRight:"1px solid #ffffff08"}}>
                        <img src={p.photo} alt={p.name}
                          style={{width:"100%",aspectRatio:"2/3",objectFit:"cover",objectPosition:"top",display:"block"}} />
                        <div style={{position:"absolute",inset:0,background:"linear-gradient(transparent 50%,#000000bb)"}}>
                          <div style={{position:"absolute",bottom:4,left:0,right:0,textAlign:"center"}}>
                            <div style={{fontFamily:"sans-serif",fontSize:7,fontWeight:"bold",color:"#fff",padding:"0 2px",lineHeight:1.2}}>{p.name.split(" ")[0]}</div>
                            <div style={{fontFamily:"sans-serif",fontSize:7,color:tc.glow}}>#{picks[p.name]+1}</div>
                          </div>
                          <div style={{position:"absolute",top:4,left:4,width:14,height:14,borderRadius:"50%",background:tc.bg,display:"flex",alignItems:"center",justifyContent:"center"}}>
                            <span style={{fontSize:7,color:"#fff",fontWeight:"bold",fontFamily:"sans-serif"}}>{p.tribe[0]}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  {Array.from({length:Math.max(0, picksPerManager-managerRosters[mi].length)}).map((_,i) => (
                    <div key={i} style={{flex:1,aspectRatio:"2/3",background:"#ffffff05",borderRight:"1px solid #ffffff08",display:"flex",alignItems:"center",justifyContent:"center"}}>
                      <span style={{opacity:0.15,fontSize:18}}>?</span>
                    </div>
                  ))}
                </div>

                {/* List rows */}
                {managerRosters[mi].map(p => {
                  const tc = TRIBE_COLORS[p.tribe];
                  return (
                    <div key={p.name} style={{display:"flex",alignItems:"center",gap:10,padding:"7px 12px",borderTop:"1px solid #ffffff08"}}>
                      <span style={{fontFamily:"sans-serif",fontSize:10,color:"#444",width:22,textAlign:"right"}}>#{picks[p.name]+1}</span>
                      <img src={p.photo} alt={p.name} style={{width:32,height:32,borderRadius:"50%",objectFit:"cover",objectPosition:"top",border:`2px solid ${tc.bg}55`,flexShrink:0}} />
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{fontFamily:"sans-serif",fontSize:12,fontWeight:"bold",color:"#F0E6D3"}}>{p.name}</div>
                        <div style={{display:"flex",gap:5,alignItems:"center",marginTop:1}}>
                          <span style={{fontSize:8,fontFamily:"sans-serif",color:"#fff",background:tc.bg,borderRadius:4,padding:"1px 5px"}}>{p.tribe}</span>
                          <span style={{fontSize:9,color:"#555",fontFamily:"sans-serif"}}>{p.seasons}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
            </div>

            {/* Pick log */}
            {drafted.length > 0 && (
              <div style={{marginTop:8}}>
                <div style={{fontFamily:"sans-serif",fontSize:9,color:"#FFD70033",letterSpacing:3,textTransform:"uppercase",marginBottom:8,textAlign:"center"}}>Full Pick Log</div>
                {drafted.map(p => {
                  const idx = picks[p.name];
                  const turn = DRAFT_ORDER[idx];
                  const tc = TRIBE_COLORS[p.tribe];
                  return (
                    <div key={p.name} style={{display:"flex",alignItems:"center",gap:8,padding:"5px 8px",borderBottom:"1px solid #ffffff06"}}>
                      <span style={{fontFamily:"sans-serif",fontSize:10,color:"#333",width:22,textAlign:"right"}}>#{idx+1}</span>
                      <img src={p.photo} alt={p.name} style={{width:26,height:26,borderRadius:"50%",objectFit:"cover",objectPosition:"top",flexShrink:0}} />
                      <span style={{fontFamily:"sans-serif",fontSize:10,color:MANAGER_COLORS[turn.manager],fontWeight:"bold",width:42}}>{MANAGERS[turn.manager]}</span>
                      <span style={{fontFamily:"sans-serif",fontSize:11,color:"#ccc",flex:1}}>{p.name}</span>
                      <span style={{fontSize:8,fontFamily:"sans-serif",color:"#fff",background:tc.bg,borderRadius:3,padding:"1px 5px"}}>{p.tribe}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      {/* BOTTOM BAR */}
      <div style={{position:"fixed",bottom:0,left:0,right:0,background:"#080D1Aee",borderTop:"1px solid #FFD70018",padding:"10px 16px",display:draftStarted?"flex":"none",gap:8,justifyContent:"center"}}>
        <button onClick={undoLast} disabled={picksCount===0}
          style={{background:picksCount===0?"#ffffff08":"#FF6B3518",border:`1px solid ${picksCount===0?"#222":"#FF6B3550"}`,color:picksCount===0?"#333":"#FF8C5A",borderRadius:8,padding:"9px 20px",fontFamily:"sans-serif",fontSize:12,cursor:picksCount===0?"default":"pointer",fontWeight:"bold"}}>
          ↩ Undo
        </button>
        <button onClick={resetDraft}
          style={{background:"#ffffff08",border:"1px solid #ffffff15",color:"#666",borderRadius:8,padding:"9px 20px",fontFamily:"sans-serif",fontSize:12,cursor:"pointer"}}>
          🔄 Reset
        </button>
      </div>
    </div>
  );
}
