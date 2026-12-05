// Markeert in de inhoudstafel het hoofdstuk (en het onderdeel) dat op het scherm staat.
(function () {
    "use strict";
    var links = Array.prototype.slice.call(document.querySelectorAll(".toc a[href^='#']"));
    var doelen = links.map(function (a) {
        return { a: a, el: document.getElementById(a.getAttribute("href").slice(1)) };
    }).filter(function (d) { return d.el; });
    if (!doelen.length) return;

    function bovenkant(el) { return el.getBoundingClientRect().top; }

    function bijwerken() {
        var grens = window.innerHeight * 0.3;
        var actief = null;
        // de laatste kop (in volgorde van de pagina) die al voorbij de grens is
        doelen.slice().sort(function (x, y) { return bovenkant(x.el) - bovenkant(y.el); })
            .forEach(function (d) { if (bovenkant(d.el) <= grens) actief = d; });
        if (!actief) actief = doelen[0];

        // ook het bovenliggende hoofdstuk markeren als het actieve punt een onderdeel is
        var ouderLi = actief.a.closest(".toc__sub") ? actief.a.closest(".toc__sub").parentElement : null;
        var ouderA = ouderLi ? ouderLi.querySelector(":scope > a") : null;

        links.forEach(function (a) {
            a.classList.toggle("is-actief", a === actief.a || a === ouderA);
        });
        document.querySelectorAll(".toc__sub").forEach(function (sub) {
            var li = sub.parentElement;
            var open = li.contains(actief.a);
            li.classList.toggle("is-open", open);
        });
    }

    var gepland = false;
    window.addEventListener("scroll", function () {
        if (gepland) return;
        gepland = true;
        requestAnimationFrame(function () { gepland = false; bijwerken(); });
    }, { passive: true });
    window.addEventListener("resize", bijwerken);
    bijwerken();
})();
