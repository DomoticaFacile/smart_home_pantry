// Creato da domoticafacile.it

const SHP_I18N = {
  it: {
    title: "\ud83d\udce6 Smart Home Pantry",
    stat_total: "Totali",
    stat_expiring: "In scadenza",
    stat_expired: "Scaduti",
    next_expiry: "\u23f3 Prossima scadenza: ",
    today_paren: " (oggi)",
    in_days_paren: " ({n} giorni)",
    no_name: "Senza nome",
    no_expiry: "Nessuna scadenza",
    none_f: "Nessuna",
    days: "giorni",
    expires_today: "Scade oggi!",
    expires_in: "Scade tra {n} giorni",
    expires_on: "Scade il ",
    expired_since: "Scaduto da {n} giorni",
    empty: "\ud83e\uded9 La dispensa e' vuota.<br>Tocca <b>Aggiungi</b> per scansionare un prodotto.",
    empty_short: "La dispensa e' vuota, niente da rimuovere.",
    expired_one: "1 prodotto scaduto",
    expired_many: "{n} prodotti scaduti",
    btn_add: "\ud83d\udcf7 Aggiungi",
    btn_take: "\ud83d\udce4 Preleva",
    btn_remove: "\u2796 Rimuovi",
    btn_refresh: "\ud83d\udd04 Aggiorna",
    btn_clear: "\ud83d\uddd1\ufe0f Svuota",
    clear_expired: "\ud83e\uddf9 Azzera",
    modal_add: "\ud83d\udcf7 Aggiungi prodotto",
    modal_edit: "\u270f\ufe0f Modifica lotto",
    modal_remove: "\u2796 Rimozione manuale",
    lbl_barcode: "Codice a barre",
    lbl_name: "Nome prodotto",
    lbl_quantity: "Quantita'",
    lbl_expiry: "Data di scadenza",
    cancel: "Annulla",
    save: "Salva",
    remove: "Rimuovi",
    fefo_note: "I pezzi vengono tolti dal lotto che scade prima (FEFO).",
    remove_lot_hint: "(0 = rimuovi lotto)",
    available: "Disponibili: ",
    first_expiry: " \u00b7 prima scadenza: ",
    no_barcode_item: "Questo prodotto non ha codice a barre: non rimovibile da qui.",
    searching: "\ud83d\udd0e Cerco il prodotto...",
    ask_name: "Inserisci un nome per il prodotto.",
    ask_qty_remove: "Quanti pezzi vuoi rimuovere?",
    detected: "Prodotto rilevato: ",
    removed_n: "Rimossi {n} pezzi",
    added_n: "Aggiunti {n} pezzi",
    confirm_clear: "Digita SVUOTA per confermare",
    confirm_clear_word: "SVUOTA",
    confirm_remove_lot: "Rimuovere completamente questo lotto di ",
    confirm_remove_item: "Rimuovere {n} pezzi di {name} dalla dispensa?",
    pantry_cleared: "Dispensa svuotata",
    pantry_updated: "Dispensa aggiornata",
    lot_updated: "Lotto aggiornato",
    expired_cleared: "Prodotti scaduti rimossi",
    err_update: "Errore durante l'aggiornamento",
    err_clear: "Errore durante lo svuotamento",
    err_add: "Errore durante l'aggiunta",
    err_edit: "Errore durante la modifica",
    err_remove: "Errore durante la rimozione",
    err_remove_expired: "Errore durante la rimozione dei prodotti scaduti.",
    err_download: "Non e' stato possibile scaricare il file.",
    export_filename: "prodotti_scaduti.xlsx",
    scan_insecure: "La fotocamera non e' disponibile perche' stai usando una connessione non sicura (http).\n\niPhone e Safari permettono la fotocamera solo tramite HTTPS.\n\nInserisci il codice a barre a mano:",
    scan_denied: "Permesso fotocamera negato.\n\nVai nelle impostazioni del browser/app e consenti l'accesso alla fotocamera, oppure inserisci il codice a mano:",
    scan_nolib: "Impossibile caricare lo scanner (libreria non raggiungibile).\n\nInserisci il codice a barre a mano:",
    scan_generic: "Scanner non disponibile.\n\nInserisci il codice a barre a mano:",
    btn_add_plain: "Aggiungi",
    refreshing: "\u23f3 Aggiorno...",
    confirm_remove_expired: "Rimuovere {items} dalla dispensa?\n\nL'operazione non e' reversibile: se ti serve la lista, scaricala prima in Excel.",
    btn_manual: "\u270f\ufe0f Aggiungi manualmente",
    modal_manual: "\u270f\ufe0f Aggiungi manualmente",
    name_placeholder: "Es. Latte parzialmente scremato",
    not_found_hint: " (non trovato, scrivilo tu)",
    today: "Oggi",
    tomorrow: "Domani",
    tomorrow_paren: " (domani)",
    entity_not_found: "Entita' non trovata",
    lbl_location: "Posizione",
    loc_none: "Nessuna",
    loc_pantry: "Dispensa",
    loc_fridge: "Frigo",
    loc_freezer: "Freezer",
    support: "\u2615 Sostieni il progetto"
  },
  en: {
    title: "\ud83d\udce6 Smart Home Pantry",
    stat_total: "Total",
    stat_expiring: "Expiring",
    stat_expired: "Expired",
    next_expiry: "\u23f3 Next expiry: ",
    today_paren: " (today)",
    in_days_paren: " ({n} days)",
    no_name: "No name",
    no_expiry: "No expiry date",
    none_f: "None",
    days: "days",
    expires_today: "Expires today!",
    expires_in: "Expires in {n} days",
    expires_on: "Expires on ",
    expired_since: "Expired {n} days ago",
    empty: "\ud83e\uded9 The pantry is empty.<br>Tap <b>Add</b> to scan a product.",
    empty_short: "The pantry is empty, nothing to remove.",
    expired_one: "1 expired product",
    expired_many: "{n} expired products",
    btn_add: "\ud83d\udcf7 Add",
    btn_take: "\ud83d\udce4 Take out",
    btn_remove: "\u2796 Remove",
    btn_refresh: "\ud83d\udd04 Refresh",
    btn_clear: "\ud83d\uddd1\ufe0f Empty",
    clear_expired: "\ud83e\uddf9 Clear",
    modal_add: "\ud83d\udcf7 Add product",
    modal_edit: "\u270f\ufe0f Edit lot",
    modal_remove: "\u2796 Manual removal",
    lbl_barcode: "Barcode",
    lbl_name: "Product name",
    lbl_quantity: "Quantity",
    lbl_expiry: "Expiry date",
    cancel: "Cancel",
    save: "Save",
    remove: "Remove",
    fefo_note: "Items are taken from the lot expiring first (FEFO).",
    remove_lot_hint: "(0 = remove lot)",
    available: "Available: ",
    first_expiry: " \u00b7 first expiry: ",
    no_barcode_item: "This product has no barcode: cannot be removed from here.",
    searching: "\ud83d\udd0e Looking up product...",
    ask_name: "Enter a name for the product.",
    ask_qty_remove: "How many items do you want to remove?",
    detected: "Product detected: ",
    removed_n: "Removed {n} items",
    added_n: "Added {n} items",
    confirm_clear: "Type EMPTY to confirm",
    confirm_clear_word: "EMPTY",
    confirm_remove_lot: "Completely remove this lot of ",
    confirm_remove_item: "Remove {n} items of {name} from the pantry?",
    pantry_cleared: "Pantry emptied",
    pantry_updated: "Pantry updated",
    lot_updated: "Lot updated",
    expired_cleared: "Expired products removed",
    err_update: "Error while refreshing",
    err_clear: "Error while emptying",
    err_add: "Error while adding",
    err_edit: "Error while editing",
    err_remove: "Error while removing",
    err_remove_expired: "Error while removing expired products.",
    err_download: "Could not download the file.",
    export_filename: "expired_products.xlsx",
    scan_insecure: "The camera is not available because you are using an insecure connection (http).\n\niPhone and Safari only allow the camera over HTTPS.\n\nEnter the barcode manually:",
    scan_denied: "Camera permission denied.\n\nGo to your browser/app settings and allow camera access, or enter the barcode manually:",
    scan_nolib: "Could not load the scanner (library unreachable).\n\nEnter the barcode manually:",
    scan_generic: "Scanner not available.\n\nEnter the barcode manually:",
    btn_add_plain: "Add",
    refreshing: "\u23f3 Refreshing...",
    confirm_remove_expired: "Remove {items} from the pantry?\n\nThis cannot be undone: if you need the list, download it to Excel first.",
    btn_manual: "\u270f\ufe0f Add manually",
    modal_manual: "\u270f\ufe0f Add manually",
    name_placeholder: "e.g. Semi-skimmed milk",
    not_found_hint: " (not found, type it yourself)",
    today: "Today",
    tomorrow: "Tomorrow",
    tomorrow_paren: " (tomorrow)",
    entity_not_found: "Entity not found",
    lbl_location: "Location",
    loc_none: "None",
    loc_pantry: "Pantry",
    loc_fridge: "Fridge",
    loc_freezer: "Freezer",
    search_products: "Search products by name",
    no_products_match: "No products found",
    support: "\u2615 Support the project"
  }
};

class SmartHomePantryCard extends HTMLElement {

  _lang(){
    const h=this._hass;
    let l=(this.config&&this.config.language)||(h&&h.language)||(h&&h.locale&&h.locale.language)||"en";
    l=String(l||"en").toLowerCase().split("-")[0];
    return (SHP_I18N[l]?l:"en");
  }

  _t(key, vars){
    const l=this._lang();
    const dict=SHP_I18N[l]||SHP_I18N.en;
    let s=(dict[key]!=null)?dict[key]:(SHP_I18N.en[key]!=null?SHP_I18N.en[key]:key);
    if(vars){ for(const k in vars){ s=s.split("{"+k+"}").join(String(vars[k])); } }
    return s;
  }


  setConfig(config){ this.config = config; }

  _settings(stateObj){
    const backend = (stateObj && stateObj.attributes && stateObj.attributes.settings) || {};
    const cfg = this.config || {};
    const pick = (key, fallback) => {
      if (cfg[key] != null) return cfg[key];
      if (backend[key] != null) return backend[key];
      return fallback;
    };
    return {
      daysBefore: Number(pick("days_before", 7)),
      daysCritical: Number(pick("days_critical", 2)),
      dateFormat: String(pick("date_format", "dd/mm/yyyy")),
      nextExpiryWithin: Number(pick("next_expiry_within", 30)),
      expiredWithin: Number(pick("expired_within", 30)),
      sortOrder: String(pick("sort_order", "expiry")),
      locations: (function(){ const v=pick("locations",null); return Array.isArray(v)?v.filter(x=>x&&String(x).trim()):[]; })(),
    };
  }

  _fmtDate(iso, fmt, days){
    if(!iso) return "\u2014";
    const p = iso.split("-");
    if(p.length !== 3) return iso;
    const [y, m, d] = p;
    if(fmt === "yyyy-mm-dd") return iso;
    if(fmt === "mm/dd/yyyy") return m + "/" + d + "/" + y;
    if(fmt === "relative"){
      if(days === null || days === undefined) return d + "/" + m + "/" + y;
      if(days < 0) return this._t("expired_since",{n:Math.abs(days)});
      if(days === 0) return this._t("today");
      if(days === 1) return this._t("tomorrow");
      return this._t("expires_in",{n:days});
    }
    return d + "/" + m + "/" + y;
  }

  _s(el, styles){ for (const k in styles){ el.style[k] = styles[k]; } return el; }

  _el(tag, styles, opts){
    const e = document.createElement(tag);
    if (styles) this._s(e, styles);
    if (opts){
      if (opts.text != null) e.textContent = opts.text;
      if (opts.html != null) e.innerHTML = opts.html;
      if (opts.id) e.id = opts.id;
      if (opts.attrs) for (const a in opts.attrs) e.setAttribute(a, opts.attrs[a]);
      if (opts.on) for (const ev in opts.on) e.addEventListener(ev, opts.on[ev]);
    }
    return e;
  }

  _categoryEmoji(name){
    const n = (name || "").toLowerCase();
    const map = [
      [/latte|yogurt|formagg|mozzarell|burro|panna|ricotta/, "\ud83e\udd5b"],
      [/uov[ao]/, "\ud83e\udd5a"],
      [/pane|pang|toast|cracker|fett|brioche|croissant/, "\ud83c\udf5e"],
      [/past[ao]|spaghett|penne|maccheron|riso|farro|orzo/, "\ud83c\udf5d"],
      [/pizza/, "\ud83c\udf55"],
      [/pomodor|passata|sugo|salsa/, "\ud83c\udf45"],
      [/mel[ae]|pere|frutt|banan|arance|fragol|uva|kiwi|pesch/, "\ud83c\udf4e"],
      [/insalat|verdur|zucchin|carot|spinac|broccol|lattug/, "\ud83e\udd6c"],
      [/patat/, "\ud83e\udd54"],
      [/carne|manzo|pollo|tacchino|salsicc|wurst|prosciutt|salam|bresaol/, "\ud83c\udf56"],
      [/pesce|tonno|salmon|merluzz|gamber|acciug|sgombr/, "\ud83d\udc1f"],
      [/acqua|succo|bibit|coca|aranciat|the|caff|birra|vino/, "\ud83e\udd64"],
      [/cioccolat|biscott|merend|snack|caramell|dolc|torta|budino/, "\ud83c\udf6b"],
      [/oli[ao]|aceto/, "\ud83e\uded2"],
      [/zucchero|farina|sale|lievit|spezie/, "\ud83e\uddc2"],
      [/surgel|gelato/, "\ud83e\uddca"],
      [/detersiv|sapone|pulizi|carta|deterg/, "\ud83e\uddf4"],
    ];
    for (const [re, emo] of map){ if (re.test(n)) return emo; }
    return "\ud83d\udce6";
  }

  set hass(hass){ this._hass = hass; this._render(false); }

  _render(force){
    const hass = this._hass;
    if(!hass) return;
    const entity = (this.config && this.config.entity) || "sensor.smart_home_pantry";
    const stateObj = hass.states[entity];

    if(!this.card){
      this.card = document.createElement("ha-card");
      this.card.style.overflow = "hidden";
      this.content = document.createElement("div");
      this.card.appendChild(this.content);
      this.appendChild(this.card);
    }

    if(!stateObj){
      this.content.textContent = this._t("entity_not_found");
      this._lastRenderHash = null;
      return;
    }

    const products = stateObj.attributes && stateObj.attributes.products || [];
    const S = this._settings(stateObj);
    this._lastSettings = S;
    const todayKey = new Date().toDateString();

    const renderHash = JSON.stringify([todayKey, stateObj.state, stateObj.attributes.unique_products, products, S, Boolean(this.config && this.config.sidebar_search)]);
    if(!force && renderHash === this._lastRenderHash) return;
    this._lastRenderHash = renderHash;

    const today = new Date(); today.setHours(0,0,0,0);
    const daysTo = (s)=>{ if(!s) return null; const d=new Date(s+"T00:00:00"); if(isNaN(d)) return null; return Math.round((d-today)/86400000); };

    const RED="#e53935", ORANGE="#fb8c00", GREEN="#43a047", BLUE="#1e88e5";
    const primaryText="var(--primary-text-color,#1c1c1c)";
    const secondaryText="var(--secondary-text-color,#888)";
    const cardBg="var(--card-background-color,#fff)";
    const secBg="var(--secondary-background-color,#f7f7f9)";
    const divider="var(--divider-color,#e6e6e6)";

    let expiredCount=0, expiringCount=0;
    products.forEach(p=>{
      const dd=daysTo(p.expiry_date);
      if(dd===null) return;
      if(dd<0){
        expiredCount+=Number(p.quantity||0);
      } else if(dd<=S.daysBefore){
        expiringCount+=Number(p.quantity||0);
      }
    });
    const totalQty = Number(stateObj.state) || 0;

    let nextExpiry=null, nextExpiryDays=null;
    products.forEach(p=>{
      const dd=daysTo(p.expiry_date);
      if(dd===null||dd<0) return;
      if(nextExpiry===null||p.expiry_date<nextExpiry){ nextExpiry=p.expiry_date; nextExpiryDays=dd; }
    });
    if(nextExpiry!==null && nextExpiryDays > S.nextExpiryWithin){ nextExpiry=null; nextExpiryDays=null; }

    this.content.textContent = "";
    this._s(this.content, {fontFamily:"var(--paper-font-body1_-_font-family,inherit)"});

    const hero = this._el("div", {background:"linear-gradient(135deg,#5b6df0 0%,#7c4dff 100%)", color:"#fff", padding:"18px 18px 22px", borderRadius:"16px 16px 0 0"});

    const h2 = this._el("h2", {margin:"0 0 14px", fontSize:"20px", fontWeight:"700", display:"flex", alignItems:"center", gap:"8px"}, {text:this._t("title")});
    hero.appendChild(h2);
    const stats = this._el("div", {display:"flex", gap:"10px"});
    const mkStat=(n,l,bg)=>{
      const s=this._el("div",{flex:"1", background:bg, borderRadius:"12px", padding:"12px 8px", textAlign:"center"});
      s.appendChild(this._el("div",{fontSize:"30px",fontWeight:"800",lineHeight:"1"},{text:String(n)}));
      s.appendChild(this._el("div",{fontSize:"11px",opacity:".9",marginTop:"4px",textTransform:"uppercase",letterSpacing:".4px"},{text:l}));
      return s;
    };
    stats.appendChild(mkStat(totalQty,this._t("stat_total"),"rgba(255,255,255,.16)"));
    stats.appendChild(mkStat(expiringCount,this._t("stat_expiring"), expiringCount>0?"rgba(251,140,0,.35)":"rgba(255,255,255,.16)"));
    stats.appendChild(mkStat(expiredCount,this._t("stat_expired"), expiredCount>0?"rgba(229,57,53,.4)":"rgba(255,255,255,.16)"));
    hero.appendChild(stats);

    if(nextExpiry){
      const dd = nextExpiryDays;
      let testo;
      if(S.dateFormat === "relative"){

        testo = this._t("next_expiry") + this._fmtDate(nextExpiry, "relative", dd).toLowerCase();
      } else {
        let when="";
        if(dd===0) when=this._t("today_paren");
        else if(dd===1) when=this._t("tomorrow_paren");
        else if(dd>1) when=this._t("in_days_paren",{n:dd});
        testo = this._t("next_expiry") + this._fmtDate(nextExpiry, S.dateFormat, dd) + when;
      }
      const nextRow=this._el("div",{
        marginTop:"12px",
        padding:"8px 12px",
        background:"rgba(255,255,255,.14)",
        borderRadius:"10px",
        fontSize:"13px",
        display:"flex",
        alignItems:"center",
        gap:"6px"
      },{text:testo});
      hero.appendChild(nextRow);
    }

    if(expiredCount > 0){
      const expRow=this._el("div",{
        marginTop:"8px",
        padding:"8px 12px",
        background:"rgba(229,57,53,.35)",
        borderRadius:"10px",
        fontSize:"13px",
        display:"flex",
        alignItems:"center",
        flexWrap:"wrap",
        gap:"8px"
      });
      const label = expiredCount === 1
        ? this._t("expired_one")
        : this._t("expired_many",{n:expiredCount});
      expRow.appendChild(this._el("div",{flex:"1",minWidth:"120px",fontWeight:"600"},{text:"\u26d4 "+label}));

      const miniBtn=(text,bg)=>this._el("button",{
        padding:"5px 10px",
        border:"none",
        borderRadius:"8px",
        fontSize:"12px",
        fontWeight:"700",
        cursor:"pointer",
        color:"#fff",
        background:bg,
        flex:"0 0 auto"
      },{text:text});

      const btnXlsx=miniBtn("\ud83d\udcca Excel","rgba(255,255,255,.28)");
      btnXlsx.addEventListener("click",()=>this._downloadExpired(btnXlsx));
      expRow.appendChild(btnXlsx);

      const btnClear=miniBtn(this._t("clear_expired"),"rgba(0,0,0,.35)");
      btnClear.addEventListener("click",()=>this._clearExpired(expiredCount, btnClear));
      expRow.appendChild(btnClear);

      hero.appendChild(expRow);
    }

    this.content.appendChild(hero);

    const body = this._el("div", {padding:"14px"});
    this.content.appendChild(body);

    const productList = this._el("div");
    body.appendChild(productList);

    const grouped={};
    products.forEach(p=>{ const key=p.barcode||p.name; if(!grouped[key]) grouped[key]={name:p.name,total:0,lots:[]}; grouped[key].total+=Number(p.quantity||0); grouped[key].lots.push(p); });
    const groups=Object.values(grouped).filter(g=>g.total>0);

    const FAR = "9999-12-31";
    groups.forEach(g=>{
      let first = null;
      g.lots.forEach(l=>{
        if(!l.expiry_date) return;
        if(first === null || l.expiry_date < first) first = l.expiry_date;
      });
      g._next = first;
      g._nextDays = daysTo(first);
    });
    const byName = (a,b)=>String(a.name||"").localeCompare(String(b.name||""), "it", {sensitivity:"base"});
    const byExpiry = (a,b)=>{

      const cmp = (a._next || FAR).localeCompare(b._next || FAR);
      return cmp !== 0 ? cmp : byName(a,b);
    };
    const sorters = {

      expiry: byExpiry,

      expiry_valid: (a,b)=>{
        const aExp = a._nextDays !== null && a._nextDays < 0;
        const bExp = b._nextDays !== null && b._nextDays < 0;
        if(aExp !== bExp) return aExp ? 1 : -1;
        return byExpiry(a,b);
      },
      alphabetical: byName,

      quantity_asc: (a,b)=> (a.total - b.total) || byName(a,b),

      quantity_desc: (a,b)=> (b.total - a.total) || byName(a,b),
    };
    groups.sort(sorters[S.sortOrder] || sorters.expiry);

    const searchEnabled = Boolean(this.config && this.config.sidebar_search);
    let searchInput = null;
    let noResults = null;
    const filterProducts = () => {
      const query = searchInput.value.trim().toLocaleLowerCase();
      let matchCount = 0;
      productList.querySelectorAll("[data-product-name]").forEach(group => {
        const matches = group.dataset.productName.toLocaleLowerCase().includes(query);
        group.style.display = matches ? "" : "none";
        if(matches) matchCount++;
      });
      noResults.style.display = query && groups.length > 0 && matchCount === 0 ? "block" : "none";
    };

    if(searchEnabled){
      searchInput = this._input({type:"search",value:this._productSearchTerm||"",placeholder:this._t("search_products"),width:"100%"});
      searchInput.setAttribute("aria-label", this._t("search_products"));
      this._s(searchInput, {height:"42px",marginBottom:"14px",color:"var(--primary-text-color,#1c1c1c)",background:"var(--card-background-color,#fff)",borderColor:divider});
      searchInput.addEventListener("input",()=>{
        this._productSearchTerm = searchInput.value;
        filterProducts();
      });
      body.insertBefore(searchInput, productList);
      noResults = this._el("div",{display:"none",textAlign:"center",color:secondaryText,padding:"18px 10px",fontSize:"14px"},{text:this._t("no_products_match")});
    }

    if(groups.length===0){
      productList.appendChild(this._el("div",{textAlign:"center",color:secondaryText,padding:"26px 10px",fontSize:"15px"},{html:this._t("empty")}));
    }

    groups.forEach(g=>{
      const grp=this._el("div",{background:cardBg,border:"1px solid "+divider,borderRadius:"14px",marginBottom:"10px",overflow:"hidden",boxShadow:"0 1px 3px rgba(0,0,0,.06)"});
      grp.dataset.productName = String(g.name || this._t("no_name"));
      const hd=this._el("div",{display:"flex",alignItems:"center",gap:"12px",padding:"12px 14px",background:secBg});
      hd.appendChild(this._el("div",{fontSize:"26px",width:"40px",height:"40px",display:"flex",alignItems:"center",justifyContent:"center",background:cardBg,borderRadius:"10px",boxShadow:"0 1px 2px rgba(0,0,0,.12)",flex:"0 0 auto"},{text:this._categoryEmoji(g.name)}));
      hd.appendChild(this._el("div",{fontWeight:"700",fontSize:"15px",color:primaryText,flex:"1",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},{text:g.name||this._t("no_name")}));
      hd.appendChild(this._el("div",{fontSize:"13px",fontWeight:"800",color:"#fff",background:BLUE,borderRadius:"999px",padding:"3px 10px",flex:"0 0 auto"},{text:String(g.total)}));
      grp.appendChild(hd);

      const lots=this._el("div",{padding:"6px 10px 10px"});
      g.lots.slice().sort((a,b)=>(a.expiry_date||"9999-12-31").localeCompare(b.expiry_date||"9999-12-31")).forEach(l=>{
        const dd=daysTo(l.expiry_date);
        let barColor=GREEN, subColor=secondaryText, sub=this._t("no_expiry");
        if(dd!==null){
          if(dd<0){
            barColor=RED; subColor=RED;
            sub=this._t("expired_since",{n:Math.abs(dd)});
          } else if(dd===0){
            barColor=RED; subColor=RED;
            sub=this._t("expires_today");
          } else if(dd<=S.daysCritical){

            barColor=RED; subColor=RED;
            sub=this._t("expires_in",{n:dd})+"!";
          } else if(dd<=S.daysBefore){

            barColor=ORANGE; subColor=ORANGE;
            sub=this._t("expires_in",{n:dd});
          } else {
            sub=this._t("expires_on")+this._fmtDate(l.expiry_date, S.dateFormat, dd);
          }
        }
        const row=this._el("div",{display:"flex",alignItems:"center",gap:"10px",padding:"9px 10px",borderRadius:"10px"});
        if(l.barcode){
          row.style.cursor="pointer";
          row.addEventListener("click",()=>this._openEditLotModal({barcode:l.barcode,name:l.name,expiry:l.expiry_date||null,quantity:Number(l.quantity||0),location:l.location||""}));
        }
        row.appendChild(this._el("div",{width:"5px",alignSelf:"stretch",borderRadius:"3px",background:barColor,flex:"0 0 auto"}));
        const main=this._el("div",{flex:"1",minWidth:"0"});
        main.appendChild(this._el("div",{fontSize:"14px",color:primaryText,fontWeight:"600"},{text:"\ud83d\udcc5 "+this._fmtDate(l.expiry_date, S.dateFormat, dd)}));
        main.appendChild(this._el("div",{fontSize:"12px",marginTop:"1px",color:subColor},{text:sub}));
        if(l.location){
          const locLbl=this._locationLabel(l.location);
          main.appendChild(this._el("div",{fontSize:"11px",marginTop:"2px",color:secondaryText,display:"inline-block",background:secBg,borderRadius:"6px",padding:"1px 7px"},{text:this._locationEmoji(locLbl)+" "+locLbl}));
        }
        row.appendChild(main);
        row.appendChild(this._el("div",{fontSize:"15px",fontWeight:"800",color:primaryText,flex:"0 0 auto"},{text:"\u00d7"+l.quantity}));
        if(l.barcode) row.appendChild(this._el("div",{opacity:".4",fontSize:"14px",flex:"0 0 auto"},{text:"\u270f\ufe0f"}));
        lots.appendChild(row);
      });
      grp.appendChild(lots);
      productList.appendChild(grp);
    });

    if(searchEnabled){
      productList.appendChild(noResults);
      filterProducts();
    }

    const actions=this._el("div",{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))",gap:"8px",marginTop:"6px"});
    const mkBtn=(id,label,grad)=>{
      const b=this._el("button",{display:"flex",alignItems:"center",justifyContent:"center",gap:"6px",padding:"11px 10px",border:"none",borderRadius:"12px",fontSize:"14px",fontWeight:"700",cursor:"pointer",color:"#fff",background:grad},{id:id,text:label});
      return b;
    };
    const bAdd=mkBtn("scanBtn",this._t("btn_add"),"linear-gradient(135deg,#43a047,#2e7d32)");
    const bManual=mkBtn("manualAddBtn",this._t("btn_manual"),"linear-gradient(135deg,#00897b,#00695c)");
    const bTake=mkBtn("removeScanBtn",this._t("btn_take"),"linear-gradient(135deg,#1e88e5,#1565c0)");
    const bRem=mkBtn("manualRemoveBtn",this._t("btn_remove"),"linear-gradient(135deg,#fb8c00,#ef6c00)");
    const bRef=mkBtn("refreshBtn",this._t("btn_refresh"),"linear-gradient(135deg,#8e24aa,#6a1b9a)");
    const bClr=mkBtn("clearBtn",this._t("btn_clear"),"linear-gradient(135deg,#e53935,#c62828)");
    actions.appendChild(bAdd); actions.appendChild(bManual); actions.appendChild(bTake); actions.appendChild(bRem); actions.appendChild(bRef); actions.appendChild(bClr);
    body.appendChild(actions);

    bRef.addEventListener("click", async (ev)=>{
      const btn=ev.currentTarget; btn.disabled=true; btn.textContent=this._t("refreshing");
      try{
        await this._hass.callService("smart_home_pantry","refresh",{});
        this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this._t("pantry_updated")},bubbles:true,composed:true}));
      }catch(err){ console.error(err); alert(this._t("err_update")); }
      finally{ this._render(true); }
    });

    bClr.addEventListener("click", async ()=>{
      const conf=prompt(this._t("confirm_clear"));
      if(conf!==this._t("confirm_clear_word")) return;
      try{ await this._hass.callService("smart_home_pantry","clear_pantry",{}); alert(this._t("pantry_cleared")); this._render(true); }
      catch(err){ console.error(err); alert(this._t("err_clear")); }
    });

    bRem.addEventListener("click", ()=>this._openManualRemove(stateObj));
    bTake.addEventListener("click", ()=>this._openScanner("remove"));
    bAdd.addEventListener("click", ()=>this._openScanner("add"));
    bManual.addEventListener("click", ()=>this._openManualModal());
  }

  _scannerErrore(mode, motivo){
    const overlaySafe = document.querySelector("#shp_scan_overlay");
    if(overlaySafe) overlaySafe.remove();
    let messaggio;
    if(motivo==="insecure"){
      messaggio = this._t("scan_insecure");
    } else if(motivo==="denied"){
      messaggio = this._t("scan_denied");
    } else if(motivo==="nolib"){
      messaggio = this._t("scan_nolib");
    } else {
      messaggio = this._t("scan_generic");
    }
    const barcode = prompt(messaggio);
    if(!barcode) return;
    if(mode==="add"){ this._handleScannedBarcode(barcode); }
    else {
      const qtyStr=prompt(this._t("ask_qty_remove"),"1");
      const qty=Math.max(1,parseInt(qtyStr||"1",10)||1);
      this._hass.callService("smart_home_pantry","remove_quantity",{barcode,quantity:qty});
    }
  }

  _openScanner(mode){
    const secure = window.isSecureContext || window.location.protocol==="https:" || window.location.hostname==="localhost" || window.location.hostname==="127.0.0.1";
    const hasCamera = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
    if(!secure || !hasCamera){
      this._scannerErrore(mode, !secure ? "insecure" : "nolib");
      return;
    }

    const overlay=this._el("div",{position:"fixed",inset:"0",background:"black",zIndex:"9999",display:"flex",flexDirection:"column"},{id:"shp_scan_overlay"});
    const reader=this._el("div",{width:"100%",flex:"1",minHeight:"0"},{id:mode==="add"?"reader":"reader_remove"});
    const closeBtn=this._el("button",{position:"absolute",top:"12px",right:"12px",fontSize:"22px",zIndex:"1",background:"rgba(0,0,0,.5)",color:"#fff",border:"none",borderRadius:"50%",width:"44px",height:"44px",cursor:"pointer"},{text:"\u2716"});
    overlay.appendChild(reader); overlay.appendChild(closeBtn);
    document.body.appendChild(overlay);

    const loadLib=()=>new Promise((resolve,reject)=>{
      if(window.Html5Qrcode){resolve();return;}
      const s=document.createElement('script');
      s.src='/smart_home_pantry/html5-qrcode.min.js';
      s.onload=resolve;
      s.onerror=()=>reject(new Error("nolib"));
      document.head.appendChild(s);
    });
    const done = mode==="add" ? "__shp_scan_done" : "__shp_remove_done";
    (async ()=>{
      let qr=null;
      try{
        await loadLib();
        window[done]=false;
        qr=new Html5Qrcode(reader.id);
        closeBtn.onclick=async()=>{try{await qr.stop();}catch(e){} overlay.remove();};
        await qr.start(
          {facingMode:"environment"},
          {fps:10,qrbox:{width:250,height:250}},
          async(decodedText)=>{
            if(window[done]) return; window[done]=true;
            try{await qr.stop();}catch(e){}
            overlay.remove();
            if(mode==="add"){ await this._handleScannedBarcode(decodedText); }
            else {
              const qtyStr=prompt(this._t("detected")+decodedText+"\n\n"+this._t("ask_qty_remove"),"1");
              const qty=Math.max(1,parseInt(qtyStr||"1",10)||1);
              await this._hass.callService("smart_home_pantry","remove_quantity",{barcode:decodedText,quantity:qty});
              alert(this._t("removed_n",{n:qty}));
            }
          }
        );
      }catch(e){
        try{ if(qr) await qr.stop(); }catch(_){}
        const nome = (e && (e.name||e.message||"")) + "";
        let motivo = "generic";
        if(nome==="nolib") motivo = "nolib";
        else if(/NotAllowed|Permission/i.test(nome)) motivo = "denied";
        else if(/NotFound|NotReadable|Overconstrained/i.test(nome)) motivo = "nolib";
        this._scannerErrore(mode, motivo);
      }
    })();
  }

  async _lookupBarcode(barcode){
    const entity=(this.config&&this.config.entity)||"sensor.smart_home_pantry";
    const requestId="req_"+Date.now()+"_"+Math.floor(Math.random()*100000);
    await this._hass.callService("smart_home_pantry","lookup_barcode",{barcode:barcode,request_id:requestId});
    const deadline=Date.now()+12000;
    while(Date.now()<deadline){
      const st=this._hass.states[entity];
      const lk=st&&st.attributes?st.attributes.lookup:null;
      if(lk&&lk.request_id===requestId) return lk;
      await new Promise(r=>setTimeout(r,250));
    }
    return null;
  }

  async _handleScannedBarcode(barcode){
    barcode=String(barcode||"").trim();
    if(!barcode) return;
    const wait=this._el("div",{position:"fixed",inset:"0",background:"rgba(0,0,0,.4)",zIndex:"10000",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:"18px"},{text:this._t("searching")});
    document.body.appendChild(wait);
    let lookup=null;
    try{ lookup=await this._lookupBarcode(barcode); }catch(e){ console.error(e); }
    wait.remove();
    const foundName=(lookup&&lookup.found&&lookup.name)?lookup.name:"";
    this._openAddModal(barcode,foundName);
  }

  _overlay(){
    return this._el("div",{position:"fixed",inset:"0",background:"rgba(0,0,0,.6)",zIndex:"10001",display:"flex",alignItems:"center",justifyContent:"center",padding:"16px"});
  }
  _modalBox(maxW){
    return this._el("div",{background:"#fff",color:"#1c1c1c",borderRadius:"12px",width:"100%",maxWidth:maxW||"440px",overflow:"hidden",boxShadow:"0 8px 30px rgba(0,0,0,.3)"});
  }
  _modalHeader(title, onClose){
    const hd=this._el("div",{padding:"16px",borderBottom:"1px solid #eee",display:"flex",alignItems:"center",justifyContent:"space-between"});
    hd.appendChild(this._el("h3",{margin:"0",color:"#1c1c1c",fontSize:"18px"},{text:title}));
    hd.appendChild(this._el("button",{background:"none",border:"none",fontSize:"20px",color:"#333",cursor:"pointer"},{text:"\u2716",on:{click:onClose}}));
    return hd;
  }
  _label(text){ return this._el("label",{display:"block",fontSize:"13px",color:"#555",marginBottom:"4px"},{html:text}); }
  _input(opts){
    const i=this._el("input",{fontSize:"16px",height:"36px",color:"#1c1c1c",background:"#fff",border:"1px solid #ccc",borderRadius:"6px",padding:"0 8px",boxSizing:"border-box"});
    if(opts){ if(opts.type)i.type=opts.type; if(opts.value!=null)i.value=opts.value; if(opts.id)i.id=opts.id; if(opts.placeholder)i.placeholder=opts.placeholder; if(opts.readonly){i.readOnly=true;i.style.background="#f4f4f4";i.style.color="#444";} if(opts.width)i.style.width=opts.width; if(opts.min!=null)i.min=opts.min; if(opts.max!=null)i.max=opts.max; if(opts.textAlign)i.style.textAlign=opts.textAlign; if(opts.marginBottom)i.style.marginBottom=opts.marginBottom; if(opts.flex)i.style.flex=opts.flex; if(opts.borderColor)i.style.borderColor=opts.borderColor; }
    if(opts&&opts.type==="date"){ i.addEventListener("click",function(){ try{ if(typeof i.showPicker==="function") i.showPicker(); }catch(e){} }); }
    return i;
  }
  _btn(text, kind){
    const styles={height:"38px",padding:"0 16px",borderRadius:"6px",cursor:"pointer",fontSize:"15px",border:"1px solid #ccc",background:"#e9e9e9",color:"#1c1c1c"};
    if(kind==="green"){styles.background="#2e7d32";styles.color="#fff";styles.border="none";styles.fontWeight="bold";}
    if(kind==="blue"){styles.background="#1976d2";styles.color="#fff";styles.border="none";styles.fontWeight="bold";}
    if(kind==="red"){styles.background="#d32f2f";styles.color="#fff";styles.border="none";styles.fontWeight="bold";}
    return this._el("button",styles,{text:text});
  }
  _smallBtn(text){ return this._el("button",{width:"36px",height:"36px",fontSize:"18px",borderRadius:"6px",border:"1px solid #ccc",background:"#e9e9e9",color:"#1c1c1c",cursor:"pointer"},{text:text}); }

  _userLocations(){
    const S=this._lastSettings||{};
    let list=Array.isArray(S.locations)?S.locations.slice():[];
    if(list.length===0) list=[this._t("loc_pantry"),this._t("loc_fridge"),this._t("loc_freezer")];
    return list;
  }

  _lastLocation(){
    return localStorage.getItem("smart_home_pantry_last_location")||"";
  }

  _rememberLocation(location){
    if(location) localStorage.setItem("smart_home_pantry_last_location",location);
  }

  _locationSelect(current){
    const sel=this._el("select",{fontSize:"16px",height:"36px",color:"#1c1c1c",background:"#fff",border:"1px solid #ccc",borderRadius:"6px",padding:"0 8px",width:"100%",boxSizing:"border-box"});
    const cur=this._locationLabel(current||"");
    const opts=[["",this._t("loc_none")]];
    this._userLocations().forEach(loc=>opts.push([loc,loc]));
    if(cur && !this._userLocations().some(l=>l===cur)) opts.push([cur,cur]);
    opts.forEach(([val,lbl])=>{
      const o=this._el("option",null,{text:lbl});
      o.value=val;
      if((cur||"")===val) o.selected=true;
      sel.appendChild(o);
    });
    return sel;
  }

  _locationLabel(code){
    const legacy={pantry:"loc_pantry",fridge:"loc_fridge",freezer:"loc_freezer"};
    if(code && legacy[code]) return this._t(legacy[code]);
    return code || "";
  }

  _locationEmoji(loc){
    const n=String(loc||"").toLowerCase();
    if(/frigo|fridge|refriger/.test(n)) return "\u2744\ufe0f";
    if(/freezer|congelat/.test(n)) return "\ud83e\uddca";
    if(/dispensa|pantry|credenza|cantina|cellar/.test(n)) return "\ud83e\uddfa";
    return "\ud83d\udccd";
  }

  _openAddModal(barcode, foundName){
    const notFound=!foundName;
    const ov=this._overlay();
    const box=this._modalBox("440px");
    const close=()=>ov.remove();
    box.appendChild(this._modalHeader(this._t("modal_add"), close));
    const bodyM=this._el("div",{padding:"16px"});

    bodyM.appendChild(this._label(this._t("lbl_barcode")));
    const barInp=this._input({type:"text",value:barcode,readonly:true,width:"100%",marginBottom:"14px"});
    bodyM.appendChild(barInp);

    bodyM.appendChild(this._label(this._t("lbl_name")+(notFound?' <span style="color:#ef6c00">'+this._t("not_found_hint")+'</span>':'')));
    const nameInp=this._input({type:"text",value:foundName,placeholder:this._t("name_placeholder"),width:"100%",marginBottom:"14px",borderColor:notFound?"#ef6c00":"#ccc"});
    bodyM.appendChild(nameInp);

    bodyM.appendChild(this._label(this._t("lbl_quantity")));
    const qtyRow=this._el("div",{display:"flex",alignItems:"center",gap:"8px",marginBottom:"14px"});
    const minus=this._smallBtn("\u2212"), plus=this._smallBtn("+");
    const qtyInp=this._input({type:"number",min:1,value:1,textAlign:"center",width:"70px"});
    minus.onclick=()=>qtyInp.value=Math.max(1,(parseInt(qtyInp.value,10)||1)-1);
    plus.onclick=()=>qtyInp.value=Math.max(1,(parseInt(qtyInp.value,10)||1)+1);
    qtyRow.appendChild(minus); qtyRow.appendChild(qtyInp); qtyRow.appendChild(plus);
    bodyM.appendChild(qtyRow);

    bodyM.appendChild(this._label(this._t("lbl_expiry")));
    const expRow=this._el("div",{display:"flex",alignItems:"center",gap:"8px",marginBottom:"14px"});
    const expInp=this._input({type:"date",flex:"1"});
    const noDate=this._el("button",{height:"36px",padding:"0 10px",borderRadius:"6px",border:"1px solid #ccc",background:"#e9e9e9",color:"#1c1c1c",cursor:"pointer"},{text:this._t("none_f"),on:{click:()=>expInp.value=""}});
    expRow.appendChild(expInp); expRow.appendChild(noDate);
    bodyM.appendChild(expRow);

    bodyM.appendChild(this._label(this._t("lbl_location")));
    const locSel=this._locationSelect(this._lastLocation());
    this._s(locSel,{marginBottom:"20px"});
    bodyM.appendChild(locSel);

    const btnRow=this._el("div",{display:"flex",justifyContent:"flex-end",gap:"8px"});
    const cancel=this._btn(this._t("cancel")); cancel.onclick=close;
    const save=this._btn(this._t("btn_add_plain"),"green");
    btnRow.appendChild(cancel); btnRow.appendChild(save);
    bodyM.appendChild(btnRow);

    box.appendChild(bodyM); ov.appendChild(box); document.body.appendChild(ov);
    ov.addEventListener("click",(e)=>{ if(e.target===ov) close(); });
    if(notFound) setTimeout(()=>nameInp.focus(),50);

    save.onclick=async()=>{
      const name=nameInp.value.trim();
      if(!name){ alert(this._t("ask_name")); nameInp.focus(); return; }
      let qty=parseInt(qtyInp.value,10); if(isNaN(qty)||qty<1) qty=1;
      const expiry=expInp.value||null;
      const location=locSel.value||"";
      save.disabled=true; save.textContent="...";
      try{
        for(let i=0;i<qty;i++){ await this._hass.callService("smart_home_pantry","add_product",{barcode:barcode,name:name,expiry_date:expiry,location:location}); }
        this._rememberLocation(location);
        this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this._t("added_n",{n:qty})+" \u00d7 "+name},bubbles:true,composed:true}));
        close();
      }catch(err){ console.error(err); alert(this._t("err_add")); save.disabled=false; save.textContent=this._t("btn_add_plain"); }
    };
  }

  _openManualModal(){
    const ov=this._overlay();
    const box=this._modalBox("440px");
    const close=()=>ov.remove();
    box.appendChild(this._modalHeader(this._t("modal_manual"), close));
    const bodyM=this._el("div",{padding:"16px"});

    bodyM.appendChild(this._label(this._t("lbl_name")));
    const nameInp=this._input({type:"text",value:"",placeholder:this._t("name_placeholder"),width:"100%",marginBottom:"14px"});
    bodyM.appendChild(nameInp);

    bodyM.appendChild(this._label(this._t("lbl_quantity")));
    const qtyRow=this._el("div",{display:"flex",alignItems:"center",gap:"8px",marginBottom:"14px"});
    const minus=this._smallBtn("\u2212"), plus=this._smallBtn("+");
    const qtyInp=this._input({type:"number",min:1,value:1,textAlign:"center",width:"70px"});
    minus.onclick=()=>qtyInp.value=Math.max(1,(parseInt(qtyInp.value,10)||1)-1);
    plus.onclick=()=>qtyInp.value=Math.max(1,(parseInt(qtyInp.value,10)||1)+1);
    qtyRow.appendChild(minus); qtyRow.appendChild(qtyInp); qtyRow.appendChild(plus);
    bodyM.appendChild(qtyRow);

    bodyM.appendChild(this._label(this._t("lbl_expiry")));
    const expRow=this._el("div",{display:"flex",alignItems:"center",gap:"8px",marginBottom:"14px"});
    const expInp=this._input({type:"date",flex:"1"});
    const noDate=this._el("button",{height:"36px",padding:"0 10px",borderRadius:"6px",border:"1px solid #ccc",background:"#e9e9e9",color:"#1c1c1c",cursor:"pointer"},{text:this._t("none_f"),on:{click:()=>expInp.value=""}});
    expRow.appendChild(expInp); expRow.appendChild(noDate);
    bodyM.appendChild(expRow);

    bodyM.appendChild(this._label(this._t("lbl_location")));
    const locSel=this._locationSelect(this._lastLocation());
    this._s(locSel,{marginBottom:"20px"});
    bodyM.appendChild(locSel);

    const btnRow=this._el("div",{display:"flex",justifyContent:"flex-end",gap:"8px"});
    const cancel=this._btn(this._t("cancel")); cancel.onclick=close;
    const save=this._btn(this._t("btn_add_plain"),"green");
    btnRow.appendChild(cancel); btnRow.appendChild(save);
    bodyM.appendChild(btnRow);

    box.appendChild(bodyM); ov.appendChild(box); document.body.appendChild(ov);
    ov.addEventListener("click",(e)=>{ if(e.target===ov) close(); });
    setTimeout(()=>nameInp.focus(),50);

    save.onclick=async()=>{
      const name=nameInp.value.trim();
      if(!name){ alert(this._t("ask_name")); nameInp.focus(); return; }
      let qty=parseInt(qtyInp.value,10); if(isNaN(qty)||qty<1) qty=1;
      const expiry=expInp.value||null;
      const location=locSel.value||"";
      const barcode="manual_"+Date.now()+"_"+Math.random().toString(36).slice(2,8);
      save.disabled=true; save.textContent="...";
      try{
        for(let i=0;i<qty;i++){ await this._hass.callService("smart_home_pantry","add_product",{barcode:barcode,name:name,expiry_date:expiry,location:location}); }
        this._rememberLocation(location);
        this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this._t("added_n",{n:qty})+" \u00d7 "+name},bubbles:true,composed:true}));
        close();
      }catch(err){ console.error(err); alert(this._t("err_add")); save.disabled=false; save.textContent=this._t("btn_add_plain"); }
    };
  }

  _openEditLotModal(lot){
    const ov=this._overlay();
    const box=this._modalBox("420px");
    const close=()=>ov.remove();
    box.appendChild(this._modalHeader(this._t("modal_edit"), close));
    const bodyM=this._el("div",{padding:"16px"});
    bodyM.appendChild(this._label(this._t("lbl_name")));
    const nameInp=this._input({type:"text",value:lot.name||"",placeholder:this._t("name_placeholder"),width:"100%",marginBottom:"14px"});
    bodyM.appendChild(nameInp);

    bodyM.appendChild(this._label(this._t("lbl_quantity")));
    const qtyRow=this._el("div",{display:"flex",alignItems:"center",gap:"8px",marginBottom:"16px"});
    const minus=this._smallBtn("\u2212"), plus=this._smallBtn("+");
    const qtyInp=this._input({type:"number",min:0,value:lot.quantity,textAlign:"center",width:"70px"});
    minus.onclick=()=>qtyInp.value=Math.max(0,(parseInt(qtyInp.value,10)||0)-1);
    plus.onclick=()=>qtyInp.value=Math.max(0,(parseInt(qtyInp.value,10)||0)+1);
    qtyRow.appendChild(minus); qtyRow.appendChild(qtyInp); qtyRow.appendChild(plus);
    qtyRow.appendChild(this._el("span",{fontSize:"12px",color:"#777"},{text:this._t("remove_lot_hint")}));
    bodyM.appendChild(qtyRow);

    bodyM.appendChild(this._label(this._t("lbl_expiry")));
    const expRow=this._el("div",{display:"flex",alignItems:"center",gap:"8px",marginBottom:"14px"});
    const expInp=this._input({type:"date",value:lot.expiry||"",flex:"1"});
    const noDate=this._el("button",{height:"36px",padding:"0 10px",borderRadius:"6px",border:"1px solid #ccc",background:"#e9e9e9",color:"#1c1c1c",cursor:"pointer"},{text:this._t("none_f"),on:{click:()=>expInp.value=""}});
    expRow.appendChild(expInp); expRow.appendChild(noDate);
    bodyM.appendChild(expRow);

    bodyM.appendChild(this._label(this._t("lbl_location")));
    const locSel=this._locationSelect(lot.location||"");
    this._s(locSel,{marginBottom:"20px"});
    bodyM.appendChild(locSel);

    const btnRow=this._el("div",{display:"flex",justifyContent:"flex-end",gap:"8px"});
    const cancel=this._btn(this._t("cancel")); cancel.onclick=close;
    const save=this._btn(this._t("save"),"blue");
    btnRow.appendChild(cancel); btnRow.appendChild(save);
    bodyM.appendChild(btnRow);

    box.appendChild(bodyM); ov.appendChild(box); document.body.appendChild(ov);
    ov.addEventListener("click",(e)=>{ if(e.target===ov) close(); });

    save.onclick=async()=>{
      const newName=nameInp.value.trim();
      if(!newName){ alert(this._t("ask_name")); nameInp.focus(); return; }
      let newQty=parseInt(qtyInp.value,10); if(isNaN(newQty)||newQty<0) newQty=lot.quantity;
      const newExpiry=expInp.value||null;
      const newLocation=locSel.value||"";
      const oldLocation=this._locationLabel(lot.location||"");
      const nameChanged=newName!==lot.name;
      const qtyChanged=newQty!==lot.quantity;
      const expiryChanged=newExpiry!==(lot.expiry||null);
      const locationChanged=newLocation!==oldLocation;
      if(!nameChanged&&!qtyChanged&&!expiryChanged&&!locationChanged){ close(); return; }
      if(newQty===0&&!confirm(this._t("confirm_remove_lot")+(lot.name||lot.barcode)+"?")) return;
      const payload={barcode:lot.barcode,old_expiry_date:lot.expiry||"",old_location:lot.location||""};
      if(nameChanged) payload.new_name=newName;
      if(qtyChanged) payload.quantity=newQty;
      if(expiryChanged) payload.new_expiry_date=newExpiry||"";
      if(locationChanged) payload.new_location=newLocation;
      save.disabled=true; save.textContent="...";
      try{
        await this._hass.callService("smart_home_pantry","update_lot",payload);
        this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this._t("lot_updated")},bubbles:true,composed:true}));
        close();
      }catch(err){ console.error(err); alert(this._t("err_edit")); save.disabled=false; save.textContent=this._t("save"); }
    };
  }

  _openManualRemove(stateObj){
    const groups={};
    (stateObj.attributes&&stateObj.attributes.products||[]).forEach(p=>{
      const key=p.barcode||p.name;
      if(!groups[key]) groups[key]={key,barcode:p.barcode,name:p.name,total:0,next:null};
      groups[key].total+=Number(p.quantity||0);
      const e=p.expiry_date;
      if(e&&(groups[key].next===null||e<groups[key].next)) groups[key].next=e;
    });
    const list=Object.values(groups).filter(g=>g.total>0);
    if(list.length===0){ alert(this._t("empty_short")); return; }
    list.sort((a,b)=>(a.next||"9999-12-31").localeCompare(b.next||"9999-12-31")||(a.name||"").localeCompare(b.name||""));

    const ov=this._overlay();
    const box=this._modalBox("520px");
    this._s(box,{maxHeight:"80vh",display:"flex",flexDirection:"column"});
    const close=()=>ov.remove();
    box.appendChild(this._modalHeader(this._t("modal_remove"), close));
    box.appendChild(this._el("div",{fontSize:"12px",color:"#777",padding:"8px 16px 0"},{text:this._t("fefo_note")}));
    const listWrap=this._el("div",{overflowY:"auto",padding:"8px 16px 16px"});

    list.forEach(g=>{
      const row=this._el("div",{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"8px",padding:"10px",borderBottom:"1px solid #eee"});
      const info=this._el("div",{});
      info.appendChild(this._el("div",{fontWeight:"bold",color:"#1c1c1c"},{text:g.name||g.barcode}));
      info.appendChild(this._el("div",{fontSize:"12px",color:"#777"},{text:this._t("available")+g.total+(g.next?this._t("first_expiry")+g.next:"")}));
      row.appendChild(info);
      const ctrl=this._el("div",{display:"flex",alignItems:"center",gap:"6px"});
      const minus=this._el("button",{width:"32px",height:"32px",fontSize:"18px",borderRadius:"6px",border:"1px solid #ccc",background:"#e9e9e9",color:"#1c1c1c",cursor:"pointer"},{text:"\u2212"});
      const qtyInp=this._input({type:"number",min:1,max:g.total,value:1,textAlign:"center",width:"52px"});
      const plus=this._el("button",{width:"32px",height:"32px",fontSize:"18px",borderRadius:"6px",border:"1px solid #ccc",background:"#e9e9e9",color:"#1c1c1c",cursor:"pointer"},{text:"+"});
      const remBtn=this._el("button",{height:"34px",padding:"0 10px",borderRadius:"6px",border:"none",background:"#d32f2f",color:"#fff",fontWeight:"bold",cursor:"pointer"},{text:this._t("remove")});
      const clamp=()=>{ let v=parseInt(qtyInp.value,10); if(isNaN(v)||v<1)v=1; if(v>g.total)v=g.total; qtyInp.value=v; return v; };
      minus.onclick=()=>qtyInp.value=Math.max(1,(parseInt(qtyInp.value,10)||1)-1);
      plus.onclick=()=>qtyInp.value=Math.min(g.total,(parseInt(qtyInp.value,10)||1)+1);
      qtyInp.onchange=clamp;
      remBtn.onclick=async()=>{
        const qty=clamp();
        if(!g.barcode){ alert(this._t("no_barcode_item")); return; }
        if(!confirm(this._t("confirm_remove_item",{n:qty,name:(g.name||g.barcode)}))) return;
        remBtn.disabled=true; remBtn.textContent="...";
        try{
          await this._hass.callService("smart_home_pantry","remove_quantity",{barcode:g.barcode,quantity:qty});
          this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this._t("removed_n",{n:qty})+" \u00d7 "+(g.name||g.barcode)},bubbles:true,composed:true}));
          close();
        }catch(err){ console.error(err); alert(this._t("err_remove")); remBtn.disabled=false; remBtn.textContent=this._t("remove"); }
      };
      ctrl.appendChild(minus); ctrl.appendChild(qtyInp); ctrl.appendChild(plus); ctrl.appendChild(remBtn);
      row.appendChild(ctrl);
      listWrap.appendChild(row);
    });

    box.appendChild(listWrap); ov.appendChild(box); document.body.appendChild(ov);
    ov.addEventListener("click",(e)=>{ if(e.target===ov) close(); });
  }

  async _downloadExpired(btn){
    const originale = btn ? btn.textContent : null;
    if(btn){ btn.disabled = true; btn.textContent = "..."; }
    try{
      const signed = await this._hass.callWS({
        type: "auth/sign_path",
        path: "/smart_home_pantry/export_expired.xlsx?lang=" + this._lang(),
        expires: 60
      });
      const a = document.createElement("a");
      a.href = signed.path;
      a.download = this._t("export_filename");
      document.body.appendChild(a);
      a.click();
      a.remove();
    }catch(err){
      console.error("Download export fallito", err);
      alert(this._t("err_download"));
    }finally{
      if(btn){ btn.disabled = false; btn.textContent = originale; }
    }
  }

  async _clearExpired(count, btn){
    const quanti = count === 1 ? this._t("expired_one") : this._t("expired_many",{n:count});
    if(!confirm(this._t("confirm_remove_expired",{items:quanti}))) return;
    const originale = btn ? btn.textContent : null;
    if(btn){ btn.disabled = true; btn.textContent = "..."; }
    try{
      await this._hass.callService("smart_home_pantry", "clear_expired", {});
      this.dispatchEvent(new CustomEvent("hass-notification",{
        detail:{message:this._t("expired_cleared")},
        bubbles:true, composed:true
      }));
      this._render(true);
    }catch(err){
      console.error("clear_expired fallito", err);
      alert(this._t("err_remove_expired"));
      if(btn){ btn.disabled = false; btn.textContent = originale; }
    }
  }

  getCardSize(){ return 4; }
}

if(!customElements.get("smart-home-pantry-card")){
  customElements.define("smart-home-pantry-card", SmartHomePantryCard);
}
