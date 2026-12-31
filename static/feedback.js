// The form on /feedback/: sends it to the worker and says how it went. OpenRAGE can fill in its
// version with /feedback/?version=0.9.0.
(function () {
  "use strict";
  var form = document.querySelector("[data-feedback]");
  if (!form) return;
  form.hidden = false;
  var result = form.querySelector(".result");
  var button = form.querySelector("button[type=submit]");
  form.elements.version.value = (new URLSearchParams(location.search).get("version") || "").slice(0, 40);

  function say(text, ok) {
    result.textContent = text;
    result.className = "result " + (ok ? "ok" : "bad");
    result.focus();
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = Object.fromEntries(new FormData(form));
    data.token = data["cf-turnstile-response"] || "";
    delete data["cf-turnstile-response"];
    button.disabled = true;
    fetch(form.getAttribute("action"), {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(data)
    })
      .then(function (answer) { return answer.json(); })
      .then(function (answer) {
        if (answer.ok) form.reset();
        say(answer.ok ? "Thank you! Your message has arrived." : answer.message, answer.ok);
      })
      .catch(function () { say("The message could not be sent. Please check your connection and try again.", false); })
      .finally(function () {
        button.disabled = false;
        // A check is good for one message only.
        if (window.turnstile) window.turnstile.reset();
      });
  });
})();
