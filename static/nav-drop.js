/* CL949: 「项目」导航下拉（外置静态资产）。
 * 只用 classList/setAttribute, 禁 innerHTML, 不写 URL/hash, 无外部依赖。
 * 注: :hover 展开时 aria-expanded 仍为 false（接受）。
 */
(function () {
  "use strict";

  function labelOf(drop) {
    return drop.querySelector(".wc-drop-label");
  }

  function closeDrop(drop) {
    drop.classList.remove("open");
    var label = labelOf(drop);
    if (label) label.setAttribute("aria-expanded", "false");
  }

  document.addEventListener("click", function (ev) {
    var target = ev.target;
    var label = target && target.closest ? target.closest(".wc-drop-label") : null;
    if (label) {
      var drop = label.closest(".wc-drop");
      if (drop) {
        var open = drop.classList.toggle("open");
        label.setAttribute("aria-expanded", open ? "true" : "false");
      }
      return;
    }
    var inside = target && target.closest ? target.closest(".wc-drop") : null;
    if (!inside) {
      var drops = document.querySelectorAll(".wc-drop");
      for (var i = 0; i < drops.length; i++) closeDrop(drops[i]);
    }
  });

  document.addEventListener("keydown", function (ev) {
    if (ev.key !== "Escape" && ev.key !== "Esc") return;
    var open = document.querySelectorAll(".wc-drop.open");
    for (var i = 0; i < open.length; i++) {
      var label = labelOf(open[i]);
      closeDrop(open[i]);
      if (label && label.focus) label.focus();
    }
  });
})();
