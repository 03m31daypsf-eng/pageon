/* 페이지온 — 상호작용
   1) 모바일 메뉴  2) 등장 효과  3) 요금 → 폼 연결
   4) 문의 폼: Netlify Forms(#inquiry-form)로 바로 접수, 실패 시 메일/복사 대체 */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── 1. 모바일 메뉴 ─────────────────────────────────────── */
  var menuBtn = document.querySelector(".menu-btn");
  var sheet = document.getElementById("menu-sheet");

  function closeMenu() {
    if (!sheet || sheet.hidden) return;
    sheet.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "메뉴 열기");
    document.body.style.overflow = "";
  }

  function openMenu() {
    sheet.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    menuBtn.setAttribute("aria-label", "메뉴 닫기");
    document.body.style.overflow = "hidden";
  }

  if (menuBtn && sheet) {
    menuBtn.addEventListener("click", function () {
      if (sheet.hidden) openMenu();
      else closeMenu();
    });
    sheet.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) closeMenu();
    });
  }

  /* ── 2. 등장 효과 ───────────────────────────────────────── */
  var revealEls = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ── 3. 요금 카드 → 폼의 플랜 선택 ──────────────────────── */
  var PLAN_VALUES = {
    open: "오픈 특가 (0원)",
    light: "라이트 (79,000원)",
    standard: "스탠다드 (149,000원)"
  };
  var form = document.getElementById("inquiry-form");
  var result = document.getElementById("result");

  document.querySelectorAll(".plan-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var value = PLAN_VALUES[btn.dataset.plan];
      var radio = value && form.querySelector('input[name="plan"][value="' + value + '"]');
      if (radio) radio.checked = true;
      showForm();
      form.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "center"
      });
    });
  });

  /* ── 4. 문의 폼 ─────────────────────────────────────────── */
  function showForm() {
    if (result && !result.hidden) {
      result.hidden = true;
      form.hidden = false;
    }
  }

  function val(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }

  if (form && result) {
    var errorBox = document.getElementById("form-error");
    var resultText = document.getElementById("result-text");
    var resultEyebrow = document.getElementById("result-eyebrow");
    var resultTitle = document.getElementById("result-title");
    var resultLead = document.getElementById("result-lead");
    var submitBtn = document.getElementById("submit-btn");
    var mailBtn = document.getElementById("mail-btn");
    var copyBtn = document.getElementById("copy-btn");
    var copyNote = document.getElementById("copy-note");
    var editBtn = document.getElementById("edit-btn");
    var copyLabel = "보낸 내용 복사";
    var summaryText = "";

    /* 접수 완료 / 전송 실패 두 가지 결과 화면을 같은 영역에서 바꿔 보여줍니다. */
    function showResult(kind) {
      var ok = kind === "success";

      resultEyebrow.textContent = ok ? "접수 완료" : "전송 실패";
      resultTitle.textContent = ok
        ? "문의가 정상 접수되었습니다."
        : "문의를 보내지 못했습니다.";
      resultLead.textContent = ok
        ? "확인 후 빠르게 연락드릴게요. 보내주신 내용은 아래와 같습니다."
        : "잠시 후 다시 시도하시거나, 아래 내용을 메일이나 카톡으로 보내주세요.";

      mailBtn.hidden = ok;
      copyLabel = ok ? "보낸 내용 복사" : "내용 한 번에 복사";
      copyBtn.textContent = copyLabel;
      editBtn.textContent = ok ? "입력 내용 수정하기" : "다시 시도하기";
      copyNote.textContent = "";

      form.hidden = true;
      result.hidden = false;
      resultText.focus({ preventScroll: true });
      result.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var shop = val("shop");
      var category = val("category");
      var contact = val("contact-info");
      var memo = val("memo");
      var planEl = form.querySelector('input[name="plan"]:checked');
      var plan = planEl ? planEl.value : "";

      var missing = [];
      if (!shop) missing.push("매장·브랜드명");
      if (!category) missing.push("업종");
      if (!plan) missing.push("희망 플랜");
      if (!contact) missing.push("연락처");

      if (missing.length) {
        errorBox.textContent = missing.join(", ") + " 항목을 확인해 주세요.";
        errorBox.hidden = false;
        var firstId = !shop ? "shop" : !category ? "category" : !contact ? "contact-info" : null;
        var target = firstId
          ? document.getElementById(firstId)
          : form.querySelector('input[name="plan"]');
        if (target && target.focus) target.focus();
        if (target && target.scrollIntoView) {
          target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
        }
        return;
      }
      errorBox.hidden = true;

      summaryText =
        "[페이지온 제작 문의]\n\n" +
        "매장·브랜드명 : " + shop + "\n" +
        "업종 : " + category + "\n" +
        "희망 플랜 : " + plan + "\n" +
        "연락처 : " + contact + "\n" +
        "요청사항 : " + (memo || "없음") + "\n";

      resultText.textContent = summaryText;

      /* 전송 실패 시 바로 쓸 수 있도록 메일 링크도 미리 채워 둡니다. */
      var subject = "[페이지온] " + shop + " 제작 문의";
      mailBtn.href =
        "mailto:03m31daypsf@gmail.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(summaryText);

      /* Netlify Forms로 전송: 폼 필드 전체 + form-name */
      var payload = new URLSearchParams();
      payload.append("form-name", "inquiry");
      new FormData(form).forEach(function (value, key) {
        if (key === "form-name") return;
        payload.append(key, typeof value === "string" ? value : "");
      });

      var originalLabel = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "보내는 중…";

      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: payload.toString()
      })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          showResult("success");
        })
        .catch(function () {
          showResult("error");
        })
        .then(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        });
    });

    /* 위 입력을 고치면 안내 문구는 지웁니다. */
    form.addEventListener("input", function () {
      if (!errorBox.hidden) errorBox.hidden = true;
    });

    copyBtn.addEventListener("click", function () {
      function done() {
        copyNote.textContent = "복사되었습니다. 메일에 붙여넣거나 카톡으로 보내주세요.";
        copyBtn.textContent = "복사됨";
        setTimeout(function () { copyBtn.textContent = copyLabel; }, 2600);
      }
      function legacyCopy() {
        var ta = document.createElement("textarea");
        ta.value = summaryText;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-1000px";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
        document.body.removeChild(ta);
        if (ok) done();
        else copyNote.textContent = "복사가 막혀 있습니다. 위 내용을 직접 선택해 복사해 주세요.";
      }

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(summaryText).then(done, legacyCopy);
      } else {
        legacyCopy();
      }
    });

    editBtn.addEventListener("click", function () {
      showForm();
      document.getElementById("shop").focus();
    });
  }
})();
