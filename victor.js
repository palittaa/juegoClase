/* ===== VÍCTOR (BD): sustituye el puzle SQL por diseño E/R -> modelo relacional ===== */
PUZZLES['Víctor (BD)']={q:'Diseña la base de datos de las elecciones (2 fases, 240 s, cada error resta 10 s).',run(p,m){
 const clk=clock(m,240,p),box=el('div'),msg=el('p'),mk=(o,l)=>{const s=el('select');s.setAttribute('aria-label',l);s.append(new Option('— elige —','-'),...o.map(([v,t])=>new Option(t,v)));return s};
 msg.className='pz-msg';m.append(box,msg);
 const fail=(a,pen=10)=>{msg.style.color='#ff8f8f';msg.textContent=a.join(' ')+' (-'+pen+' s)';clk.pen(pen)};
 const ent=(n,s)=>{const d=el('div');d.className='er-ent';d.append(document.createTextNode(n),el('small',s));return d};
 const rel=(n,s)=>{const d=el('div'),r=el('div',n);d.className='er-col';r.className='er-rel';d.append(r,s);return d};

 function fase1(){msg.textContent='';
  const rule=el('p','Fase 1/2 · Cardinalidades E/R. Regla del instituto: «Un alumno solo puede emitir 1 voto, y cada voto va dirigido a un único candidato, aunque un candidato puede recibir muchos votos.»');rule.className='er-rule';
  const C=[['1:1','1:1'],['1:N','1:N'],['N:M','N:M']],sR=mk(C,'cardinalidad RECIBE entre candidato y voto'),sE=mk(C,'cardinalidad EMITE entre voto y alumno'),er=el('div');er.className='er';
  er.append(ent('CANDIDATO','id_candidato · nombre'),rel('RECIBE',sR),ent('VOTO','id_voto · hora'),rel('EMITE',sE),ent('ALUMNO','id_alumno · nombre'));
  box.replaceChildren(rule,er);
  button(box,'[ Comprobar ]',()=>{if(sR.value=='-'||sE.value=='-'){msg.style.color='#ffd166';return msg.textContent='Elige las dos cardinalidades.'}
   const e=[];
   if(sE.value!='1:1')e.push(sE.value=='N:M'?'EMITE (Alumno-Voto): N:M permitiría varios votos por alumno.':'EMITE (Alumno-Voto): con 1:N un alumno podría emitir varios votos y el instituto dice que solo 1.');
   if(sR.value!='1:N')e.push(sR.value=='N:M'?'RECIBE (Candidato-Voto): un voto va a un único candidato, no a varios.':'RECIBE (Candidato-Voto): con 1:1 un candidato solo recibiría 1 voto, y puede recibir muchos.');
   if(e.length)return fail(e);
   msg.style.color='#6fe08a';msg.textContent='✔ Diagrama correcto: Alumno 1:1 Voto, Candidato 1:N Voto. Pasamos a tablas...';setTimeout(()=>$('pz').open&&fase2(),900)});
  button(box,'💡 Pista (-10 s)',()=>{clk.pen(10);msg.style.color='#ffd166';msg.textContent='Pista: ¿cuántos votos puede tener un alumno? ¿Y cuántos votos puede recibir un candidato?'})}

 function fase2(){msg.textContent='';
  const F=['id_voto','hora','id_alumno','id_candidato'],R=[['-','— rol —'],['N','Ninguna'],['PK','PK'],['FK','FK']],sel=F.map(f=>mk(R.slice(1),'rol de '+f)),
   cons=mk([['NOT NULL','NOT NULL'],['UNIQUE','UNIQUE'],['CHECK','CHECK'],['DEFAULT','DEFAULT']],'restricción en id_alumno'),def=el('p'),
   rule=el('p','Fase 2/2 · Paso a tablas. Marca el rol de cada campo y la restricción que evita que un alumno vote dos veces (como el ID-09 del Acta de tu mochila).');rule.className='er-rule';def.className='er-def';
  const tab=el('table'),cap=el('caption','VOTO (id_voto, hora, id_alumno, id_candidato)'),h=el('tr'),r=el('tr');tab.className='er-tab';
  F.forEach((f,i)=>{h.append(el('th',f));const td=el('td');td.append(sel[i]);r.append(td)});tab.append(cap,h,r);
  const upd=()=>{def.textContent='VOTO ('+F.map((f,i)=>f+(sel[i].value=='PK'?' PK':sel[i].value=='FK'?' FK':'')+(f=='id_alumno'&&cons.value!='-'?' '+cons.value:'')).join(', ')+')'};upd();
  [...sel,cons].forEach(s=>s.onchange=upd);
  const lc=el('p','Restricción en id_alumno: ');lc.append(cons);
  box.replaceChildren(rule,tab,lc,def);
  button(box,'[ Comprobar ]',()=>{if(sel.some(s=>s.value=='-')||cons.value=='-'){msg.style.color='#ffd166';return msg.textContent='Rellena los 4 campos y la restricción.'}
   const W={id_voto:'PK',hora:'N',id_alumno:'FK',id_candidato:'FK'},T={id_voto:'id_voto debería ser la clave primaria: identifica cada voto.',hora:'hora no es clave: puede repetirse, es un dato normal.',id_alumno:'id_alumno apunta a la tabla ALUMNO: es clave foránea (FK).',id_candidato:'id_candidato apunta a CANDIDATO: es clave foránea (FK).'},e=[];
   F.forEach((f,i)=>{if(sel[i].value!=W[f])e.push(T[f])});
   if(cons.value!='UNIQUE')e.push(cons.value=='NOT NULL'?'NOT NULL obliga a tener valor, pero no impide repetidos.':cons.value=='CHECK'?'CHECK valida condiciones, no evita repetidos.':'DEFAULT da un valor por defecto, no evita repetidos.');
   if(e.length)return fail(e);
   msg.style.color='#6fe08a';msg.textContent='✔ Con UNIQUE en id_alumno, el segundo voto de ID-09 habría sido rechazado. Base de datos aprobada.';box.querySelectorAll('select,button').forEach(x=>x.disabled=true);done(p,clk)})}
 fase1()}};
