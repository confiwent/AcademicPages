document.addEventListener("DOMContentLoaded", function () {
  // Initialize Bootstrap tooltips
  var tooltipTriggerList = [].slice.call(
    document.querySelectorAll('[data-bs-toggle="tooltip"], .email[data-bs-title]')
  );
  tooltipTriggerList.forEach(function (el) {
    new bootstrap.Tooltip(el);
  });

  // Click-to-copy anti-scraping email handler
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand("copy");
        resolve();
      } catch (err) {
        reject(err);
      } finally {
        document.body.removeChild(textarea);
      }
    });
  }

  document.querySelectorAll(".email").forEach(function (emailEl) {
    emailEl.addEventListener("click", function () {
      var user = emailEl.getAttribute("data-user");
      var domain = emailEl.getAttribute("data-domain");
      var tld = emailEl.getAttribute("data-tld");
      if (!user || !domain || !tld) return;

      var address = user + "@" + domain + "." + tld;
      copyText(address).then(function () {
        var tooltip = bootstrap.Tooltip.getInstance(emailEl);
        if (tooltip) {
          tooltip.setContent({ ".tooltip-inner": "Copied!" });
          tooltip.show();
          setTimeout(function () {
            tooltip.setContent({ ".tooltip-inner": "Copy email address" });
          }, 1500);
        }
      });
    });
  });

  // Multi-avatar smooth crossfade rotation
  var avatarImg = document.getElementById("profile-picture");
  if (avatarImg && avatarImg.dataset.avatars) {
    try {
      var avatars = JSON.parse(avatarImg.dataset.avatars);
      var prefersReducedMotion = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (Array.isArray(avatars) && avatars.length > 1 && !prefersReducedMotion) {
        avatars.forEach(function (src) {
          var preload = new Image();
          preload.src = src;
        });

        var currentIndex = 0;
        setInterval(function () {
          currentIndex = (currentIndex + 1) % avatars.length;
          avatarImg.style.opacity = "0.25";
          setTimeout(function () {
            avatarImg.src = avatars[currentIndex];
            avatarImg.style.opacity = "1";
          }, 220);
        }, 5000);
      }
    } catch (e) {
      // Ignore malformed JSON attribute
    }
  }

  // Copy BibTeX button inside collapsible citation cards
  document.querySelectorAll(".copy-bibtex-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var targetId = btn.getAttribute("data-bibtex-target");
      var pre = document.getElementById(targetId);
      if (!pre) return;

      copyText(pre.textContent.trim()).then(function () {
        var originalHtml = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-check me-1"></i>Copied';
        setTimeout(function () {
          btn.innerHTML = originalHtml;
        }, 1500);
      });
    });
  });
});
