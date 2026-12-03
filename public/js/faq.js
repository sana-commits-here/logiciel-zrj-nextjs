/* FAQ accordion — one item open at a time, fully keyboard accessible */
(function () {
  "use strict";

  var items = document.querySelectorAll(".faq-item");
  if (!items.length) return;

  function setOpen(item, open) {
    var trigger = item.querySelector(".faq-trigger");
    var panel = item.querySelector(".faq-panel");
    item.classList.toggle("is-open", open);
    trigger.setAttribute("aria-expanded", String(open));
    panel.setAttribute("aria-hidden", String(!open));
    panel.inert = !open;
  }

  items.forEach(function (item) {
    var trigger = item.querySelector(".faq-trigger");
    setOpen(item, item.classList.contains("is-open"));
    trigger.addEventListener("click", function () {
      var willOpen = !item.classList.contains("is-open");
      items.forEach(function (other) {
        if (other !== item) setOpen(other, false);
      });
      setOpen(item, willOpen);
    });
  });
})();
