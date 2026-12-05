// Markeert in de inhoudstafel het hoofdstuk dat op het scherm staat.
(function () {
    "use strict";
    var links = document.querySelectorAll(".toc a[href^='#']");
    if (!links.length || !("IntersectionObserver" in window)) return;

    var byId = {};
    var sections = [];
    links.forEach(function (a) {
        var s = document.getElementById(a.getAttribute("href").slice(1));
        if (s) { byId[s.id] = a; sections.push(s); }
    });

    function zet(id) {
        links.forEach(function (a) { a.classList.toggle("is-actief", a === byId[id]); });
    }

    var zichtbaar = new Set();
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (e.isIntersecting) zichtbaar.add(e.target.id); else zichtbaar.delete(e.target.id);
        });
        for (var i = 0; i < sections.length; i++) {
            if (zichtbaar.has(sections[i].id)) { zet(sections[i].id); break; }
        }
    }, { rootMargin: "-20% 0px -60% 0px" });

    sections.forEach(function (s) { io.observe(s); });
})();
