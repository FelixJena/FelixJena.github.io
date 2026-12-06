/* Transcripties van akten op FamilySearch.
   De scans zelf mogen niet op de site staan; de uitgeschreven tekst wel.
   Sleutel: het beeldnummer uit de FamilySearch-link (ark:/61903/3:1:...).
   Het script zoekt in de familieboom en op de archiefpagina naar bronlinks met
   zo'n beeldnummer en zet de transcriptie er uitklapbaar onder. */
(function () {
    "use strict";

    var T = {
        /* ---------- Sint-Joris-Weert, herstelde geboorteakten (burgerlijke stand) ---------- */
        "3:1:9392-CMS5-66": {
            kop: "Geboorteakte nr. 36, Sint-Joris-Weert 1901",
            taal: "Nederlands",
            tekst: [
                "Ten jare duizend negen honderd een, den vier en twintigsten der maand November, is te St Joris-Weert, om 12 u. ’s nachts, geboren: Andreas Peeters, zoon van Franciscus Peeters, geboren te Meldert, en van Joanna Ma[ria] Jena, te St Joris-Weert geboren.",
                "Oorsprong der inlichtingen: Kerkregister St Joris-Weert. De tegenwoordige akt is in dubbel hersteld door ons ondergeteekende, de Ambtenaar van den Burgerlijken Stand. (handtekening)"
            ],
            noot: "Voorgedrukt formulier, met de hand ingevuld; lege vakjes zijn weggelaten. Herstelde akte, opnieuw opgemaakt uit het kerkregister."
        },
        "3:1:9392-CMS5-6W": {
            kop: "Geboorteakte nr. 20, Sint-Joris-Weert 1904",
            taal: "Nederlands",
            tekst: [
                "Ten jare duizend negen honderd vier, den negenden der maand September, is te St Joris-Weert, om 2 u. ’s morgends, geboren: Guilielmus Peeters, zoon van Franciscus Augustinus Peeters, geboren te Meldert, en van Joanna Maria Jenae, te St Joris-Weert geboren.",
                "Oorsprong der inlichtingen: Kerkregister St Joris-Weert. De tegenwoordige akt is in dubbel hersteld door ons ondergeteekende, de Ambtenaar van den Burgerlijken Stand. (handtekening)"
            ],
            noot: "Voorgedrukt formulier, met de hand ingevuld. Eerst stond er “tweeden”; dat is doorgehaald en vervangen door “negenden”. De moeder heet hier “Jenae”. Herstelde akte, opnieuw opgemaakt uit het kerkregister."
        },
        "3:1:9392-CMS5-69": {
            kop: "Geboorteakte nr. 16, Sint-Joris-Weert 1909",
            taal: "Nederlands",
            tekst: [
                "Ten jare duizend negen honderd negen, den vijfden der maand Augusti, is te St Joris-Weert, om 11 u. ’s nachts, geboren: Maria Louisa Peeters, dochter van Franciscus Augusti[nus] Peeters, geboren te Meldert, en van Joanna Maria Gena, te St Joris-Weert geboren.",
                "Oorsprong der inlichtingen: Kerkregister St Joris-Weert. De tegenwoordige akt is in dubbel hersteld door ons ondergeteekende, de Ambtenaar van den Burgerlijken Stand. (handtekening)"
            ],
            noot: "Voorgedrukt formulier, met de hand ingevuld. Herstelde akte, opnieuw opgemaakt uit het kerkregister."
        },
        "3:1:9392-CMS5-JK": {
            kop: "Geboorteakte nr. 32, Sint-Joris-Weert 1904",
            taal: "Nederlands",
            tekst: [
                "Ten jare duizend negen honderd vier, den zeven en twintigsten der maand December, is te St Joris-Weert geboren: Joris De Mulder, zoon van Joannes De Mulder, geboren te St Joris-Weert, en van Stephanie Jena, te St Joris-Weert geboren.",
                "Oorsprong der inlichtingen: Kerkregister St Joris-Weert. De tegenwoordige akt is in dubbel hersteld door ons ondergeteekende. Keure goed de doorhaling van vier nietige woorden. De Ambtenaar van den Burgerlijken Stand. (handtekening)"
            ],
            noot: "Voorgedrukt formulier, met de hand ingevuld. De ambtenaar schreef eerst “Joannes De Mulder” als naam van het kind; die woorden zijn doorgehaald en vervangen door “Joris De Mulder”. Herstelde akte, opnieuw opgemaakt uit het kerkregister."
        },
        "3:1:9392-CMS5-3Z": {
            kop: "Geboorteakte nr. 10, Sint-Joris-Weert 1913",
            taal: "Nederlands",
            tekst: [
                "Ten jare duizend negen honderd dertien, den eersten der maand Mei, is te St Joris-Weert, om 5 u. namiddag, geboren: Maria (1) Vlayen, dochter van Lodewyk Josef Vlayen, geboren te Webbecom, en van Delphina Philomena Wouters, te Webbecom geboren.",
                "Oorsprong der inlichtingen: Kerkregister St Joris-Weert. De tegenwoordige akt is in dubbel hersteld door ons ondergeteekende. (handtekening)",
                "In de marge: Kantteekening: (1) Julia."
            ],
            noot: "Voorgedrukt formulier, met de hand ingevuld. De tweede voornaam Julia werd achteraf in de marge toegevoegd. Herstelde akte, opnieuw opgemaakt uit het kerkregister."
        },
        "3:1:9392-CMS5-8R": {
            kop: "Geboorteakte nr. 5, Sint-Joris-Weert 1913",
            taal: "Nederlands",
            tekst: [
                "Ten jare duizend negen honderd dertien, den veertienden der maand Maart, is te St Joris-Weert, om 11 u. ’s nachts, geboren: Guilielmus Storkels, zoon van Joannes Baptista Storkels, geboren te Haasrode, en van Maria Theresia Peeters, zijne huisvrouw, te St Joris-Weert geboren.",
                "Oorsprong der inlichtingen: Kerkregister St Joris-Weert. De tegenwoordige akt is in dubbel hersteld door ons ondergeteekende, de Ambtenaar van den Burgerlijken Stand. (handtekening)"
            ],
            noot: "Voorgedrukt formulier, met de hand ingevuld. Herstelde akte, opnieuw opgemaakt uit het kerkregister."
        },

        /* ---------- Webbekom, parochieregisters ---------- */
        "3:1:3Q9M-CS17-5QN5-X": {
            kop: "Huwelijk Petrus Vlaeyen en Maria Theresia Commers, Webbekom 4 maart 1780",
            taal: "Latijn",
            tekst: [
                "Anno 1780 octuagesimo, 4 martii, factis tribus proclamationibus praeviis, contraxerunt matrimonium coram me pastore ecclesiae parochialis Sancti Trudonis in Webbecum, cum pleno consensu parentum utriusque partis, Petrus Vlaeyen, operarius, natus Halae 6 octobris anni 1753, nunc habitans in Webbecam, et Maria Theresia Commers, nata in Webbecam 6 aprilis anni 1753, habitans cum matre vidua in Webbecam.",
                "Testes sunt Jacobus Bullekens, barbitonsor, habitans Disthemii, et Henricus Lijsis (?), calcearius, habitans in Webbecam. Subsignaverunt contrahentes signo crucis, utpote non scientes scribere. Haec est + signatura Petri Vlaeyen sponsi. Haec est + signatura Mariae Theresiae Commers sponsae. Subsignavit Jacobus Bullekens testis propria manu: Jacobus Bullekens. Haec est + signatura Henrici Lijsis (?) testis non scientis scribere.",
                "Quod attestor, M. Eggen, pastor et parochus."
            ],
            vertaling: "In het jaar 1780, op 4 maart, na drie voorafgaande afkondigingen, zijn voor mij, pastoor van de parochiekerk van Sint-Truiden in Webbekom, met volle toestemming van de ouders van beide kanten, in het huwelijk getreden: Petrus Vlaeyen, arbeider, geboren in Halen op 6 oktober 1753, nu wonend in Webbekom, en Maria Theresia Commers, geboren in Webbekom op 6 april 1753, wonend bij haar moeder, weduwe, in Webbekom. Getuigen zijn Jacobus Bullekens, barbier in Diest, en Henricus Lijsis (?), schoenmaker in Webbekom. Bruid en bruidegom tekenden met een kruisje, omdat ze niet konden schrijven; de barbier tekende zelf. Dat getuig ik, M. Eggen, pastoor.",
            noot: "Namen met (?) zijn niet zeker te lezen."
        },
        "3:1:3Q9M-CS17-5QJS-X": {
            kop: "Doop Anna Regina, Webbekom 17 mei 1780",
            taal: "Latijn",
            tekst: [
                "Anno 1780 octogesimo, 17 maii, baptizata est a me pastore ecclesiae parochialis Sancti Trudonis in Webbecum Anna Regina, circa horam secundam (?) heri pomeridianam in Webbecum nata, filia legitima Petri Vlaeyen halenensis et Mariae Theresiae Commers ex Webbecum, conjugum et incolarum de Webbecum.",
                "Susceperunt de sacro fonte Joannes Peeters, incola de Webbecum, et Anna Gertrudis Bullekens, incola disthensis. Haec est X signatura Petri Vlaeyen patris, non scientis scribere. Subsignavit propria manu Joannes Peeters susceptor. Haec est X signatura Annae Gertrudis Bullekens susceptricis, non scientis scribere.",
                "Quod attestor, M. Eggen, pastor et baptizans."
            ],
            vertaling: "In het jaar 1780, op 17 mei, werd door mij, pastoor van de parochiekerk van Sint-Truiden in Webbekom, Anna Regina gedoopt, gisteren omstreeks twee uur (?) in de namiddag in Webbekom geboren, wettige dochter van Petrus Vlaeyen uit Halen en Maria Theresia Commers uit Webbekom, echtelieden en inwoners van Webbekom. Peter was Joannes Peeters uit Webbekom, meter Anna Gertrudis Bullekens uit Diest. De vader en de meter tekenden met een kruisje; de peter tekende zelf. Dat getuig ik, M. Eggen, pastoor.",
            noot: "Het uur is niet zeker te lezen."
        },
        "3:1:3Q9M-CS17-5QN1-R": {
            kop: "Doop Robertus, Webbekom 21 september 1782",
            taal: "Latijn",
            tekst: [
                "Anno 1782 octogesimo secundo, 21 septembris, baptizatus est a me deservitore ecclesiae parochialis Sancti Trudonis in Webbecum Robertus, filius legitimus, circa horam quartam pomeridianam heri natus, Petri Vlaen et Theresiae Commers, conjugum et incolarum de Webbecum.",
                "Susceperunt de sacro fonte Robertus Commers et Joanna Barbara Quets, habitantes in Webbecum. Haec est signatura Petri Vlaen X, declarantis se non posse scribere. Haec est signatura suscipientium: Robertus Commers et Joanna Barbara Quets.",
                "Quod attestor, Fr. G. Plessenier, deservitor baptizans."
            ],
            vertaling: "In het jaar 1782, op 21 september, werd door mij, dienstdoend priester van de parochiekerk van Sint-Truiden in Webbekom, Robertus gedoopt, wettige zoon, gisteren omstreeks vier uur in de namiddag geboren, van Petrus Vlaen en Theresia Commers, echtelieden en inwoners van Webbekom. Peter en meter waren Robertus Commers en Joanna Barbara Quets uit Webbekom. De vader tekende met een kruisje, omdat hij niet kon schrijven. Dat getuig ik, Fr. G. Plessenier, dienstdoend priester.",
            noot: "In de marge: “Vlaen, Rob.”, met “yen” erboven bijgeschreven."
        },

        /* ---------- Halen, parochieregisters ---------- */
        "3:1:3Q9M-CS1Y-VQFZ-B": {
            kop: "Doop Petrus, Halen 9 mei 1716",
            taal: "Latijn",
            tekst: [
                "9 maii. Baptizatus est Petrus, filius Petri Vlaijen et Mariae Bastijns conjugum. Susceptores Petrus Souwervijns (?) et Maria Jacobs."
            ],
            vertaling: "9 mei. Gedoopt werd Petrus, zoon van Petrus Vlaijen en Maria Bastijns, echtelieden. Peter en meter: Petrus Souwervijns (?) en Maria Jacobs.",
            noot: "De familienaam van de peter is moeilijk leesbaar."
        },
        "3:1:3Q9M-CS1Y-VQXY-W": {
            kop: "Doop Joannes Baptista, Halen 9 november 1740",
            taal: "Latijn",
            tekst: [
                "Eodem die baptizatus est Joannes Baptista, filius Francisci Vlaijen et Elisabeth Clemens conjugum. Susceptores Joannes Baptista Peetermans et Maria Elisabeth Latour."
            ],
            vertaling: "Dezelfde dag werd gedoopt Joannes Baptista, zoon van Franciscus Vlaijen en Elisabeth Clemens, echtelieden. Peter en meter: Joannes Baptista Peetermans en Maria Elisabeth Latour.",
            noot: "“Eodem die” verwijst naar de datum van de inschrijving erboven."
        },
        "3:1:3Q9M-CS1Y-VQXL-B": {
            kop: "Begrafenis Joannes Franciscus, Halen 23 januari 1741",
            taal: "Latijn",
            tekst: [
                "23 januarii. In coemiterio sepultus est Joannes Franciscus, filius Francisci Vlaijen et Elisabeth Clement."
            ],
            vertaling: "23 januari. Op het kerkhof werd begraven Joannes Franciscus, zoon van Franciscus Vlaijen en Elisabeth Clement."
        },
        "3:1:3Q9M-CSYT-F3R8-9": {
            kop: "Huwelijk Petrus Vlayen en Elisabeta Saels, Halen 22 januari 1747",
            taal: "Latijn",
            tekst: [
                "22 januarii contraxerunt matrimonium Petrus Vlayen et Elisabeta Saels, [testibus: namen moeilijk leesbaar], praesente Jacobo Blocx, pastore Halensi."
            ],
            vertaling: "Op 22 januari traden Petrus Vlayen en Elisabeta Saels in het huwelijk, voor getuigen, in aanwezigheid van Jacobus Blocx, pastoor van Halen.",
            noot: "Een kort, slordig geschreven register. De namen van de getuigen zijn niet zeker te lezen. De ouders van het paar worden niet genoemd."
        },
        "3:1:3Q9M-CS1Y-PCYH": {
            kop: "Doop Georgius, Halen 2 november 1747",
            taal: "Latijn",
            tekst: [
                "2 novembris baptizatus est Georgius Vlaeijen, filius Petri et Annae Elisabethae Saels conjugum. Susceptores sunt Georgius Basteyns et Isabella Saels."
            ],
            vertaling: "Op 2 november werd gedoopt Georgius Vlaeijen, zoon van Petrus en Anna Elisabeth Saels, echtelieden. Peter en meter zijn Georgius Basteyns en Isabella Saels."
        },
        "3:1:3Q9M-CS1Y-PZ3Q": {
            kop: "Doop Anna Gertrudis, Halen 24 februari 1750",
            taal: "Latijn",
            tekst: [
                "24 februarii baptizata est Anna Gertrudis Vlaeijen, filia Petri et Annae Elisabethae Saels conjugum. Susceptores sunt Georgius Bernardus Saels et Anna Gertrudis Ploegers."
            ],
            vertaling: "Op 24 februari werd gedoopt Anna Gertrudis Vlaeijen, dochter van Petrus en Anna Elisabeth Saels, echtelieden. Peter en meter zijn Georgius Bernardus Saels en Anna Gertrudis Ploegers."
        },
        "3:1:3Q9M-CS1Y-PCKF": {
            kop: "Doop Petrus, Halen 6 oktober 1753",
            taal: "Latijn",
            tekst: [
                "6 octobris baptizatus est Petrus, filius Petri Vlaeijen et Mariae Elisabethae Saels conjugum. Susceperunt Petrus Bollekens et Anna Maria Vlaeijen."
            ],
            vertaling: "Op 6 oktober werd gedoopt Petrus, zoon van Petrus Vlaeijen en Maria Elisabeth Saels, echtelieden. Peter en meter waren Petrus Bollekens en Anna Maria Vlaeijen.",
            noot: "Deze doopdatum staat ook in de huwelijksakte van 1780 in Webbekom: “natus Halae 6 octobris anni 1753”."
        }
    };
    window.TRANSCRIPTIES = T;

    function sleutel(href) {
        var m = /ark:\/61903\/(3:1:[A-Z0-9-]+)/i.exec(href || "");
        return m ? m[1].toUpperCase() : null;
    }

    function maak(tr) {
        var d = document.createElement("details");
        d.className = "transcript transcript--klein";
        var s = document.createElement("summary");
        s.appendChild(document.createTextNode("Uitgeschreven "));
        var sp = document.createElement("span");
        sp.textContent = "· " + tr.taal;
        s.appendChild(sp);
        d.appendChild(s);
        var bq = document.createElement("blockquote");
        tr.tekst.forEach(function (t) {
            var p = document.createElement("p");
            p.textContent = t;
            bq.appendChild(p);
        });
        d.appendChild(bq);
        var noot = [];
        if (tr.vertaling) noot.push("Vertaling: " + tr.vertaling);
        if (tr.noot) noot.push(tr.noot);
        noot.push("Overgeschreven van de scan op FamilySearch.");
        var n = document.createElement("p");
        n.className = "source";
        n.textContent = noot.join(" ");
        d.appendChild(n);
        return d;
    }

    function verrijk() {
        var links = document.querySelectorAll(".fb-detail__bronnen a[href*='familysearch.org/ark:'], .archief-bronnen a[href*='familysearch.org/ark:']");
        Array.prototype.forEach.call(links, function (a) {
            var li = a.closest("li");
            if (!li || li.querySelector(".transcript")) return;
            var k = sleutel(a.getAttribute("href"));
            if (k && T[k]) li.appendChild(maak(T[k]));
        });
    }

    function start() {
        verrijk();
        // De familieboom tekent zijn detailpaneel opnieuw bij elke klik: houd dat bij.
        var bezig = false;
        new MutationObserver(function () {
            if (bezig) return;
            bezig = true;
            verrijk();
            bezig = false;
        }).observe(document.body, { childList: true, subtree: true });
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
})();
