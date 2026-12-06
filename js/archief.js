// "Uit de archieven": oudere generaties met hun akten, opgebouwd uit js/familie-data.js
(function () {
    "use strict";
    var F = window.FAMILIE;
    var byId = new Map(F.map(function (p) { return [p.id, p]; }));
    var STAMVADER = 1001;

    function el(tag, cls, text) {
        var e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text != null) e.textContent = text;
        return e;
    }
    function naam(p) { return (p.voornaam + " " + p.naam).trim(); }
    function isPartner(p) { return p.partnerVan != null; }
    function ouders(p) { return (p.ouders || []).map(function (i) { return byId.get(i); }).filter(Boolean); }
    function partners(p) {
        return F.filter(function (q) { return q.partnerVan === p.id; })
            .concat(isPartner(p) ? [byId.get(p.partnerVan)] : []);
    }
    // Generatie vanaf Felix; 0 voor familie van een aangetrouwde (die niet van Felix afstamt)
    function generatie(p, diepte) {
        if ((diepte || 0) > 50) return 0;
        if (isPartner(p)) return generatie(byId.get(p.partnerVan), (diepte || 0) + 1);
        var g = 1, c = p;
        while (c && c.ouders && c.id !== STAMVADER) { c = byId.get(c.ouders[0]); g++; }
        return c && c.id === STAMVADER ? g : 0;
    }
    function kinderenVan(p) { return F.filter(function (q) { return (q.ouders || []).indexOf(p.id) >= 0; }); }
    var MAANDEN = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];
    function datum(d) {
        if (!d) return "";
        var ca = /^ca\.\s*/.test(d) ? "ca. " : "";
        var m = d.replace(/^ca\.\s*/, "").match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
        return m ? ca + Number(m[1]) + " " + MAANDEN[Number(m[2]) - 1] + " " + m[3] : d;
    }
    function relatie(p) {
        if (isPartner(p)) return "Partner van " + naam(byId.get(p.partnerVan));
        var os = ouders(p);
        if (!os.length) {
            if (p.id === STAMVADER) return "Stamvader";
            var ks = kinderenVan(p);
            if (!ks.length) return "";
            return (p.geslacht === "m" ? "Vader" : p.geslacht === "v" ? "Moeder" : "Ouder") + " van " + ks.map(naam).join(", ");
        }
        var w = p.geslacht === "m" ? "Zoon" : p.geslacht === "v" ? "Dochter" : "Kind";
        return w + " van " + os.map(naam).join(" en ");
    }

    var TITELS = {
        1: "Felix Jena en Maria Verhulst",
        2: "Hun kinderen",
        3: "Kleinkinderen",
        4: "Achterkleinkinderen",
        5: "Achter-achterkleinkinderen",
        0: "Families van aangetrouwden"
    };

    var mensen = F.filter(function (p) { return (p.bronnen && p.bronnen.length) || (p.scans && p.scans.length); });
    var perGen = new Map();
    mensen.forEach(function (p) {
        var g = generatie(p);
        if (!perGen.has(g)) perGen.set(g, []);
        perGen.get(g).push(p);
    });
    // binnen een generatie: bloedverwant eerst, partner er direct achter
    function sorteer(lijst) {
        var uit = [], gezien = new Set();
        lijst.filter(function (p) { return !isPartner(p); }).forEach(function (p) {
            uit.push(p); gezien.add(p.id);
            lijst.forEach(function (q) { if (q.partnerVan === p.id) { uit.push(q); gezien.add(q.id); } });
        });
        lijst.forEach(function (p) { if (!gezien.has(p.id)) uit.push(p); });
        return uit;
    }

    function kaart(p) {
        var art = el("article", "archief-persoon" + (isPartner(p) ? " archief-persoon--partner" : ""));
        art.id = "p" + p.id;
        var kop = el("div", "archief-persoon__kop");
        kop.appendChild(el("h3", null, naam(p)));
        var rel = relatie(p);
        if (rel) kop.appendChild(el("p", "archief-persoon__relatie", rel));
        art.appendChild(kop);

        var dl = el("dl", "archief-persoon__feiten");
        function rij(k, v) { if (!v) return; dl.appendChild(el("dt", null, k)); dl.appendChild(el("dd", null, v)); }
        rij("Geboren", datum(p.geboren));
        rij("Overleden", datum(p.overleden));
        var pts = partners(p).filter(Boolean);
        if (!isPartner(p) && pts.length) rij("Partner", pts.map(naam).join(", "));
        if (dl.children.length) art.appendChild(dl);
        if (p.beschrijving) art.appendChild(el("p", "archief-persoon__besch", p.beschrijving));

        if (p.scans && p.scans.length) {
            var g = el("div", "archief-scans");
            p.scans.forEach(function (s) {
                var fig = el("figure", "archief-scan");
                var img = el("img");
                img.src = encodeURI(s.web);
                img.setAttribute("data-lightbox-src", encodeURI(s.origineel));
                img.alt = s.titel + ", " + naam(p);
                img.loading = "lazy";
                fig.appendChild(img);
                fig.appendChild(el("figcaption", null, s.titel));
                g.appendChild(fig);
            });
            art.appendChild(g);
        }

        if (p.bronnen && p.bronnen.length) {
            art.appendChild(el("p", "archief-persoon__kopje", "Akten en bronnen"));
            var ul = el("ul", "archief-bronnen");
            p.bronnen.forEach(function (b) {
                var li = el("li");
                if (b.url) {
                    var a = el("a", null, b.tekst);
                    a.href = b.url;
                    if (/^https?:/.test(b.url)) { a.target = "_blank"; a.rel = "noopener"; }
                    li.appendChild(a);
                    // Kopie in het Internet Archive, voor als de link ooit verdwijnt (niet voor FamilySearch, Open Archieven en Geneanet: die laten geen kopie toe)
                    if (/^https?:/.test(b.url) && !/familysearch\.org|openarchieven\.nl|geneanet\.org/.test(b.url)) {
                        li.appendChild(document.createTextNode(" · "));
                        var k = el("a", "archiefkopie", "archiefkopie");
                        k.href = "https://web.archive.org/web/" + b.url; k.target = "_blank"; k.rel = "noopener";
                        li.appendChild(k);
                    }
                } else li.textContent = b.tekst;
                ul.appendChild(li);
            });
            art.appendChild(ul);
        }

        var link = el("a", "archief-persoon__boom", "Bekijk in de familieboom →");
        link.href = "familieboom.html#" + p.id;
        art.appendChild(link);
        return art;
    }

    var doel = document.getElementById("archief");
    var toc = document.getElementById("archief-toc");
    // aangetrouwde families (generatie 0) achteraan
    Array.from(perGen.keys()).sort(function (a, b) { return (a || 99) - (b || 99); }).forEach(function (g) {
        var sec = el("section", "archief-generatie");
        sec.id = "generatie-" + g;
        sec.appendChild(el("span", "kicker-num", "Generatie " + g));
        sec.appendChild(el("h2", null, TITELS[g] || ("Generatie " + g)));
        var grid = el("div", "archief-grid");
        sorteer(perGen.get(g)).forEach(function (p) { grid.appendChild(kaart(p)); });
        sec.appendChild(grid);
        doel.appendChild(sec);

        var li = el("li");
        var a = el("a", null, TITELS[g] || ("Generatie " + g));
        a.href = "#generatie-" + g;
        li.appendChild(a);
        toc.appendChild(li);
    });
    document.getElementById("archief-aantal").textContent = mensen.length;
})();
