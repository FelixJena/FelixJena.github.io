var svg = null;
var rootG = null;
var zoomBehavior = null;
var nodePositions = null;

var collapsedIds = new Set();
var collapseInitialized = false;
var defaultRootId = null;

var jenaoorsprongtree = null;
var peeterstree = null;
var michielstree = null;
var renderstree = null;
var demuldertree = null;
var jenatree = null;

function getColor(tags) {
    var t = Array.isArray(tags) ? tags.map(function (x) { return String(x).toLowerCase(); }) : [];
    if (t.includes("rood")) return "#b71c1c";
    if (t.includes("blauw")) return "#0d47a1";
    if (t.includes("oranje")) return "#ef6c00";
    if (t.includes("geel")) return "#f9a825";
    if (t.includes("paars")) return "#6a1b9a";
    if (t.includes("grijs")) return "#424242";
    if (t.includes("verhulst")) return "#5d4037";
    return "#2f7d32";
}

function initRenderer() {
    var container = document.getElementById("orgchart");
    while (container.firstChild) container.removeChild(container.firstChild);

    var width = container.clientWidth || 1200;
    var height = container.clientHeight || 800;

    svg = d3.select(container)
        .append("svg")
        .attr("width", "100%")
        .attr("height", "100%")
        .attr("viewBox", "0 0 " + width + " " + height)
        .style("cursor", "grab");

    rootG = svg.append("g");

    zoomBehavior = d3.zoom()
        .scaleExtent([0.1, 4])
        .on("zoom", function (event) {
            rootG.attr("transform", event.transform);
        });

    svg.call(zoomBehavior);

    svg.on("mousedown", function () {
        svg.style("cursor", "grabbing");
    });
    svg.on("mouseup", function () {
        svg.style("cursor", "grab");
    });
}

function renderTree(nodes) {
    if (!svg) initRenderer();
    rootG.selectAll("*").remove();

    var backgroundLayer = rootG.append("g");
    var linkLayer = rootG.append("g");
    var nodeLayer = rootG.append("g");
    var spouseLayer = rootG.append("g");

    var nodeObjById = new Map();
    for (var i = 0; i < nodes.length; i++) {
        var src = nodes[i];
        nodeObjById.set(String(src.id), Object.assign({}, src, { children: [] }));
    }

    function hasPartnerTag(n) {
        if (!n || !Array.isArray(n.tags)) return false;
        for (var iTag = 0; iTag < n.tags.length; iTag++) {
            if (String(n.tags[iTag]).toLowerCase() === "partner") return true;
        }
        return false;
    }

    function isPartnerOnly(n) {
        return n.pid != null && n.ppid == null && hasPartnerTag(n);
    }

    var partnersByPerson = new Map();
    nodeObjById.forEach(function (n) {
        if (!isPartnerOnly(n)) return;
        var key = String(n.pid);
        if (!partnersByPerson.has(key)) partnersByPerson.set(key, []);
        partnersByPerson.get(key).push(n);
    });

    nodeObjById.forEach(function (n) {
        n.children = [];
    });

    nodeObjById.forEach(function (n) {
        if (n.pid == null) return;
        if (isPartnerOnly(n)) return;

        var parent = nodeObjById.get(String(n.pid));
        if (!parent) return;
        parent.children.push(n);
    });

    var childIdsByParent = new Map();
    nodeObjById.forEach(function (n) {
        if (n.pid == null) return;
        if (isPartnerOnly(n)) return;
        var p = String(n.pid);
        if (!childIdsByParent.has(p)) childIdsByParent.set(p, []);
        childIdsByParent.get(p).push(String(n.id));
    });

    if (!collapseInitialized) {
        childIdsByParent.forEach(function (_v, pid) {
            collapsedIds.add(String(pid));
        });
        collapseInitialized = true;
    }

    var roots = [];
    nodeObjById.forEach(function (n) {
        if (isPartnerOnly(n)) return;
        if (n.pid == null || !nodeObjById.has(String(n.pid))) roots.push(n);
    });

    if (!defaultRootId) {
        var minRoot = null;
        for (var r = 0; r < roots.length; r++) {
            var rid = String(roots[r].id);
            var num = Number(rid);
            if (Number.isFinite(num)) {
                if (minRoot == null || num < minRoot.num) minRoot = { id: rid, num: num };
            } else {
                if (minRoot == null) minRoot = { id: rid, num: Number.POSITIVE_INFINITY };
            }
        }
        defaultRootId = minRoot ? minRoot.id : null;
    }

    function buildVisibleSet(rootId) {
        var visible = new Set();
        if (!rootId) return visible;
        var queue = [String(rootId)];
        while (queue.length) {
            var id = String(queue.shift());
            if (visible.has(id)) continue;
            visible.add(id);

            var spouses = partnersByPerson.get(id) || [];
            for (var si = 0; si < spouses.length; si++) visible.add(String(spouses[si].id));

            if (collapsedIds.has(id)) continue;
            var kids = childIdsByParent.get(id) || [];
            for (var ki = 0; ki < kids.length; ki++) queue.push(String(kids[ki]));
        }
        return visible;
    }

    var visibleIds = buildVisibleSet(defaultRootId);
    var visibleNodes = [];
    nodeObjById.forEach(function (n, id) {
        if (visibleIds.has(String(id))) visibleNodes.push(n);
    });

    var visibleNodeObjById = new Map();
    for (var vi = 0; vi < visibleNodes.length; vi++) {
        visibleNodeObjById.set(String(visibleNodes[vi].id), visibleNodes[vi]);
    }

    visibleNodes.forEach(function (n) {
        n.children = [];
    });
    visibleNodes.forEach(function (n) {
        if (n.pid == null) return;
        if (isPartnerOnly(n)) return;
        var p = visibleNodeObjById.get(String(n.pid));
        if (!p) return;
        p.children.push(n);
    });

    var visibleRoots = [];
    if (defaultRootId && visibleNodeObjById.has(String(defaultRootId))) {
        visibleRoots = [visibleNodeObjById.get(String(defaultRootId))];
    } else {
        visibleRoots = roots.filter(function (n) { return visibleNodeObjById.has(String(n.id)); });
    }

    var virtualRoot = { id: "__root__", children: visibleRoots };
    var treeData = d3.hierarchy(virtualRoot, function (d) { return d.children; });

    var layout = d3.tree()
        .nodeSize([260, 140])
        .separation(function (a, b) {
            var aKey = a && a.data && a.data.id != null ? String(a.data.id).trim().charAt(0) : "";
            var bKey = b && b.data && b.data.id != null ? String(b.data.id).trim().charAt(0) : "";
            if (aKey && bKey && aKey !== bKey) return 3.2;
            return a.parent === b.parent ? 1.6 : 2.2;
        });
    layout(treeData);

    nodePositions = new Map();
    treeData.descendants().forEach(function (d) {
        if (d.data && d.data.id && d.data.id !== "__root__") {
            nodePositions.set(String(d.data.id), { x: d.x, y: d.y });
        }
    });

    var nodeData = treeData.descendants().filter(function (d) { return d.data.id !== "__root__"; });
    var nodeG = nodeLayer.selectAll("g")
        .data(nodeData)
        .enter()
        .append("g")
        .attr("transform", function (d) { return "translate(" + d.x + "," + d.y + ")"; });

    nodeG.on("click", function (event, d) {
        event.stopPropagation();
        var id = d && d.data ? String(d.data.id) : null;
        if (!id) return;
        if (isPartnerOnly(d.data)) return;

        var kids = childIdsByParent.get(id) || [];
        if (!kids.length) return;

        if (collapsedIds.has(id)) collapsedIds.delete(id);
        else collapsedIds.add(id);

        renderTree(nodes);
        focusOnId(id);
    });

    nodeG.append("rect")
        .attr("x", -90)
        .attr("y", -30)
        .attr("width", 180)
        .attr("height", 60)
        .attr("rx", 8)
        .attr("fill", function (d) { return getColor(d.data.tags); })
        .attr("stroke", "#1b5e20")
        .attr("stroke-width", 1.5);

    nodeG.append("text")
        .attr("text-anchor", "middle")
        .attr("y", -6)
        .attr("fill", "#fff")
        .style("font-size", "14px")
        .text(function (d) { return d.data.name || ""; });

    nodeG.append("text")
        .attr("text-anchor", "middle")
        .attr("y", 12)
        .attr("fill", "#fff")
        .style("font-size", "14px")
        .text(function (d) { return d.data.voornaam || ""; });

    nodeG.append("text")
        .attr("text-anchor", "middle")
        .attr("y", 30)
        .attr("fill", "#fff")
        .style("font-size", "11px")
        .text(function (d) { return d.data.date || ""; });

    nodeG.append("text")
        .attr("text-anchor", "middle")
        .attr("y", 52)
        .attr("fill", "rgba(0,0,0,0.55)")
        .style("font-size", "12px")
        .style("font-weight", "700")
        .text(function (d) {
            var id = d && d.data ? String(d.data.id) : null;
            if (!id) return "";
            if (!collapsedIds.has(id)) return "";
            var kids = childIdsByParent.get(id) || [];
            if (!kids.length) return "";
            return "+" + kids.length + " kinderen";
        });

    var spouseLinks = [];
    var spouseNodes = [];
    nodeData.forEach(function (d) {
        var pid = String(d.data.id);
        var spouses = partnersByPerson.get(pid) || [];
        for (var s = 0; s < spouses.length; s++) {
            var side = "right";
            if (spouses.length === 2) side = s === 0 ? "left" : "right";

            spouseNodes.push({ spouse: spouses[s], anchor: d, index: s, total: spouses.length, side: side });
            spouseLinks.push({ anchor: d, index: s, total: spouses.length, side: side, spouseId: String(spouses[s].id) });
        }
    });

    linkLayer
        .attr("fill", "none")
        .attr("stroke", "#444")
        .attr("stroke-width", 1)
        .selectAll("line")
        .data(spouseLinks)
        .enter()
        .append("line")
        .attr("x1", function (d) {
            if (d.side === "left") return d.anchor.x - 90;
            return d.anchor.x + 90;
        })
        .attr("y1", function (d) {
            return d.anchor.y;
        })
        .attr("x2", function (d) {
            if (d.side === "left") return d.anchor.x - 160;
            return d.anchor.x + 160;
        })
        .attr("y2", function (d) {
            if (d.total === 2) return d.anchor.y;
            return d.anchor.y + (d.index * 70);
        });

    var spouseG = spouseLayer.selectAll("g")
        .data(spouseNodes)
        .enter()
        .append("g")
        .attr("transform", function (d) {
            var x = d.side === "left" ? (d.anchor.x - 230) : (d.anchor.x + 230);
            var y = d.total === 2 ? d.anchor.y : (d.anchor.y + (d.index * 70));
            nodePositions.set(String(d.spouse.id), { x: x, y: y });
            return "translate(" + x + "," + y + ")";
        });

    spouseG.append("rect")
        .attr("x", -70)
        .attr("y", -25)
        .attr("width", 140)
        .attr("height", 50)
        .attr("rx", 8)
        .attr("fill", function (d) { return getColor(d.spouse.tags); })
        .attr("stroke", "#222")
        .attr("stroke-width", 1);

    spouseG.append("text")
        .attr("text-anchor", "middle")
        .attr("y", -4)
        .attr("fill", "#fff")
        .style("font-size", "12px")
        .text(function (d) { return d.spouse.name || ""; });

    spouseG.append("text")
        .attr("text-anchor", "middle")
        .attr("y", 14)
        .attr("fill", "#fff")
        .style("font-size", "12px")
        .text(function (d) { return d.spouse.voornaam || ""; });

    var drawnNodes = new Set();
    for (var dn = 0; dn < nodeData.length; dn++) {
        drawnNodes.add(String(nodeData[dn].data.id));
    }

    var childLinks = [];
    for (var ni = 0; ni < visibleNodes.length; ni++) {
        var child = visibleNodes[ni];
        if (child.pid == null) continue;
        if (isPartnerOnly(child)) continue;
        if (!drawnNodes.has(String(child.id))) continue;

        var childPos = nodePositions.get(String(child.id));
        var fatherPos = nodePositions.get(String(child.pid));
        if (!childPos || !fatherPos) continue;

        var fromX = fatherPos.x;
        var fromY = fatherPos.y;

        if (child.ppid != null) {
            var motherPos = nodePositions.get(String(child.ppid));
            if (motherPos) {
                fromX = (fatherPos.x + motherPos.x) / 2;
                fromY = fatherPos.y;
            }
        }

        childLinks.push({ from: { x: fromX, y: fromY }, to: childPos });
    }

    linkLayer
        .attr("fill", "none")
        .attr("stroke", "#888")
        .attr("stroke-width", 1.5)
        .selectAll("path")
        .data(childLinks)
        .enter()
        .append("path")
        .attr("d", function (d) {
            var sx = d.from.x;
            var sy = d.from.y + 8;
            var tx = d.to.x;
            var ty = d.to.y - 30;

            var midY = (sy + ty) / 2;
            return "M" + sx + "," + sy + " C" + sx + "," + midY + " " + tx + "," + midY + " " + tx + "," + ty;
        });
}

function focusOnId(id) {
    if (!id || !nodePositions || !zoomBehavior || !svg) return;
    var pos = nodePositions.get(String(id));
    if (!pos) return;

    var container = document.getElementById("orgchart");
    var width = container.clientWidth || 1200;
    var height = container.clientHeight || 800;

    var scale = 1;
    var transform = d3.zoomIdentity.translate(width / 2 - pos.x * scale, height / 2 - pos.y * scale).scale(scale);
    svg.transition().duration(350).call(zoomBehavior.transform, transform);
}

window.onload = (event) => {
    jenaoorsprongtree = [
        { id: 1001, name: "Jena", voornaam: "Felix", date: "14/01/1807-07/08/1876", beschrijving: "", tags: ["jena"]},
        { id: 1016, pid: 1001, tags: ["partner", "verhulst"], name: "Verhulst",voornaam: "Ana Maria",date: "1802-1870"}, 
        { id: 1018, pid: 1003, tags: ['partner', "verhulst"] , name: "Delqui",voornaam: "Joanna",date: ""},
        { id: 1002, pid: 1001, ppid: 1016, name: "Jena",voornaam: "Joanna Maria",date: "1831-1834",tags: ["jena"]},                
        { id: 1003, pid: 1001, ppid: 1016, name: "Jena",voornaam: "Jan Baptist",date: "02/09/1835-15/02/1910",tags: ["jena"],},
        { id: 1004, pid: 1001, ppid: 1016, name: "Jena",voornaam: "Guillemin Albertus",date: "08/01/1839-16/04/1887",tags: ["jena"]},
        { id: 1019, pid: 1004, tags: ['partner',"verhulst"], name: "Delmé",voornaam: "Maria Thérésia",date: "1833-09/03/1900" },
        { id: 1005, pid: 1003, name: " Guns",voornaam: "Jozef",date: "1873" },
        { id: 1006, pid: 1003, name: "Guns",voornaam: "Virginia ",date: "1860" },
        { id: 1007, pid: 1003, name: "Guns",voornaam: "Alfonsus ",date: "1867" },
        { id: 1008, pid: 1003, name: "Guns ",voornaam: "Guilielmus ",date: "1870" },
        { id: 1009, pid: 1003, name: "Guns",voornaam: "Philistina ",date: "1863" },
        { id: 1010, pid: 1004, name: "Jena",voornaam: "Guisbertus Augustinus ",date: "1863-1867", tags: ["jena"] },
        { id: 1011, pid: 1004, name: "Jena",voornaam: "Joanna Maria",date: "1865", tags: ["jena"]},
        { id: 1012, pid: 1004, name: "Jena",voornaam: "Maria Theresia",date: "31/08/1871-02/04/1938", tags: ["jena"] },
        { id: 1013, pid: 1004, name: "Jena",voornaam: "Maria Louisa",date: "21/05/1868", tags: ["jena"] },
        { id: 1014, pid: 1004, name: "Jena",voornaam: "Stephania",date: "1879", tags: ["jena"] },
        { id: 1015, pid: 1004, name: "Jena",voornaam: "Emile",date: "1878-1958" , tags: ["jena"]},        
        { id: 1020, pid: 1011, tags: ['partner',"verhulst"], name: "Peeters",voornaam: "Francois August",date: "1861"},
        { id: 1021, pid: 1012, tags: ['partner',"verhulst"], name: "Michiels",voornaam: "Constantius",date: "1871"},
        { id: 1022, pid: 1013, tags: ['partner',"verhulst"], name: "Renders",voornaam: "Joannes Baptista",date: "23/05/1860"},
        { id: 1023, pid: 1014, tags: ['partner',"verhulst"], name: "De Mulder",voornaam: "Joannes",date: ""},
        { id: 1024, pid: 1015, tags: ['partner',"verhulst"], name: "Vanderborght",voornaam: "Maria Theresia",date: " "},                 
        { id: 1017, pid: 1011, ppid: 1020, name: "Peeters",voornaam: "Maria Theresia",date: "20/05/1890-1914" ,tags: ["jena"]},
        { id: 2025, pid: 1011, ppid: 1020, name: "Peeters",voornaam: "Maria Stephania",date: "1895",tags: ["jena"] },
        { id: 2026, pid: 1011, ppid: 1020, name: "Peeters",voornaam: "Emile",date: "1898",tags: ["jena"] },
        { id: 2027, pid: 1011, ppid: 1020, name: "Peeters",voornaam: "Andreas",date: "1901",tags: ["jena"] },
        { id: 2028, pid: 1011, ppid: 1020, name: "Peeters",voornaam: "Guilielmus",date: "1904",tags: ["jena"], },
        { id: 2029, pid: 1011, ppid: 1020, name: "Peeters",voornaam: "Marie Louize",date: "1909",tags: ["jena"] },
        { id: 2030, pid: 1017, tags: ['partner',"verhulst"], name: "Storkels",voornaam: "Jan Baptist",date: "14/08/1887-20/08/1914"},
        { id: 4031, pid: 1012, ppid: 1021, name: "Michiels",voornaam: "Mathilde Amelie Marie ",date: "13/03/1894-19/12/1973 ",tags: ["jena"] },
        { id: 4032, pid: 1012, ppid: 1021, name: "Michiels",voornaam: "Maria Ludovica",date: "24/04/1897-09/09/1918",tags: ["jena"]},
        { id: 4033, pid: 1012, ppid: 1021, name: "Michiels",voornaam: "colletta ",date: "9/7/1899-25/01/1924 " ,tags: ["jena"]},
        { id: 4034, pid: 1012, ppid: 1021, name: "Michiels",voornaam: "Emmanuel franciscus ",date: "14/01/1902-20/08/1966 ",tags: ["jena"] },
        { id: 4035, pid: 1012, ppid: 1021, name: "Michiels",voornaam: "Maria Emerentia ",date: "18/10/1904-04/01/1968 ", tags: ["jena"]},
        { id: 4036, pid: 1012, ppid: 1021, name: "Michiels",voornaam: "Gustaaf Felix",date: "26/01/1908-27/10/1985 ",tags: ["jena"] },
        { id: 4037, pid: 4031, tags: ['partner',"verhulst"], name: "Vanderveeren ",voornaam: "Eugène ",date: "05/07/1890-23/12/1968 "},
        { id: 4038, pid: 4033, tags: ['partner',"oranje"], name: "Schroeders ",voornaam: "Felix ",date: " 19/07/1896-27/03/1976"},
        { id: 4039, pid: 4034, tags: ['partner',"rood"], name: " Van Geel",voornaam: "Maria Louisa ",date: "16/12/1904-30/12/1986 "},
        { id: 4040, pid: 4035, tags: ['partner',"blauw"], name: "Michiels ",voornaam: "Frans",date: " "},
        { id: 4041, pid: 4036, tags: ['partner',"grijs"], name: "Vlaeyen ",voornaam: "Maria Julia",date: "01/05/1913-23/09/1997 "},
        { id: 4068, pid: 4031, ppid:4037, name: "Vanderveeren",voornaam: "Henricus Jules ",date: "11/10/1918-26/05/1940 ",beschrijving: "gesneuveld tijdens de 18daagse veldtocht",tags: ["jena"]  },
        { id: 4069, pid: 4031, ppid:4037, name: "Vanderveeren",voornaam: "Florentina  ",date: "03/03/1920 ",tags: ["jena"]  },
        { id: 4070, pid: 4031, ppid:4037, name: "Vanderveeren",voornaam: " Maria ",date: "01/03/1922-09/11/2004 ",tags: ["jena"]  },
        { id: 4071, pid: 4031, ppid:4037, name: "Vanderveeren",voornaam: "Ludovicus Felix  ",date: "1924 " ,tags: ["jena"] },
        { id: 4072, pid: 4031, ppid:4037, name: "Vanderveeren",voornaam: "Martha Anastasia  ",date: "04/07/1933-29/06-1998 ",tags: ["jena"]  },
        { id: 4073, pid: 4069, tags: ['partner',"verhulst"], name: "Meddaerts ",voornaam: "Emile",date: "  "},
        { id: 4074, pid: 4070, tags: ['partner',"verhulst"], name: "Schroeders ",voornaam: "Jozef",date: "17/03/1925-18/09/2015"},
        { id: 4075, pid: 4071, tags: ['partner',"verhulst"], name: "Coopmans ",voornaam: "Anna",date: "11/04/1923-13/05/2005 "},
        { id: 4076, pid: 4072, tags: ['partner',"verhulst"], name: "Verstappen",voornaam: "Adelin Victor",date: "13/03/1933- "},
        { id: 4077, pid: 4070, ppid:4074, name: "Schroeders",voornaam: "Fabienne  ",date: "04/09/1958  ",tags: ["jena"]  },
        { id: 4078, pid: 4071, ppid:4075, name: "Vanderveeren",voornaam: "Jules  ",date: "26/05/1950",tags: ["jena"]  },
        { id: 4079, pid: 4071, ppid:4075, name: "Vanderveeren",voornaam: "Jos  ",date: "08/08/1951" ,tags: ["jena"] },
        { id: 4080, pid: 4071, ppid:4075, name: "Vanderveeren",voornaam: "Anne-Marie  ",date: "25/06/1956",tags: ["jena"]  },
        { id: 4081, pid: 4072, ppid:4076, name: "Verstappen",voornaam: "Karine Etienne Maria  ",date: "09/12/1964 ",tags: ["jena"]  },
        { id: 4082, pid: 4077, tags: ['partner',"verhulst"], name: "Schotte",voornaam: "Kris",date: "  "},
        { id: 4083, pid: 4078, tags: ['partner',"verhulst"], name: "Adriaens",voornaam: "Elianne",date: "  "},
        { id: 4084, pid: 4079, tags: ['partner',"verhulst"], name: "Philips",voornaam: "Eveline",date: "19/12/1952"},
        { id: 4085, pid: 4080, tags: ['partner',"verhulst"], name: "Devroye",voornaam: "Marc",date: "13/10/1959  "},
        { id: 4086, pid: 4081, tags: ['partner',"verhulst"], name: "Vlaeyen",voornaam: "Jan",date: "03/02/1965  "},
        { id: 4087, pid: 4077, ppid:4082, name: "Schotte",voornaam: "Sophie",date: "",tags: ["jena"]  },
        { id: 4088, pid: 4077, ppid:4082, name: "Schotte",voornaam: "Anouk",date: "",tags: ["jena"]  },
        { id: 4089, pid: 4078, ppid:4083, name: "Vanderveeren",voornaam: "Ilse",date: "05/12/1977",tags: ["jena"]  },
        { id: 4090, pid: 4078, ppid:4083, name: "Vanderveeren",voornaam: "Michaël",date: "22/06/1979" ,tags: ["jena"] },
        { id: 4091, pid: 4079, ppid:4084, name: "Vanderveeren",voornaam: "Hedwige",date: "24/04/1978  ",tags: ["jena"]  },        
        { id: 4092, pid: 4080, ppid:4085, name: "Devroye",voornaam: "Els",date: " 14/05/1981 ",tags: ["jena"]  },
        { id: 4093, pid: 4080, ppid:4085, name: "Devroye",voornaam: "Annelies  ",date: "06/09/1982 " ,tags: ["jena"] },
        { id: 4094, pid: 4080, ppid:4085, name: "Devroye",voornaam: "Iris  ",date: " 17/09/1987 " ,tags: ["jena"] },
        { id: 4095, pid: 4080, ppid:4085, name: "Devroye",voornaam: "Wim  ",date: " 01/04/1989 ",tags: ["jena"]  },                
        { id: 4096, pid: 4081, ppid:4086, name: "Vlaeyen",voornaam: "Michiel  ",date: "10/07/1994  ",tags: ["jena"]  },
        { id: 4097, pid: 4081, ppid:4086, name: "Vlaeyen",voornaam: "Thijs  ",date: "03/01/2001",tags: ["jena"]  },
        { id: 4152, pid: 4096, tags: ['partner',"verhulst"], name: "De Boodt ",voornaam: "Sien",date: "22/07/1996"},
        { id: 4153, pid: 4097, tags: ['partner',"verhulst"], name: "De Lathouwer ",voornaam: "Roos",date: "12/07/2001"},
        { id: 4154, pid: 4096, ppid:4152, name: "Vlaeyen",voornaam: "Lucas",date: "06/08/2024" ,tags: ["jena"] },
        { id: 4155, pid: 4096, ppid:4152, name: "Vlaeyen",voornaam: "Simon",date: "06/08/2024" ,tags: ["jena"] },


        { id: 4151, pid: 1012, ppid: 1021, name: "Michiels",voornaam: "NN",date: "18/12/1914 doodgeboren ",tags: ["jena"] },
      
        { id: 4098, pid: 4033, ppid: 4038, name: "Schroeders",voornaam: "Jules  ",date: "30/04/1920-28/02/1996  ",beschrijving: "doodsbrief," ,tags: ["jena"] },
        { id: 4099, pid: 4098, tags: ['partner',"oranje"], name: "Teck ",voornaam: "Jeanne",date: " 18/05/1927-14/12/2019 "},
        { id: 4100, pid: 4098, ppid: 4099, name: "Schroeders",voornaam: "Willy  ",date: "  ",tags: ["jena"] },
        { id: 4101, pid: 4100, tags: ['partner',"oranje"], name: "De Coster ",voornaam: "Marie Rose",date: "  "},
        { id: 4102, pid: 4100, ppid: 4101, name: "Schroeders",voornaam: "Dominique  ",date: "  ",tags: ["jena"] },
        { id: 4103, pid: 4102, tags: ['partner',"oranje"], name: "Leffelaer  ",voornaam: "Heidi",date: "  "},


        { id: 4104, pid: 4034, ppid: 4039, name: "Michiels",voornaam: "Felix ",date: "23/08/1932-24/05/2009 ",tags: ["jena"]  },
        { id: 4105, pid: 4034, ppid: 4039, name: "Michiels",voornaam: "Maria ",date: "" ,tags: ["jena"] },
        { id: 4106, pid: 4034, ppid: 4039, name: "Michiels",voornaam: "Marie Jeanne ",date: " " ,tags: ["jena"] },
        { id: 4107, pid: 4104, tags: ['partner',"rood"], name: "De De Greef ",voornaam: "Margriet",date: "  "},
        { id: 4108, pid: 4105, tags: ['partner',"rood"], name: "Grootjans",voornaam: "Pierre",date: " 29/04/1929-07/09/2000 "},
        { id: 4109, pid: 4106, tags: ['partner',"rood"], name: "Ronsmans ",voornaam: "Jean",date: " 05/01/1940-09/07/2004 "},
        { id: 4110, pid: 4104, ppid: 4107, name: "Michiels",voornaam: "Linda ",date: "  ",tags: ["jena"]  },
        { id: 4111, pid: 4106, ppid: 4109, name: "Ronsmans",voornaam: "Karine ",date: " " ,tags: ["jena"] },
        { id: 4112, pid: 4106, ppid: 4109, name: "Ronsmans",voornaam: "Anne ",date: " ",tags: ["jena"]  },
        { id: 4113, pid: 4110, tags: ['partner',"rood"], name: "De Coster  ",voornaam: "Luc",date: "  "},
        { id: 4114, pid: 4111, tags: ['partner',"rood"], name: "Feytens  ",voornaam: "Marc",date: "  "},
        { id: 4115, pid: 4112, tags: ['partner',"rood"], name: "Kins  ",voornaam: "Peter",date: "  "},
        { id: 4116, pid: 4110, ppid: 4113, name: "De Coster",voornaam: "Sylvia ",date: "  ",tags: ["jena"]  },
        { id: 4117, pid: 4111, ppid: 4114, name: "Feytens",voornaam: "Sanne ",date: "  ",tags: ["jena"]  },
        { id: 4118, pid: 4111, ppid: 4114, name: "Feytens",voornaam: "Kristof ",date: "  ",tags: ["jena"]  },

        { id: 4119, pid: 4035, ppid: 4040, name: "Michiels",voornaam: "Marie Louise ",date: "03/09/1927-08/08/2003  ",tags: ["jena"]  },
        { id: 4120, pid: 4035, ppid: 4040, name: "Michiels",voornaam: "Maria ",date: " 07/05/1932-06/01/1998 ",tags: ["jena"]  },
        { id: 4121, pid: 4035, ppid: 4040, name: "Michiels",voornaam: "Denise ",date: "  ",tags: ["jena"]  },
        { id: 4122, pid: 4035, ppid: 4040, name: "Michiels",voornaam: "robert ",date: "  " ,tags: ["jena"] },
        { id: 4123, pid: 4119, tags: ['partner',"blauw"], name: "Scherens  ",voornaam: "Philip",date: "  "},
        { id: 4124, pid: 4120, tags: ['partner',"blauw"], name: "Janssens  ",voornaam: "Alfons",date: "  "},
        { id: 4125, pid: 4121, tags: ['partner',"blauw"], name: "Van Horenbeeck  ",voornaam: "Marcel",date: "  "},
        { id: 4126, pid: 4122, tags: ['partner',"blauw"], name: "Raymaekers  ",voornaam: " ",date: "  "},
        { id: 4127, pid: 4119, ppid: 4123, name: "Scherens",voornaam: "Viviane",date: " ",tags: ["jena"]  },
        { id: 4128, pid: 4127, tags: ['partner',"blauw"], name: "Brigitta  ",voornaam: "Christophe",date: "  "},
        { id: 4129, pid: 4127, ppid: 4128, name: "Brigitta",voornaam: "Dieter",date: " ",tags: ["jena"]  },
        
        { id: 4130, pid: 4036, ppid: 4041, name: "Michiels",voornaam: "Maria Theresia ",date: "05/06/1938-03/04/2006  ",tags: ["jena"]  },
        { id: 4131, pid: 4036, ppid: 4041, name: "Michiels",voornaam: "Georges ",date: "12/08/1939  ",tags: ["jena"]  },
        { id: 4132, pid: 4036, ppid: 4041, name: "Michiels",voornaam: "André",date: "13/12/1948  ",tags: ["jena"]  },
        { id: 4133, pid: 4130, tags: ['partner',"grijs"], name: "Bruynickx  ",voornaam: "Francois",date: "  "},
        { id: 4134, pid: 4131, tags: ['partner',"grijs"], name: "Teck  ",voornaam: "Lisette",date: "  "},
        { id: 4135, pid: 4132, tags: ['partner',"grijs"], name: "Buggenhout",voornaam: "Sonja",date: "  "},
        { id: 4136, pid: 4130, ppid: 4133, name: "Bruyninckx",voornaam: "Nico ",date: "  ",tags: ["jena"]  },
        { id: 4137, pid: 4131, ppid: 4134, name: "Michiels",voornaam: "Nadia ",date: "13/10/1968 ",tags: ["jena"]  },
        { id: 4138, pid: 4136, tags: ['partner',"grijs"], name: "Quenia  ",voornaam: "Peggy",date: "  "},
        { id: 4139, pid: 4137, tags: ['partner',"grijs"], name: "Schrevens  ",voornaam: "Michaël",date: "  "},
        { id: 4140, pid: 4137, ppid: 4139, name: "Schrevens",voornaam: "Thomas ",date: "  ",tags: ["jena"]  },
        { id: 4141, pid: 4137, ppid: 4139, name: "Schrevens",voornaam: "Elise ",date: "  ",tags: ["jena"]  },
        { id: 4142, pid: 4137, ppid: 4139, name: "Schrevens",voornaam: "Arne ",date: "  ",tags: ["jena"]  },
        { id: 4143, pid: 4136, ppid: 4138, name: "Bruyninckx",voornaam: "Senna ",date: "  ",tags: ["jena"]  },
        { id: 4144, pid: 4136, ppid: 4138, name: "Bruyninckx",voornaam: "Luka ",date: "  ",tags: ["jena"]  },

        { id: 4145, pid: 4091, tags: ['partner',"verhulst"], name: "Adriaensen ",voornaam: "Flor",date: "11/01/1980"},
        { id: 4146, pid: 4091, ppid: 4145, name: "Adriaensen",voornaam: "Fien",date: "07/10/2008",tags: ["jena"]  },
        { id: 4147, pid: 4091, ppid: 4145, name: "Adriaensen",voornaam: "Klaar",date: "20/08/2010",tags: ["jena"]  },
        { id: 4148, pid: 4091, ppid: 4145, name: "Adriaensen",voornaam: "Nand",date: "10/08/2013" ,tags: ["jena"] },
        { id: 4149, pid: 4087, tags: ['partner',"verhulst"], name: "Schwall",voornaam: "Jan",date: " "},
        { id: 4150, pid: 4087, ppid: 4149, name: "Schwall",voornaam: "William",date: "16/05/2019",tags: ["jena"]  },
        { id: 4156, pid: 4087, ppid: 4149, name: "Schwall",voornaam: "Jacob",date: "",tags: ["jena"]  },

        { id: 3042, pid: 1013, ppid: 1022, name: "Renders",voornaam: "Joanna Marie ",date: "13/08/1896-07/01/1986",tags: ["jena"] },
        { id: 3043, pid: 1013, ppid: 1022, name: "Renders",voornaam: "Constantius ",date: "  " ,tags: ["jena"]},
        { id: 3044, pid: 1013, ppid: 1022, name: "Renders",voornaam: "Victor ",date: "  ",tags: ["jena"] },
        { id: 3045, pid: 1013, ppid: 1022, name: "Renders",voornaam: "Marie Theresia",date: "1903-1955 ",tags: ["jena"] },
        { id: 3046, pid: 1013, ppid: 1022, name: "Renders",voornaam: "Bertha ",date: "  ",tags: ["jena"] },
        { id: 3047, pid: 1013, ppid: 1022, name: "Renders",voornaam: "Alfons",date: " 19/03/1910-22/04/2000 ",tags: ["jena"] },   
        { id: 3048, pid: 3042, tags: ['partner',"oranje"], name: "Vandenput",voornaam: "Joannes Alfons",date: " "},
        { id: 3049, pid: 3042, ppid:3048, name: "Vandenput",voornaam: "Valerie ",date: "",tags: ["jena"] },
        { id: 3050, pid: 3042, ppid:3048, name: "Vandenput",voornaam: "Bertha ",date: "",tags: ["jena"] },
        { id: 3051, pid: 3042, ppid:3048, name: "Vandenput",voornaam: " Mariette",date: "09/12/1928" ,tags: ["jena"]},
        { id: 3052, pid: 3042, ppid:3048, name: "Vandenput",voornaam: "Ghislaine ",date: "" ,tags: ["jena"]},
        { id: 3053, pid: 3042, ppid:3048, name: "Vandenput",voornaam: " René",date: "",tags: ["jena"] },
        { id: 3054, pid: 3049, tags: ['partner',"oranje"], name: "Lefever ",voornaam: " Victor",date: " "},
        { id: 3055, pid: 3050, tags: ['partner',"oranje"], name: "Goossens ",voornaam: " Remy",date: " "},    
        { id: 3056, pid: 3051, tags: ['partner',"oranje"], name: "Letellier ",voornaam: " Jozef",date: "27/08/1927 "},
        { id: 3057, pid: 3052, tags: ['partner',"oranje"], name: "Goossens ",voornaam: "Gerard ",date: " "},
        { id: 3058, pid: 3053, tags: ['partner',"oranje"], name: "Morel",voornaam: "Marie-Rose ",date: " "},
        { id: 3059, pid: 3049, ppid:3054, name: "Lefever",voornaam: " Marie-Louize",date: "",tags: ["jena"] },
        { id: 3060, pid: 3049, ppid:3054, name: "Lefever",voornaam: " Anita",date: "",tags: ["jena"] },
        { id: 3061, pid: 3049, ppid:3054, name: "Lefever",voornaam: " Maggy",date: "" ,tags: ["jena"]},
        { id: 3062, pid: 3049, ppid:3054, name: "Lefever",voornaam: " Christiane",date: "",tags: ["jena"] },
        { id: 3063, pid: 3058, tags: ['partner',"oranje"], name: "Adriaens",voornaam: "Henri",date: " "},
        { id: 3064, pid: 3060, tags: ['partner',"oranje"], name: "De Broyer",voornaam: "Felix ",date: " "},
        { id: 3065, pid: 3061, tags: ['partner',"oranje"], name: "Vanhaute",voornaam: "Jan ",date: " "},
        { id: 3066, pid: 3062, tags: ['partner',"oranje"], name: "Vanhaute",voornaam: "Jos ",date: " "},
        { id: 3067, pid: 3050, ppid:3050, name: "Goossens",voornaam: " André",date: "",tags: ["jena"] }, 
        { id: 3068, pid: 3050, ppid:3055, name: "Goossens",voornaam: " Josephine",date: "",tags: ["jena"] },
        { id: 3069, pid: 3067, tags: ['partner',"oranje"], name: "Vanmessom",voornaam: "Clara",date: " "},
        { id: 3070, pid: 3068, tags: ['partner',"oranje"], name: "Bauwens",voornaam: "Emile",date: " "},
        { id: 3071, pid: 3051, ppid:3056, name: "Letellier",voornaam: " Agnes",date: "03/10/1954",tags: ["jena"] },
        { id: 3072, pid: 3051, ppid:3056, name: "Letellier",voornaam: " Maria",date: "04/10/1958" ,tags: ["jena"]},
        { id: 3073, pid: 3051, ppid:3056, name: "Letellier",voornaam: " Annie",date: "26/08/1959" ,tags: ["jena"]},
        { id: 3074, pid: 3051, ppid:3056, name: "Letellier",voornaam: " Ingrid",date: "13/09/1967",tags: ["jena"] },    
        { id: 3075, pid: 3071, tags: ['partner',"oranje"], name: "Vanpee",voornaam: "René",date: "25/03/1951"},     
        { id: 3076, pid: 3072, tags: ['partner',"oranje"], name: "Lahaye",voornaam: "Michel",date: "04/10/1956 "},
        { id: 3077, pid: 3073, tags: ['partner',"oranje"], name: "Michiels",voornaam: "Jacques",date: "23/05/1958 "},
        { id: 3078, pid: 3052, ppid:3057, name: "Goossens",voornaam: " Marleen",date: "",tags: ["jena"] },
        { id: 3079, pid: 3052, ppid:3057, name: "Goossens",voornaam: " Guido",date: "",tags: ["jena"] },
        { id: 3080, pid: 3052, ppid:3057, name: "Goossens",voornaam: " Kristien",date: "" ,tags: ["jena"]},
        { id: 3081, pid: 3078, tags: ['partner',"oranje"], name: "Vanderlinden",voornaam: "Ivo",date: " "},
        { id: 3082, pid: 3053, ppid:3058, name: "Vandenput",voornaam: " Joëlle",date: "",tags: ["jena"] },
        { id: 3083, pid: 3053, ppid:3058, name: "Vandenput",voornaam: " Olivier",date: "",tags: ["jena"] },
        { id: 3084, pid: 3053, ppid:3058, name: "Vandenput",voornaam: " Christophe",date: "",tags: ["jena"] },
        { id: 3085, pid: 3045, tags: ['partner',"rood"], name: "Vande Velde",voornaam: "Jan",date: " "},
        { id: 3086, pid: 3045, ppid:3085, name: "Vande Velde",voornaam: " Frans",date: "28/02/1931-25/10/2020",tags: ["jena"] },
        { id: 3087, pid: 3086, name: "Vande Velde",voornaam: " Christiaan",date: "24/05/1961",tags: ["jena"] },   
        { id: 3088, pid: 3086, name: "Vande Velde",voornaam: " Freddy",date: "21/08/1962" ,tags: ["jena"]},
        { id: 3089, pid: 3086, name: "Vande Velde",voornaam: " Marie-Thérèse",date: "11/04/1965",tags: ["jena"] },
        { id: 3090, pid: 3087, tags: ['partner',"rood"], name: "Roekens  ",voornaam: "Veronique",date: "23/04/1961 "},
        { id: 3091, pid: 3088, tags: ['partner',"rood"], name: "Luyten",voornaam: "Gaby",date: "27/10/1961 "},
        { id: 3092, pid: 3089, tags: ['partner',"rood"], name: "Goossens ",voornaam: "Roger",date: " "},
        { id: 3093, pid: 3087, ppid:3090, name: "Vande Velde",voornaam: " Gertjan",date: "20/10/1998",tags: ["jena"] },
        { id: 3094, pid: 3087, ppid:3090, name: "Vande Velde",voornaam: " Laurien",date: "18/05/2000",tags: ["jena"] },
        { id: 3095, pid: 3088, ppid:3091, name: "Vande Velde",voornaam: " Joris",date: "14/11/1989",tags: ["jena"] },
        { id: 3096, pid: 3088, ppid:3091, name: "Vande Velde",voornaam: " Dries",date: "13/03/1991",tags: ["jena"] },
        { id: 3097, pid: 3046, tags: ['partner',"geel"], name: "Vandendael ",voornaam: " Leopold",date: " "},
        { id: 3098, pid: 3046, ppid:3097, name: "Vandendael ",voornaam: " Constant",date: " ",tags: ["jena"]},
        { id: 3099, pid: 3046, ppid:3097, name: "Vandendael ",voornaam: " Marie Louize",date: " ",tags: ["jena"]},
        { id: 3100, pid: 3047, tags: ['partner',"geel"], name: "Debecker ",voornaam: " Louiza",date: "10/10/1912-04/03/1992 "},
        { id: 3101, pid: 3047, ppid:3100, name: "Renders ",voornaam: " Roger",date: " ",tags: ["jena"]},
        { id: 3103, pid: 3047, ppid:3100, name: "Renders ",voornaam: " Gilbert",date: " ",tags: ["jena"]},
        { id: 3104, pid: 3047, ppid:3100, name: "Renders ",voornaam: " Monique",date: "24/03/1943 ",tags: ["jena"]},
        { id: 3102, pid: 3101, tags: ['partner',"paars"], name: "Decoster ",voornaam: " Irene",date: " "},
        { id: 3105, pid: 3103, tags: ['partner',"paars"], name: "Vandenbempt ",voornaam: " Jeaninne",date: " "},
        { id: 3106, pid: 3104, tags: ['partner',"paars"], name: "Goossens",voornaam: " Marcel",date: "26/07/1935-14/04/2021 "},
        { id: 3107, pid: 3101, ppid:3102, name: "Renders ",voornaam: " Luc",date: " ",tags: ["jena"]},
        { id: 3108, pid: 3103, ppid:3105, name: "Renders ",voornaam: " Heidi",date: " ",tags: ["jena"]},
        { id: 3109, pid: 3104, ppid:3106, name: "Goossens ",voornaam: " Kathleen",date: "25/08/1975 ",tags: ["jena"]},
        { id: 3110, pid: 3109, tags: ['partner',"paars"], name: "Stordeur",voornaam: " Christophe",date: " "},
        { id: 3111, pid: 3086, tags: ['partner',"rood"], name: " Loris ",voornaam: "Marie-Josephine",date: " 27/08/1935-06/10/2000"},
        { id: 3112, pid: 3095, tags: ['partner',"rood"], name: " Vankerkhoven ",voornaam: "Debbie",date: " "},
        { id: 3113, pid: 3095, ppid:3112, name: "Vande Velde",voornaam: " Mats",date: "23/04/2020",tags: ["jena"] },
        { id: 3114, pid: 3089, ppid:3092, name: "Goossens",voornaam: " Els",date: "06/11/1988",tags: ["jena"] },
        { id: 3115, pid: 3089, ppid:3092, name: "Goossens",voornaam: " Peter",date: "22/05/1990",tags: ["jena"] },
        { id: 3116, pid: 3071, ppid:3075, name: "Van Pee ",voornaam: " Leen",date: "28/08/1985 ",tags: ["jena"]},
        { id: 3117, pid: 3116, name: "Cumps",voornaam: " Romi",date: "23/07/2021 ",tags: ["jena"]},
        { id: 3118, pid: 3072, ppid:3076, name: "Lahaye ",voornaam: " Elke",date: "23/08/1978 ",tags: ["jena"]},
        { id: 3119, pid: 3072, ppid:3076, name: "Lahaye ",voornaam: " Eef",date: "07/07/1980 ",tags: ["jena"]},
        { id: 3120, pid: 3118,  name: "Weemaels ",voornaam: " Egor",date: "09/03/2004 ",tags: ["jena"]},
        { id: 3121, pid: 3119,  name: "Weemaels ",voornaam: " Ella",date: "14/06/2006 ",tags: ["jena"]},
        { id: 3122, pid: 3119,  name: "Weemaels",voornaam: " Nore",date: "13/06/2008 ",tags: ["jena"]},
        { id: 3123, pid: 3073, ppid:3077, name: "Michiels ",voornaam: " Nele",date: "01/07/1985 ",tags: ["jena"]},
        { id: 3124, pid: 3073, ppid:3077, name: "Michiels",voornaam: " Lotte",date: "28/03/1987 ",tags: ["jena"]},
        { id: 3125, pid: 3073, ppid:3077, name: "Michiels  ",voornaam: " Hannes",date: "13/05/1992 ",tags: ["jena"]},
        { id: 3126, pid: 3123,  name: "Van Fraechem",voornaam: " Cesar",date: "01/04/2014 ",tags: ["jena"]}, 
        { id: 3127, pid: 3123,  name: "Van Fraechem ",voornaam: " Billie",date: "29/07/2016 ",tags: ["jena"]},
        { id: 3128, pid: 3124,   name: "de Blochause ",voornaam: " Mauro",date: "27/09/2017",tags: ["jena"]},
        { id: 3129, pid: 3124,   name: "de Blochause ",voornaam: " Julia",date: "22/07/2019 ",tags: ["jena"]},
        { id: 3130, pid: 3074, tags: ['partner',"oranje"], name: "Soetaert",voornaam: "Danny",date: "07/10/1966"},
        { id: 3131, pid: 3074, ppid:3130, name: "Soetaert ",voornaam: " Niel",date: "12/08/1993 ",tags: ["jena"]},
        { id: 3132, pid: 3074, ppid:3130, name: "Soetaert ",voornaam: " Wout",date: "06/05/1995",tags: ["jena"]},
        { id: 3133, pid: 3075, ppid:3079, name: "Stordeur ",voornaam: " Maxime",date: "31/07/2003 ",tags: ["jena"]},
        { id: 3134, pid: 3075, ppid:3079, name: "Stordeur ",voornaam: " Jade",date: "13/07/2005 ",tags: ["jena"]},
        { id: 3135, pid: 3075, ppid:3079, name: "Stordeur ",voornaam: " Noah",date: "08/08/2008 ",tags: ["jena"]},
        { id: 3136, pid: 1013, ppid: 1022, name: "Renders",voornaam: "Albert Frans",date: " 13/07/1915-25/09/1915 ",tags: ["jena"] }, 
        { id: 6048, pid: 1014, ppid: 1023, name: "De Mulder",voornaam: "Constantius  ",date: "02/05/1899 ",tags: ["jena"] },
        { id: 6049, pid: 1014, ppid: 1023, name: "De Mulder",voornaam: "Virginia ",date: "03/02/1901 ",tags: ["jena"] },
        { id: 6050, pid: 1014, ppid: 1023, name: "De Mulder",voornaam: " Joris ",date: "27/12/1904 " ,tags: ["jena"]},
        { id: 6051, pid: 1014, ppid: 1023, name: "De Mulder",voornaam: "Andreas  ",date: "16/08/1907 ",tags: ["jena"] },
        { id: 6052, pid: 1014, ppid: 1023, name: "De Mulder",voornaam: "Frans  ",date: "22/12/1909-24/12/1909 ",tags: ["jena"] },
        { id: 6053, pid: 6049, tags: ['partner',"oranje"], name: "Cattelain",voornaam: "Jules Maria",date: "22/04/1889"},
        { id: 5053, pid: 1015, ppid: 1024, name: "Jena",voornaam: "Petrus Arthur ",date: "08/07/1906-23/06/1948 ",tags: ["jena"] },
        { id: 5052, pid: 1015, ppid: 1024, name: "Jena",voornaam: "Stan ",date: "1904 ",tags: ["jena"] },
        { id: 5054, pid: 5053, tags: ['partner',"oranje"], name: "Delblaere ",voornaam: "Martha",date: "1908-2000 "},
        { id: 5055, pid: 5053, ppid:5054, name: "Jena",voornaam: "Willy  ",date: "1932-2017  " ,tags: ["jena"]},
        { id: 5056, pid: 5053, ppid:5054, name: "Jena",voornaam: "Hugo joris ",date: "22/10/1938  ",tags: ["jena"] },
        { id: 5057, pid: 5053, ppid:5054, name: "Jena",voornaam: "Hedwig  ",date: "28/11/1946  ",tags: ["jena"] },
        { id: 5058, pid: 5055, tags: ['partner',"rood"], name: "Vloebergh",voornaam: "Irene",date: "1930-2016 "},
        { id: 5059, pid: 5055, tags: ['partner',"blauw"], name: "Dullaerts ",voornaam: "Lilianne",date: ""},
        { id: 5060, pid: 5057, tags: ['partner',"grijs"], name: "Endels ",voornaam: "Lucienne",date: "11/11/1948 "},
        { id: 5061, pid: 5055, ppid:5058, name: "Jena",voornaam: "Dirk  ",date: "  ",tags: ["jena"] },
        { id: 5062, pid: 5055, ppid:5059, name: "Jena",voornaam: "Michaël  ",date: "29-03-1982  ",tags: ["jena"] },
        { id: 5063, pid: 5061, tags: ['partner',"rood"], name: "De Wilde",voornaam: "Ingrid",date: " "},
        { id: 5064, pid: 5062, tags: ['partner',"blauw"], name: "Mullens",voornaam: "Cindy",date: "25/05/1984 "},
        { id: 5065, pid: 5061, ppid:5063, name: "Jena",voornaam: "Tuur  ",date: "13/07/1986  ",tags: ["jena"]},
        { id: 5066, pid: 5061, ppid:5063, name: "Jena",voornaam: "Fons  ",date: "11/01/1989  ",tags: ["jena"] },
        { id: 5067, pid: 5062, ppid:5064, name: "Jena",voornaam: "Pjotr ",date: " 17/03/2017 ",tags: ["jena"] },
        { id: 5068, pid: 5057, ppid:5060, name: "Jena",voornaam: "Johan  ",date: "18/12/1968  ",tags: ["jena"]},
        { id: 5069, pid: 5057, ppid:5060, name: "Jena",voornaam: "Wim  ",date: "03/05/1973  ",tags: ["jena"]},
        { id: 5070, pid: 5068, tags: ['partner',"rood"], name: "Craps",voornaam: "Veronique",date: "19/05/1972"},
        { id: 5071, pid: 5069, tags: ['partner',"rood"], name: "Swiggers",voornaam: "Elke",date: "25/06/1973 "},
        { id: 5072, pid: 5068, ppid:5070, name: "Jena",voornaam: "Freya  ",date: "25/09/1998  ",tags: ["jena"]},
        { id: 5073, pid: 5069, ppid:5071, name: "Jena",voornaam: "Ragne  ",date: "26/02/2004  ",tags: ["jena"]}
    ];

    peeterstree = jenaoorsprongtree;
    michielstree = jenaoorsprongtree;
    renderstree = jenaoorsprongtree;
    demuldertree = jenaoorsprongtree;
    jenatree = jenaoorsprongtree;
    renderTree(jenaoorsprongtree);
    setTimeout(function () {
        if (defaultRootId) focusOnId(defaultRootId);
    }, 0);
}

function jenaoorsprong() {
    renderTree(jenaoorsprongtree);
    setTimeout(function () {
        focusOnId(1001);
    }, 0);
}

function peeters() {
    renderTree(jenaoorsprongtree);
    setTimeout(function () {
        focusOnId(1011);
    }, 0);
}

function michiels() {
    renderTree(jenaoorsprongtree);
    setTimeout(function () {
        focusOnId(1012);
    }, 0);
}

function renders() {
    renderTree(jenaoorsprongtree);
    setTimeout(function () {
        focusOnId(1013);
    }, 0);
}

function demulder() {
    renderTree(jenaoorsprongtree);
    setTimeout(function () {
        focusOnId(1014);
    }, 0);
}

function jena() {
    renderTree(jenaoorsprongtree);
    setTimeout(function () {
        focusOnId(1015);
    }, 0);
}