$(function () {
  // highlight current page in the navigation
  var page = location.pathname.split("/").pop() || "index.html";
  $("nav a").each(function () {
    if ($(this).attr("href") === page) $(this).addClass("active");
  });
  // animate skill bars
  $(".bar span").each(function () {
    var w = $(this).data("level");
    setTimeout(() => $(this).css("width", w + "%"), 150);
  });
  // greeting by time of day
  var h = new Date().getHours();
  $("#greeting").text(h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening");
  // contact form validation
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    $(".err").text("");
    var ok = true, name = $("#name").val().trim(), email = $("#email").val().trim(), text = $("#message").val().trim();
    if (name.length < 2) { $("#nameErr").text("Enter your name."); ok = false; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { $("#emailErr").text("Enter a valid email address."); ok = false; }
    if (text.length < 10) { $("#msgErr").text("Message must be at least 10 characters."); ok = false; }
    if (ok) { $("#msg").text("Thanks, " + name + ". Your message has been recorded."); this.reset(); }
  });
});
