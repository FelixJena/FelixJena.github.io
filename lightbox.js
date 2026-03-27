(function () {
    "use strict";

    var overlay;
    var backdrop;
    var stage;
    var img;
    var closeBtn;

    var isOpen = false;
    var isDragging = false;

    var scale = 1;
    var minScale = 1;
    var maxScale = 6;
    var tx = 0;
    var ty = 0;

    var dragStartX = 0;
    var dragStartY = 0;
    var dragOriginTx = 0;
    var dragOriginTy = 0;

    function clamp(val, a, b) {
        return Math.max(a, Math.min(b, val));
    }

    function ensureOverlay() {
        if (overlay) return;

        overlay = document.createElement("div");
        overlay.id = "fj-lightbox";
        overlay.setAttribute("aria-hidden", "true");

        backdrop = document.createElement("div");
        backdrop.className = "fj-backdrop";

        stage = document.createElement("div");
        stage.className = "fj-stage";

        img = document.createElement("img");
        img.className = "fj-img";
        img.alt = "";
        img.draggable = false;

        closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.className = "fj-close";
        closeBtn.setAttribute("aria-label", "Close");
        closeBtn.textContent = "×";

        stage.appendChild(img);
        overlay.appendChild(backdrop);
        overlay.appendChild(stage);
        overlay.appendChild(closeBtn);
        document.body.appendChild(overlay);

        backdrop.addEventListener("click", close);
        closeBtn.addEventListener("click", close);

        document.addEventListener("keydown", function (e) {
            if (!isOpen) return;
            if (e.key === "Escape") {
                e.preventDefault();
                close();
            }
        });

        stage.addEventListener("wheel", onWheel, { passive: false });

        img.addEventListener("mousedown", onMouseDown);
        document.addEventListener("mousemove", onMouseMove);
        document.addEventListener("mouseup", onMouseUp);

        img.addEventListener("touchstart", onTouchStart, { passive: false });
        img.addEventListener("touchmove", onTouchMove, { passive: false });
        img.addEventListener("touchend", onTouchEnd);
        img.addEventListener("touchcancel", onTouchEnd);

        overlay.addEventListener("click", function (e) {
            if (e.target === overlay) close();
        });
    }

    function resetTransform() {
        scale = 1;
        tx = 0;
        ty = 0;
        applyTransform();
    }

    function applyTransform() {
        if (!img) return;
        img.style.transform = "translate(" + tx + "px, " + ty + "px) scale(" + scale + ")";
    }

    function openFrom(el) {
        ensureOverlay();

        var src = el.getAttribute("data-lightbox-src") || el.currentSrc || el.src;
        if (!src) return;

        img.src = src;

        overlay.classList.add("is-open");
        overlay.setAttribute("aria-hidden", "false");
        document.body.classList.add("fj-lightbox-open");

        isOpen = true;
        resetTransform();

        closeBtn.focus();
    }

    function close() {
        if (!overlay) return;

        overlay.classList.remove("is-open");
        overlay.setAttribute("aria-hidden", "true");
        document.body.classList.remove("fj-lightbox-open");

        isOpen = false;
        isDragging = false;
        img.classList.remove("is-dragging");

        img.src = "";
    }

    function zoomAt(clientX, clientY, nextScale) {
        nextScale = clamp(nextScale, minScale, maxScale);

        var rect = img.getBoundingClientRect();

        var dx = clientX - rect.left;
        var dy = clientY - rect.top;

        var prevScale = scale;
        if (nextScale === prevScale) return;

        var ratio = nextScale / prevScale;

        tx = clientX - (clientX - tx) * ratio;
        ty = clientY - (clientY - ty) * ratio;

        scale = nextScale;
        applyTransform();
    }

    function onWheel(e) {
        if (!isOpen) return;
        e.preventDefault();

        var delta = e.deltaY;
        var zoomFactor = delta > 0 ? 0.9 : 1.1;
        var next = scale * zoomFactor;

        zoomAt(e.clientX, e.clientY, next);
    }

    function onMouseDown(e) {
        if (!isOpen) return;
        e.preventDefault();

        isDragging = true;
        img.classList.add("is-dragging");

        dragStartX = e.clientX;
        dragStartY = e.clientY;
        dragOriginTx = tx;
        dragOriginTy = ty;
    }

    function onMouseMove(e) {
        if (!isOpen || !isDragging) return;

        var dx = e.clientX - dragStartX;
        var dy = e.clientY - dragStartY;

        tx = dragOriginTx + dx;
        ty = dragOriginTy + dy;

        applyTransform();
    }

    function onMouseUp() {
        if (!isOpen) return;
        if (!isDragging) return;
        isDragging = false;
        img.classList.remove("is-dragging");
    }

    var touchMode = null;
    var touchStartDist = 0;
    var touchStartScale = 1;
    var touchStartMidX = 0;
    var touchStartMidY = 0;
    var touchStartTx = 0;
    var touchStartTy = 0;

    function dist(a, b) {
        var dx = a.clientX - b.clientX;
        var dy = a.clientY - b.clientY;
        return Math.sqrt(dx * dx + dy * dy);
    }

    function mid(a, b) {
        return { x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 };
    }

    function onTouchStart(e) {
        if (!isOpen) return;
        if (e.touches.length === 1) {
            touchMode = "pan";
            var t = e.touches[0];
            dragStartX = t.clientX;
            dragStartY = t.clientY;
            dragOriginTx = tx;
            dragOriginTy = ty;
        } else if (e.touches.length === 2) {
            touchMode = "pinch";
            var a = e.touches[0];
            var b = e.touches[1];
            touchStartDist = dist(a, b);
            touchStartScale = scale;
            var m = mid(a, b);
            touchStartMidX = m.x;
            touchStartMidY = m.y;
            touchStartTx = tx;
            touchStartTy = ty;
        }
    }

    function onTouchMove(e) {
        if (!isOpen) return;
        e.preventDefault();

        if (touchMode === "pan" && e.touches.length === 1) {
            var t = e.touches[0];
            var dx = t.clientX - dragStartX;
            var dy = t.clientY - dragStartY;
            tx = dragOriginTx + dx;
            ty = dragOriginTy + dy;
            applyTransform();
            return;
        }

        if (touchMode === "pinch" && e.touches.length === 2) {
            var a = e.touches[0];
            var b = e.touches[1];
            var d = dist(a, b);
            if (!touchStartDist) return;

            var nextScale = clamp(touchStartScale * (d / touchStartDist), minScale, maxScale);

            tx = touchStartTx;
            ty = touchStartTy;
            scale = touchStartScale;
            applyTransform();

            zoomAt(touchStartMidX, touchStartMidY, nextScale);
        }
    }

    function onTouchEnd() {
        touchMode = null;
        touchStartDist = 0;
    }

    function shouldLightbox(imgEl) {
        if (!imgEl) return false;
        if (imgEl.closest("nav")) return false;
        if (imgEl.closest(".navbar")) return false;
        if (imgEl.hasAttribute("data-no-lightbox")) return false;
        return true;
    }

    function markTargets() {
        var imgs = document.querySelectorAll("img");
        for (var i = 0; i < imgs.length; i++) {
            var el = imgs[i];
            if (!shouldLightbox(el)) continue;
            el.classList.add("fj-lightbox-target");
        }
    }

    document.addEventListener("click", function (e) {
        var target = e.target;
        if (!(target instanceof HTMLImageElement)) return;
        if (!shouldLightbox(target)) return;
        e.preventDefault();
        openFrom(target);
    });

    document.addEventListener("DOMContentLoaded", function () {
        markTargets();
    });
})();
