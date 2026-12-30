$(function () {
  // Show or hide a skills list when its heading is clicked
  $(".toggle").on("click", function () {
    var open = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", !open);
    $(this).parent().next("ul").slideToggle();
  });
});
$(function () {
  // Dark mode, remembered across pages
  var btn = $('<button id="theme">Dark / Light</button>').appendTo("header");
  try { if (localStorage.getItem("dark") === "1") $("body").addClass("dark"); } catch (e) {}
  btn.on("click", function () {
    $("body").toggleClass("dark");
    try { localStorage.setItem("dark", $("body").hasClass("dark") ? "1" : "0"); } catch (e) {}
  });

  // Print resume
  $("#print").on("click", function () { window.print(); });
  if (location.search === "?print=1") setTimeout(function () { window.print(); }, 300);

  // Copy email
  $("#copy").on("click", function () {
    var b = $(this);
    navigator.clipboard.writeText("sahanak2006sumithra@gmail.com").then(
      function () { b.text("Email copied"); },
      function () { b.text("Copy failed"); });
  });

  // Back to top
  var top = $('<button class="btn" id="top">Top</button>').appendTo("body");
  $(window).on("scroll", function () { top.toggle($(this).scrollTop() > 200); });
  top.on("click", function () { $("html, body").animate({ scrollTop: 0 }, 300); });
});
