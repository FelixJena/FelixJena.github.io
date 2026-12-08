/* Transcripties van akten op FamilySearch.
   De scans zelf mogen niet op de site staan; de uitgeschreven tekst wel.
   Sleutel: het nummer uit de FamilySearch-link: een beeld (ark:/61903/3:1:...)
   of een indexrecord (ark:/61903/1:1:...).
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
        "3:1:9392-CMS5-6Q": {
            kop: "Geboorteakte nr. 25, Sint-Joris-Weert 1907",
            taal: "Nederlands",
            tekst: [
                "Ten jare duizend negen honderd zeven, den zestienden der maand Augusti, is te St Joris-Weert, voormiddag, geboren: Andreas De Mulder, zoon van Joannes De Mulder, geboren te St Joris-Weert, en van Stephanie Jena, te St Joris-Weert geboren.",
                "Oorsprong der inlichtingen: Kerkregister St Joris-Weert. De tegenwoordige akt is in dubbel hersteld door ons ondergeteekende. De Ambtenaar van den Burgerlijken Stand. (handtekening)"
            ],
            noot: "Voorgedrukt formulier, met de hand ingevuld; lege vakjes zijn weggelaten. Het uur van de geboorte is niet zeker te lezen. Herstelde akte, opnieuw opgemaakt uit het kerkregister."
        },
        "3:1:9392-C9Q9-3": {
            kop: "Huwelijksakte nr. 8, Sint-Joris-Weert 1898",
            taal: "Nederlands",
            tekst: [
                "Ten jare duizend acht honderd acht en negentig, den twintigsten der maand Augusti, zijn te St Joris-Weert door het huwelijk vereenigd: Joannes Demulder, geboren te St Joris-Weert den negenden der maand Januari duizend acht honderd zeventig, zoon van Franciscus (overleden) en van Joanna Thielens;",
                "En Stephania Jena, geboren te St Joris-Weert den vijf en twintigsten der maand Juli duizend acht honderd drie en zeventig, dochter van Albertus (overleden) en van Theresia Delmé.",
                "Oorsprong der inlichtingen: Kerkregister. De tegenwoordige akt is in dubbel hersteld door ons ondergeteekende. De Ambtenaar van den Burgerlijken Stand. (handtekening)"
            ],
            noot: "Voorgedrukt formulier, met de hand ingevuld; lege vakjes zijn weggelaten. Herstelde akte, opnieuw opgemaakt uit het kerkregister; getuigen en handtekeningen ontbreken."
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
                "Anno 1780 octuagesimo, 4 martii, factis tribus proclamationibus praeviis, contraxerunt matrimonium coram me pastore ecclesiae parochialis Sancti Trudonis in Webbecum, cum pleno consensu parentum utraque parte, Petrus Vlaeyen, operarius, natus Halae 6 8bris anni 1753, nunc habitans in Webbecam, et Maria Theresia Commers, nata in Webbecam 6 aprilis anni 1753, habitans cum matre vidua in Webbecam.",
                "Testes sunt Jacobus Bullekens, barbitonsor, habitans Disthemii, et Henricus Lijsis (?), calcearius, habitans in Webbecam. Subsignaverunt contrahentes signo crucis, utpote non scientes scribere. Haec est + signatura Petri Vlaeyen sponsi. Haec est + signatura Mariae Theresiae Commers sponsae. Subsignavit Jacobus Bullekens testis propria manu: Jacobus Bullekens. Haec est + signatura Henrici Lijsis (?) testis non scientis scribere.",
                "Quod attestor, M. Eggen, pastor et parochus."
            ],
            vertaling: "In het jaar 1780, op 4 maart, na drie voorafgaande afkondigingen, zijn voor mij, pastoor van de parochiekerk van Sint-Truiden in Webbekom, met volle toestemming van de ouders van beide kanten, in het huwelijk getreden: Petrus Vlaeyen, arbeider, geboren in Halen op 6 oktober 1753, nu wonend in Webbekom, en Maria Theresia Commers, geboren in Webbekom op 6 april 1753, wonend bij haar moeder, weduwe, in Webbekom. Getuigen zijn Jacobus Bullekens, barbier in Diest, en Henricus Lijsis (?), schoenmaker in Webbekom. Bruid en bruidegom tekenden met een kruisje, omdat ze niet konden schrijven; de barbier tekende zelf. Dat getuig ik, M. Eggen, pastoor.",
            noot: "“8bris” is oktober. Onder de akte staat “utriusque” als verbetering van “utraque parte”. Namen met (?) zijn niet zeker te lezen."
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
        "3:1:3Q9M-CS1Y-VQFS-S": {
            kop: "Doop Barbara, Halen 4 juni 1707",
            taal: "Latijn",
            tekst: [
                "4 junii. Baptizata est Barbara, filia Henrici Vlayen et Christinae Clerx conjugum. Susceptores Franciscus Vlayen et Barbara Vonbergh (?)."
            ],
            vertaling: "4 juni. Gedoopt werd Barbara, dochter van Henricus Vlayen en Christina Clerx, echtelieden. Peter en meter: Franciscus Vlayen en Barbara Vonbergh (?).",
            noot: "Blad 135, rechterbladzijde. Alleen deze akte is uitgeschreven. De familienaam van de meter is niet zeker te lezen."
        },
        "3:1:3Q9M-CS1Y-VQFZ-F": {
            kop: "Doop Jan Franciscus, Halen 21 maart 1710",
            taal: "Latijn",
            tekst: [
                "[21] martii. Baptizatus est Joannes Franciscus, filius Henrici Vlayen et Christinae Klerx conjugum. Susceptores Franciscus Bergmans (?) et Maria Vlemin(x) (?)."
            ],
            vertaling: "21 maart. Gedoopt werd Jan Franciscus, zoon van Henricus Vlayen en Christina Klerx, echtelieden. Peter en meter: Franciscus Bergmans (?) en Maria Vlemin(x) (?).",
            noot: "Blad 150, linkerbladzijde. Alleen deze akte is uitgeschreven. De dag staat in de marge en is half weggevallen; 21 maart volgens de klapper. De familienamen van peter en meter zijn niet zeker te lezen; de naam van de meter loopt tot in de vouw."
        },
        "3:1:3Q9M-CS1Y-VQFQ-K": {
            kop: "Doop Maria Christina, Halen 30 maart 1714",
            taal: "Latijn",
            tekst: [
                "30 martii. Baptizata est Maria Christina, filia Henrici Vlayen et Christinae Clerx conjugum. Susceptores Lambertus Clerx et Maria Vlayen."
            ],
            vertaling: "30 maart. Gedoopt werd Maria Christina, dochter van Henricus Vlayen en Christina Clerx, echtelieden. Peter en meter: Lambertus Clerx en Maria Vlayen.",
            noot: "Blad 170, rechterbladzijde. Alleen deze akte is uitgeschreven."
        },
        "3:1:3Q9M-CS1Y-VQX1-N": {
            kop: "Doop Petrus, Halen 17 juli 1717",
            taal: "Latijn",
            tekst: [
                "17 julii. Baptizatus est Petrus, filius Henrici Vlayen et Christinae Clerckx conjugum. Susceptores Petrus Daelman (?) et Anna Maria Valkiers (?)."
            ],
            vertaling: "17 juli. Gedoopt werd Petrus, zoon van Henricus Vlayen en Christina Clerckx, echtelieden. Peter en meter: Petrus Daelman (?) en Anna Maria Valkiers (?).",
            noot: "Blad 185, linkerbladzijde. Alleen deze akte is uitgeschreven. De familienamen van peter en meter zijn niet zeker te lezen. Op dezelfde bladzijde staat ook de doop van Maria Catharina, dochter van Jan Vlayen en Catharina Ramakers (5 juli 1717)."
        },
        "3:1:3Q9M-CS1Y-VQFS-W": {
            kop: "Begrafenis kind van Jan Vlayen, Halen 2 april 1707",
            taal: "Latijn",
            tekst: [
                "2 aprilis. Infans Joannis Vlayen ab obstetrice baptizatus."
            ],
            vertaling: "2 april. Het kind van Jan Vlayen, door de vroedvrouw gedoopt.",
            noot: "Begraafregister, blad 45, rechterbladzijde. Alleen deze inschrijving is uitgeschreven. Het kind kreeg een nooddoop van de vroedvrouw en stierf kort daarna; een naam staat er niet bij. De klapper heeft hiervan „Vlaeyen Jan, 20 april 1707” gemaakt, alsof Jan zelf begraven werd."
        },
        "3:1:3Q9M-CS1Y-VQXR-X": {
            kop: "Begrafenis Albertus, Halen 17 augustus 1720",
            taal: "Latijn",
            tekst: [
                "1720. 17 augusti sepultus est in coemeterio Albertus Jo[...], [...] sepultus in coemeterio, [...]bat [in] hospitio Joannis Vlaen."
            ],
            vertaling: "1720. Op 17 augustus werd op het kerkhof begraven Albertus Jo[...], [...] in het huis van Jan Vlaen.",
            noot: "Begraafregister, blad 56, linkerbladzijde. Alleen deze inschrijving is uitgeschreven. Het handschrift is slordig: de familienaam van Albertus en het midden van de akte zijn niet zeker te lezen. Duidelijk is dat hij stierf in het „hospitium” (huis, misschien herberg) van Joannes Vlaen. De klapper heeft hiervan „Vlaen Jan, 17 augustus 1720” gemaakt."
        },
        "3:1:3Q9M-CS1Y-VQX1-4": {
            kop: "Begrafenis Joannes Vlaijen, Halen februari 1740",
            taal: "Latijn",
            tekst: [
                "Morte subitanea praeventus in ecclesia sepultus est Joannes Vlaijen, maritus Catharinae Ramakers."
            ],
            vertaling: "Door een plotse dood overvallen, werd in de kerk begraven Jan Vlaijen, man van Catharina Ramakers.",
            noot: "Begraafregister, blad 100, linkerbladzijde. Alleen deze inschrijving is uitgeschreven. De dag staat in de regel erboven en is niet mee uitgeschreven; volgens de klapper 27 februari 1740. Hij kreeg dus de laatste sacramenten niet, maar werd wel in de kerk begraven."
        },
        "3:1:3Q9M-CS1Y-VQXT-Z": {
            kop: "Dopen Vlayen, Halen 1738",
            taal: "Latijn",
            tekst: [
                "1738. Baptizatus est Joannes Franciscus, filius Francisci Vlayen et Elisabethae Clemens conjugum. Susceptores Franciscus Vlayen et Anna Maria Vlayen.",
                "9 8bris. Baptizatus est Henricus, filius Francisci Vlayen et Joannae Kimps conjugum. Susceptores Petrus Vlayen et Elizabeth Vlayen.",
                "17 8bris. Baptizata est Maria Catharina, filia Joannis Vlayen et Catharinae Neutjens conjugum. Susceptores Bartholomeus Neutjens et Maria Catharina Vlayen."
            ],
            vertaling: "1738. Gedoopt werd Jan Franciscus, zoon van Franciscus Vlayen en Elisabeth Clemens, echtelieden; peter en meter Franciscus Vlayen en Anna Maria Vlayen. – 9 oktober. Gedoopt werd Henricus, zoon van Franciscus Vlayen en Joanna Kimps, echtelieden; peter en meter Petrus Vlayen en Elizabeth Vlayen. – 17 oktober. Gedoopt werd Maria Catharina, dochter van Jan Vlayen en Catharina Neutjens, echtelieden; peter en meter Bartholomeus Neutjens en Maria Catharina Vlayen.",
            noot: "Doopregister, bladen 252–253. Alleen deze drie akten zijn uitgeschreven. De eerste staat bovenaan het jaar 1738 op de linkerbladzijde; de dag staat in de kantlijn en is niet mee uitgeschreven. Er zijn in deze jaren twee getrouwde Franciscus Vlayens in Halen: Jan Franciscus (1709), zoon van Franciscus en Margareta Roets, met Elisabeth Clemens, en vermoedelijk Jan Franciscus (1710), zoon van Henricus en Christina Clercx, met Joanna Kimps. Dat de tweede een zoon Henricus noemde, past bij die afstamming."
        },
        "3:1:3Q9M-CS1Y-VQXY-Q": {
            kop: "Doop Anna Maria, Halen 24 februari 1743",
            taal: "Latijn",
            tekst: [
                "24 febr. Baptizata est Anna Maria, filia Petri Vlayen et Barbarae Van der Meulen conjugum. Susceptores Petrus Vlayen et Anna Maria Vlayen."
            ],
            vertaling: "24 februari. Gedoopt werd Anna Maria, dochter van Petrus Vlayen en Barbara Van der Meulen, echtelieden. Peter en meter: Petrus Vlayen en Anna Maria Vlayen.",
            noot: "Doopregister, blad 264, linkerbladzijde. Alleen deze akte is uitgeschreven."
        },
        "3:1:3Q9M-CS1Y-PCLY": {
            kop: "Doop Petrus Franciscus, Halen 31 mei 1746",
            taal: "Latijn",
            tekst: [
                "31 Maij. Baptizatus est Petrus Franciscus, filius Petri Vlayen et Barbarae Van der Meilen conjugum. Susceptores sunt Franciscus Lambrecht et Joanna Kimps."
            ],
            vertaling: "31 mei. Gedoopt werd Petrus Franciscus, zoon van Petrus Vlayen en Barbara Van der Meilen, echtelieden. Peter en meter: Franciscus Lambrecht en Joanna Kimps.",
            noot: "Doopregister 1744 en volgende, blad 10, onderaan de linkerbladzijde. Alleen deze akte is uitgeschreven. Franciscus Lambrechts was getrouwd met Christina Vlayen, Joanna Kimps met Franciscus Vlayen; dat maakt het waarschijnlijk dat vader Petrus de zoon van Henricus Vlayen en Christina Clercx was (gedoopt 1717)."
        },
        "3:1:3Q9M-CS1Y-PCLJ": {
            kop: "Doop Maria Elisabeth, Halen 1 december 1746",
            taal: "Latijn",
            tekst: [
                "j: Xbris. Baptizata est Maria Elisabetha Vlaijen, filia Francisci et Elisabethae Clemens conjugum. Susceptores sunt Petrus Vlaijen et Maria Catharina Vleminx."
            ],
            vertaling: "1 december. Gedoopt werd Maria Elisabeth Vlaijen, dochter van Franciscus en Elisabeth Clemens, echtelieden. Peter en meter: Petrus Vlaijen en Maria Catharina Vleminx.",
            noot: "Doopregister 1744 en volgende, blad 11, rechterbladzijde. Alleen deze akte is uitgeschreven. Op de linkerbladzijde staat ook de doop van Anna Maria, dochter van Jan Vlaeyen en Catharina Neutiens (oktober 1746; peter Joannes Alaerts, meter Anna Maria Neutiens)."
        },
        "3:1:3Q9M-CS1Y-PZ7V": {
            kop: "Doop Maria Catharina, Halen 2 juli 1750",
            taal: "Latijn",
            tekst: [
                "2 Julij baptizata est Maria Catharina, filia Petri Vlaeyen et Valentinae Benignae Mariae Steeghmans conjugum. Susceptores sunt Maria Catharina Vlaeyen et Henricus Steeghmans."
            ],
            vertaling: "2 juli. Gedoopt werd Maria Catharina, dochter van Petrus Vlaeyen en Valentina Benigna Maria Steeghmans, echtelieden. Peter en meter: Maria Catharina Vlaeyen en Henricus Steeghmans.",
            noot: "Doopregister 1744 en volgende, blad 39, onderaan de linkerbladzijde. Alleen deze akte is uitgeschreven. Op de rechterbladzijde is op 22 oktober 1750 een Adrianus Vlaeijen peter, samen met Maria van Laer."
        },
        "3:1:3Q9M-CS1Y-PZQL": {
            kop: "Doop Petrus, Halen 25 februari 1751",
            taal: "Latijn",
            tekst: [
                "25 Februarij baptizatus est Petrus Vlaeyen, filius Joannis et Mariae Smekens conjugum. Susceptores sunt Petrus Loyx et Anna Catharina Neutiens."
            ],
            vertaling: "25 februari. Gedoopt werd Petrus Vlaeyen, zoon van Jan en Maria Smekens, echtelieden. Peter en meter: Petrus Loyx en Anna Catharina Neutiens.",
            noot: "Doopregister 1744 en volgende, blad 44, rechterbladzijde (de klapper zegt blad 41). Alleen deze akte is uitgeschreven. De ouders waren pas op 5 februari getrouwd. Dat een Neutiens meter was, past bij de veronderstelling dat vader Jan eerder met Catharina Neutjens getrouwd was."
        },
        "3:1:3Q9M-CS1Y-PCP6": {
            kop: "Dopen Vlaeyen, Halen november 1752",
            taal: "Latijn",
            tekst: [
                "23 Novembris baptizata est Elisabetha, filia Petri Vlaeijen et Valentinae Benignae Mariae Steegmans conjugum. Susceperunt Gisbertus Vaes et Elisabetha Vlaeijen.",
                "26 Novembris baptizatus est Joannes Franciscus, filius Joannis Vlaeyen et Mariae Smekens conjugum. Susceptores Joannes Franciscus Loyx et Maria Catharina Hendricx."
            ],
            vertaling: "23 november. Gedoopt werd Elisabeth, dochter van Petrus Vlaeijen en Valentina Benigna Maria Steegmans, echtelieden; peter en meter Gisbertus Vaes en Elisabeth Vlaeijen. – 26 november. Gedoopt werd Jan Franciscus, zoon van Jan Vlaeyen en Maria Smekens, echtelieden; peter en meter Jan Franciscus Loyx en Maria Catharina Hendricx.",
            noot: "Doopregister 1744 en volgende, bladen 57–58. Alleen deze twee akten zijn uitgeschreven. “Valentinae” staat er boven de regel bijgeschreven; daaronder is een eerste “valentinae” doorgehaald."
        },
        "3:1:3Q9M-CS1Y-PCKD": {
            kop: "Doop Maria Benigna, Halen 5 maart 1755",
            taal: "Latijn",
            tekst: [
                "5 Martij baptizata est Maria Benigna Vlaeijen, filia Petri et Valentinae Mariae Benignae Steeghmans conjugum. Susceperunt Petrus Loyx et Elisabetha Vaes."
            ],
            vertaling: "5 maart. Gedoopt werd Maria Benigna Vlaeijen, dochter van Petrus en Valentina Maria Benigna Steeghmans, echtelieden. Peter en meter: Petrus Loyx en Elisabeth Vaes.",
            noot: "Doopregister 1744 en volgende, blad 80, rechterbladzijde. Alleen deze akte is uitgeschreven. Petrus Loyx was ook peter bij het eerste kind van Jan Vlaeyen en Maria Smekens (1751), en op de linkerbladzijde van dit blad is hij peter samen met Maria Catharina Vlaeijen."
        },
        "3:1:3Q9M-CS1Y-PCNX": {
            kop: "Doop Valentina Benigna Maria, Halen 8 augustus 1764",
            taal: "Latijn",
            tekst: [
                "8va Augusti baptizata est Valentina Benigna Maria Vlaeyen, filia Joannis et Annae Mariae Smekens conjugum. Susceptores sunt Georgius Bernardus Saels et Valentina Benigna Maria Steeghmans."
            ],
            vertaling: "8 augustus. Gedoopt werd Valentina Benigna Maria Vlaeyen, dochter van Jan en Anna Maria Smekens, echtelieden. Peter en meter: Georgius Bernardus Saels en Valentina Benigna Maria Steeghmans.",
            noot: "Doopregister 1744 en volgende, blad 162, rechterbladzijde. Alleen deze akte is uitgeschreven. Het kind kreeg de volledige naam van haar meter, de vrouw van Petrus Vlaeyen. Dat wijst erop dat Jan en Petrus broers waren."
        },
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
            noot: "Deze doopdatum staat ook in de huwelijksakte van 1780 in Webbekom: “natus Halae 6 8bris anni 1753”."
        },

        /* ---------- Assent, overlijdensakten (de link op de site wijst naar het indexrecord 1:1:...); Sint-Joris-Weert 1889; klappers Halen en Herk-de-Stad ---------- */
        "1:1:X9RT-893Y": {
            kop: "Overlijdensakte nr. 1, Assent 1940",
            taal: "Nederlands",
            tekst: [
                "Akte van overlijden nr. 1.",
                "Ten jare duizend negenhonderd veertig, den achtsten Januari, om elf ure voormiddag, zijn vóór Ons Reniers August, Burgemeester, Ambtenaar van den Burgerlijken Stand der Gemeente Assent, Arrondissement Leuven, Provincie Brabant, verschenen Vlaeyen Louis Medard, oud drie en dertig jaren, beroep fabriekwerker, wonende Assent, vader van den overledene, en Vansweevelt Florentina, oud drie en veertig jaren, beroep vroedvrouw, te Assent wonende, geen bloedverwant van den overledene, dewelke ons verklaard hebben dat op achtsten Januari om vier ure voormiddag te Assent in eene woning gelegen ter plaatse Mierenberg overleden is: Vlaeyen Theofiel Felix, zonder beroep, wonende te Assent, geboren te Assent den twaalfden Maart duizend negenhonderd negen en dertig, zoon van Vloeyen Louis Medard, fabriekwerker, en van dezes echtgenote Baens Maria Bertha, zonder beroep, beiden wonende te Assent.",
                "Na voorlezing dezer akte ontvangen te hebben, hebben de comparanten met ons geteekend. Vlaeyen Louis Medar(d), (handtekening van de tweede getuige). De Ambtenaar, A. Reniers."
            ],
            noot: "Voorgedrukt formulier, met de hand ingevuld. Het beroep van de vader staat er de eerste keer moeilijk leesbaar; de tweede keer duidelijk “fabriekwerker”. Bij Theofiel heet de vader eerst Vlaeyen, verderop Vloeyen."
        },
        "1:1:X9RT-ZKGJ": {
            kop: "Overlijdensakte nr. 2, Assent 1937",
            taal: "Nederlands",
            tekst: [
                "Akte van overlijden nr. 2.",
                "Ten jare duizend negenhonderd zeven en dertig, den vierden Januari, om elf ure voormiddag, zijn vóór Ons Reniers Auguste, Burgemeester, Ambtenaar van den Burgerlijken Stand der Gemeente Assent, Arrondissement Leuven, Provincie Brabant, verschenen Vlaeyen Louis Medard, oud dertig jaren, beroep landbouwer, wonende Assent, vader van de overledene, en Vanhove Alphonsus Eduardus, oud negen en vijftig jaren, beroep landbouwer, te Assent wonende, geen bloedverwant van de overledene, dewelke ons verklaard hebben dat op derden Januari om tien ure voormiddag te Assent in eene woning gelegen ter plaatse Mierenberg overleden is: Vlaeyen Gerarda, zonder beroep, wonende te Assent, geboren te Assent den zevenden Juni duizend negenhonderd zes en dertig, dochter van Vlaeyen Louis Medard en van Baens Maria Bertha, echtgenooten, landbouwers, wonende te Assent.",
                "Na voorlezing dezer akte ontvangen te hebben, hebben de comparanten met ons geteekend. Vlaeyen Louis Medard, A. Vanhove. De Ambtenaar, A. Reniers."
            ],
            noot: "Voorgedrukt formulier, met de hand ingevuld."
        },
        "1:1:X9RT-89C4": {
            kop: "Overlijdensakte nr. 16, Assent 1940",
            taal: "Nederlands",
            tekst: [
                "Akte van overlijden nr. 16.",
                "Ten jare duizend negenhonderd veertig, den vijf en twintigsten Juni, om drie ure namiddag, zijn vóór Ons Reniers August, Burgemeester, Ambtenaar van den Burgerlijken Stand der Gemeente Assent, Arrondissement Leuven, Provincie Brabant, verschenen Vlaeyen Louis Medard, oud drie en dertig jaren, beroep landbouwer, wonende Assent, vader van den overledene, en Commers Augustinus, oud drie en dertig jaren, beroep landbouwer, te Assent wonende, geen bloedverwant van den overledene, dewelke ons verklaard hebben dat op vijf en twintigsten Juni om twee ure voormiddag te Assent in eene woning gelegen Mierenberg overleden is: Vloeyen André Frans Irene, zonder beroep, wonende te Assent, geboren te Assent den drie en twintigsten April duizend negenhonderd veertig, zoon van Vloeyen Louis Medard en van Baens Maria Bertha, echtgenooten, landbouwers, wonende te Assent.",
                "Na voorlezing dezer akte ontvangen te hebben, hebben de comparanten met ons geteekend. Vlaeyen Louis Medar(d), August Commers. De Ambtenaar, A. Reniers."
            ],
            noot: "Voorgedrukt formulier, met de hand ingevuld. In de akte heet het kind Vloeyen; de vader tekent zelf Vlaeyen."
        },
        "3:1:9392-C931-M": {
            kop: "Huwelijksakte nr. 6, Sint-Joris-Weert 1889",
            taal: "Nederlands",
            tekst: [
                "Huwelijksakt n° 6.",
                "Ten jare duizend acht honderd negen en tachtig, den dertienden der maand Julie, zijn te St Joris-Weert, door het huwelijk vereenigd: Augustinus Peeters, geboren te Meldert den vijfden der maand November duizend acht honderd een en zestig, zoon van Albertus Peeters en van Veronica Proti;",
                "En Joanna Jena, geboren te St Joris-Weert, dochter van Albertus en van Maria Theresia Delmé.",
                "Oorsprong der inlichtingen: Kerkregister.",
                "De tegenwoordige akt is in dubbel hersteld door ons ondergeteekende, de Ambtenaar van den Burgerlijken Stand. (handtekening)"
            ],
            noot: "Voorgedrukt formulier, met de hand ingevuld; lege vakjes zijn weggelaten. Herstelde akte, opnieuw opgemaakt uit het kerkregister; daarom staan de ouders van de bruidegom er verkeerd in (eigenlijk Hubertus Peeters en Veronica Rotti)."
        },
        "3:1:3Q9M-CS1Y-KHB7-7": {
            kop: "Doopklapper Halen, Vlaen – Vlayen",
            taal: "Nederlands (klapper)",
            tekst: [
                "Vlaen Petrus · Jan · Muees Maria · 14 mei 1673 · 66",
                "Vlaen Nicolaes · Jan · (naamloos) Catharina · 25 mei 1608 · 24",
                "Vlaen Jan en Oda (tweeling) · Georgius · (naamloos) Joanna · 8 juny 1595 · 248",
                "Vlaen Catharina · Georgius · (naamloos) · 15 april 1592 · 3",
                "Vlaeyen Henricus · Franciscus · Clemens Elisabeth · 19 7ber 1744 · 268",
                "Vlaeyen Maria Benigna · Petrus · Steeghmans Valentina Maria · 5 maart 1755 · 80",
                "Vlaeyen Maria Elisabeth · Jan · Smekens Maria · 20 maart 1755 · 81",
                "Vlaeyen Maria Catharina · Petrus · Steeghmans Benigna Valentina · 2 july 1750 · 39",
                "Vlaeyen Maria Catharina · Franciscus · Clemens Maria Elisabeth · 7 april 1750 · 36",
                "Vlaeyen Petrus · Joannes · Smekens Maria · 25 febr. 1751 · 41",
                "Vlaeyen Anna Gertrudis · Jan · Neutiens Catharina · 25 july 1744 · 267",
                "Vlaeyen Joanna Maria · Henricus · Verheven Maria Catharina · 13 febr. 1771 · 217",
                "Vlaeyen Maria Agnes · Henricus · Verheven Catharina · 30 Xber 1773 · 233",
                "Vlaeyen Maria Elisabeth · Franciscus · Clemens Elisabeth · 1 Xber 1745 · 13",
                "Vlaeyen Petrus · Petrus · Saels Maria Elisabeth · 6 8ber 1753 · 65",
                "Vlaeyen Anna Maria · Joannes · Neutiens Catharina · 17 8ber 1746 · 12",
                "Vlaeyen Jan Franciscus · Franciscus · Clemens Elisabeth · 31 maart 1753 · 61",
                "Vlaeyen Elisabeth · Petrus · Steeghmans Valentina Benigna · 23 9ber 1752 · 57",
                "Vlaeyen Jan Franciscus · Jan · Smekens Maria · 26 9ber 1752 · 58",
                "Vlaeyen Maria Catharina · Petrus · Saels Elisabeth · 30 7ber 1762 · 149",
                "Vlaeyen Henricus · Jan · Gypen Helena · 31 july 1767 · 192",
                "Vlaeyen Barbara · Petrus · Steeghmans Valentina Benigna · 7 8ber 1763 · 159",
                "Vlaeyen Georgius · Petrus · Saels Elisabeth · 2 9ber 1747 · 21",
                "Vlaeyen Lucia · Henricus · Vereven Maria Catharina · 28 mei 1772 · 223",
                "Vlaeyen Anna Gertrude · Petrus · Saels Elisabeth · 24 feb. 1750 · 34",
                "Vlaeyen Simon Petrus · Henricus · Goffins Maria Catharina · 10 aug. 1776 · 250",
                "Vlaeyen Anna Elisabeth · Petrus · Saels Elisabeth · 29 maart 1757 · 97",
                "Vlaeyen Petrus Franciscus · Henricus · Vreven Maria Catharina · 5 april 1769 · 205",
                "Vlaeyen Simon · Jan · Gypen Helena · 2 mei 1769 · 205",
                "Vlaeyen Joanna · Jan · Meus Maria · 24 8ber 1667 · 220",
                "Vlaeyen Valentina Benigna Maria · Jan · Smekens Anna Maria · 8 aug. 1764 · 162",
                "Vlaeyen Franciscus · Jan · Mieuws Maria · 5 mei 1675 · 76",
                "Vlaeyen Elisabeth · Jan · Vanderwaerden Catharina · 11 jan. 1614 · 58",
                "Vlaeyen Joanna · Jan (onwettig) · Schaens Margareta · 4 mei 1617 · 78",
                "Vlaeyen Catharina · Jan · Vanderwaerden Catharina · 5 juny 1618 · 85",
                "Vlaeyen Maria Magdalena · Henricus · Vereven Anna Catharina · 21 aug. 1780 · 6",
                "Vlaeyen Adriaen · Jan · Vanderwaerden Catharina · 20 feb. 1611 · 40",
                "Vlayen Jan · Jan · Ramakers Catharina · 1 jan. 1704 · 117",
                "Vlayen Anna Elisabeth · Petrus · Bastyns Maria · 17 juny 1719 · 195",
                "Vlayen Jan · Franciscus · Roets Margareta · 9 maart 1706 · 128",
                "Vlayen Henricus · Franciscus · Kimps Joanna · 9 8ber 1738 · 253",
                "Vlayen Maria Catharina · Jan · Neutjens Catharina · 17 8ber 1738 · 253",
                "Vlayen Jan Franciscus · Franciscus · Clemens Elisabeth · 4 jan. 1738 · 252"
            ],
            noot: "Klapper (alfabetische tafel) van het doopregister, in de 19de eeuw opgemaakt. Per regel: kind · vader · moeder · datum van de akte · blad in het boek. Alleen de regels met de familienaam Vlaen/Vlaeyen/Vlayen zijn uitgeschreven; „ (idem) is aangevuld. De datum is de doopdatum zoals de klapper hem geeft; de akte zelf kan afwijken. Het vervolg (meer Vlayen) staat op het volgende beeld."
        },
        "3:1:3Q9M-CS1Y-KHBQ-M": {
            kop: "Doopklapper Halen, Vlayen (vervolg)",
            taal: "Nederlands (klapper)",
            tekst: [
                "Vlayen Anna Maria · Petrus · Vandermeulen Barbara · 24 febr. 1743 · 264",
                "Vlayen Henricus Jan · Franciscus · Clemens Elisabeth · 12 jan. 1742 · 262",
                "Vlayen Jan Henricus · Petrus · Steeghmans Valentina Benigna Maria · 28 8ber 1760 · 133",
                "Vlayen Maria Anna · Jan · Neutjens Catharina · 17 juny 1742 · 263",
                "Vlayen Barbara · Henricus · Clercx Christina · 4 juny 1707 · 135",
                "Vlayen Petrus Franciscus · Petrus · Vandermeulen Barbara · 31 mei 1746 · 10",
                "Vlayen Anna Gertrudis · Jan · Gypen Helena · 2 8ber 1771 · 219",
                "Vlayen Jan Franciscus · Henricus · Klercx Christina · 21 maart 1710 · 150",
                "Vlayen Godefridus Adrianus · Jan · Ramakers Catharina · 26 Xber 1709 · 148",
                "Vlayen Thomas Jan · Jan · Ramakers Catharina · 5 9ber 1699 (?) · 90",
                "Vlayen Jan · Franciscus · Raets Margareta · 15 april 1700 · 92",
                "Vlayen Maria · Franciscus · Raets Margareta · 6 febr. 1702 · 105",
                "Vlayen Michael · Henricus · Vereven Catharina · 24 Xber 1775 · 247",
                "Vlayen Maria Elisabeth · (onwettig; Botten Guillelmus vader verklaard) · Vlayen Anna Gertrudis · 23 juny 1777 · 257",
                "Vlayen Jan Franciscus · Petrus · Steeghmans Valentina Benigna · 20 juny 1758 · 110",
                "Vlayen Petrus · Henricus · Vereven Catharina · 28 juny 1777 · 257",
                "Vlayen Guilelmus · Jan · Smekens Maria · 27 feb. 1760 · 126",
                "Vlayen Anna Catharina · Jan · Smekens Maria · 3 9ber 1757 · 101",
                "Vlayen Adrianus · Petrus · Saels Elisabeth · 16 april 1760 · 128",
                "Vlayen Jan Baptiste · Franciscus · Clemens Elisabeth · 9 9ber 1740 · 259",
                "Vlayen Godefridus Adrianus · Jan · Neutjens Catharina · 7 8ber 1740 · 259",
                "Vlayen Elisabeth · Franciscus · Loyen Maria · 12 9ber 1688 · 32",
                "Vlayen Adrianus · Franciscus · Loyen Maria · 31 maart 1686 · 19",
                "Vlayen Petrus · Henricus · Clerckx Christina · 17 july 1717 · 185",
                "Vlayen Joanna Elisabeth · Franciscus · Clemens Elisabeth · 22 Xber 1735 · 246",
                "Vlayen Elisabeth · Jan · Neutjens Catharina · 17 Xber 1736 · 249",
                "Vlayen Petrus · Petrus · Bastyns Maria · 9 [maand niet ingevuld] 1716 · 180",
                "Vlayen Elisabeth · Jan · Ramakers Catharina · 16 9ber 1713 · 167",
                "Vlayen Jan Franciscus · Franciscus · Raets Margareta · 16 maart 1709 · 144",
                "Vlayen Maria Christina · Henricus · Clercx Christina · 30 maart 1714 · 170",
                "Vlayen Maria · Petrus · Bastyns Maria · 17 Xber 1713 · 168",
                "Vlayen Walterus · Petrus · Bastyns Maria · 11 maart 1718 · 189",
                "Vlayen Petrus · Jan · Ramakers Catharina · 9 juny 1720 · 199",
                "Vlayen Maria Catharina · Jan · Ramakers Catharina · 5 july 1717 · 185",
                "Vlayen Maria · Jan · Mieuws Maria · 16 jan. 1678 · 90",
                "Vlayen Anna Maria · Petrus · Van Blerccom Elisabeth · 10 juny 1778 · 13",
                "Vlayen Anna Elisabeth · Adrianus · Janssens Catharina · 16 april 1792 · 96",
                "Vlayen Paulus · Adrianus · Janssens Catharina · 11 juny 1795 · 111",
                "Vlayen Henricus · Jan · Meeuws Maria · 4 febr. 1670 · 237",
                "Vlayen Jan · Franciscus · Loyckx Anna Maria · 29 april 1780 · 8",
                "Vlayen Andreas · Jan · Meens Maria · 26 april 167? (laatste cijfer onzeker) · 54",
                "Vlayen Margareta · Gisbertus · Fooriers (?) Elisabeth · 19 febr. 1654 · 142",
                "Vlayens Gisbertus · Jan · Marien Gertrude · 28 jan. 1627 · 125",
                "Vlayens Guilelmus · Adrianus · Janssens Catharina · 23 mei 1794 · 106",
                "Vlayens Joanna · Jan · Geeraerts Maria · 12 mei 1622 · 108"
            ],
            noot: "Klapper (alfabetische tafel) van het doopregister, in de 19de eeuw opgemaakt. Per regel: kind · vader · moeder · datum van de akte · blad in het boek. Alleen de regels met de familienaam Vlaen/Vlaeyen/Vlayen zijn uitgeschreven; „ (idem) is aangevuld. De datum is de doopdatum zoals de klapper hem geeft; de akte zelf kan afwijken. Bij Petrus (1716) staat in de klapper geen maand; de doopakte zelf geeft 9 mei 1716."
        },
        "3:1:3Q9M-CSYT-F3RZ-L": {
            kop: "Huwelijk Henricus Vlaeijen en Maria Catharina Vreven, Halen 17 mei 1763",
            taal: "Latijn",
            tekst: [
                "17 maij factis tribus proclamationibus matrimonio juncti sunt Henricus Vlaeijen et Maria Catharina Vreven coram me C. Van Stalle, pastore Halensi, praesentibus testibus Francisco Vreven et Francisco Van Ham."
            ],
            vertaling: "17 mei. Na drie afkondigingen werden in het huwelijk verbonden Henricus Vlaeijen en Maria Catharina Vreven, voor mij, C. Van Stalle, pastoor van Halen, in aanwezigheid van de getuigen Franciscus Vreven en Franciscus Van Ham.",
            noot: "Huwelijksregister 1745–1778, blad 63. Alleen deze akte is uitgeschreven. De ouders worden niet genoemd."
        },
        "3:1:3Q9M-CSYT-F3RZ-D": {
            kop: "Huwelijk Henricus Vlayen en Maria Catharina Goffins, Halen 18 februari 1776",
            taal: "Latijn",
            tekst: [
                "18 feb. factis tribus proclamationibus ordinariis matrimonio juncti sunt Henricus Vlayen et Maria Catharina Goffins ex M[…]vele (?), testibus Francisco Vlayen et Antonio Clement, coram Petro Josepho van Bever, coadjutore Halensi, ex speciali mea commissione, quod attestor P. J. vander Smissen, proprius parochus utriusque."
            ],
            vertaling: "18 februari. Na de drie gewone afkondigingen werden in het huwelijk verbonden Henricus Vlayen en Maria Catharina Goffins uit M…vele (?), met als getuigen Franciscus Vlayen en Antonius Clement, voor Petrus Josephus van Bever, onderpastoor van Halen, in mijn bijzondere opdracht. Dat getuig ik, P. J. vander Smissen, eigen pastoor van beiden.",
            noot: "Huwelijksregister 1745–1778, blad 77. Alleen deze akte is uitgeschreven. Linkerbladzijde. De herkomst van de bruid is niet zeker te lezen. Onder de akte staat een visitatienota van de aartspriester, 23 april 1778."
        },
        "3:1:3Q9M-CSYT-F3RZ-7": {
            kop: "Huwelijk Guilielmus Botten en Anna Gertrudis Vlayen, Halen 2 augustus 1777",
            taal: "Latijn",
            tekst: [
                "2 Augusti factis tribus proclamationibus ordinariis matrimonio juncti sunt Guilielmus Botten et Anna Gertrudis Vlayen, coram testibus Georgio Bernardo Neutiens et Waltero Bernardo Liessens et me Petro Jacobo van der Smissen, proprio parocho utriusque."
            ],
            vertaling: "2 augustus. Na de drie gewone afkondigingen werden in het huwelijk verbonden Guilielmus Botten en Anna Gertrudis Vlayen, voor de getuigen Georgius Bernardus Neutiens en Walterus Bernardus Liessens en voor mij, Petrus Jacobus van der Smissen, eigen pastoor van beiden.",
            noot: "Huwelijksregister 1745–1778, blad 80. Alleen deze akte is uitgeschreven. Onderaan de rechterbladzijde. Zes weken eerder was hun dochter Maria Elisabeth gedoopt. Anna Gertrudis was vermoedelijk de dochter van Petrus Vlaeyen en Elisabeth Saels (1750): bij haar tweede dochter, in 1779, was haar broer Petrus uit Webbekom peter."
        },
        "3:1:3Q9M-CSYT-F3RZ-W": {
            kop: "Huwelijk Christianus Vaes en Maria Catharina Vlaeyen, Halen 29 september 1778",
            taal: "Latijn",
            tekst: [
                "29 7bris factis tribus proclamationibus ordinariis et habita dispensatione in 2do gradu aequali lineae collateralis, quoque in 4to gradu lineae collateralis aequali consanguinitatis, matrimonio juncti sunt Christianus Vaes ex Mu[…]cum (?) et Maria Catharina Vlaeyen, testibus Francisco Vlaeyen et Joanne Vaes, coram me Petro Jacobo vander Smissen, proprio parocho sponsae."
            ],
            vertaling: "29 september. Na de drie gewone afkondigingen, en na dispensatie voor bloedverwantschap in de tweede gelijke graad van de zijlijn en ook in de vierde gelijke graad van de zijlijn, werden in het huwelijk verbonden Christianus Vaes uit Mu…cum (?) en Maria Catharina Vlaeyen, met als getuigen Franciscus Vlaeyen en Joannes Vaes, voor mij, Petrus Jacobus vander Smissen, eigen pastoor van de bruid.",
            noot: "Huwelijksregister 1745–1778, blad 84. Alleen deze akte is uitgeschreven. 7bris is september. De tweede graad in de zijlijn betekent dat bruid en bruidegom volle neef en nicht waren. De herkomst van de bruidegom is niet zeker te lezen."
        },
        "3:1:3Q9M-CS1Y-PZTJ": {
            kop: "Doop Petrus Franciscus, Halen 5 april 1769",
            taal: "Latijn",
            tekst: [
                "5 aprilis baptizatus est Petrus Franciscus Vlaeijen, filius Henrici et Mariae Catharinae Vreven conjug[um]. Susceperunt Petrus Kims et Barbara Vreven."
            ],
            vertaling: "5 april. Gedoopt werd Petrus Franciscus Vlaeijen, zoon van Henricus en Maria Catharina Vreven, echtelieden. Peter en meter: Petrus Kims en Barbara Vreven.",
            noot: "Doopregister 1744 en volgende, blad 205. Alleen deze akte is uitgeschreven. Linkerbladzijde. Kims is dezelfde familie als Kimps, de familie van Henricus’ moeder Joanna."
        },
        "3:1:3Q9M-CS1Y-PZPV": {
            kop: "Doop Joanna Maria, Halen 13 februari 1771",
            taal: "Latijn",
            tekst: [
                "13 feb. Baptizata est Joanna Maria Vlaeijen, filia Henrici et Mariae Catharinae Verheven conjugum. Susceptores Paulus Bams (?) et Joanna Neutiens."
            ],
            vertaling: "13 februari. Gedoopt werd Joanna Maria Vlaeijen, dochter van Henricus en Maria Catharina Verheven, echtelieden. Peter en meter: Paulus Bams (?) en Joanna Neutiens.",
            noot: "Doopregister 1744 en volgende, blad 217. Alleen deze akte is uitgeschreven. Linkerbladzijde. Verheven is een andere schrijfwijze van Vreven."
        },
        "3:1:3Q9M-CS1Y-PZP4": {
            kop: "Doop Lucia, Halen 28 mei 1772",
            taal: "Latijn",
            tekst: [
                "28 maji baptizata est Lucia, filia Henrici Vlaeyen et Mariae Catharinae Vreven conjugum. Susceptores Joannes Foque (?) et Lucia Kims."
            ],
            vertaling: "28 mei. Gedoopt werd Lucia, dochter van Henricus Vlaeyen en Maria Catharina Vreven, echtelieden. Peter en meter: Joannes Foque (?) en Lucia Kims.",
            noot: "Doopregister 1744 en volgende, blad 223. Alleen deze akte is uitgeschreven. Linkerbladzijde. De meter is weer een Kims (Kimps)."
        },
        "3:1:3Q9M-CS1Y-PZRT": {
            kop: "Doop Maria Agnes, Halen 30 december 1773",
            taal: "Latijn",
            tekst: [
                "30 10bris baptizata est Maria Agnes, filia Henrici Vlaeyen et Catharinae Verheven conjugum. Susceptores Guilielmus Kimps et Maria Agnes Sweerts (?)."
            ],
            vertaling: "30 december. Gedoopt werd Maria Agnes, dochter van Henricus Vlaeyen en Catharina Verheven, echtelieden. Peter en meter: Guilielmus Kimps en Maria Agnes Sweerts (?).",
            noot: "Doopregister 1744 en volgende, blad 233. Alleen deze akte is uitgeschreven. Bovenaan de linkerbladzijde. 10bris is december. De familienaam van de meter is niet zeker te lezen."
        },
        "3:1:3Q9M-CS1Y-PZTM": {
            kop: "Doop Michael, Halen 24 december 1775",
            taal: "Latijn",
            tekst: [
                "24 10bris baptizatus est Michael, filius Henrici Vlayen et Catharinae Vreven conjugum. Susceptores Michael van Anrode (?) et Maria Agnes Sweerts (?)."
            ],
            vertaling: "24 december. Gedoopt werd Michael, zoon van Henricus Vlayen en Catharina Vreven, echtelieden. Peter en meter: Michael van Anrode (?) en Maria Agnes Sweerts (?).",
            noot: "Doopregister 1744 en volgende, blad 247. Alleen deze akte is uitgeschreven. Linkerbladzijde. De namen van peter en meter zijn niet zeker te lezen."
        },
        "3:1:3Q9M-CS1Y-PZL8": {
            kop: "Doop Simon Petrus, Halen 10 augustus 1776",
            taal: "Latijn",
            tekst: [
                "10 aug. Baptizatus est Simon Petrus, filius Henrici Vlaeyen et Mariae Catharinae Goffins ex Mirvele (?) conjugum. Susceptores Simon Petrus Clemens et Elizabetha Goffins."
            ],
            vertaling: "10 augustus. Gedoopt werd Simon Petrus, zoon van Henricus Vlaeyen en Maria Catharina Goffins uit Mirvele (?), echtelieden. Peter en meter: Simon Petrus Clemens en Elisabeth Goffins.",
            noot: "Doopregister 1744 en volgende, blad 250. Alleen deze akte is uitgeschreven. Rechterbladzijde. De peter Clemens wijst naar het gezin van Franciscus Vlayen en Elisabeth Clemens. In dezelfde jaren liet de andere Henricus kinderen dopen met Maria Catharina Vreven."
        },
        "3:1:3Q9M-CS1Y-PZLQ": {
            kop: "Dopen Vlayen, Halen juni 1777",
            taal: "Latijn",
            tekst: [
                "23 junii baptizata est Maria Elizabetha, filia naturalis Annae Gertrudis Vlayen; patrem se mihi professus est Guilielmus Botten. Susceptores Paulus Dittelhof et Anna Elizabetha Vlayen. Proles praedicta legitimata est per matrimonium subsecutum Halae 2da augusti 1777.",
                "28 junii baptizatus est Petrus filius, filius Henrici Vlayen et Catharinae Verheven conjugum. Susceptores Petrus Vlayen et Catharina Janssens."
            ],
            vertaling: "23 juni. Gedoopt werd Maria Elisabeth, natuurlijke dochter van Anna Gertrudis Vlayen; Guilielmus Botten heeft mij verklaard dat hij de vader is. Peter en meter: Paulus Dittelhof en Anna Elisabeth Vlayen. Het kind is gewettigd door het huwelijk dat volgde, in Halen op 2 augustus 1777. – 28 juni. Gedoopt werd Petrus, zoon van Henricus Vlayen en Catharina Verheven, echtelieden. Peter en meter: Petrus Vlayen en Catharina Janssens.",
            noot: "Doopregister 1744 en volgende, blad 257, linkerbladzijde. Alleen deze twee akten zijn uitgeschreven. De laatste zin is later toegevoegd. De meter Anna Elisabeth was vermoedelijk de zus van Anna Gertrudis. Direct onder de doop van Maria Elisabeth. ‘Filius’ staat er twee keer."
        },
        "3:1:3Q9M-CSYT-F3YR-N": {
            kop: "Doop Anna Maria Botten, Halen 3 februari 1779",
            taal: "Latijn",
            tekst: [
                "3 feb. Baptizata est a me pastore S. Petri oppidi Halensis Anna Maria, hora tertia matutina eadem die Halae nata, filia legitima Guilielmi Botten et Gertrudis Vlayen, incolarum Halensium. Susceptores sunt Petrus Vlayen, habitans in Webbecum, et Anna Elizabetha Botten, habitans in W… (?). Haec est signatura + patris, haec est signatura + susceptoris et haec + susceptricis. Testor P. J. vander Smissen, pastor Halensis."
            ],
            vertaling: "3 februari. Door mij, pastoor van Sint-Pieter in de stad Halen, werd gedoopt Anna Maria, dezelfde dag om drie uur ’s morgens in Halen geboren, wettige dochter van Guilielmus Botten en Gertrudis Vlayen, inwoners van Halen. Peter en meter zijn Petrus Vlayen, wonend in Webbekom, en Anna Elisabeth Botten, wonend in W… (?). Vader, peter en meter tekenden met een kruisje. Dat getuig ik, P. J. vander Smissen, pastoor van Halen.",
            noot: "Doopregister 1779 en volgende, beeld 398 op FamilySearch. In de kantlijn: ‘Anna Maria Botten’ en ‘parentes sunt Halenses’. Petrus Vlayen uit Webbekom is Pierre (1753), die er in 1780 trouwde. Alleen deze akte is uitgeschreven."
        },
        "3:1:3Q9M-CSYT-F3Y5-9": {
            kop: "Doop Adrianus Grommen, Halen 7 mei 1780",
            taal: "Latijn",
            tekst: [
                "7 maji baptizatus est a me pastore ecclesiae S. Petri oppidi Halensis Adrianus, pridie circa septimam vespertinam Halae natus, filius Gerardi Grommen absentis et Elizabethae Vlayen, incolarum Halensium et conjugum. Susceptores sunt Adrianus Vlayen, habitans Halae, et Catharina Grommen, habitans in W… (?). [Ondertekening.] Testor P. J. vander Smissen, pastor praefati loci."
            ],
            vertaling: "7 mei. Door mij, pastoor van Sint-Pieter in de stad Halen, werd gedoopt Adrianus, de vorige dag rond zeven uur ’s avonds in Halen geboren, zoon van Gerardus Grommen, die afwezig was, en Elisabeth Vlayen, inwoners van Halen en echtelieden. Peter en meter zijn Adrianus Vlayen, wonend in Halen, en Catharina Grommen, wonend in W… (?). Dat getuig ik, P. J. vander Smissen, pastoor.",
            noot: "Doopregister 1779 en volgende, beeld 412 op FamilySearch. Volgens de klapper trouwden de ouders op 4 mei 1780, twee dagen voor de geboorte. Alleen deze akte is uitgeschreven."
        },
        "3:1:3Q9M-CSYT-F3YP-C": {
            kop: "Doop Joannes, Halen 29 april 1780",
            taal: "Latijn",
            tekst: [
                "29 aprilis baptizatus est a me pastore ecclesiae S. Petri oppidi Halensis Joannes, eadem die hora tertia vespertina Halae natus, filius Francisci Vlayen absentis et Annae Mariae Loyckx, conjugum incolarum Halensium. Susceptores sunt Antonius Clemens et Maria Josepha Coomans (?), incolae Halenses. [Ondertekening.] Testor P. J. vander Smissen, pastor praefati loci."
            ],
            vertaling: "29 april. Door mij, pastoor van Sint-Pieter in de stad Halen, werd gedoopt Joannes, dezelfde dag om drie uur ’s middags in Halen geboren, zoon van Franciscus Vlayen, die afwezig was, en Anna Maria Loyckx, echtelieden en inwoners van Halen. Peter en meter zijn Antonius Clemens en Maria Josepha Coomans (?), inwoners van Halen. Dat getuig ik, P. J. vander Smissen, pastoor.",
            noot: "Doopregister 1779 en volgende, beeld 411 op FamilySearch. In de huwelijksklapper heet de moeder Roeckx. De peter Clemens wijst naar het gezin van Franciscus Vlayen en Elisabeth Clemens. Alleen deze akte is uitgeschreven."
        },
        "3:1:3Q9M-CSYT-F3T6-X": {
            kop: "Huwelijk Franciscus Vlayen en Anna Maria Roeckx, Halen 9 mei 1779",
            taal: "Latijn",
            tekst: [
                "9 maji factis tribus proclamationibus ordinariis coram me pastore ecclesiae S. Petri in Halen matrimonio juncti sunt Franciscus Vlayen et Anna Maria Roeckx, actualiter habitantes Halenis, sponsa nata et in Wommersom (?), sponsus vero Halenis. Testes sunt Antonius Clement et Henricus Vlayen. Attestantur contrahentes, et haec est ++ eorum signatura non valentium scribere. Attestantur testes: Antonius Clemens, et haec est + signatura Henrici Vlayen non valentis scribere. Testor P. J. vander Smissen, proprius parochus utriusque."
            ],
            vertaling: "9 mei. Na de drie gewone afkondigingen werden voor mij, pastoor van de kerk van Sint-Pieter in Halen, in het huwelijk verbonden Franciscus Vlayen en Anna Maria Roeckx, die nu in Halen wonen; de bruid is geboren in Wommersom (?), de bruidegom in Halen. Getuigen zijn Antonius Clement en Henricus Vlayen. Bruid en bruidegom bevestigen dit met een kruisje, want ze kunnen niet schrijven. De getuigen bevestigen het: Antonius Clemens tekent, Henricus Vlayen zet een kruisje. Dat getuig ik, P. J. vander Smissen, eigen pastoor van beiden.",
            noot: "Huwelijksregister 1779 en volgende, blz. 166, beeld 730 op FamilySearch. In de doopakte van hun zoon Joannes (1780) heet de bruid Loyckx. Antonius Clemens was ook peter van die zoon. Getuige Henricus Vlayen was vermoedelijk de broer van de bruidegom (1744), die in 1776 zelf met Antonius Clement als getuige was getrouwd. De geboorteplaats van de bruid is niet zeker te lezen."
        },
        "3:1:3Q9M-CSYT-F3T6-Q": {
            kop: "Huwelijk Gerardus Grommen en Elisabeth Vlayen, Halen 4 mei 1780",
            taal: "Latijn",
            tekst: [
                "4 maji factis tribus proclamationibus ordinariis matrimonio juncti sunt coram me pastore ecclesiae S. Petri oppidi Halenensis Gerardus Grommen, natus et habitans in W[…] (?), et Elizabetha Vlayen, nata et habitans Halenis. Testes sunt Hubertus Brans et Adrianus Vlayen, habitantes Halenis. Attestantur contrahentes, et ++ haec est eorum signatura non valentium scribere. Attestantur testes: Hubertus Brans, et + haec signatura Adriani Vlayen non valentis scribere. Testor P. J. vander Smissen, proprius parochus sponsae."
            ],
            vertaling: "4 mei. Na de drie gewone afkondigingen werden voor mij, pastoor van de kerk van Sint-Pieter in de stad Halen, in het huwelijk verbonden Gerardus Grommen, geboren en wonend in W… (?), en Elisabeth Vlayen, geboren en wonend in Halen. Getuigen zijn Hubertus Brans en Adrianus Vlayen, inwoners van Halen. Bruid en bruidegom bevestigen dit met een kruisje, want ze kunnen niet schrijven. De getuigen bevestigen het: Hubertus Brans tekent, Adrianus Vlayen zet een kruisje. Dat getuig ik, P. J. vander Smissen, eigen pastoor van de bruid.",
            noot: "Huwelijksregister 1779 en volgende, blz. 169, beeld 733 op FamilySearch. Twee dagen later werd hun zoon Adrianus geboren, met Adrianus Vlayen als peter. Gerardus Grommen was in 1791 op zijn beurt getuige bij het huwelijk van Adrianus. De woonplaats van de bruidegom is niet zeker te lezen."
        },
        "3:1:3Q9M-CSYT-F3TD-Z": {
            kop: "Huwelijk Michael Rutten en Elisabeth Vlayen, Halen 5 juni 1781",
            taal: "Latijn",
            tekst: [
                "5 junii factis tribus proclamationibus ordinariis matrimonio juncti sunt coram me Petro Jacobo vander Smissen, pastore ecclesiae S. Petri oppidi Halenensis, Michael Rutten, natus et habitans in parochia S. Sulpitii Diesthemii, et Elizabetha Vlayen, nata et habitans Halenis. Testes sunt Joannes Jacobus Rutten, habitans Diesthemii in parochia S. Sulpitii, et Franciscus Vlayen, habitans Halenis. Attestantur contrahentes, et ++ est eorum signatura non valentium scribere. Attestantur testes, et ++ est eorum signatura non valentium scribere. Testor et ego P. J. vander Smissen, proprius parochus sponsae."
            ],
            vertaling: "5 juni. Na de drie gewone afkondigingen werden voor mij, Petrus Jacobus vander Smissen, pastoor van de kerk van Sint-Pieter in de stad Halen, in het huwelijk verbonden Michael Rutten, geboren en wonend in de Sint-Sulpitiusparochie in Diest, en Elisabeth Vlayen, geboren en wonend in Halen. Getuigen zijn Joannes Jacobus Rutten, wonend in Diest in de Sint-Sulpitiusparochie, en Franciscus Vlayen, wonend in Halen. Bruid, bruidegom en getuigen bevestigen dit met een kruisje, want ze kunnen niet schrijven. Dat getuig ik, P. J. vander Smissen, eigen pastoor van de bruid.",
            noot: "Huwelijksregister 1779 en volgende, blz. 172, beeld 736 op FamilySearch. Diesthemium is Diest. Deze Elisabeth is niet dezelfde als de vrouw van Gerardus Grommen, want die leefde in 1791 nog. Getuige Franciscus Vlayen wijst naar het gezin van Franciscus Vlayen en Elisabeth Clemens; vermoedelijk was de bruid hun dochter Maria Elisabeth (1746)."
        },
        "3:1:3Q9M-CSYT-F3TD-G": {
            kop: "Huwelijk Adrianus Vlayen en Catharina Janssens, Halen 14 juni 1791",
            taal: "Latijn",
            tekst: [
                "14 junii factis tribus proclamationibus ordinariis matrimonio juncti sunt Adrianus Vlayen et Catharina Janssens, nati et habitantes Halenenses, coram me pastore ecclesiae parochialis S. Petri oppidi Halenensis. Testes sunt Joannes Janssens et Gerardus Grommen. Attestantur contrahentes et testes, et ++++ est eorum signatura non valentium scribere. Testor et ego P. J. vander Smissen, proprius parochus utriusque."
            ],
            vertaling: "14 juni. Na de drie gewone afkondigingen werden in het huwelijk verbonden Adrianus Vlayen en Catharina Janssens, geboren en wonend in Halen, voor mij, pastoor van de parochiekerk van Sint-Pieter in de stad Halen. Getuigen zijn Joannes Janssens en Gerardus Grommen. Bruid, bruidegom en getuigen bevestigen dit met een kruisje, want ze kunnen niet schrijven. Dat getuig ik, P. J. vander Smissen, eigen pastoor van beiden.",
            noot: "Huwelijksregister 1779 en volgende, blz. 209, beeld 773 op FamilySearch. Getuige Gerardus Grommen was de man van Elisabeth Vlayen; in 1780 was Adrianus peter van hun zoon. Zo wordt waarschijnlijker dat Adrianus en Elisabeth broer en zus waren, kinderen van Petrus Vlaeyen en Elisabeth Saels."
        },
        "3:1:3Q9M-CSYT-F3T7-H": {
            kop: "Huwelijk Reinerus Rulens en Isabella Vlayen, Halen 27 september 1796",
            taal: "Latijn",
            tekst: [
                "Vigesima septima 7bris anni millesimi septingentesimi nonagesimi sexti, factis proclamationibus ordinariis, matrimonio juncti sunt coram me pastore ecclesiae parochialis S. Petri oppidi Halenensis Reinerus Rulens, natus in Gorsem (?), habitans vero […], et Isabella Vlayen, nata et habitans Halenis. Testes sunt Arnoldus Rulens et Joannes Franciscus Vlayen. Testantur contrahentes: Renerius Rulens, Isabella Vlayen (?). Attestantur testes: Ar. Rulens, J. F. Vlaeyen (?). Testor et ego P. J. vander Smissen, Halenis proprius parochus."
            ],
            vertaling: "Op 27 september 1796 werden na de gewone afkondigingen voor mij, pastoor van de parochiekerk van Sint-Pieter in de stad Halen, in het huwelijk verbonden Reinerus Rulens, geboren in Gorsem (?) en wonend in […], en Isabella Vlayen, geboren en wonend in Halen. Getuigen zijn Arnoldus Rulens en Joannes Franciscus Vlayen. Bruid en bruidegom tekenen, en ook de getuigen. Dat getuig ik, P. J. vander Smissen, eigen pastoor in Halen.",
            noot: "Huwelijksregister 1779 en volgende, blz. 226, beeld 790 op FamilySearch. 7bris is september. Het onderste deel van de bladzijde is vaag; de handtekeningen zijn niet zeker te lezen. Isabella is een vorm van Elisabeth. Welke Isabella dit was, weten we niet. Getuige Joannes Franciscus Vlayen was vermoedelijk Franciscus (1753), de man van Anna Maria Roeckx."
        },
        "3:1:3Q9M-CSYT-F3RB-9": {
            kop: "Huwelijk Petrus Vlayen en Anna Elisabetha Vleeminx, Zelk 25 april 1775",
            taal: "Latijn",
            tekst: [
                "Ao 1775 die 25 aprilis factis tribus proclamationibus ordinariis contraxerunt matrimonium Petrus Vlayen et Anna Elisabetha Vleeminx (?) coram me Antonio Stockmans, deservitore parochiae Zelleck, tanquam parocho proprio, praesentibus testibus Henrico van Nerum et Joanne Custermans."
            ],
            vertaling: "In het jaar 1775, op 25 april, sloten na de drie gewone afkondigingen Petrus Vlayen en Anna Elisabetha Vleeminx (?) het huwelijk voor mij, Antonius Stockmans, bedienaar van de parochie Zelk, als hun eigen pastoor, in aanwezigheid van de getuigen Henricus van Nerum en Joannes Custermans.",
            noot: "Parochieregisters Zelk (Halen), huwelijksregister Zelk, blz. 19, akte 15, beeld 841 op FamilySearch. De familienaam van de bruid is niet zeker te lezen. De klapper van Halen schrijft Vleminx en noemt dit het tweede huwelijk van Petrus. Zijn eerste vrouw, Barbara Van der Meulen, was op 10 februari 1775 in Zelk begraven. Anna Elisabetha zelf stierf al op 29 juli 1775."
        },
        "3:1:3Q9M-CSYT-F3TM-6": {
            kop: "Doop Anna Maria, Zelk 10 juni 1778",
            taal: "Latijn",
            tekst: [
                "Anno Domini 1778 die 10 mensis junii baptisata est Anna Maria Vlayen, fil[ia] legit[ima] Petri et Annae [doorgehaald: Margaritae] Elisabethae van Blerccom conjugum. Susceperunt Henricus Lambrechts et Anna Maria Verchoven (?)."
            ],
            vertaling: "In het jaar des Heren 1778, op 10 juni, werd gedoopt Anna Maria Vlayen, wettige dochter van Petrus en Anna Elisabetha van Blerccom, echtelieden. Peter en meter: Henricus Lambrechts en Anna Maria Verchoven (?).",
            noot: "Parochieregisters Zelk (Halen), doopregister Zelk, akte 91, beeld 836 op FamilySearch. De pastoor schreef eerst Margarita als tweede voornaam van de moeder en streepte dat door. In de klapper van Halen staat deze doop als “Vlayen Anna Maria · Petrus · Van Blerccom Elisabeth · 10 juny 1778 · 13”. De naam van de meter is niet zeker te lezen. Anna Elisabetha Vleeminx, met wie Petrus in 1775 trouwde, was in juli 1775 gestorven; deze Anna Elisabetha van Blerccom was zijn derde vrouw; ze waren op 3 juni 1777 in Kortenaken getrouwd."
        },
        "3:1:3Q9M-CSYT-F3RB-R": {
            kop: "Begrafenissen Barbara Vermeulen en Anna Elisabetha Vleminx, Zelk 10 februari en 29 juli 1775",
            taal: "Latijn",
            tekst: [
                "Ao 1775 die decima februarii obiit Barbara Vermeulen ex H[…]len (?), uxor Petri Vlayen, sepulta in coemiterio. — Ao 1775 die vigesima nona julii obiit Anna Elisabetha Vleminx, uxor Petri Vlayen, sepulta in coemiterio."
            ],
            vertaling: "In het jaar 1775, op 10 februari, overleed Barbara Vermeulen uit H…len (?), vrouw van Petrus Vlayen; ze werd op het kerkhof begraven. — In het jaar 1775, op 29 juli, overleed Anna Elisabetha Vleminx, vrouw van Petrus Vlayen; ze werd op het kerkhof begraven.",
            noot: "Parochieregisters Zelk (Halen), begraafregister blad 25, akten 43 en 44, beeld 849 op FamilySearch. Onder de eerste akte is een herhaalde regel doorgestreept. Waar Barbara vandaan kwam, is niet zeker te lezen; misschien Halen. Anna Elisabetha Vleminx stierf drie maanden na haar huwelijk met Petrus. De Anna Elisabetha van Blerccom die in 1778 de moeder van Anna Maria was, was dus een andere vrouw: de derde vrouw van Petrus, met wie hij op 3 juni 1777 in Kortenaken trouwde."
        },
        "3:1:3Q9M-CSYT-F3RV-X": {
            kop: "Begrafenis Petrus Vlayen, Zelk 18 juni 1783",
            taal: "Latijn",
            tekst: [
                "Die decima septima junii anni 1783 circa horam septimam vespertinam, extremis Sanctae Matris Ecclesiae Sacramentis munitus, obiit Petrus Vlayen, incola de Honsum (?) sub Zelck; die vero decima octava ejusdem mensis et anni sepultus est in coemeterio. Quod attestor A. Bernardin."
            ],
            vertaling: "Op 17 juni 1783, rond zeven uur ’s avonds, overleed Petrus Vlayen, inwoner van Honsem (?) onder Zelk, voorzien van de laatste sacramenten van de Heilige Moeder de Kerk. De volgende dag, 18 juni, werd hij op het kerkhof begraven. Dat getuig ik, A. Bernardin.",
            noot: "Parochieregisters Zelk (Halen), begraafregister 1779 en volgende, beeld 905 op FamilySearch. De akte noemt geen vrouw en geen leeftijd. Honsem is een gehucht van Zelk; de plaatsnaam is niet zeker te lezen. De klapper van Halen heeft een Petrus Vlaeyen met “15 juni 1780”. In het begraafregister van Halen staat in juni 1780 geen Petrus, en in Zelk ontbreken de begrafenissen van januari tot september 1780; misschien is het deze akte, verkeerd overgenomen. Dat dit Petrus (1717) is, is waarschijnlijk maar niet bewezen: hij woonde in Zelk en is de enige Petrus Vlayen die we daar kennen."
        },
        "3:1:3Q9M-CSRN-QSLW-1": {
            kop: "Huwelijk Petrus Vlayen en Elisabeth van Blercom, Kortenaken 3 juni 1777",
            taal: "Latijn",
            tekst: [
                "3 junii [1777]. Matrimonio juncti sunt Petrus Vlayen et Elisabetha van Blercom, testibus R. D. Capellano et Petro Lambrechts (?) coram [me …]."
            ],
            vertaling: "3 juni 1777. In het huwelijk werden verbonden Petrus Vlayen en Elisabeth van Blercom. Getuigen waren de eerwaarde heer kapelaan en Petrus Lambrechts (?), voor [mij …].",
            noot: "Parochieregisters Kortenaken, beeld 489 op FamilySearch. Huwelijksregister Kortenaken, akte 527. Het jaar staat bij de vorige akte (12 januari 1777). Het einde van de regel is niet mee uitgesneden. De naam van de tweede getuige is niet zeker te lezen; misschien Lambrechts, net als Henricus Lambrechts, de peter van hun dochter Anna Maria in 1778. Op de oudere film van dit register (DGS 008190876, beeld 335) ligt een losse brief over deze bladzijde; deze uitsnede komt van de film DGS 008305466."
        },
        "3:1:3Q9M-CS1Y-KCSK-Q": {
            kop: "Huwelijksklapper Halen, Vlaen – Vlayen",
            taal: "Nederlands (klapper)",
            tekst: [
                "Vlaen Helena · Indedyckstraet Leonardus · 15 8ber 1608 · 251",
                "Vlaen Maria · Elsen Jacobus · 21 8ber 1603 · 252",
                "Vlaeyen Henricus · Goffyns Maria Catharina · 18 febr. 1776 · 77",
                "Vlaeyen Maria · Ravaux Hubertus · 24 jan. 1621 · 227",
                "Vlaeyen Maria · Verstrepen Adrianus · 7 jan. 1755 · 32",
                "Vlaeyen Maria Catharina · Vaes Christianus · 29 7ber 1778 · 84",
                "Vlaeyen Elisabeth · Bullekens Petrus · 26 april 1752 · 20",
                "Vlaeyen Jan · Smekens Maria · 5 febr. 1751 · 11",
                "Vlaeyen Henricus · Vreven Maria Catharina · 17 mei 1763 · 63",
                "Vlaeyen Jan · Gypen Helena · 8 7ber 1766 · 60",
                "Vlayen Elisabeth · Grommen Gerardus · 4 mei 1780 · 169",
                "Vlayen Adriaen · Janssens Catharina · 14 juni 1791 · 209",
                "Vlayen Elisabeth · Rutten Michael · 5 juni 1781 · 172",
                "Vlayen Anna Gertrude · Botten Guilielmus · 2 aug. 1777 · 80",
                "Vlayen Isabella · Rulens Renerius · 27 7ber 1796 · 226",
                "Vlayen Franciscus · Roeckx Anna Maria · 9 mei 1779 · 166",
                "Vlayen Adriaen · Vosten Maria Anna · 26 july 1735 · 203",
                "Vlayen Franciscus · Clemens Elisabeth · 20 april 1734 · 202",
                "Vlayen Ida · Vanderhseghen (?) Valentinus · 4 7ber 1616 · 241",
                "Vlayen Jan · Ramakers Catharina · 11 juni 1695 · 122"
            ],
            noot: "Klapper (alfabetische tafel) van het huwelijksregister, in de 19de eeuw opgemaakt. Per regel: naam · echtgeno(o)t(e) · datum van de akte · blad in het boek. Alleen de regels met de familienaam Vlaen/Vlaeyen/Vlayen zijn uitgeschreven."
        },
        "3:1:3Q9M-CS1Y-KCS4-7": {
            kop: "Huwelijksklapper Halen, Vlayen",
            taal: "Nederlands (klapper)",
            tekst: [
                "Vlayen Franciscus · Raedts Margareta · 9 juni 1699 · 136",
                "Vlayen Petrus · Vandermeulen Barbara · 28 jan. 1742 · 219",
                "Vlayen Christina · Lambrechts Franciscus · 8 mei 1740 · 214",
                "Vlayen Franciscus · Kimps Joanna · 5 mei 1736 · 206",
                "Vlayen Jan · Neutiens Catharina · 12 febr. 1736 · 205",
                "Vlayen Catharina · Van Jouppey (?) Henricus · 11 7ber 1611 · 234",
                "Vlayen Petrus · Bastyns Maria · 2 febr. 1713 · 164",
                "Vlayen Petrus · Vleminx Elisabeth (tweede huwelijk) · 25 april 1775 · 19",
                "Vlayen Maria · Vleminx Jan · 20 juni 1719 · 175",
                "Vlayen Catharina · Gudens Jan · 25 febr. 1664 · 49",
                "Vlayen Ida · De Kinder Henricus · 25 mei 1624 · 221",
                "Vlayen Elisabeth · Hendrix Mattheus · 1 juli 1704 · 147",
                "Vlayens Maria · Luytens Antonius · 23 juli 1628 · 212"
            ],
            noot: "Klapper (alfabetische tafel) van het huwelijksregister, in de 19de eeuw opgemaakt. Per regel: naam · echtgeno(o)t(e) · datum van de akte · blad in het boek. Alleen de regels met de familienaam Vlaen/Vlaeyen/Vlayen zijn uitgeschreven. Het huwelijk van Franciscus Vlayen en Elisabeth Clemens (1734) staat niet op dit blad maar in de andere huwelijksklapper."
        },
        "3:1:3Q9M-CS1Y-KCS4-P": {
            kop: "Begraafklapper Halen, Vlaen – Vlaeyen",
            taal: "Nederlands (klapper)",
            tekst: [
                "Vlaen Jan · — · 17 aug. (?) 1720 · 55",
                "Vlaeyen Franciscus · — · 19 febr. 1749 · 133",
                "Vlaeyen Jan · — · 20 april 1707 · 45",
                "Vlaeyen Maria Catharina · — · 11 april 1753 · 141",
                "Vlaeyen Maria · — · 6 april 1750 · 141 (?)",
                "Vlaeyen Maria Catharina · — · 4 [maand onleesbaar] 1780 · 128",
                "Vlaeyen Jan Franciscus · man van Clemens Elisabeth · 9 april 1778 · 226",
                "Vlaeyen Jan · weduwnaar van Smekens Maria · 2 jan. 1769 · 203",
                "Raeymaekers Anna Catharina · weduwe van Jan (Vlaeyen) · 7 Xber 1752 · 152",
                "Vlaeyen Georgius · man van Balen Joanna · 1 jan. 1623 · 35",
                "Vlaeyen Maria · vrouw van Weygaerts Andreas · 28 jan. 1769 · 203",
                "Smekens Maria · vrouw van Jan (Vlaeyen) · 3 Xber 1768 · 202",
                "Vlaeyen Adriaen · man van Loosen Maria Anna · 27 7ber 1755 · 161",
                "Vlaeyen Georgius · — · 30 july 1749 · 134 (?)",
                "Balen Joanna · vrouw van Georgius (Vlaeyens) · 8 Xber 1622 · 33",
                "Vlaeyens Nicolaes · — · 23 [maand onleesbaar] 1624 · 42",
                "Vlaeyen naamloos · — · 28 july 1780 · 131",
                "Vlaeyen Henricus · — · 25 feb. 1780 · 128",
                "Vlaeyen Maria · — · 27 [maand onleesbaar] 1747 · 120",
                "Vereven Catharina · vrouw van Henricus (Vlaeyen) · 3 8ber 1791 · 149",
                "Vlaeyen Elisabeth · vrouw van Steghmans Jan · 18 april 1741 · 103",
                "Vlaeyen Christina · vrouw van Lambrechts Franciscus · 18 juni 1778 · 226",
                "Vermeulen Barbara · vrouw van Petrus (Vlaeyen) · 10 feb. 1775 · 25",
                "Vlaeyen Petrus · — · 15 juni 1780 · 24 (?)",
                "Vlaeyen Petrus · weduwnaar van Saels Elisabeth · 2 feb. 1794 · 154",
                "Vlaeyen Jan · man van Ramakers Catharina · 27 feb. 1740 · 100",
                "Veulemans Maria · weduwe van Frans (Vlaeyen) · 21 Xber 1750 · 145",
                "Vlaeyen Maria · vrouw van Vleminghs Jan · 17 7ber 1760 · 182",
                "Vlaeyen Maria · weduwe van Strepen Adriaen · 18 maart 1796 · 159",
                "Vlaeyen Jan Franciscus · — · 23 jan. 1741 · 103",
                "Vlaeyen Petrus · — · 31 jan. 1728 · 69",
                "Vlaeyen Guilielmus · — · 28 july 1794 · 155",
                "Vlaeyen Maria · — · 5 aug. 1794 · 155",
                "Vlaeyen Thomas · — · 6 Xber 1692 · 18",
                "Kimps Joanna · vrouw van Frans (Vlaeyen) · 1 [maand onleesbaar] 1770 · 205"
            ],
            noot: "Klapper (alfabetische tafel) van het begraafregister, in de 19de eeuw opgemaakt. Per regel: overledene · echtgeno(o)t(e) · datum van de akte · blad in het boek. Alleen de regels onder Vlaen/Vlaeyen/Vlaeyens zijn uitgeschreven; aangetrouwde vrouwen staan er soms onder hun eigen naam, met “vrouw van” of “weduwe van” hun Vlaeyen-man. Wat tussen haakjes staat is toegevoegd."
        },
        "3:1:3Q9M-CS1Y-KCMV-J": {
            kop: "Doopklapper Halen, Basteyns – Bastyns",
            taal: "Nederlands (klapper)",
            tekst: [
                "Basteyns Georgius · Georgius · Van Raetshoven Anna · 30 aug. 1685 · 17",
                "Basteyns Nicolaus · Jan · Smets Maria · 20 Xber 1710 · 153",
                "Basteyns Jan Franciscus · Georgius · Van Raetshoven Anna · 24 jan. 1684 · 9",
                "Bastyns Elisabeth · Georgius · Van Raetshoven Anna · 26 july 1677 · 88",
                "Bastyns Maria Catharina · Georgius · Budens Margareta · 28 [maand onleesbaar] 1757 · 101",
                "Bastyns Joanna Barbara · Amandus · Vanlaer Maria · 13 juny 1738 · 254",
                "Bastyns Petrus · Georgius · Van Raetshoven Anna · 8 maart 1689 · 34",
                "Bastyns Anna Catharina · Georgius · Jacobs Gertrudis · 23 juny 1717 · 185",
                "Bastyns Anna Elisabeth · Georgius · Jacobs Gertrudis · 7 9ber 1719 · 197",
                "Bastyns Georgius · Georgius · Jacobs Gertrudis · 7 maart 1715 · 174",
                "Bastyns Jan en Petrus (tweeling) · Jan · Smet Maria · 25 8ber 1717 · 187",
                "Bastyns Maria Catharina · Jan · Smets Maria · 26 april 1707 · 135",
                "Bastyns Jan · Jan · Briers Catharina · 3 april 1672 · 59",
                "Bastyns Anna Maria · Georgius · Van Raetshoven Anna · 21 7ber 1680 · 103"
            ],
            noot: "Klapper (alfabetische tafel) van het doopregister, in de 19de eeuw opgemaakt. Per regel: kind · vader · moeder · datum van de akte · blad in het boek. Alleen de regels met de familienaam Basteyns/Bastyns zijn uitgeschreven; „ (idem) is aangevuld. De datum is de doopdatum zoals de klapper hem geeft; de akte zelf kan afwijken. Een Maria Bastyns komt op dit blad niet voor."
        },
        "3:1:3Q9M-CS1Y-X9ZV-Z": {
            kop: "Doopklapper Herk-de-Stad, Basteins – Bastyns",
            taal: "Frans (klapper)",
            tekst: [
                "Basteins Jeanne · Jacques · Timmermans Marie · 6 juin 1619 · 130",
                "Basteins Pierre · Sébastien · Claes Anne · 2 avril (?) 1685 · 7",
                "Basteins Anne · Sébastien · Claes Anne · 2 avril (?) 1685 · 7",
                "Bastyns Marguerite · Pierre · Matthys Jeanne · 4 août 1652 · 16",
                "Bastyns Jeanne · Sébastien · Claes Anne · 17 mars 1680 · 132",
                "Bastyns Henri Mathias · Sébastien · Claes Anne · 26 févr. 1682 · 135",
                "Bastyns Marguerite · Sébastien · Claes Anne · 10 avril 1689 · 18",
                "Bastiens Pierre · Godefroid · N. · 26 mars 1599 · 170",
                "Bastyns Sébastien · Godefroid · N. · 11 7bre 1587 · 129",
                "Bastyns Jacques · Godefroid · N. · [dag onleesbaar] Xbre 1590 · 144",
                "Bastyns Jeanne · Ceert (?) · N. Jeanne · 22 mai 1611 · 102",
                "Bastyns Godefroid · Jacques · Timmermans Marie · 21 févr. 1618 · 126",
                "Bastyns Jacques · Jacques · Timmermans Marie · 19 mars 1623 · 2",
                "Bastyns Jeanne · Pierre · N. Christine · 1 avril 1632 · 59",
                "Bastyns Odile · Pierre · Mathys Jeanne · 5 juin 1639 · 109",
                "Bastyns Anne · Pierre · Mathys Jeanne · 25 janv. 1642 · 123",
                "Bastyns Marie · Pierre · Matys Jeanne · 15 7bre 1643 · 136",
                "Bastyns Ida · Pierre · Matys Jeanne · 23 9bre 1645 · 146",
                "Bastyns Elisabeth · Pierre · Matys Jeanne · 20 juillet 1647 · 160",
                "Bastyns Sébastien · Pierre · Mattys Jeanne · 8 août 1649 · 182",
                "Bastyns Jeanne · Pierre · Matthys Jeanne · 29 mars 1656 · 36",
                "Bastyns Sébastien · Sébastien · Claes Anne · 15 mei 1687 · 13",
                "Bastyns Anne · Sébastien · Claes Anne · 30 8bre 1690 · 25"
            ],
            noot: "Klapper (alfabetische tafel) van het doopregister van Herk-de-Stad, in de 19de eeuw in het Frans opgemaakt. Per regel: kind · vader · moeder · datum van de akte · pagina (het kleine deelnummer boven de pagina is weggelaten). Alleen de regels Basteins/Bastiens/Bastyns zijn uitgeschreven; „ (idem) is aangevuld. Kinderen van Sébastien Bastyns en Anne Claes: Jeanne (1680), Henri Mathias (1682), Pierre en Anne (1685), Sébastien (1687), Marguerite (1689) en Anne (1690); geen Marie."
        },

        /* ---------- Waanrode, burgerlijke stand ---------- */
        "3:1:9Q97-YMB8-YF6": {
            kop: "Overlijdensakte Joannes Vlaeyen, Waanrode 1817",
            taal: "Nederlands",
            tekst: [
                "Acte de décès.",
                "In het jaer agthien hondert zeventhien, den eersten dag van de maend April, zijn voor ons maire en officier van den civilen staet van de gemeijnte van Waenrode, provincie van Zuijd Brabant, canton ende municipaliteijt van Diest, gecompareert Franciscus van Bets ende Mattheus Nullens, beijde gebueren van den overleden, welcke comparanten ons hebben verklaert dat Joannes Vlaeijen, oud vijf en zeventig jaeren, man van Elisabeth Vreijn (?), geboortig van Halen, woonende tot Waenrode in de Uij-straet, overleden is den een en dertigsten van de maend meert ontrent midder nagt in zijn huijs; en de verklaerders hebben deezen acte gesaementlijk met ons geteekent, naer dat den selven hun was voorgeleezen.",
                "(Signé) Nullens, J. van Bets, J. E. van der Velpen (?), maire. Pour copie conforme, l’officier de l’état civil (handtekening)."
            ],
            noot: "Voorgedrukt Frans opschrift (“Acte de décès”), de akte zelf in het Nederlands. Dit is de eensluidende kopie in het dubbele register. De akte is opgemaakt op 1 april 1817; Joannes overleed op 31 maart rond middernacht. De straat is de Uitstraat: dezelfde hand schrijft in de akte direct hierna (Petrus Beelen) “Uystraet”, met dezelfde lus-U; op het eerste gezicht leest het als “blij-straet”. De familienaam van zijn vrouw is niet zeker (Vreijn of Breijn)."
        },
        "3:1:9Q97-YMB8-Y6W": {
            kop: "Overlijdensakte Pierre Mertens, Waanrode jaar XIII (1805)",
            taal: "Frans",
            tekst: [
                "Mairie de Waenrode, arrondissement communal de Louvain. Du vingt-septième jour du mois de nivôse, l’an treize de la République française.",
                "Acte de décès de Pierre Mertens, époux d’Anne Marie Jonckers, décédé le vingt-sixième jour du mois de nivôse, à une heure de la nuit, profession de cultivateur, âgé de soixante onze ans, né à Webbecom-Assent, département de la Dyle, demeurant à Waenrode, fils de — et de —.",
                "Sur la déclaration à moi faite par la citoyenne Anne Marie Jonckers, demeurant à Waenrode, profession de ménagère, qui a dit être l’épouse du défunt, et par le citoyen Henri Huygens, demeurant à Waenrode, profession de garde champêtre, qui a dit être voisin du défunt. Et a signé (signé) Henricus Huygens. L’épouse déclarante a dit ne savoir écrire.",
                "Constaté par moi Guillaume van Thienen, maire de Waenrode, faisant les fonctions d’officier public de l’état civil, soussigné. (Signé) Van Thienen. Pour copie conforme (handtekening)."
            ],
            noot: "Vertaling: Op 27 nivôse jaar XIII (17 januari 1805) verklaarden Anne Marie Jonckers, zijn vrouw, en Henri Huygens, veldwachter en buurman, dat Pierre Mertens, landbouwer, 71 jaar, geboren in Webbekom-Assent en wonend in Waanrode, op 26 nivôse (16 januari 1805) om één uur ’s nachts was overleden. Zijn ouders zijn niet ingevuld. Voorgedrukt formulier, met de hand ingevuld; het aktenummer is open gelaten, het is de derde akte van jaar XIII."
        },
        "3:1:9Q97-YMB8-Y6F": {
            kop: "Tienjarige tafel overlijdens Waanrode 1813–1822",
            taal: "Frans en Nederlands (tafel)",
            tekst: [
                "Noms / Naemen · Prénoms des personnes / Voornaemen der personen · Dates des actes / Datums der akten",
                "Vlayen · Joannes · 1 April 1817"
            ],
            noot: "Alfabetische tafel van de overlijdensakten van tien jaar; alleen de regel over Joannes Vlayen is uitgeschreven. De tafel geeft de datum van de akte (1 april 1817), niet de dag van het overlijden (31 maart)."
        },

        /* ---------- Waanrode, parochieregisters ---------- */
        "3:1:3Q9M-CSL6-5S8J-G": {
            kop: "Begrafenis Helena Gypen, Waanrode 1800",
            taal: "Latijn",
            tekst: [
                "1800",
                "[…]",
                "Anno 1800 quinta martii obiit Helena Gypen, uxor Joannis Vlaeyen."
            ],
            vertaling: "In het jaar 1800, op 5 maart, overleed Helena Gypen, echtgenote van Joannes Vlaeyen.",
            noot: "Begraafregister van de parochie Waanrode, p. 370. Op dezelfde bladzijde staan onder het jaartal 1800 eerst twee andere overlijdens (7 en 24 februari); alleen de regel over Helena Gypen is uitgeschreven. De pastoor noteert alleen de dag van het overlijden, niet die van de begrafenis."
        },
        "3:1:3Q9M-CSL6-5S8T-6": {
            kop: "Twee huwelijken, Waanrode oktober 1795",
            taal: "Latijn",
            tekst: [
                "Anno 1795 decima tertia octobris, praemissis tribus proclamationibus, contraxerunt matrimonium Petrus Beelen ex Budingen et Anna Gertrudis Vlaeyen Halensis, coram me infrascripto pastore et testibus Henrico van Thienen et Henrico Vlaeyen ex Waenrode. L. Broquet (?), pastor.",
                "Anno 1795 vigesima septima octobris, praemissis tribus proclamationibus, contraxerunt matrimonium Henricus Vlaeyen Halensis et Maria Catharina Schodts de Waenrode, vidua Josephi vanden Bosch, coram me infrascripto pastore et testibus Henrico Ners (?) et Simone Vlaeyen. L. Broquet (?), pastor."
            ],
            vertaling: "13 oktober 1795: na drie afkondigingen sloten Petrus Beelen uit Budingen en Anna Gertrudis Vlaeyen uit Halen een huwelijk, ten overstaan van mij, ondergetekende pastoor, en van de getuigen Henricus van Thienen en Henricus Vlaeyen uit Waanrode. — 27 oktober 1795: na drie afkondigingen sloten Henricus Vlaeyen uit Halen en Maria Catharina Schodts uit Waanrode, weduwe van Josephus vanden Bosch, een huwelijk, ten overstaan van mij, ondergetekende pastoor, en van de getuigen Henricus Ners (?) en Simon Vlaeyen.",
            noot: "Huwelijksregister van de parochie Waanrode, p. 273 (linkerbladzijde, derde en vierde akte). De naam van de pastoor en die van de getuige Ners zijn niet zeker gelezen. De familienaam van de bruid in de tweede akte lees ik als “Schodts”."
        },

        /* ---------- Waanrode, burgerlijke stand 1841–1843 ---------- */
        "3:1:9Q97-YMB8-YVF": {
            kop: "Overlijdensakte Simon Vlaeyen, Waanrode 1841 nr. 1",
            taal: "Nederlands",
            tekst: [
                "Akte van overlyding, N° 1.",
                "Op heden den derden van de maend van January duyzend acht honderd een en veertig, ten twee uere ’s naer middag, voor Ons Jan Louis Vandervelpen, Borgemeester, Ambtenaer van den Borgerlyken Stand der Gemeynte van Waenrode, Arrondissement van Loven, Provincie Braband, zyn gecompareerd Josephus Vlaeyen, oud acht en twintig jaeren, beroep handwerker, woonende te Waenrode, zone van den overleden, en Joannes Baptista De Bruyn, oud zeven en dertig jaeren, beroep landbouwer, woonende te Waenrode, gebuer van den overleden, de welke Ons hebben verklaert dat Simon Vlaeyen, handwerker, oud zes en zeventig jaeren, geboren te Haelen, Provincie Limborg, alhier woonachtig, zone van wyle Jan Vlaeyen en van Anna Helena Gypen, echtgenoot van Angelina Mertens, op heden derden January om vyf uren ’s morgens in zyne huyze, alhier op het gehucht genaemd ’t Eynde (?) gestaen en gelegen, is overleden.",
                "Naer voorleezing dezer heeft den tweeden comparant met ons dezen akt geteekend, en den [eersten] (?) heeft verklaerd niet te konnen schryven uyt gebrek van ongeletterdheid.",
                "(Geteekend) J. B. De Bruyn. De Borgemeester Ambtenaer, J. L. Vandervelpen. Voor gelijkvormige kopij, de Ambtenaar van den Burgerlijken Stand (handtekening)."
            ],
            noot: "Voorgedrukt formulier, met de hand ingevuld; dit is de eensluidende kopie. De akte geeft Simon 76 jaar, maar volgens zijn doop in Halen (2 mei 1769) was hij 71. Aangever was zijn zoon Josephus, die niet kon schrijven. De naam van het gehucht en het woord voor de eerste comparant in de slotzin zijn niet zeker gelezen."
        },
        "3:1:9Q97-YMB8-YKB": {
            kop: "Overlijdensakte Joannes Franciscus Vlaeyen, Waanrode 1843 nr. 4",
            taal: "Nederlands",
            tekst: [
                "Akte van overlyding, N° 4.",
                "Op heden den twelfsten van de maend february duizend acht honderd drye en veertig, ten twee uere ’s naer middag, voor ons Jan Louis Vandervelpen, Borgemeester, Ambtenaer van den Borgerlyken Stand der Gemeente van Waenrode, Arrondissement van Leuven, Provincie Braband, zyn gecompareerd Petrus Bastyns, oud vyf en vyftig jaeren, beroep kuyper, woonende te Waenrode, gebuer van de overleden, en Joannes Petrus Schepers, oud negen en dertig jaeren, beroep veldwagter, woonende te Waenrode, kennis van de overleden, de welke ons hebben verklaert dat (Joan, doorgehaald) Joannes Franciscus Vlaeyen, handwerker, oud veertig jaeren, alhier geboren en woonagtig, zone van Henricus Vlaeyen en Schots Anna Catharina, beyde alhier overleden, echtgenoot van Maria Gertrudis De Gol, op heden twelfsten dezer maend february om een uer ’s nagts ten zynen woonhuyze alhier aen het gehugt Schipsbroek gestaen en gelegen, is overleden.",
                "Naer voorleezing dezer heeft den eersten comparant verklaerd niet te konnen schryven.",
                "(Geteekend) J. P. Schepers. Den Borgemeester ambtenaer, J. L. Vandervelpen. Voor gelijkvormige kopij, de Ambtenaar van den Burgerlijken Stand (handtekening)."
            ],
            noot: "Voorgedrukt formulier, met de hand ingevuld; dit is de eensluidende kopie. De moeder heet hier “Schots Anna Catharina”: dezelfde vrouw als Maria Catharina Schodts, die in 1795 in Waanrode met Henricus Vlaeyen trouwde. Volgens de akte waren beide ouders in 1843 al overleden."
        },
        "3:1:9Q97-YMB8-YKR": {
            kop: "Overlijdensakte Coecilia Vlaeyen, Waanrode 1843 nr. 16",
            taal: "Nederlands",
            tekst: [
                "1843. Akte van overlyding, N° 16.",
                "Op heden den negentienden van de maend Mey duizend acht honderd drye en veertig, ten tien uere voor middag, voor ons Jan Louis Vandervelpen, Borgemeester, Ambtenaer van den Borgerlyken Stand der Gemeente van Waenrode, Arrondissement van Leuven, Provincie Braband, zyn gecompareerd Joannes Vlaeyen, oud vyf en dertig jaeren, beroep daglooner, woonende te Waenrode, vader van de overledene, en Paulus …ckys (?), oud vyf en dertig jaeren, beroep herbergier, woonende te Waenrode, gebuer van de overledene, de welke ons hebben verklaert dat Coecilia Vlaeyen, een kind zonder beroep, oud drie jaeren, alhier geboren en woonagtig, dogter van Jan Vlaeyen, eersten comparant, en van Eutropia Dewil, handwerkster, alhier woonagtig, op heden negentiensten Mey om een uer in de nagt ten haer woonhuyze alhier in de Uystraet gestaen en gelegen, is overleden.",
                "Naer voorleezing dezer heeft den eersten comparant verklaerd niet te konnen schryven.",
                "Den Borgemeester ambtenaer, J. L. Vandervelpen. Voor gelijkvormige kopij, de Ambtenaar van den Burgerlijken Stand (handtekening)."
            ],
            noot: "Voorgedrukt formulier, met de hand ingevuld; dit is de eensluidende kopie. De familienaam van de tweede aangever is niet zeker gelezen. De straat is dezelfde als in de overlijdensakte van Joannes Vlaeyen van 1817 (“Uij-straet”), met dezelfde gekrulde hoofdletter U."
        }
    };
    window.TRANSCRIPTIES = T;

    function sleutel(href) {
        var m = /ark:\/61903\/((?:3:1|1:1):[A-Z0-9-]+)/i.exec(href || "");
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
