// Familieboom - focusweergave
// Toont één persoon in het midden met ouders erboven, partners ernaast en kinderen eronder.
// Gegevens komen uit js/familie-data.js (window.FAMILIE).
(function () {
    "use strict";

    var STAMVADER = 1001;
    var TAKKEN = [
        { id: 1001, label: "Felix Jena", kleur: "#2f7d32" },
        { id: 1011, label: "Peeters", kleur: "#b5543a" },
        { id: 1012, label: "Michiels", kleur: "#2f6f9f" },
        { id: 1013, label: "Renders", kleur: "#8a5fb0" },
        { id: 1014, label: "De Mulder", kleur: "#c08a1e" },
        { id: 1015, label: "Jena", kleur: "#1f8a83" }
    ];

    // ---------- gegevens indexeren ----------
    var byId = new Map();
    var kinderenVan = new Map();   // id -> [kind]
    var partnersVan = new Map();   // id -> [partner]

    function push(map, key, val) {
        if (!map.has(key)) map.set(key, []);
        map.get(key).push(val);
    }

    window.FAMILIE.forEach(function (p) { byId.set(p.id, p); });
    window.FAMILIE.forEach(function (p) {
        if (p.partnerVan != null) {
            push(partnersVan, p.partnerVan, p);
            push(partnersVan, p.id, byId.get(p.partnerVan));
        }
        (p.ouders || []).forEach(function (o) { push(kinderenVan, o, p); });
    });

    // Wie hoort bij de stamboom: Felix, zijn nakomelingen en hun partners.
    // Alle anderen (bv. de ouders van een aangetrouwde) zijn familie van een aangetrouwde.
    var inStamboom = new Set();
    (function () {
        var stack = [STAMVADER];
        while (stack.length) {
            var id = stack.pop();
            if (inStamboom.has(id)) continue;
            inStamboom.add(id);
            (kinderenVan.get(id) || []).forEach(function (k) { stack.push(k.id); });
        }
        Array.from(inStamboom).forEach(function (id) {
            (partnersVan.get(id) || []).forEach(function (pt) { if (pt) inStamboom.add(pt.id); });
        });
    })();
    function isAndereFamilie(p) { return !inStamboom.has(p.id); }
    // Voor iemand buiten de stamboom: het dichtste familielid in de stamboom (via kinderen en partners)
    function stamlid(p) {
        var gezien = new Set([p.id]), rij = [p];
        while (rij.length) {
            var x = rij.shift();
            if (inStamboom.has(x.id)) return x;
            kinderen(x).concat(partners(x)).forEach(function (y) {
                if (y && !gezien.has(y.id)) { gezien.add(y.id); rij.push(y); }
            });
        }
        return byId.get(STAMVADER);
    }

    function isPartner(p) { return p.partnerVan != null; }
    function volledigeNaam(p) { return (p.voornaam + " " + p.naam).trim(); }
    function jaar(d) { var m = d && d.match(/(\d{4})$/); return m ? m[1] : ""; }
    function levensjaren(p) {
        var g = jaar(p.geboren), o = jaar(p.overleden);
        if (g && o) return g + " – " + o;
        if (g) return "° " + g;
        if (o) return "† " + o;
        return "";
    }
    function ouders(p) {
        return (p.ouders || []).map(function (id) { return byId.get(id); }).filter(Boolean);
    }
    function kinderen(p) {
        var lijst = (kinderenVan.get(p.id) || []).slice();
        lijst.sort(function (a, b) { return (jaar(a.geboren) || "9999").localeCompare(jaar(b.geboren) || "9999"); });
        return lijst;
    }
    function partners(p) { return partnersVan.get(p.id) || []; }

    // Stamlijnouder: de eerste ouder; voor een partner: de echtgeno(o)t(e)
    function stamOuder(p) {
        if (isPartner(p)) return byId.get(p.partnerVan);
        return p.ouders ? byId.get(p.ouders[0]) : null;
    }
    function voorouders(p) {
        var lijn = [], cur = p, guard = 0;
        while (cur && guard++ < 50) { lijn.unshift(cur); cur = stamOuder(cur); }
        return lijn;
    }
    function tak(p) {
        if (isAndereFamilie(p)) return tak(stamlid(p));
        var lijn = voorouders(p);
        var gevonden = TAKKEN[0];
        lijn.forEach(function (x) {
            TAKKEN.forEach(function (t) { if (t.id === x.id) gevonden = t; });
        });
        return gevonden;
    }
    function generatie(p) {
        var lijn = voorouders(p).filter(function (x) { return !isPartner(x); });
        return lijn.length;
    }
    function aantalNakomelingen(p) {
        var gezien = new Set(), stack = kinderen(p).slice();
        while (stack.length) {
            var k = stack.pop();
            if (gezien.has(k.id)) continue;
            gezien.add(k.id);
            stack.push.apply(stack, kinderen(k));
        }
        return gezien.size;
    }
    function broersZussen(p) {
        if (isPartner(p) || !p.ouders) return [];
        return kinderen(byId.get(p.ouders[0]) || {}).filter(function (k) { return k.id !== p.id; });
    }

    // Kinderen groeperen per andere ouder
    function gezinnen(p) {
        var ps = partners(p);
        var groepen = new Map();
        ps.forEach(function (pt) { groepen.set(pt.id, { partner: pt, kinderen: [] }); });
        var onbekend = { partner: null, kinderen: [] };
        kinderen(p).forEach(function (k) {
            var ander = (k.ouders || []).filter(function (o) { return o !== p.id; })[0];
            if (ander != null && groepen.has(ander)) groepen.get(ander).kinderen.push(k);
            else if (ander == null && ps.length === 1) groepen.get(ps[0].id).kinderen.push(k);
            else onbekend.kinderen.push(k);
        });
        var res = Array.from(groepen.values());
        if (onbekend.kinderen.length) res.push(onbekend);
        return res;
    }

    // ---------- DOM helpers ----------
    function el(tag, cls, text) {
        var e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text != null) e.textContent = text;
        return e;
    }

    function kaart(p, variant) {
        var b = el("button", "fb-card" + (variant ? " fb-card--" + variant : ""));
        b.type = "button";
        if (isPartner(p) || isAndereFamilie(p)) b.classList.add("fb-card--aangetrouwd");
        b.style.setProperty("--tak", tak(p).kleur);
        b.appendChild(el("span", "fb-card__voornaam", p.voornaam));
        b.appendChild(el("span", "fb-card__naam", p.naam));
        var jr = levensjaren(p);
        if (jr) b.appendChild(el("span", "fb-card__jaren", jr));
        var n = kinderen(p).length;
        if (n && variant !== "focus") b.appendChild(el("span", "fb-card__badge", n + (n === 1 ? " kind" : " kinderen")));
        var bloed = felixBloed.has(p.id);
        if (bloed) {
            b.classList.add("fb-card--bloed");
            var druppel = svg("svg", { class: "fb-card__bloed", viewBox: "-1 -1 12 13", "aria-hidden": "true" });
            druppel.appendChild(svg("path", { d: DRUPPEL }));
            druppel.appendChild(svg("title", null, "Bloedverwant van Felix Jena"));
            b.appendChild(druppel);
        }
        b.setAttribute("aria-label", volledigeNaam(p) + (jr ? ", " + jr : "") + (bloed ? ", bloedverwant van Felix Jena" : ""));
        if (variant !== "focus") b.addEventListener("click", function () { ga(p.id); });
        return b;
    }

    // ---------- weergave ----------
    var huidig = null;
    var $ = function (id) { return document.getElementById(id); };

    function render(id) {
        var p = byId.get(id) || byId.get(STAMVADER);
        huidig = p;
        document.title = volledigeNaam(p) + " · Familieboom · In het spoor van Jena";

        // takknoppen
        var actieveTak = tak(p).id;
        Array.prototype.forEach.call(document.querySelectorAll(".fb-tak"), function (btn) {
            btn.setAttribute("aria-pressed", String(Number(btn.dataset.id) === actieveTak));
        });

        // kruimelpad
        var bc = $("fb-kruimel");
        bc.innerHTML = "";
        voorouders(p).forEach(function (x, i, arr) {
            if (i) bc.appendChild(el("span", "fb-kruimel__sep", "›"));
            if (i === arr.length - 1) {
                bc.appendChild(el("span", "fb-kruimel__huidig", x.voornaam));
            } else {
                var a = el("button", "fb-kruimel__link", x.voornaam + (x.id === STAMVADER ? " " + x.naam : ""));
                a.type = "button";
                a.title = volledigeNaam(x);
                a.addEventListener("click", function () { ga(x.id); });
                bc.appendChild(a);
            }
        });
        bc.scrollLeft = bc.scrollWidth;

        // ouders
        var rijOuders = $("fb-ouders");
        rijOuders.innerHTML = "";
        var os = ouders(p);
        $("fb-sectie-ouders").hidden = !os.length;
        os.forEach(function (o) { rijOuders.appendChild(kaart(o)); });

        // focus + partners
        var rijFocus = $("fb-focus");
        rijFocus.innerHTML = "";
        rijFocus.appendChild(kaart(p, "focus"));
        partners(p).forEach(function (pt) {
            rijFocus.appendChild(el("span", "fb-huwelijk", "⚭"));
            rijFocus.appendChild(kaart(pt, "partner"));
        });

        // kinderen per gezin
        var kids = $("fb-kinderen");
        kids.innerHTML = "";
        var gs = gezinnen(p).filter(function (g) { return g.kinderen.length; });
        $("fb-sectie-kinderen").hidden = !gs.length;
        gs.forEach(function (g) {
            var groep = el("div", "fb-gezin");
            var titel = g.partner ? "met " + volledigeNaam(g.partner) : (partners(p).length ? "andere ouder onbekend" : "");
            if (gs.length > 1 || titel) groep.appendChild(el("p", "fb-gezin__titel", titel + " · " + g.kinderen.length));
            var rij = el("div", "fb-rij");
            g.kinderen.forEach(function (k) { rij.appendChild(kaart(k)); });
            groep.appendChild(rij);
            kids.appendChild(groep);
        });

        renderDetail(p);

        var stage = $("fb-stage");
        stage.classList.remove("fb-anim");
        void stage.offsetWidth;
        stage.classList.add("fb-anim");
    }

    function rij(dl, label, waarde) {
        if (!waarde) return;
        dl.appendChild(el("dt", null, label));
        var dd = el("dd");
        if (typeof waarde === "string") dd.textContent = waarde; else dd.appendChild(waarde);
        dl.appendChild(dd);
    }

    function lijstVan(personen) {
        if (!personen.length) return null;
        var ul = el("ul", "fb-chips");
        personen.forEach(function (x) {
            var li = el("li");
            var b = el("button", "fb-chip", x.voornaam + (x.naam !== huidig.naam ? " " + x.naam : ""));
            b.type = "button";
            b.addEventListener("click", function () { ga(x.id); });
            li.appendChild(b);
            ul.appendChild(li);
        });
        return ul;
    }

    function renderDetail(p) {
        var d = $("fb-detail");
        d.innerHTML = "";
        var t = tak(p);
        var label = el("p", "fb-detail__tak",
            isAndereFamilie(p) ? "Familie van " + volledigeNaam(stamlid(p)) + " · tak " + t.label
            : isPartner(p) ? "Aangetrouwd · tak " + t.label : "Tak " + t.label);
        label.style.setProperty("--tak", t.kleur);
        d.appendChild(label);
        d.appendChild(el("h2", "fb-detail__naam", volledigeNaam(p)));
        if (p.beschrijving) d.appendChild(el("p", "fb-detail__besch", p.beschrijving));

        var dl = el("dl", "fb-feiten");
        rij(dl, "Geboren", p.geboren);
        rij(dl, "Overleden", p.overleden);
        if (!isPartner(p) && !isAndereFamilie(p)) rij(dl, "Generatie", generatie(p) + (generatie(p) === 1 ? " (stamvader)" : " vanaf Felix"));
        rij(dl, "Bloed van Felix", felixBloed.has(p.id) ? (p.id === STAMVADER ? "ja (Felix zelf)" : "ja, nakomeling van Felix Jena") : "nee");
        var nak = aantalNakomelingen(p);
        if (nak) rij(dl, "Nakomelingen", String(nak));
        rij(dl, "Partner", lijstVan(partners(p)));
        rij(dl, "Broers en zussen", lijstVan(broersZussen(p)));
        d.appendChild(dl);

        if (p.bronnen && p.bronnen.length) {
            d.appendChild(el("p", "fb-detail__kop", "Bronnen"));
            var bl = el("ul", "fb-detail__bronnen");
            p.bronnen.forEach(function (b) {
                var li = el("li");
                if (b.url) {
                    var a2 = el("a", null, b.tekst);
                    a2.href = b.url; a2.target = "_blank"; a2.rel = "noopener";
                    li.appendChild(a2);
                    // Kopie in het Internet Archive, voor als de link ooit verdwijnt (niet voor FamilySearch, Open Archieven en Geneanet: die laten geen kopie toe)
                    if (/^https?:/.test(b.url) && !/familysearch\.org|openarchieven\.nl|geneanet\.org/.test(b.url)) {
                        li.appendChild(document.createTextNode(" · "));
                        var k2 = el("a", "archiefkopie", "archiefkopie");
                        k2.href = "https://web.archive.org/web/" + b.url; k2.target = "_blank"; k2.rel = "noopener";
                        li.appendChild(k2);
                    }
                } else li.textContent = b.tekst;
                bl.appendChild(li);
            });
            d.appendChild(bl);
        }

        var acties = el("div", "fb-detail__acties");
        if ((p.bronnen && p.bronnen.length) || (p.scans && p.scans.length)) {
            var ar = el("a", "fb-bron fb-bron--licht", "Akten in het archief");
            ar.href = "archief.html#p" + p.id;
            acties.appendChild(ar);
        }
        if (p.bron) {
            var a = el("a", "fb-bron", "Documenten bekijken →");
            a.href = p.bron;
            acties.appendChild(a);
        }
        var vb = el("button", "fb-bron fb-bron--licht", "Verwantschap zoeken");
        vb.type = "button";
        vb.addEventListener("click", function () {
            toonModus("verwant");
            zetVerwant(p.id, verwantB && verwantB !== p.id ? verwantB : null);
            $("fb-verwant-b").focus();
        });
        acties.appendChild(vb);
        var ob = el("a", "fb-bron fb-bron--licht", "Toon in overzicht");
        ob.href = "#oa" + p.id;
        acties.appendChild(ob);
        d.appendChild(acties);
    }

    // ---------- navigatie ----------
    function ga(id) {
        if (String(id) === location.hash.slice(1)) return render(id);
        location.hash = id;
    }
    function vanHash() {
        var h = location.hash.slice(1);
        var v = h.match(/^v(\d+)-(\d+)$/);
        if (v && byId.has(Number(v[1])) && byId.has(Number(v[2]))) {
            if (!huidig) render(Number(v[1]));
            toonModus("verwant");
            zetVerwant(Number(v[1]), Number(v[2]));
            return;
        }
        var o = h.match(/^o(a?)(\d+)$/);
        if (o) {
            var oid = byId.has(Number(o[2])) ? Number(o[2]) : STAMVADER;
            if (!huidig) render(oid);
            toonModus("overzicht");
            toonOverzicht(oid, o[1] === "a");
            return;
        }
        toonModus("focus");
        var id = Number(h);
        render(byId.has(id) ? id : STAMVADER);
        if (document.activeElement && document.activeElement.closest && document.activeElement.closest("#fb-stage")) {
            $("fb-focus").firstChild.focus({ preventScroll: true });
        }
    }

    // ---------- zoeken ----------
    function normaliseer(s) {
        return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    }
    var zoekIndex = window.FAMILIE.map(function (p) {
        return { p: p, key: normaliseer(volledigeNaam(p) + " " + p.naam + " " + (p.geboren || "")) };
    });

    function initZoeken() {
        var input = $("fb-zoek");
        koppelZoekveld(input, $("fb-zoek-resultaten"), function (p) {
            input.value = "";
            var modus = huidigeModus();
            if (modus === "lijst") toonInLijst(p.id);
            else if (modus === "verwant") vulVerwant(p);
            else ga(p.id);
        });
        document.addEventListener("keydown", function (e) {
            var t = document.activeElement;
            if (e.key === "/" && !(t && /^(INPUT|TEXTAREA)$/.test(t.tagName))) { e.preventDefault(); input.focus(); }
        });
    }

    // Zoekveld met suggesties; onKies(persoon) wordt aangeroepen bij een keuze
    function koppelZoekveld(input, lijst, onKies) {
        var actief = -1, resultaten = [];

        function sluit() { lijst.hidden = true; input.setAttribute("aria-expanded", "false"); actief = -1; }
        function markeer() {
            Array.prototype.forEach.call(lijst.children, function (li, i) {
                li.setAttribute("aria-selected", String(i === actief));
                if (i === actief) li.scrollIntoView({ block: "nearest" });
            });
        }
        function kies(p) { sluit(); onKies(p); }

        input.addEventListener("input", function () {
            var woorden = normaliseer(input.value).split(/\s+/).filter(Boolean);
            lijst.innerHTML = "";
            if (!woorden.length) return sluit();
            resultaten = zoekIndex.filter(function (z) {
                return woorden.every(function (w) { return z.key.indexOf(w) !== -1; });
            }).slice(0, 12).map(function (z) { return z.p; });
            resultaten.forEach(function (p, i) {
                var li = el("li", "fb-zoek__item");
                li.setAttribute("role", "option");
                li.appendChild(el("span", "fb-zoek__naam", volledigeNaam(p)));
                li.appendChild(el("span", "fb-zoek__meta", [levensjaren(p), isAndereFamilie(p) ? "familie van " + volledigeNaam(stamlid(p)) : isPartner(p) ? "aangetrouwd" : "tak " + tak(p).label].filter(Boolean).join(" · ")));
                li.addEventListener("mousedown", function (e) { e.preventDefault(); kies(p); });
                lijst.appendChild(li);
            });
            if (!resultaten.length) lijst.appendChild(el("li", "fb-zoek__leeg", "Niemand gevonden"));
            actief = resultaten.length ? 0 : -1;
            markeer();
            lijst.hidden = false;
            input.setAttribute("aria-expanded", "true");
        });
        input.addEventListener("keydown", function (e) {
            if (lijst.hidden) return;
            if (e.key === "ArrowDown") { actief = Math.min(actief + 1, resultaten.length - 1); markeer(); e.preventDefault(); }
            else if (e.key === "ArrowUp") { actief = Math.max(actief - 1, 0); markeer(); e.preventDefault(); }
            else if (e.key === "Enter" && resultaten[actief]) { kies(resultaten[actief]); e.preventDefault(); }
            else if (e.key === "Escape") { sluit(); }
        });
        input.addEventListener("blur", sluit);
    }

    // ---------- lijstweergave (volledige boom als uitklapbare lijst) ----------
    function bouwLijst(p, diepte) {
        var kids = kinderen(p);
        var regel = el("span", "fb-lijst__regel");
        var naam = el("button", "fb-lijst__naam", volledigeNaam(p));
        naam.type = "button";
        naam.style.setProperty("--tak", tak(p).kleur);
        naam.addEventListener("click", function (e) { e.preventDefault(); toonModus("focus"); ga(p.id); });
        regel.appendChild(naam);
        var jr = levensjaren(p);
        if (jr) regel.appendChild(el("span", "fb-lijst__jaren", jr));
        partners(p).forEach(function (pt) { regel.appendChild(el("span", "fb-lijst__partner", "⚭ " + volledigeNaam(pt))); });

        if (!kids.length) {
            var li = el("li", "fb-lijst__blad");
            li.dataset.id = p.id;
            li.appendChild(regel);
            return li;
        }
        var item = el("li");
        item.dataset.id = p.id;
        var det = el("details");
        if (diepte < 2) det.open = true;
        var sum = el("summary");
        sum.appendChild(regel);
        sum.appendChild(el("span", "fb-lijst__aantal", String(kids.length)));
        det.appendChild(sum);
        var ul = el("ul");
        kids.forEach(function (k) { ul.appendChild(bouwLijst(k, diepte + 1)); });
        det.appendChild(ul);
        item.appendChild(det);
        return item;
    }

    // ---------- overzicht: de stamboom als één netwerk, versleepbaar en zoombaar ----------
    // Iedereen staat er één keer in. Man en vrouw staan naast elkaar; hun kinderen hangen onder het paar.
    // Wie via een huwelijk binnenkomt, brengt zijn of haar voorouders mee: zo komen families samen.
    // Bewezen ouder-kindlijnen zijn doorlopend; onzekere (oudersOnzeker, onzekereVoorouder) gestreept.
    var SVGNS = "http://www.w3.org/2000/svg";
    var DRUPPEL = "M5 0C5 0 0 6.5 0 9.5A5 5 0 0 0 10 9.5C10 6.5 5 0 5 0Z";   // bloed van Felix
    var OV = { w: 184, h: 52, gp: 18, gx: 28, gy: 76, label: 110 };
    var ov = { doel: null, k: 1, x: 0, y: 0, breedte: 0, hoogte: 0, svg: null, g: null };
    var onzekerVan = new Map();   // voorouder-id -> [persoon met onzekereVoorouder]
    window.FAMILIE.forEach(function (p) { if (p.onzekereVoorouder != null) push(onzekerVan, p.onzekereVoorouder, p); });

    function svg(tag, attrs, text) {
        var e = document.createElementNS(SVGNS, tag);
        Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
        if (text != null) e.textContent = text;
        return e;
    }
    function kort(s, n) { return s.length > n ? s.slice(0, n - 1) + "…" : s; }

    // Ouder in de afstammingsboom (eerste ouder, anders de onzekere voorouder)
    function ovOuder(p) {
        if (p.ouders && p.ouders.length) return byId.get(p.ouders[0]);
        if (p.onzekereVoorouder != null) return byId.get(p.onzekereVoorouder);
        return null;
    }
    function ovWortel(p) {
        var cur = p, guard = 0;
        if (isPartner(cur) && !cur.ouders && cur.onzekereVoorouder == null) cur = byId.get(cur.partnerVan);
        while (cur && guard++ < 60) {
            var o = ovOuder(cur);
            if (!o) return cur;
            cur = o;
        }
        return cur;
    }
    // p zelf en al zijn of haar nakomelingen (ook via een onzekere voorouder)
    function nakomelingenVan(id) {
        var s = new Set(), stack = [id];
        while (stack.length) {
            var x = stack.pop();
            if (s.has(x)) continue;
            s.add(x);
            (kinderenVan.get(x) || []).forEach(function (k) { stack.push(k.id); });
            (onzekerVan.get(x) || []).forEach(function (k) { stack.push(k.id); });
        }
        return s;
    }
    // het bloed van Felix: hijzelf en al zijn nakomelingen
    var felixBloed = nakomelingenVan(STAMVADER);

    // p en al zijn of haar voorouders
    function voorouderSet(p) {
        var s = new Set(), stack = [p];
        while (stack.length) {
            var x = stack.pop();
            if (!x || s.has(x.id)) continue;
            s.add(x.id);
            ouders(x).forEach(function (o) { stack.push(o); });
            if (x.onzekereVoorouder != null) stack.push(byId.get(x.onzekereVoorouder));
        }
        return s;
    }

    // Families voor de keuzelijst. Stamvaders (personen zonder ouders) die buiten het bloed van Felix
    // gemeenschappelijke nakomelingen hebben, horen bij dezelfde familie (bv. Putseys en Verstappen).
    // Families die ook samen horen hoewel ze pas in het bloed van Felix samenkomen. Per groep enkele
    // personen (ids): elke familie waarin die personen voorkomen wordt samengevoegd, zodat het blijft
    // werken als er later voorouders bijkomen. Putseys (en Verstappen) en Vonckx (en Delvoie,
    // Vanderveeren) komen samen bij Karine Verstappen. Hun namen komen in deze volgorde in de keuzelijst.
    var FAMILIES_SAMEN = [[7300, 7159, 7203, 7144]];
    var ovFamilies = null;
    function ovFamilieLijst() {
        if (ovFamilies) return ovFamilies;
        var wortels = [];
        window.FAMILIE.forEach(function (p) {
            if ((p.ouders && p.ouders.length) || p.onzekereVoorouder != null) return;
            if (isPartner(p)) return;   // partner zonder eigen ouders: staat naast de echtgeno(o)t(e)
            wortels.push({ p: p, nak: nakomelingenVan(p.id) });
        });
        var baas = wortels.map(function (w, i) { return i; });
        function vind(i) { while (baas[i] !== i) i = baas[i] = baas[baas[i]]; return i; }
        function overlapt(a, b) {
            var klein = a.size < b.size ? a : b, groot = klein === a ? b : a, ja = false;
            klein.forEach(function (x) { if (!ja && !felixBloed.has(x) && groot.has(x)) ja = true; });
            return ja;
        }
        for (var i = 0; i < wortels.length; i++) {
            for (var j = i + 1; j < wortels.length; j++) {
                if (wortels[i].p.id === STAMVADER || wortels[j].p.id === STAMVADER) continue;
                if (vind(i) !== vind(j) && overlapt(wortels[i].nak, wortels[j].nak)) baas[vind(i)] = vind(j);
            }
        }
        var voorrang = [];   // namen van de handmatig samengevoegde families komen eerst in het label
        FAMILIES_SAMEN.forEach(function (ids) {
            var idx = [];
            ids.forEach(function (id) {
                wortels.forEach(function (w, i) {
                    if (w.p.id !== STAMVADER && w.nak.has(id) && idx.indexOf(i) < 0) idx.push(i);
                });
                if (byId.has(id) && voorrang.indexOf(byId.get(id).naam) < 0) voorrang.push(byId.get(id).naam);
            });
            idx.forEach(function (i) { baas[vind(i)] = vind(idx[0]); });
        });
        var perGroep = new Map();
        wortels.forEach(function (w, i) { push(perGroep, vind(i), w); });
        ovFamilies = Array.from(perGroep.values()).map(function (ws) {
            ws.sort(function (a, b) { return b.nak.size - a.nak.size; });
            var personen = new Set(), nakomelingen = new Set();
            ws.forEach(function (w) {
                w.nak.forEach(function (id) {
                    nakomelingen.add(id);
                    personen.add(id);
                    partners(byId.get(id)).forEach(function (pt) { if (pt) personen.add(pt.id); });
                });
            });
            var felix = ws.some(function (w) { return w.p.id === STAMVADER; });
            var label;
            if (felix) {
                var f = byId.get(STAMVADER);
                label = volledigeNaam(f) + (levensjaren(f) ? " (" + levensjaren(f) + ")" : "");
            } else {
                var namen = voorrang.filter(function (n) { return ws.some(function (w) { return w.p.naam === n; }); });
                ws.forEach(function (w) { if (namen.indexOf(w.p.naam) < 0) namen.push(w.p.naam); });
                var max = 4;
                label = namen.length === 1 ? volledigeNaam(ws[0].p) + (levensjaren(ws[0].p) ? " (" + levensjaren(ws[0].p) + ")" : "")
                    : namen.slice(0, max).join(" – ") + (namen.length > max ? " e.a." : "");
            }
            return {
                sleutel: ws[0].p.id, label: label, personen: personen, aantal: nakomelingen.size, felix: felix,
                wortelIds: new Set(ws.map(function (w) { return w.p.id; }))
            };
        }).filter(function (f) { return f.aantal >= 5; }).sort(function (a, b) {
            if (a.felix !== b.felix) return a.felix ? -1 : 1;
            return b.aantal - a.aantal;
        });
        return ovFamilies;
    }

    // Indeling in lagen (generaties): elk paar is één blok, kinderen een laag lager dan hun ouders.
    function ovGraaf(ids) {
        var eenheidVan = new Map(), eenheden = [];
        function geb(p) { return Number(jaar(p.geboren)) || 9999; }

        // blokken: een persoon met alle partners (ook partners van partners) binnen de selectie
        ids.forEach(function (id) {
            if (eenheidVan.has(id)) return;
            var groep = [], gezien = new Set([id]), rij = [byId.get(id)];
            while (rij.length) {
                var x = rij.shift();
                groep.push(x);
                partners(x).forEach(function (pt) {
                    if (pt && ids.has(pt.id) && !gezien.has(pt.id)) { gezien.add(pt.id); rij.push(pt); }
                });
            }
            var anker = groep.filter(function (x) { return !isPartner(x) || !ids.has(x.partnerVan); })[0] || groep[0];
            var leden;
            if (groep.length === 2) {
                // man links, vrouw rechts
                leden = groep[1].geslacht === "m" && groep[0].geslacht !== "m" ? [groep[1], groep[0]] : [groep[0], groep[1]];
            } else {
                leden = [anker];
                var geplaatst = new Set([anker.id]), wachtrij = [anker], rechts = true;
                while (wachtrij.length) {
                    var m = wachtrij.shift();
                    partners(m).forEach(function (pt) {
                        if (!pt || !ids.has(pt.id) || geplaatst.has(pt.id)) return;
                        geplaatst.add(pt.id);
                        wachtrij.push(pt);
                        var i = leden.indexOf(m);
                        if (m === anker) { if (rechts) leden.push(pt); else leden.unshift(pt); rechts = !rechts; }
                        else if (i === 0) leden.unshift(pt);
                        else if (i === leden.length - 1) leden.push(pt);
                        else leden.splice(i + 1, 0, pt);
                    });
                }
            }
            var e = {
                leden: leden, laag: 0, x: 0,
                w: leden.length * OV.w + (leden.length - 1) * OV.gp,
                geb: Math.min.apply(null, leden.map(geb))
            };
            leden.forEach(function (x) { eenheidVan.set(x.id, e); });
            eenheden.push(e);
        });
        function plek(id) { return eenheidVan.get(id).leden.findIndex(function (x) { return x.id === id; }); }
        function midden(id) { return plek(id) * (OV.w + OV.gp) + OV.w / 2; }

        // ouder-kindlijnen: van het paar (of de ene ouder) naar het kind
        var randen = [];
        ids.forEach(function (id) {
            var c = byId.get(id), naar = eenheidVan.get(id);
            var ps = ouders(c).filter(function (o) { return ids.has(o.id); }), span = 1, onzeker = !!c.oudersOnzeker;
            if (!ps.length && c.onzekereVoorouder != null && ids.has(c.onzekereVoorouder)) {
                ps = [byId.get(c.onzekereVoorouder)];
                span = Math.max(1, c.onzekereGeneraties || 1);
                onzeker = true;
            }
            if (!ps.length) return;
            var e0 = eenheidVan.get(ps[0].id);
            if (ps.length === 2 && eenheidVan.get(ps[1].id) === e0) {
                if (e0 === naar) return;
                var i0 = plek(ps[0].id), i1 = plek(ps[1].id);
                var naast = Math.abs(i0 - i1) === 1;
                randen.push({
                    van: e0, vanOff: naast ? Math.max(i0, i1) * (OV.w + OV.gp) - OV.gp / 2 : midden(ps[0].id), paar: naast,
                    naar: naar, naarOff: midden(id), span: span, onzeker: onzeker, kind: c, ouders: ps
                });
            } else ps.forEach(function (o) {
                var eo = eenheidVan.get(o.id);
                if (eo === naar) return;
                randen.push({ van: eo, vanOff: midden(o.id), paar: false, naar: naar, naarOff: midden(id), span: span, onzeker: onzeker, kind: c, ouders: [o] });
            });
        });

        // Geboortejaren: gekend, of geschat via ouders, kinderen of partner (één generatie = GEN jaar)
        var GEN = 30, jr = new Map();
        ids.forEach(function (id) { var j = Number(jaar(byId.get(id).geboren)); if (j) jr.set(id, j); });
        for (var ronde = 0; ronde < 8; ronde++) {
            var nieuw = new Map();
            ids.forEach(function (id) {
                if (jr.has(id)) return;
                var p = byId.get(id), sch = [];
                partners(p).forEach(function (pt) { if (pt && jr.has(pt.id)) sch.push(jr.get(pt.id)); });
                if (!sch.length) ouders(p).forEach(function (o) { if (jr.has(o.id)) sch.push(jr.get(o.id) + GEN); });
                if (!sch.length) kinderen(p).forEach(function (k) { if (jr.has(k.id)) sch.push(jr.get(k.id) - GEN); });
                if (sch.length) nieuw.set(id, sch.reduce(function (a, b) { return a + b; }, 0) / sch.length);
            });
            if (!nieuw.size) break;
            nieuw.forEach(function (v, k) { jr.set(k, v); });
        }
        eenheden.forEach(function (e) {
            var js = e.leden.filter(function (x) { return jr.has(x.id); }).map(function (x) { return jr.get(x.id); });
            e.jaar = js.length ? js.reduce(function (a, b) { return a + b; }, 0) / js.length : null;
        });
        // lagen volgen de tijd: elke laag is een generatie van GEN jaar...
        var jaren = eenheden.filter(function (e) { return e.jaar != null; }).map(function (e) { return e.jaar; });
        var Y0 = jaren.length ? Math.min.apply(null, jaren) : 0;
        eenheden.forEach(function (e) { e.laag = e.jaar == null ? 0 : Math.round((e.jaar - Y0) / GEN); });
        // ...maar kinderen staan altijd minstens één laag onder hun ouders
        var guard = 0, veranderd = true;
        while (veranderd && guard++ < eenheden.length + 5) {
            veranderd = false;
            randen.forEach(function (r) {
                if (r.naar.laag < r.van.laag + r.span) { r.naar.laag = r.van.laag + r.span; veranderd = true; }
            });
        }
        // blokken zonder enig jaartal: net boven hun kinderen
        var uit = new Map();
        randen.forEach(function (r) { push(uit, r.van, r); });
        eenheden.slice().sort(function (a, b) { return b.laag - a.laag; }).forEach(function (e) {
            var rs = uit.get(e);
            if (e.jaar != null || !rs) return;
            var m = Math.min.apply(null, rs.map(function (r) { return r.naar.laag - r.span; }));
            if (m > e.laag) e.laag = m;
        });
        var minLaag = Math.min.apply(null, eenheden.map(function (e) { return e.laag; }));
        eenheden.forEach(function (e) { e.laag -= minLaag; });

        // lijnen over meer dan één laag krijgen tussenpunten, zodat ze tussen de kaartjes door lopen
        var lagen = [];
        function zet(n) { (lagen[n.laag] = lagen[n.laag] || []).push(n); }
        eenheden.forEach(zet);
        var segmenten = [];
        randen.forEach(function (r) {
            var vorige = r.van, vorigeOff = r.vanOff;
            r.keten = [];
            for (var l = r.van.laag + 1; l < r.naar.laag; l++) {
                var d = { dummy: true, laag: l, w: 0, x: 0, geb: r.naar.geb };
                zet(d);
                r.keten.push(d);
                segmenten.push({ a: vorige, aOff: vorigeOff, b: d, bOff: 0 });
                vorige = d;
                vorigeOff = 0;
            }
            segmenten.push({ a: vorige, aOff: vorigeOff, b: r.naar, bOff: r.naarOff });
        });
        for (var l = 0; l < lagen.length; l++) lagen[l] = lagen[l] || [];
        var boven = new Map(), onder = new Map();
        segmenten.forEach(function (s) { push(boven, s.b, s); push(onder, s.a, s); });

        // beginvolgorde: diepte-eerst vanaf de oudste blokken, kinderen op geboortejaar
        var volg = 0, bezocht = new Set();
        function dfs(n) {
            if (bezocht.has(n)) return;
            bezocht.add(n);
            n.sleutel = volg++;
            (onder.get(n) || []).slice().sort(function (a, b) { return a.b.geb - b.b.geb; })
                .forEach(function (s) { dfs(s.b); });
        }
        eenheden.filter(function (e) { return !boven.has(e); })
            .sort(function (a, b) { return a.geb - b.geb; }).forEach(dfs);
        lagen.forEach(function (laag) { laag.forEach(function (n) { if (!bezocht.has(n)) n.sleutel = volg++; }); });

        function sep(a, b) { return a.dummy && b.dummy ? 10 : (a.dummy || b.dummy ? 18 : OV.gx); }
        // blokken zo dicht mogelijk bij hun gewenste plaats, in volgorde en zonder overlap
        function plaats(laag, doel) {
            var blokken = [];
            laag.forEach(function (n, i) {
                var b = { van: i, tot: i, som: doel[i], aantal: 1, lengte: n.w };
                b.x = b.som;
                while (blokken.length) {
                    var v = blokken[blokken.length - 1], s = sep(laag[v.tot], laag[b.van]);
                    if (v.x + v.lengte + s <= b.x) break;
                    var schuif = v.lengte + s;
                    v.som += b.som - b.aantal * schuif;
                    v.aantal += b.aantal;
                    v.lengte = schuif + b.lengte;
                    v.tot = b.tot;
                    v.x = v.som / v.aantal;
                    blokken.pop();
                    b = v;
                }
                blokken.push(b);
            });
            blokken.forEach(function (b) {
                var x = b.x;
                for (var i = b.van; i <= b.tot; i++) {
                    if (i > b.van) x += laag[i - 1].w + sep(laag[i - 1], laag[i]);
                    laag[i].x = x;
                }
            });
        }
        function bary(n, richting) {
            var ss = (richting === "boven" ? boven : onder).get(n);
            if (!ss || !ss.length) return null;
            var t = 0;
            ss.forEach(function (s) { t += richting === "boven" ? s.a.x + s.aOff - s.bOff : s.b.x + s.bOff - s.aOff; });
            return t / ss.length;
        }
        function herorden(laag, richting) {
            laag.forEach(function (n, i) { var b = bary(n, richting); n.sleutel = b == null ? n.x : b; n.i = i; });
            laag.sort(function (a, b) { return a.sleutel - b.sleutel || a.i - b.i; });
            plaats(laag, laag.map(function (n) { return n.sleutel; }));
        }
        lagen.forEach(function (laag) {
            laag.sort(function (a, b) { return a.sleutel - b.sleutel; });
            var x = 0;
            plaats(laag, laag.map(function (n) { var v = x; x += n.w + OV.gx; return v; }));
        });
        // kruisingen tellen: twee lijnen tussen dezelfde lagen kruisen als hun uiteinden van volgorde wisselen
        function nummer() { lagen.forEach(function (laag) { laag.forEach(function (n, i) { n.idx = i; }); }); }
        var perGat = [];
        segmenten.forEach(function (s) { (perGat[s.a.laag] = perGat[s.a.laag] || []).push(s); });
        function kruisingen() {
            nummer();
            var k = 0;
            perGat.forEach(function (ss) {
                if (!ss) return;
                var a = ss.map(function (s) { return s.a.idx * 1e5 + s.aOff; }), b = ss.map(function (s) { return s.b.idx * 1e5 + s.bOff; });
                for (var i = 0; i < ss.length; i++) for (var j = i + 1; j < ss.length; j++) if ((a[i] - a[j]) * (b[i] - b[j]) < 0) k++;
            });
            return k;
        }
        // de beste volgorde uit de opeenvolgende rondes bijhouden
        var beste = Infinity, besteVolgorde = null;
        for (var it = 0; it < 16; it++) {
            for (l = 1; l < lagen.length; l++) herorden(lagen[l], "boven");
            for (l = lagen.length - 2; l >= 0; l--) herorden(lagen[l], "onder");
            var k = kruisingen();
            if (k < beste) { beste = k; besteVolgorde = lagen.map(function (laag) { return laag.slice(); }); }
        }
        var naBary = beste;
        lagen = besteVolgorde;
        // buren omwisselen zolang dat kruisingen scheelt (enkel de lijnen van die twee tellen)
        function paren(su, sv, kant) {   // aantal kruisingen als u links van v staat, en omgekeerd
            var links = 0, rechts = 0;
            su.forEach(function (x) {
                var px = kant === "boven" ? x.a.idx * 1e5 + x.aOff : x.b.idx * 1e5 + x.bOff;
                sv.forEach(function (y) {
                    var py = kant === "boven" ? y.a.idx * 1e5 + y.aOff : y.b.idx * 1e5 + y.bOff;
                    if (px > py) links++;
                    else if (px < py) rechts++;
                });
            });
            return [links, rechts];
        }
        nummer();
        for (var ronde2 = 0, beter = true; beter && ronde2 < 20; ronde2++) {
            beter = false;
            lagen.forEach(function (laag) {
                for (var i = 0; i + 1 < laag.length; i++) {
                    var u = laag[i], v = laag[i + 1];
                    var b = paren(boven.get(u) || [], boven.get(v) || [], "boven"), o = paren(onder.get(u) || [], onder.get(v) || [], "onder");
                    if (b[1] + o[1] < b[0] + o[0]) {
                        laag[i] = v; laag[i + 1] = u; v.idx = i; u.idx = i + 1;
                        beter = true;
                    }
                }
            });
        }
        var stats = { naBary: naBary, eind: kruisingen() };
        // posities opnieuw opbouwen in de gekozen volgorde
        lagen.forEach(function (laag) {
            var x = 0;
            plaats(laag, laag.map(function (n) { var v = x; x += n.w + OV.gx; return v; }));
        });
        // fijnregeling zonder de volgorde te wijzigen: tussen ouders en kinderen in
        for (it = 0; it < 12; it++) {
            lagen.forEach(function (laag) {
                plaats(laag, laag.map(function (n) {
                    var a = bary(n, "boven"), b = bary(n, "onder");
                    return a == null ? (b == null ? n.x : b) : (b == null ? a : (a + b) / 2);
                }));
            });
        }
        var minX = Infinity, maxX = -Infinity;
        lagen.forEach(function (laag) { laag.forEach(function (n) { minX = Math.min(minX, n.x); maxX = Math.max(maxX, n.x + n.w); }); });
        // links ruimte voor de jaartallen van elke generatie
        lagen.forEach(function (laag) { laag.forEach(function (n) { n.x -= minX - OV.label; }); });
        var laagJaar = lagen.map(function (laag) {
            var js = laag.filter(function (n) { return !n.dummy && n.jaar != null; })
                .map(function (n) { return n.jaar; }).sort(function (a, b) { return a - b; });
            return js.length ? Math.round(js[Math.floor(js.length / 2)] / 10) * 10 : null;
        });

        // Lijnen tekenen met een eigen spoor per gezin: alle kinderen van één paar hangen aan één
        // horizontale lijn, en lijnen van verschillende gezinnen die elkaar overlappen krijgen
        // elk een eigen hoogte. Waar het druk is, komt er meer ruimte tussen de generaties.
        var nr = 0;
        lagen.forEach(function (laag) { laag.forEach(function (n) { n.nr = nr++; }); });
        var bussen = lagen.map(function () { return new Map(); });   // per laag: de lijnen erboven
        function hops(r) {
            var pt = [{ n: r.van, off: r.vanOff }];
            r.keten.forEach(function (d) { pt.push({ n: d, off: 0 }); });
            pt.push({ n: r.naar, off: r.naarOff });
            return pt;
        }
        randen.forEach(function (r) {
            var pt = hops(r);
            for (var i = 0; i + 1 < pt.length; i++) {
                var a = pt[i], b = pt[i + 1], sleutel = a.n.nr + ":" + a.off;
                var m = bussen[b.n.laag], bus = m.get(sleutel);
                if (!bus) { bus = { min: Infinity, max: -Infinity }; m.set(sleutel, bus); }
                var xa = a.n.x + a.off, xb = b.n.x + b.off;
                bus.min = Math.min(bus.min, xa, xb);
                bus.max = Math.max(bus.max, xa, xb);
            }
        });
        var gat = [], top = [];
        bussen.forEach(function (m, l) {
            var lijst = Array.from(m.values()).sort(function (a, b) { return a.min - b.min; }), sporen = [];
            lijst.forEach(function (bus) {
                for (var t = 0; t < sporen.length; t++) if (sporen[t] + 8 < bus.min) break;
                sporen[t] = bus.max;
                bus.spoor = t;
            });
            var n = Math.max(1, sporen.length);
            gat[l] = Math.max(OV.gy, 24 + n * 7);
            top[l] = l === 0 ? 0 : top[l - 1] + OV.h + gat[l];
            lijst.forEach(function (bus) { bus.y = top[l] - gat[l] + 12 + (bus.spoor + 0.5) * (gat[l] - 24) / n; });
        });
        randen.forEach(function (r) {
            var pt = hops(r);
            var d = "M" + (r.van.x + r.vanOff) + " " + (top[r.van.laag] + (r.paar ? OV.h / 2 : OV.h));
            for (var i = 0; i + 1 < pt.length; i++) {
                var a = pt[i], b = pt[i + 1], bus = bussen[b.n.laag].get(a.n.nr + ":" + a.off);
                d += "V" + bus.y + "H" + (b.n.x + b.off) + "V" + (b.n.dummy ? top[b.n.laag] + OV.h : top[b.n.laag]);
            }
            r.d = d;
        });
        return {
            eenheden: eenheden, randen: randen, aantal: ids.size, laagJaar: laagJaar, top: top, gat: gat, stats: stats,
            breedte: maxX - minX + 2 * OV.label, hoogte: top[top.length - 1] + OV.h
        };
    }

    var ovCache = new Map();
    // opties.fam: deze familie tonen (sleutel); opties.behoud: zoom en positie niet wijzigen
    function toonOverzicht(id, alles, opties) {
        opties = opties || {};
        var p = byId.get(id) || byId.get(STAMVADER);
        var families = ovFamilieLijst(), fam = null;
        if (!alles) {
            var w = ovWortel(p);
            fam = families.filter(function (f) { return opties.fam != null ? f.sleutel === opties.fam : w && f.wortelIds.has(w.id); })[0] || null;
            if (!fam) alles = true;
        }
        ov.doel = p;
        if (!opties.behoud) ov.gekozen = false;
        ov.alles = alles;
        ov.fam = alles ? null : fam.sleutel;
        var keuze = $("fb-ov-wortel");
        if (!keuze.options.length) {
            var geen = el("option", null, "Geen – iedereen tonen");
            geen.value = "alle";
            keuze.appendChild(geen);
            families.forEach(function (f) {
                var o = el("option", null, f.label);
                o.value = f.sleutel;
                keuze.appendChild(o);
            });
        }
        keuze.value = alles ? "alle" : String(fam.sleutel);
        var sleutel = alles ? "alle" : fam.sleutel;
        if (!ovCache.has(sleutel)) {
            var ids = alles ? new Set(window.FAMILIE.map(function (x) { return x.id; })) : fam.personen;
            ovCache.set(sleutel, ovGraaf(ids));
        }
        var graaf = ovCache.get(sleutel);
        ov.breedte = graaf.breedte;
        ov.hoogte = graaf.hoogte;

        // de gekozen persoon met al zijn of haar voorouders (pad) en nakomelingen (nak) wordt gemarkeerd;
        // na een klik vervaagt de rest, zodat die takken goed te volgen zijn
        var pad = voorouderSet(p), nak = nakomelingenVan(p.id), zichtbaar = new Set();
        pad.forEach(function (x) { zichtbaar.add(x); });
        nak.forEach(function (x) {
            zichtbaar.add(x);
            partners(byId.get(x)).forEach(function (pt) { if (pt) zichtbaar.add(pt.id); });
        });
        partners(p).forEach(function (pt) { if (pt) zichtbaar.add(pt.id); });
        function top(laag) { return graaf.top[laag]; }

        var doek = $("fb-ov-doek");
        doek.textContent = "";
        var s = svg("svg", { class: "fb-ov" + (ov.gekozen ? " fb-ov--gekozen" : ""), role: "img", "aria-label": alles ? "Stamboom van alle families" : "Stamboom van " + fam.label });
        var g = svg("g");
        var banden = svg("g"), lijnen = svg("g", { class: "fb-ov-lijnen" }), padLijnen = svg("g"), huwelijken = svg("g"), kaarten = svg("g");
        g.appendChild(banden); g.appendChild(lijnen); g.appendChild(padLijnen); g.appendChild(huwelijken); g.appendChild(kaarten);
        s.appendChild(g);

        // generaties: om de andere een lichte band, met het (middelste) geboortejaar links
        graaf.laagJaar.forEach(function (j, l) {
            var y = top(l);
            var boven = l === 0 ? OV.gy : graaf.gat[l], onder = l + 1 < graaf.gat.length ? graaf.gat[l + 1] : OV.gy;
            if (l % 2 === 0) banden.appendChild(svg("rect", { class: "fb-ov-band", x: 0, y: y - boven / 2 + 4, width: graaf.breedte, height: OV.h + (boven + onder) / 2 - 8, rx: 10 }));
            if (j == null) return;
            banden.appendChild(svg("text", { class: "fb-ov-jaar", x: 14, y: y + OV.h / 2 + 6 }, "± " + j));
            banden.appendChild(svg("text", { class: "fb-ov-jaar", x: graaf.breedte - 14, y: y + OV.h / 2 + 6, "text-anchor": "end" }, "± " + j));
        });

        var bloed = 0;
        graaf.eenheden.forEach(function (e) {
            var y = top(e.laag);
            e.leden.forEach(function (x, i) {
                var kx = e.x + i * (OV.w + OV.gp);
                if (i) huwelijken.appendChild(svg("line", {
                    x1: kx - OV.gp, y1: y + OV.h / 2, x2: kx, y2: y + OV.h / 2,
                    class: "fb-ov-huw" + (zichtbaar.has(x.id) && zichtbaar.has(e.leden[i - 1].id) ? " fb-ov-huw--zichtbaar" : "")
                }));
                if (felixBloed.has(x.id)) bloed++;
                var kaartje = ovKaart(x, kx, y, pad.has(x.id), x.id === p.id);
                if (nak.has(x.id) && x.id !== p.id) kaartje.classList.add("fb-ov-kaart--nak");
                if (zichtbaar.has(x.id)) kaartje.classList.add("fb-ov-kaart--zichtbaar");
                kaarten.appendChild(kaartje);
            });
        });
        graaf.randen.forEach(function (r) {
            var opPad = pad.has(r.kind.id) && r.ouders.some(function (o) { return pad.has(o.id); });
            var opNak = nak.has(r.kind.id) && r.ouders.some(function (o) { return nak.has(o.id); });
            var cls = "fb-ov-lijn" + (r.onzeker ? " fb-ov-lijn--onzeker" : "") + (opPad ? " fb-ov-lijn--pad" : "") + (opNak ? " fb-ov-lijn--nak" : "");
            (opPad || opNak ? padLijnen : lijnen).appendChild(svg("path", { d: r.d, class: cls }));
        });

        doek.appendChild(s);
        ov.svg = s; ov.g = g;
        $("fb-ov-info").textContent = (alles
            ? graaf.aantal + " personen, elk één keer"
            : graaf.aantal + " personen: de nakomelingen van " + fam.label + " en hun partners") +
            "; man en vrouw staan naast elkaar. " + bloed + " van hen zijn bloedverwanten van Felix Jena (rode druppel)." +
            " Sleep om te verschuiven, scrol of gebruik + en − om te zoomen. Klik op een persoon om de voorouders te tonen;" +
            " klik nog eens om die persoon in de boom te openen; klik op een lege plek om alles weer even duidelijk te tonen. Gekozen: " + volledigeNaam(p) + ".";
        if (opties.behoud) ovToepassen();
        else ovPassend();   // start: alles tonen (de gekozen persoon blijft gemarkeerd)
    }

    // Eerste klik op een kaartje: voorouders van die persoon tonen; tweede klik: openen in de boom
    function ovKies(id) {
        if (ov.doel && ov.doel.id === id && ov.gekozen) { ga(id); return; }
        ov.gekozen = true;
        toonOverzicht(id, ov.alles, { fam: ov.fam, behoud: true });
        history.replaceState(null, "", "#o" + (ov.alles ? "a" : "") + id);
        var k = ov.svg && ov.svg.querySelector('.fb-ov-kaart[data-id="' + id + '"]');
        if (k && k.focus) k.focus({ preventScroll: true });
    }

    function ovKaart(p, x, y, opPad, isDoel) {
        var bloed = felixBloed.has(p.id);
        var g = svg("g", {
            class: "fb-ov-kaart" + (bloed ? " fb-ov-kaart--bloed" : "") + (opPad ? " fb-ov-kaart--pad" : "") + (isDoel ? " fb-ov-kaart--doel" : ""),
            transform: "translate(" + x + "," + y + ")"
        });
        g.setAttribute("data-id", p.id);
        g.setAttribute("tabindex", "0");
        g.setAttribute("role", "link");
        g.appendChild(svg("rect", { class: "fb-ov-kaart__vlak", width: OV.w, height: OV.h, rx: 8 }));
        g.appendChild(svg("rect", { class: "fb-ov-kaart__tak", width: 5, height: OV.h, rx: 2, fill: tak(p).kleur }));
        g.appendChild(svg("text", { x: 14, y: 22, class: "fb-ov-kaart__naam" }, kort(volledigeNaam(p), bloed ? 22 : 25)));
        var jr = levensjaren(p);
        g.appendChild(svg("text", { x: 14, y: 40, class: "fb-ov-kaart__sub" }, jr || " "));
        if (bloed) g.appendChild(svg("path", {
            class: "fb-ov-kaart__bloed", transform: "translate(" + (OV.w - 18) + ",7)",
            d: DRUPPEL
        }));
        var pts = partners(p).filter(Boolean);
        g.appendChild(svg("title", null, volledigeNaam(p) + (jr ? " (" + jr + ")" : "") +
            (pts.length ? "\n⚭ " + pts.map(volledigeNaam).join(", ") : "") +
            (bloed ? "\nBloedverwant van Felix Jena" : "") + (p.oudersOnzeker ? "\nAfstamming niet bewezen" : "")));
        return g;
    }

    function ovToepassen() {
        if (ov.g) ov.g.setAttribute("transform", "translate(" + ov.x + "," + ov.y + ") scale(" + ov.k + ")");
    }
    function ovPassendeZoom() {
        var d = $("fb-ov-doek"), m = 40;
        return Math.min((d.clientWidth - m) / ov.breedte, (d.clientHeight - m) / ov.hoogte, 1.2);
    }
    function ovPassend() {
        var d = $("fb-ov-doek");
        ov.k = Math.max(0.05, ovPassendeZoom());
        ov.x = (d.clientWidth - ov.breedte * ov.k) / 2;
        ov.y = (d.clientHeight - ov.hoogte * ov.k) / 2;
        ovToepassen();
    }
    function ovZoom(factor, px, py) {
        var d = $("fb-ov-doek");
        if (px == null) { px = d.clientWidth / 2; py = d.clientHeight / 2; }
        var k = Math.min(2.5, Math.max(0.05, ov.k * factor));
        ov.x = px - (px - ov.x) * (k / ov.k);
        ov.y = py - (py - ov.y) * (k / ov.k);
        ov.k = k;
        ovToepassen();
    }
    function initOverzicht() {
        var d = $("fb-ov-doek"), sleep = null;
        d.addEventListener("pointerdown", function (e) {
            if (e.button !== 0) return;
            sleep = { x: e.clientX, y: e.clientY, ox: ov.x, oy: ov.y, bewogen: false, id: e.pointerId };
        });
        d.addEventListener("pointermove", function (e) {
            if (!sleep) return;
            var dx = e.clientX - sleep.x, dy = e.clientY - sleep.y;
            if (!sleep.bewogen && Math.abs(dx) + Math.abs(dy) > 4) {
                sleep.bewogen = true;
                d.setPointerCapture(sleep.id);
                d.classList.add("is-slepen");
            }
            if (sleep.bewogen) { ov.x = sleep.ox + dx; ov.y = sleep.oy + dy; ovToepassen(); }
        });
        function stop(e) {
            if (!sleep) return;
            var was = sleep;
            sleep = null;
            d.classList.remove("is-slepen");
            if (!was.bewogen && e.type === "pointerup") {
                var k = e.target.closest && e.target.closest(".fb-ov-kaart[data-id]");
                if (k) ovKies(Number(k.getAttribute("data-id")));
                else if (ov.gekozen) {   // klik op een lege plek: alles weer even duidelijk
                    ov.gekozen = false;
                    toonOverzicht(ov.doel.id, ov.alles, { fam: ov.fam, behoud: true });
                }
            }
        }
        d.addEventListener("pointerup", stop);
        d.addEventListener("pointercancel", stop);
        d.addEventListener("wheel", function (e) {
            e.preventDefault();
            var r = d.getBoundingClientRect();
            ovZoom(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top);
        }, { passive: false });
        d.addEventListener("keydown", function (e) {
            var k = e.target.closest && e.target.closest(".fb-ov-kaart[data-id]");
            if (k && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); ovKies(Number(k.getAttribute("data-id"))); return; }
            var stap = 60;
            if (e.key === "+" || e.key === "=") ovZoom(1.2);
            else if (e.key === "-") ovZoom(1 / 1.2);
            else if (e.key === "ArrowLeft") { ov.x += stap; ovToepassen(); }
            else if (e.key === "ArrowRight") { ov.x -= stap; ovToepassen(); }
            else if (e.key === "ArrowUp") { ov.y += stap; ovToepassen(); }
            else if (e.key === "ArrowDown") { ov.y -= stap; ovToepassen(); }
            else return;
            e.preventDefault();
        });
        $("fb-ov-plus").addEventListener("click", function () { ovZoom(1.25); });
        $("fb-ov-min").addEventListener("click", function () { ovZoom(1 / 1.25); });
        $("fb-ov-passend").addEventListener("click", ovPassend);
        $("fb-ov-volgscherm").addEventListener("click", function () {
            var sec = $("fb-weergave-overzicht");
            if (document.fullscreenElement) document.exitFullscreen();
            else if (sec.requestFullscreen) sec.requestFullscreen();
        });
        document.addEventListener("fullscreenchange", function () {
            $("fb-ov-volgscherm").textContent = document.fullscreenElement ? "Volledig scherm sluiten" : "Volledig scherm";
            if (ov.g) ovPassend();
        });
        $("fb-ov-wortel").addEventListener("change", function (e) {
            location.hash = e.target.value === "alle" ? "oa" + (ov.doel ? ov.doel.id : STAMVADER) : "o" + e.target.value;
        });
    }

    var lijstGebouwd = false;
    var MODI = ["focus", "lijst", "verwant", "overzicht"];
    function toonModus(modus) {
        MODI.forEach(function (m) {
            $("fb-weergave-" + m).hidden = m !== modus;
            $("fb-modus-" + m).setAttribute("aria-pressed", String(m === modus));
        });
        if (modus === "lijst" && !lijstGebouwd) {
            var ul = el("ul", "fb-lijst");
            ul.appendChild(bouwLijst(byId.get(STAMVADER), 0));
            $("fb-weergave-lijst").appendChild(ul);
            lijstGebouwd = true;
        }
    }
    function huidigeModus() {
        for (var i = 0; i < MODI.length; i++) if (!$("fb-weergave-" + MODI[i]).hidden) return MODI[i];
        return "focus";
    }
    function isLijstModus() { return huidigeModus() === "lijst"; }

    // In de lijstweergave: klap de lijn naar deze persoon open en scrol ernaartoe.
    // Aangetrouwde partners staan op de regel van hun echtgeno(o)t(e).
    function toonInLijst(id) {
        var p = byId.get(id);
        if (p && isAndereFamilie(p)) { p = stamlid(p); id = p.id; }
        if (p && isPartner(p)) id = p.partnerVan;
        var li = document.querySelector('.fb-lijst li[data-id="' + id + '"]');
        if (!li) return;
        for (var n = li; n; n = n.parentElement) {
            if (n.tagName === "DETAILS") n.open = true;
            if (n.classList && n.classList.contains("fb-lijst")) break;
        }
        var eigen = li.querySelector(":scope > details");
        if (eigen) eigen.open = true;
        Array.prototype.forEach.call(document.querySelectorAll(".fb-lijst .is-gekozen"), function (x) { x.classList.remove("is-gekozen"); });
        var regel = li.querySelector(".fb-lijst__regel");
        if (regel) regel.classList.add("is-gekozen");
        li.scrollIntoView({ block: "start", behavior: "smooth" });
        var takId = tak(byId.get(id)).id;
        Array.prototype.forEach.call(document.querySelectorAll(".fb-tak"), function (btn) {
            btn.setAttribute("aria-pressed", String(Number(btn.dataset.id) === takId));
        });
    }

    // ---------- verwantschap tussen twee personen ----------
    // Alle voorouders (via beide ouders) met afstand en de weg terug naar de startpersoon.
    function opwaarts(p) {
        var m = new Map();
        m.set(p.id, { d: 0, prev: null });
        var q = [p];
        while (q.length) {
            var x = q.shift(), dx = m.get(x.id).d;
            ouders(x).forEach(function (o) {
                if (!m.has(o.id)) { m.set(o.id, { d: dx + 1, prev: x.id }); q.push(o); }
            });
        }
        return m;
    }

    function bloedverwantschap(a, b) {
        var ma = opwaarts(a), mb = opwaarts(b), best = null;
        ma.forEach(function (va, id) {
            if (!mb.has(id)) return;
            var vb = mb.get(id), s = va.d + vb.d, mx = Math.max(va.d, vb.d);
            if (!best || s < best.s || (s === best.s && mx < best.mx)) best = { s: s, mx: mx, id: id, da: va.d, db: vb.d };
        });
        if (!best) return null;
        var gemeen = [];
        ma.forEach(function (va, id) {
            if (mb.has(id) && va.d === best.da && mb.get(id).d === best.db) gemeen.push(byId.get(id));
        });
        function keten(m, id) { var r = []; for (var c = id; c != null; c = m.get(c).prev) r.push(byId.get(c)); return r; }
        var pad = keten(ma, best.id).reverse().concat(keten(mb, best.id).slice(1));
        // halfbroer/-zus: beide ouders bekend maar slechts één gemeenschappelijk
        var half = best.da === 1 && best.db === 1 && gemeen.length === 1 && ouders(a).length === 2 && ouders(b).length === 2;
        return { da: best.da, db: best.db, gemeen: gemeen, pad: pad, half: half };
    }

    // Voorvoegsels per generatie: grootvader, overgrootmoeder, oudouder, ...
    var VOOR_OP = ["", "", "groot", "overgroot", "betovergroot", "oud", "oudgroot", "oudovergroot", "oudbetovergroot"];
    var VOOR_NEER = ["", "", "klein", "achterklein", "achter-achterklein"];
    // Kies de vorm volgens geslacht: g = "m", "v" of onbekend
    function gv(g, man, vrouw, neutraal) { return g === "m" ? man : g === "v" ? vrouw : neutraal; }

    // Wat is Y voor X, als X x generaties en Y y generaties onder de gemeenschappelijke voorouder staat?
    // g = geslacht van Y.
    function benaming(x, y, half, g) {
        if (x === 0 && y === 0) return "dezelfde persoon";
        if (x === 0) {
            if (y < VOOR_NEER.length) return VOOR_NEER[y] + gv(g, "zoon", "dochter", "kind");
            return "nakomeling in de " + y + "de generatie";
        }
        if (y === 0) {
            if (x < VOOR_OP.length) return VOOR_OP[x] + gv(g, "vader", "moeder", "ouder");
            return "voorouder in de " + x + "de generatie";
        }
        if (x === 1 && y === 1) return (half ? "half" : "") + gv(g, "broer", "zus", half ? "broer of halfzus" : "broer of zus");
        if (x === 1) return y === 2 ? gv(g, "neef", "nicht", "neef of nicht") + " (kind van een broer of zus)"
            : y === 3 ? gv(g, "achterneef", "achternicht", "achterneef of achternicht") + " (kleinkind van een broer of zus)"
            : "nakomeling van een broer of zus";
        if (y === 1) return x === 2 ? gv(g, "oom", "tante", "oom of tante")
            : x === 3 ? gv(g, "oudoom", "oudtante", "oudoom of oudtante")
            : gv(g, "broer", "zus", "broer of zus") + " van een " + (x - 1 < VOOR_OP.length ? VOOR_OP[x - 1] + "ouder" : "voorouder");
        var k = Math.min(x, y) - 1;
        return k === 1 ? gv(g, "volle neef (kozijn)", "volle nicht (kozine)", "volle neef of nicht (kozijn)")
            : k === 2 ? gv(g, "achterneef", "achternicht", "achterneef of achternicht") + " (kozijn in de tweede graad)"
            : gv(g, "verre neef", "verre nicht", "verre neef of nicht") + " (kozijn in de " + k + "de graad)";
    }
    function rangtelwoord(n) { return n + (n === 1 || n === 8 || n >= 20 ? "ste" : "de"); }

    // Kortste verbinding via ouders, kinderen en partners (ook zonder bloedband)
    function kortstePad(a, b) {
        var dist = new Map([[a.id, 0]]), prev = new Map(), open = [a];
        while (open.length) {
            open.sort(function (p, q) { return dist.get(p.id) - dist.get(q.id); });
            var x = open.shift();
            if (x.id === b.id) break;
            var buren = ouders(x).map(function (o) { return [o, 1]; })
                .concat(kinderen(x).map(function (k) { return [k, 1]; }))
                .concat(partners(x).map(function (pt) { return [pt, 1.5]; }));
            buren.forEach(function (nb) {
                var nd = dist.get(x.id) + nb[1];
                if (!dist.has(nb[0].id) || nd < dist.get(nb[0].id)) {
                    dist.set(nb[0].id, nd); prev.set(nb[0].id, x); open.push(nb[0]);
                }
            });
        }
        if (!dist.has(b.id)) return null;
        var pad = [b];
        for (var c = b; prev.has(c.id); c = prev.get(c.id)) pad.unshift(prev.get(c.id));
        return pad;
    }

    function verwantschap(A, B) {
        var bl = bloedverwantschap(A, B);
        if (bl) return { soort: "bloed", bl: bl, pad: bl.pad };
        var best = null;
        partners(A).forEach(function (pa) {
            var r = bloedverwantschap(pa, B);
            if (r && (!best || r.da + r.db < best.r.da + best.r.db)) best = { via: pa, kant: "A", r: r };
        });
        partners(B).forEach(function (pb) {
            var r = bloedverwantschap(A, pb);
            if (r && (!best || r.da + r.db < best.r.da + best.r.db)) best = { via: pb, kant: "B", r: r };
        });
        if (best) {
            var pad = best.kant === "A" ? [A].concat(best.r.pad) : best.r.pad.concat([B]);
            return { soort: "aangetrouwd", aang: best, pad: pad };
        }
        var kp = kortstePad(A, B);
        return kp ? { soort: "verbonden", pad: kp } : { soort: "geen", pad: [] };
    }

    function stap(x, y) {
        if (ouders(x).some(function (o) { return o.id === y.id; })) return "↑ ouder";
        if (ouders(y).some(function (o) { return o.id === x.id; })) return "↓ kind";
        return "⚭ partner";
    }

    var verwantA = null, verwantB = null;
    function labelVan(p) { var j = levensjaren(p); return volledigeNaam(p) + (j ? " (" + j + ")" : ""); }

    function zetVerwant(a, b) {
        verwantA = a; verwantB = b;
        $("fb-verwant-a").value = a ? labelVan(byId.get(a)) : "";
        $("fb-verwant-b").value = b ? labelVan(byId.get(b)) : "";
        berekenVerwant();
    }
    function vulVerwant(p) {
        if (!verwantA) zetVerwant(p.id, verwantB);
        else if (!verwantB) zetVerwant(verwantA, p.id);
        else zetVerwant(verwantA, p.id);
    }

    function naam(p) { return el("strong", null, volledigeNaam(p)); }
    function zin(delen) {
        var pEl = el("p", "fb-verwant__zin");
        delen.forEach(function (d) { pEl.appendChild(typeof d === "string" ? document.createTextNode(d) : d); });
        return pEl;
    }

    function berekenVerwant() {
        var out = $("fb-verwant-resultaat");
        out.innerHTML = "";
        if (!verwantA || !verwantB) {
            out.appendChild(el("p", "fb-verwant__hint", "Kies hierboven twee personen."));
            return;
        }
        history.replaceState(null, "", "#v" + verwantA + "-" + verwantB);
        var A = byId.get(verwantA), B = byId.get(verwantB);
        if (A.id === B.id) { out.appendChild(el("p", "fb-verwant__hint", "Je hebt twee keer dezelfde persoon gekozen.")); return; }
        var r = verwantschap(A, B);
        var kader = el("div", "fb-verwant__samenvatting");

        if (r.soort === "bloed") {
            var bl = r.bl;
            kader.appendChild(zin([naam(B), " is een ", el("strong", null, benaming(bl.da, bl.db, bl.half, B.geslacht)), " van ", naam(A), "."]));
            kader.appendChild(zin(["Omgekeerd is ", naam(A), " een ", benaming(bl.db, bl.da, bl.half, A.geslacht), " van ", naam(B), "."]));
            var meta = [];
            if (bl.da && bl.db) meta.push("Gemeenschappelijke voorouder" + (bl.gemeen.length > 1 ? "s: " : ": ") + bl.gemeen.map(volledigeNaam).join(" en "));
            meta.push("Bloedverwanten in de " + rangtelwoord(bl.da + bl.db) + " graad");
            if (bl.da >= 2 && bl.db >= 2 && bl.da !== bl.db) {
                var verschil = Math.abs(bl.da - bl.db);
                meta.push(volledigeNaam(bl.db > bl.da ? B : A) + " staat " + verschil + (verschil === 1 ? " generatie" : " generaties") + " lager in de stamboom");
            }
            kader.appendChild(el("p", "fb-verwant__meta", meta.join(" · ")));
        } else if (r.soort === "aangetrouwd") {
            var g = r.aang, rr = g.r;
            if (g.kant === "A") {
                kader.appendChild(zin([naam(B), " is een ", el("strong", null, benaming(rr.da, rr.db, rr.half, B.geslacht)), " van ", naam(g.via), ", de partner van ", naam(A), "."]));
            } else {
                kader.appendChild(zin([naam(B), " is de partner van ", naam(g.via), ", een ", el("strong", null, benaming(rr.da, rr.db, rr.half, g.via.geslacht)), " van ", naam(A), "."]));
            }
            kader.appendChild(el("p", "fb-verwant__meta", "Aangetrouwde familie: geen bloedverwantschap."));
        } else if (r.soort === "verbonden") {
            kader.appendChild(zin([naam(A), " en ", naam(B), " zijn geen bloedverwanten. Ze zijn wel verbonden via huwelijken in de familie."]));
        } else {
            kader.appendChild(zin(["Er is in deze stamboom geen verbinding gevonden tussen ", naam(A), " en ", naam(B), "."]));
        }
        out.appendChild(kader);

        if (r.pad.length > 1) {
            out.appendChild(el("p", "fb-sectie__titel", "De verbinding, stap voor stap"));
            var ol = el("ol", "fb-pad");
            r.pad.forEach(function (p, i) {
                if (i) {
                    var c = el("li", "fb-pad__stap", stap(r.pad[i - 1], p));
                    c.setAttribute("aria-hidden", "true");
                    ol.appendChild(c);
                }
                var li = el("li", "fb-pad__persoon");
                li.appendChild(kaart(p, (p.id === A.id || p.id === B.id) ? "eind" : null));
                ol.appendChild(li);
            });
            out.appendChild(ol);
            out.appendChild(el("p", "fb-verwant__meta", "↑ ouder: de volgende persoon is een ouder van de vorige · ↓ kind: een kind van de vorige · ⚭ partner. Klik op een persoon om die in de boom te bekijken."));
        }
    }

    function initVerwant() {
        koppelZoekveld($("fb-verwant-a"), $("fb-verwant-a-res"), function (p) { zetVerwant(p.id, verwantB); });
        koppelZoekveld($("fb-verwant-b"), $("fb-verwant-b-res"), function (p) { zetVerwant(verwantA, p.id); });
        $("fb-verwant-wissel").addEventListener("click", function () { zetVerwant(verwantB, verwantA); });
        berekenVerwant();
    }

    // ---------- start ----------
    function init() {
        var takken = $("fb-takken");
        TAKKEN.forEach(function (t) {
            var b = el("button", "fb-tak", t.label);
            b.type = "button";
            b.dataset.id = t.id;
            b.style.setProperty("--tak", t.kleur);
            b.addEventListener("click", function () {
                if (isLijstModus()) toonInLijst(t.id);
                else ga(t.id);
            });
            takken.appendChild(b);
        });
        $("fb-modus-focus").addEventListener("click", function () {
            toonModus("focus");
            render(huidig ? huidig.id : STAMVADER);
            history.replaceState(null, "", "#" + (huidig ? huidig.id : STAMVADER));
        });
        $("fb-modus-lijst").addEventListener("click", function () { toonModus("lijst"); if (huidig) toonInLijst(huidig.id); });
        $("fb-modus-verwant").addEventListener("click", function () {
            toonModus("verwant");
            if (!verwantA && huidig) zetVerwant(huidig.id, verwantB);
            $(verwantA ? "fb-verwant-b" : "fb-verwant-a").focus();
        });
        $("fb-modus-overzicht").addEventListener("click", function () {
            var id = huidig ? huidig.id : STAMVADER;
            if (location.hash === "#oa" + id) { toonModus("overzicht"); toonOverzicht(id, true); }
            else location.hash = "oa" + id;
        });
        initOverzicht();
        $("fb-aantal").textContent = window.FAMILIE.length + " personen";
        initZoeken();
        initVerwant();
        window.addEventListener("hashchange", vanHash);
        vanHash();
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
})();
