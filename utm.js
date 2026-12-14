/* Westersol: copies UTM parameters and the referrer host into hidden form fields.
   No cookies, no localStorage, no third-party calls. Reads only the current URL. */
(function () {
  var form = document.getElementById("intake-form");
  if (!form) return;
  var p = new URLSearchParams(window.location.search);
  ["utm_source", "utm_medium", "utm_campaign", "utm_content"].forEach(function (k) {
    var el = form.querySelector('[name="' + k + '"]');
    if (el && p.get(k)) el.value = p.get(k).slice(0, 80);
  });
  var ref = form.querySelector('[name="ref_host"]');
  if (ref && document.referrer) {
    try { ref.value = new URL(document.referrer).hostname.slice(0, 80); } catch (e) {}
  }
})();
