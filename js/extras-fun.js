import{$ as l,$$ as y,RARITY_LABEL as f,X as r,act as h,fill as p,h as s,isAdmin as b,makeDialog as x,onSubmit as w,openFeature as $,paintNote as T,paintTile as k,timeOf as _,toast as m}from"./extras-core.js";import{RARITY_ORDER as u}from"./extras-api.js";import{winningsButton as z}from"./extras-winnings.js";import{TTS_VOICES as v,speak as S,stopSpeaking as K,ttsAvailable as A}from"./tts-voice.js";import{shrinkImage as N}from"./bingo.js";function P(t){return`
  <section class="bingo-box x-reward" data-reward="${t}" data-affiliate="Kanalpunkte">
    <h3 class="prank-h3">Kanalpunkte <small data-reward-state></small></h3>
    <form class="x-form" data-reward-form>
      <div class="x-grid2">
        <label class="field"><span>Kosten</span><input type="number" name="cost" min="1" max="1000000"></label>
        <label class="field"><span>Pause (Sekunden)</span><input type="number" name="cooldown" min="0" max="604800"></label>
      </div>
      <label class="toggle"><input type="checkbox" name="enabled"><span class="toggle-ui" aria-hidden="true"></span>Belohnung an</label>
      <button class="btn btn--outline btn--sm" type="submit">Speichern &amp; zu Twitch übernehmen</button>
    </form>
    <p class="form-hint">Legt die Belohnung im Twitch-Kanal an (nur Affiliates und Partner). Vor dem Starttermin der Kachel bleibt sie aus.</p>
  </section>`}async function E(t,a){const i=l(`[data-reward="${a}"]`,t),c=d=>{if(!d)return;const n=l("[data-reward-form]",i);n.contains(document.activeElement)||(n.cost.value=d.cost,n.cooldown.value=d.cooldown,n.enabled.checked=d.enabled),l("[data-reward-state]",i).textContent=d.error?`· ⚠ ${d.error}`:d.reward_id?"· ✓ bei Twitch angelegt":"· noch nicht bei Twitch"};return w(l("[data-reward-form]",i),async d=>{const n=await r.api.rewards.set(a,{cost:Number(d.cost.value),cooldown:Number(d.cooldown.value),enabled:d.enabled.checked});c(n);try{await r.api.rewards.sync(a),m("Bei Twitch übernommen.","ok")}catch(e){m(`Gespeichert, aber nicht bei Twitch: ${r.ctx.germanError(e)}`,"error",8e3)}c((await r.api.rewards.list().catch(()=>[])).find(e=>e.key===a))}),async()=>{i.hidden=!b(),i.hidden||c((await r.api.rewards.list().catch(()=>[])).find(d=>d.key===a))}}export const tts={kind:"tts",icon:"🔊",cta:"Zum Vorlesen →",on:!1,error:"",settings:null,state:null,messages:[],subscribed:!1,dialog:null,paintReward:null,setup(){this.dialog=x({id:"x-tts",cls:"x-tts",eyebrow:"Kanalpunkte · im Stream vorgelesen",title:"Vorlesen lassen",body:`
      <div class="x-layout">
        <div class="x-main">
          <div class="x-hero tt-hero">
            <b>So geht’s</b>
            <ol class="tt-steps">
              <li>Im Twitch-Chat auf die Kanalpunkte klicken.</li>
              <li><b>„🔊 Nachricht vorlesen“</b> einlösen und die Nachricht eintippen.</li>
              <li>Andere Stimme? Schreib sie an den Anfang, z. B. <code>oma: Hallo Kinder!</code></li>
            </ol>
            <p class="form-hint" data-rules></p>
          </div>
          <h3 class="prank-h3">Stimmen zum Anhören</h3>
          <div class="tt-voices" data-voices></div>
          <p class="form-hint" data-no-tts hidden>Dein Browser kann nicht vorlesen – im Stream klappt es trotzdem.</p>
        </div>
        <div class="x-side" data-admin hidden>
          <section class="bingo-box">
            <h3 class="prank-h3">Warten auf Freigabe <small data-pending-count></small></h3>
            <ul class="x-list" data-pending></ul>
            <div class="x-row">
              <button class="btn btn--ghost btn--sm" type="button" data-skip>⏭ Aktuelle abbrechen</button>
              <label class="toggle"><input type="checkbox" data-mute><span class="toggle-ui" aria-hidden="true"></span>Stumm (Overlay liest nichts)</label>
            </div>
            <button class="btn btn--ghost btn--sm" type="button" data-simulate hidden>🧪 Probe-Einlösung (Demo)</button>
          </section>
          <section class="bingo-box">
            <h3 class="prank-h3">Selbst vorlesen lassen</h3>
            <form class="x-form" data-web>
              <label class="field"><span>Text</span><input type="text" name="text" maxlength="500" required></label>
              <div class="x-inline">
                <select name="voice" aria-label="Stimme">${v.map(a=>`<option value="${a.id}">${a.name}</option>`).join("")}</select>
                <button class="btn btn--primary btn--sm" type="submit">🔊 Im Stream vorlesen</button>
              </div>
            </form>
          </section>
          <section class="bingo-box">
            <h3 class="prank-h3">Zuletzt</h3>
            <ul class="x-list x-list--compact" data-recent></ul>
          </section>
          <section class="bingo-box">
            <h3 class="prank-h3">Regeln</h3>
            <form class="x-form" data-settings>
              <label class="toggle"><input type="checkbox" name="approval"><span class="toggle-ui" aria-hidden="true"></span>Erst nach Freigabe vorlesen</label>
              <label class="field"><span>Höchstens Zeichen</span><input type="number" name="max" min="20" max="500"></label>
              <label class="field"><span>Gesperrte Wörter (eins pro Zeile)</span><textarea name="blocked" rows="4" maxlength="4000"></textarea></label>
              <p class="form-hint">Links werden nie vorgelesen. Abgelehnte Nachrichten bekommen ihre Kanalpunkte zurück.</p>
              <button class="btn btn--outline btn--sm" type="submit">Speichern</button>
            </form>
          </section>
          ${P("tts")}
        </div>
      </div>`});const t=this.dialog;l("[data-voices]",t).replaceChildren(...v.map(a=>s("button",{class:"btn btn--ghost btn--sm",type:"button",onclick:()=>{K(),S(`Hallo, ich bin die Stimme ${a.name}.`,a.id)}},`▶ ${a.name}`))),l("[data-no-tts]",t).hidden=A(),l("[data-skip]",t).addEventListener("click",a=>h(a.currentTarget,async()=>{this.state=await r.api.tts.skip()},"Abgebrochen.")),l("[data-mute]",t).addEventListener("change",a=>h(null,async()=>{this.state=await r.api.tts.skip(a.target.checked)})),l("[data-simulate]",t).addEventListener("click",()=>r.api.tts.simulate?.("NightOwl_Mia","Hallo zusammen, das ist eine Probe!","oma").then(()=>this.reload())),w(l("[data-web]",t),async a=>{await r.api.tts.web(a.text.value,a.voice.value),a.text.value="",m("Wird im Stream vorgelesen.","ok"),this.reload()}),w(l("[data-settings]",t),async a=>{this.settings=await r.api.tts.save({approval:a.approval.checked,max:Number(a.max.value),blocked:a.blocked.value.split(`
`)}),m("Gespeichert.","ok"),this.render()}),E(t,"tts").then(a=>{this.paintReward=a})},async load(){try{this.state=await r.api.tts.state(),this.on=!!this.state,b()&&([this.settings,this.messages]=await Promise.all([r.api.tts.settings(),r.api.tts.messages()]))}catch(t){Object.assign(this,{on:!1,error:t.message})}this.on&&!this.subscribed&&b()&&(this.subscribed=!0,r.api.on("tts_messages",()=>this.reload())),k(this)},async reload(){b()&&(this.messages=await r.api.tts.messages().catch(()=>this.messages),k(this),this.dialog.open&&this.render())},render(){const t=this.dialog;T(t,this);const a=b()&&this.on;if(l("[data-admin]",t).hidden=!a,t.classList.toggle("has-side",a),l("[data-rules]",t).textContent=`Stimmen: ${v.map(e=>e.name).join(", ")}. Keine Links, keine Beleidigungen – sonst gibt es die Punkte zurück und nichts wird vorgelesen.`,!a)return;l("[data-simulate]",t).hidden=!r.api.demo,l("[data-mute]",t).checked=!!this.state?.muted;const i=this.messages.filter(e=>e.status==="pending");l("[data-pending-count]",t).textContent=i.length?`· ${i.length}`:"";const c=e=>v.find(o=>o.id===e)?.name??e;p(l("[data-pending]",t),i,e=>s("li",{class:"x-item tt-msg"},s("span",{class:"x-item-main"},s("b",{},`${e.who} · ${c(e.voice)}`),s("span",{class:"tt-text"},e.text)),s("span",{class:"x-item-actions"},s("button",{class:"btn btn--ghost btn--sm",type:"button",title:"Hier anhören",onclick:()=>{K(),S(e.text,e.voice)}},"👂"),s("button",{class:"btn btn--primary btn--sm",type:"button",onclick:o=>h(o.currentTarget,async()=>{await r.api.tts.review(e.id,"approve"),this.reload()})},"✅"),s("button",{class:"btn btn--ghost btn--sm",type:"button",onclick:o=>h(o.currentTarget,async()=>{await r.api.tts.review(e.id,"reject"),this.reload()})},"❌"))),"Nichts wartet.");const d=this.messages.filter(e=>e.status!=="pending").slice(0,10);p(l("[data-recent]",t),d,e=>s("li",{class:"x-item"},s("span",{class:"x-item-main"},s("b",{},`${e.status==="approved"?"🔊":"🚫"} ${e.who}`),s("small",{class:"tt-text"},e.text)),e.status==="approved"?s("button",{class:"btn btn--ghost btn--sm",type:"button",title:"Nochmal vorlesen",onclick:o=>h(o.currentTarget,async()=>{await r.api.tts.review(e.id,"replay")})},"🔁"):null),"Noch nichts vorgelesen.");const n=l("[data-settings]",t);this.settings&&!n.contains(document.activeElement)&&(n.approval.checked=this.settings.need_approval,n.max.value=this.settings.max_chars,n.blocked.value=(this.settings.blocked_words??[]).join(`
`)),this.paintReward?.()},tileStatus(){const t=b()?this.messages.filter(a=>a.status==="pending").length:0;return t?`📝 ${t} warten auf Freigabe`:"🔊 Deine Nachricht im Stream"},async open(){$(this)&&(this.render(),await this.load(),this.render())}},cards={kind:"cards",icon:"🃏",cta:"Zu den Karten →",on:!1,error:"",defs:[],me:null,settings:null,board:[],trades:[],view:null,tab:"packs",editing:null,subscribed:!1,dialog:null,paintReward:null,setup(){this.dialog=x({id:"x-cards",cls:"x-cards",eyebrow:"Jeden Tag ein Gratis-Pack · Packs auch per Kanalpunkte",title:"Sammelkarten",body:`
      <div class="cd-tabs" role="tablist">
        <button type="button" role="tab" data-tab="packs">📦 Packs</button>
        <button type="button" role="tab" data-tab="collection">📖 Sammlung</button>
        <button type="button" role="tab" data-tab="board">🏆 Rangliste</button>
        <button type="button" role="tab" data-tab="trades">🔁 Tauschen <span data-trade-badge></span></button>
        <button type="button" role="tab" data-tab="admin" hidden>⚙️ Karten</button>
      </div>
      <div class="cd-pane" data-pane="packs">
        <div class="cd-packs">
          <button class="btn btn--primary btn--lg" type="button" data-daily>🎁 Gratis-Pack für heute holen</button>
          <p class="form-hint" data-daily-hint></p>
          <button class="btn btn--ghost btn--sm" type="button" data-grant hidden>🧪 Pack wie per Kanalpunkte (Demo)</button>
          <ul class="cd-pack-list" data-packs></ul>
        </div>
        <div class="cd-reveal" data-reveal hidden></div>
      </div>
      <div class="cd-pane" data-pane="collection" hidden>
        <p class="cd-progress" data-progress></p>
        <div class="cd-grid" data-collection></div>
      </div>
      <div class="cd-pane" data-pane="board" hidden>
        <ol class="x-rank cd-board" data-board></ol>
        <div class="cd-view" data-view hidden>
          <h3 class="prank-h3" data-view-title></h3>
          <p class="form-hint">Karte anklicken, die du haben möchtest – dann wählst du, was du dafür gibst.</p>
          <div class="cd-grid cd-grid--small" data-view-grid></div>
        </div>
      </div>
      <div class="cd-pane" data-pane="trades" hidden>
        <h3 class="prank-h3">An dich</h3>
        <ul class="x-list" data-incoming></ul>
        <h3 class="prank-h3">Von dir</h3>
        <ul class="x-list" data-outgoing></ul>
      </div>
      <div class="cd-pane" data-pane="admin" hidden>
        <div class="x-layout has-side-fixed">
          <div class="x-main">
            <ul class="x-list cd-admin-list" data-defs></ul>
          </div>
          <div class="x-side">
            <section class="bingo-box">
              <h3 class="prank-h3" data-edit-title>Neue Karte</h3>
              <form class="x-form" data-card-form>
                <label class="field"><span>Name</span><input type="text" name="name" maxlength="40" required></label>
                <div class="x-grid2">
                  <label class="field"><span>Seltenheit</span><select name="rarity">${u.map(a=>`<option value="${a}">${f[a]}</option>`).join("")}</select></label>
                  <label class="field"><span>Emoji</span><input type="text" name="emoji" maxlength="8" placeholder="🃏"></label>
                </div>
                <label class="field"><span>Text</span><input type="text" name="description" maxlength="120"></label>
                <label class="field"><span>Bild (optional, statt Emoji)</span><input type="file" name="image" accept="image/png,image/jpeg,image/webp,image/gif"></label>
                <label class="toggle"><input type="checkbox" name="active" checked><span class="toggle-ui" aria-hidden="true"></span>Kann gezogen werden</label>
                <div class="x-row">
                  <button class="btn btn--outline btn--sm" type="submit">Speichern</button>
                  <button class="btn btn--ghost btn--sm" type="button" data-edit-cancel hidden>Abbrechen</button>
                </div>
              </form>
            </section>
            <section class="bingo-box">
              <h3 class="prank-h3">Packs</h3>
              <form class="x-form" data-settings>
                <div class="x-grid2">
                  <label class="field"><span>Karten pro Pack</span><input type="number" name="size" min="1" max="10"></label>
                  <label class="toggle"><input type="checkbox" name="daily"><span class="toggle-ui" aria-hidden="true"></span>Gratis-Pack jeden Tag</label>
                </div>
                <p class="form-hint">Wie oft kommt welche Seltenheit? (Gewichte)</p>
                <div class="cd-weights">${u.map((a,i)=>`<label class="field"><span>${f[a]}</span><input type="number" name="w${i}" min="0" max="1000"></label>`).join("")}</div>
                <button class="btn btn--outline btn--sm" type="submit">Speichern</button>
              </form>
            </section>
            ${P("cards")}
            <section class="bingo-box">
              <h3 class="prank-h3">Karten wegnehmen</h3>
              <p class="form-hint">Einem Zuschauer gezogene Karten und ungeöffnete Packs wegnehmen – im selben Fenster auch Rubbellos-, Wett- und Verlosungs-Gewinne.</p>
              <span data-winnings-slot></span>
            </section>
          </div>
        </div>
      </div>`});const t=this.dialog;y(".cd-tabs [data-tab]",t).forEach(a=>a.addEventListener("click",()=>{this.tab=a.dataset.tab,this.render()})),l("[data-daily]",t).addEventListener("click",a=>h(a.currentTarget,async()=>{const i=await r.api.cards.claimDaily();await this.loadMe(),await this.openPack(i)})),l("[data-grant]",t).addEventListener("click",()=>r.api.cards.grant?.().then(()=>this.loadMe()).then(()=>this.render())),w(l("[data-card-form]",t),async a=>{let i=this.editing?.image_path??null;const c=a.image.files[0];c&&(i=await r.api.cards.upload(await N(c,320))),await r.api.cards.save({id:this.editing?.id,name:a.name.value,rarity:a.rarity.value,emoji:a.emoji.value,image:i,description:a.description.value,active:a.active.checked}),m("Karte gespeichert.","ok"),this.edit(null),this.defs=await r.api.cards.defs(),this.render()}),l("[data-edit-cancel]",t).addEventListener("click",()=>this.edit(null)),w(l("[data-settings]",t),async a=>{this.settings=await r.api.cards.saveSettings({size:Number(a.size.value),daily:a.daily.checked,weights:u.map((i,c)=>Number(a[`w${c}`].value))}),m("Gespeichert.","ok")}),E(t,"cards").then(a=>{this.paintReward=a}),l("[data-winnings-slot]",t).replaceWith(z(async()=>{await this.load(),this.render()}))},async load(){try{this.defs=await r.api.cards.defs(),this.on=!0,await Promise.all([r.ctx.state.user?this.loadMe():null,r.api.cards.settings().then(t=>{this.settings=t}).catch(()=>{})])}catch(t){Object.assign(this,{on:!1,error:t.message})}this.on&&!this.subscribed&&r.ctx.state.user&&(this.subscribed=!0,r.api.on("card_trades",()=>this.loadTrades().then(()=>this.dialog.open&&this.render()))),k(this)},async loadMe(){this.me=await r.api.cards.me().catch(()=>null),await this.loadTrades(),k(this)},async loadTrades(){this.trades=await r.api.cards.trades().catch(()=>[])},def(t){return this.defs.find(a=>a.id===t)},cardEl(t,{count:a=0,known:i=!0,isNew:c=!1,small:d=!1,onclick:n=null}={}){const e=t.image_path?s("img",{src:r.api.cards.imageUrl(t.image_path),alt:"",loading:"lazy"}):s("span",{class:"xc-emoji"},t.emoji);return s(n?"button":"div",{class:`xcard r-${t.rarity}${i?"":" is-unknown"}${d?" is-small":""}`,type:n?"button":null,onclick:n,title:i?`${t.name} · ${f[t.rarity]}`:"???"},s("span",{class:"xc-art"},i?e:s("span",{class:"xc-emoji"},"❔")),s("b",{class:"xc-name"},i?t.name:"???"),s("small",{class:"xc-rarity"},f[t.rarity]),a>1?s("span",{class:"xc-count"},`×${a}`):null,c?s("span",{class:"xc-new"},"NEU"):null)},async openPack(t){const a=this.dialog,i=await r.api.cards.open(t),c=l("[data-reveal]",a);c.hidden=!1;const d=i.map(e=>{const o=s("div",{class:"xc-back"},"🃏"),g=this.cardEl(e,{isNew:e.new});return s("div",{class:`cd-flip r-${e.rarity}`},s("div",{class:"cd-flip-inner"},o,g))});c.replaceChildren(s("p",{class:"cd-reveal-title"},"Klick auf die Karten!"),s("div",{class:"cd-reveal-row"},d),s("button",{class:"btn btn--ghost btn--sm",type:"button",onclick:()=>{c.hidden=!0,this.render()}},"Fertig")),d.forEach((e,o)=>{const g=()=>e.classList.add("is-open");e.addEventListener("click",g),setTimeout(g,900+o*700)}),await this.loadMe(),this.renderPacks();const n=i.find(e=>e.rarity==="legendary")??i.find(e=>e.rarity==="epic");n&&setTimeout(()=>m(`✨ ${f[n.rarity]}: ${n.name}!`,"ok"),900+i.indexOf(n)*700)},edit(t){this.editing=t;const a=l("[data-card-form]",this.dialog);a.reset(),t&&(a.name.value=t.name,a.rarity.value=t.rarity,a.emoji.value=t.emoji,a.description.value=t.description??"",a.active.checked=t.active,a.name.focus()),l("[data-edit-title]",this.dialog).textContent=t?`„${t.name}“ bearbeiten`:"Neue Karte",l("[data-edit-cancel]",this.dialog).hidden=!t},ownedMap(){return new Map((this.me?.owned??[]).map(t=>[t.card_id,t.count]))},renderPacks(){const t=this.dialog,a=this.me,i=l("[data-daily]",t);i.disabled=!a?.daily,l("[data-daily-hint]",t).textContent=r.ctx.state.user?a?.daily?"Einmal pro Tag gratis – hol es dir!":"Dein Gratis-Pack für heute hast du schon. Morgen gibt es ein neues.":"Zum Sammeln anmelden.",l("[data-grant]",t).hidden=!r.api.demo;const c={daily:"🎁 Gratis-Pack",twitch:"💜 Kanalpunkte",admin:"🎉 Geschenk"};p(l("[data-packs]",t),a?.packs??[],d=>s("li",{class:"cd-pack"},s("span",{class:"cd-pack-art"},"📦"),s("span",{},s("b",{},c[d.source]??"Pack"),s("small",{},_(d.created_at))),s("button",{class:"btn btn--primary btn--sm",type:"button",onclick:n=>h(n.currentTarget,()=>this.openPack(d.id))},"Öffnen")),"Keine ungeöffneten Packs. Per Kanalpunkte im Twitch-Chat gibt es mehr (mit Twitch anmelden, damit sie hier ankommen).")},render(){const t=this.dialog;T(t,this);const a=b()&&this.on;l('.cd-tabs [data-tab="admin"]',t).hidden=!a,this.tab==="admin"&&!a&&(this.tab="packs"),y(".cd-tabs [data-tab]",t).forEach(d=>d.setAttribute("aria-selected",String(d.dataset.tab===this.tab))),y(".cd-pane",t).forEach(d=>{d.hidden=d.dataset.pane!==this.tab||!this.on});const i=this.trades.filter(d=>d.to_key===this.me?.key);if(l("[data-trade-badge]",t).textContent=i.length?`(${i.length})`:"",!this.on)return;const c=this.ownedMap();if(this.tab==="packs"&&this.renderPacks(),this.tab==="collection"){const d=[...this.defs].sort((n,e)=>u.indexOf(n.rarity)-u.indexOf(e.rarity));l("[data-progress]",t).textContent=`${c.size} von ${this.defs.length} Karten · ${[...c.values()].reduce((n,e)=>n+e,0)} insgesamt`,l("[data-collection]",t).replaceChildren(...d.map(n=>this.cardEl(n,{count:c.get(n.id)??0,known:c.has(n.id)})))}this.tab==="board"&&this.renderBoard(),this.tab==="trades"&&this.renderTrades(),this.tab==="admin"&&this.renderAdmin()},async renderBoard(){const t=this.dialog;this.board=await r.api.cards.leaderboard().catch(()=>[]),p(l("[data-board]",t),this.board,a=>s("li",{},s("button",{class:"cd-board-btn",type:"button",onclick:()=>this.showPlayer(a)},s("b",{},a.name||"Anonym"),s("span",{},`${a.uniq} / ${this.defs.length} · ${a.total} Karten`))),"Noch sammelt niemand.")},async showPlayer(t){const a=this.dialog,i=l("[data-view]",a);i.hidden=!1,l("[data-view-title]",a).textContent=`Sammlung von ${t.name||"Anonym"}`;const c=await r.api.cards.collection(t.player_key),d=this.ownedMap();l("[data-view-grid]",a).replaceChildren(...c.map(n=>{const e=this.def(n.card_id);return e?this.cardEl(e,{count:n.count,small:!0,onclick:t.player_key===this.me?.key?null:()=>this.offer(t,e,d)}):null}).filter(Boolean)),i.scrollIntoView({behavior:"smooth",block:"nearest"})},offer(t,a,i){const c=this.dialog,d=[...i].map(([e,o])=>({c:this.def(e),count:o})).filter(e=>e.c);if(!d.length){m("Du hast noch keine Karten zum Tauschen.","info");return}l("[data-view-grid]",c).replaceChildren(s("p",{class:"cd-offer-title"},`Du möchtest „${a.name}“. Welche Karte gibst du dafür?`),...d.map(({c:e,count:o})=>this.cardEl(e,{count:o,small:!0,onclick:g=>h(g.currentTarget,async()=>{await r.api.cards.offer(t.player_key,e.id,a.id),m("Angebot geschickt! Sobald es angenommen wird, tauscht ihr.","ok"),await this.loadTrades(),this.showPlayer(t)})})),s("button",{class:"btn btn--ghost btn--sm",type:"button",onclick:()=>this.showPlayer(t)},"Zurück"))},renderTrades(){const t=this.dialog,a=n=>this.def(n)?.name??"?",i=this.trades.filter(n=>n.to_key===this.me?.key),c=this.trades.filter(n=>n.from_key===this.me?.key),d=async()=>{await this.loadMe(),this.render()};p(l("[data-incoming]",t),i,n=>s("li",{class:"x-item"},s("span",{class:"x-item-main"},s("b",{},`${n.from_name||"Jemand"} bietet „${a(n.give_card)}“`),s("small",{},`für deine „${a(n.want_card)}“`)),s("span",{class:"x-item-actions"},s("button",{class:"btn btn--primary btn--sm",type:"button",onclick:e=>h(e.currentTarget,async()=>{const o=await r.api.cards.answer(n.id,!0);m(o.status==="accepted"?"Getauscht!":"Geht nicht mehr – eine der Karten ist weg.",o.status==="accepted"?"ok":"info"),await d()})},"✅ Tauschen"),s("button",{class:"btn btn--ghost btn--sm",type:"button",onclick:e=>h(e.currentTarget,async()=>{await r.api.cards.answer(n.id,!1),await d()})},"❌"))),"Keine Angebote an dich."),p(l("[data-outgoing]",t),c,n=>s("li",{class:"x-item"},s("span",{class:"x-item-main"},s("b",{},`„${a(n.give_card)}“ gegen „${a(n.want_card)}“`),s("small",{},`an ${n.to_name||"jemand"} · wartet`)),s("button",{class:"btn btn--ghost btn--sm",type:"button",onclick:e=>h(e.currentTarget,async()=>{await r.api.cards.answer(n.id,!1),await d()})},"Zurückziehen")),"Keine offenen Angebote. Tauschen geht über die Rangliste: Namen anklicken.")},renderAdmin(){const t=this.dialog;p(l("[data-defs]",t),[...this.defs].sort((i,c)=>u.indexOf(i.rarity)-u.indexOf(c.rarity)),i=>s("li",{class:`x-item${i.active?"":" is-off"}`},this.cardEl(i,{small:!0}),s("span",{class:"x-item-main"},s("b",{},i.name),s("small",{},`${f[i.rarity]}${i.active?"":" · wird nicht gezogen"}`)),s("span",{class:"x-item-actions"},s("button",{class:"btn btn--ghost btn--sm",type:"button",onclick:()=>this.edit(i)},"✏️"),s("button",{class:"btn btn--ghost btn--sm",type:"button",title:"Löschen",onclick:c=>{confirm(`„${i.name}“ löschen? Sie verschwindet aus allen Sammlungen. (Lieber „Kann gezogen werden“ ausschalten.)`)&&h(c.currentTarget,async()=>{await r.api.cards.remove(i),this.defs=this.defs.filter(d=>d.id!==i.id),this.render()})}},"🗑"))),"Noch keine Karten.");const a=l("[data-settings]",t);this.settings&&!a.contains(document.activeElement)&&(a.size.value=this.settings.pack_size,a.daily.checked=this.settings.daily,this.settings.weights.forEach((i,c)=>{a[`w${c}`].value=i})),this.paintReward?.()},tileStatus(){if(!this.on)return"🃏 Sammle sie alle";const t=this.me?.packs?.length??0;if(t)return`📦 ${t} ${t===1?"Pack wartet":"Packs warten"}!`;if(this.me?.daily)return"🎁 Gratis-Pack abholen!";const a=this.ownedMap().size;return a?`🃏 ${a} / ${this.defs.length} gesammelt`:"🃏 Sammle sie alle"},async open(){$(this)&&(l("[data-reveal]",this.dialog).hidden=!0,l("[data-view]",this.dialog).hidden=!0,this.render(),await this.load(),(this.me?.packs?.length||this.me?.daily)&&(this.tab="packs"),this.render())}};
