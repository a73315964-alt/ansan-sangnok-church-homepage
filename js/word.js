/* ============================================================
   성경속으로 (word.html) — 교회 전경 인트로, 이번 주 설교(영상+설교문),
   매일 성경읽기, 새벽기도 묵상, 지난 말씀 아카이브
   ============================================================ */
(function () {
  var sermonIndex = 0;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  // 설교문: 소제목 줄(서론·결론·1. ·첫째,)은 굵은 글씨로
  var MS_HEAD = /^(서\s*론|도\s*입|결\s*론|\d+\.\s.*|(첫|둘|셋|넷|다섯|여섯|일곱)째[,，].*)$/;
  function msHtml(text) {
    return String(text).split("\n").map(function (line) {
      var t = line.trim();
      return t && MS_HEAD.test(t) ? '<strong class="ms-head">' + esc(line) + "</strong>" : esc(line);
    }).join("\n");
  }

  function dparts(dateStr) {
    var d = new Date(dateStr);
    var months = ["1월","2월","3월","4월","5월","6월","7월","8월","9월","10월","11월","12월"];
    return { day: d.getDate(), month: months[d.getMonth()] };
  }

  function revealHero() {
    var bg = document.getElementById("wordHeroBg");
    var content = document.getElementById("wordHeroContent");
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        if (bg) bg.classList.add("is-visible");
        if (content) content.classList.add("is-visible");
      });
    });
  }

  function renderSermonFeature() {
    var host = document.getElementById("sermonFeature");
    var list = window.SERMONS || [];
    if (!host) return;
    if (!list.length) {
      host.innerHTML = '<div class="body"><div class="empty-state">등록된 설교가 없습니다.</div></div>';
      return;
    }
    var s = list[sermonIndex];
    var videoHtml = s.youtube
      ? '<div class="video-frame"><iframe src="https://www.youtube.com/embed/' + esc(s.youtube) + (s.start ? '?start=' + parseInt(s.start, 10) : '') +
        '" title="' + esc(s.title) + ' 설교 영상" allowfullscreen loading="lazy"></iframe></div>'
      : '<div class="video-frame"><div class="video-empty">🎥 설교 영상은 준비 중입니다<br>(js/sermons.js 의 youtube 항목에 영상 ID를 넣으면 표시됩니다)</div></div>';

    var manuscriptHtml = s.manuscript
      ? '<div class="manuscript-inner">' + msHtml(s.manuscript) + "</div>"
      : '<div class="manuscript-inner">설교문이 아직 등록되지 않았습니다.</div>';

    host.innerHTML =
      videoHtml +
      '<div class="body">' +
      '<div class="meta">' + esc(s.dateLabel) + " · " + esc(s.series || "주일예배") + "</div>" +
      "<h3>" + esc(s.title) + "</h3>" +
      '<div class="scripture">' + esc(s.scripture) + " · " + esc(s.preacher) + "</div>" +
      (s.summary ? '<div class="quote-block">' + esc(s.summary) + "</div>" : "") +
      '<button class="manuscript-toggle" id="manuscriptToggle" type="button">' +
      '<span class="arrow">▾</span> 설교문 보기</button>' +
      '<div class="manuscript" id="manuscriptBody">' + manuscriptHtml + "</div>" +
      "</div>";

    var toggle = document.getElementById("manuscriptToggle");
    var body = document.getElementById("manuscriptBody");
    if (toggle && body) {
      toggle.addEventListener("click", function () {
        var open = body.classList.toggle("open");
        toggle.classList.toggle("open", open);
        toggle.innerHTML = '<span class="arrow">▾</span> ' + (open ? "설교문 접기" : "설교문 보기");
      });
    }

    var prevBtn = document.getElementById("sermonPrev");
    var nextBtn = document.getElementById("sermonNext");
    var count = document.getElementById("sermonCount");
    if (prevBtn) prevBtn.disabled = sermonIndex >= list.length - 1; // 더 이전 주
    if (nextBtn) nextBtn.disabled = sermonIndex <= 0; // 더 최근 주
    if (count) count.textContent = (sermonIndex + 1) + " / " + list.length;
  }

  function renderDevotionCard(hostId, data, opts) {
    var host = document.getElementById(hostId);
    if (!host) return;
    var list = data || [];
    if (!list.length) {
      host.innerHTML = '<div class="empty-state">' + opts.emptyText + "</div>";
      return;
    }
    var today = list[0];
    // 이 화면에서만 묵상 제목·한 줄 묵상 대신 고정 인용문을 보여 줌 (자료는 그대로)
    if (opts.quote) {
      today = Object.assign({}, today, { title: "", reflection: opts.quote.text, reflectionBy: opts.quote.by });
    }
    host.innerHTML =
      '<span class="date-badge">' + esc(opts.badge || today.dateLabel) + "</span>" +
      (opts.series && today.series ? '<div class="range">' + esc(today.series) + "</div>" : "") +
      '<div class="range">' + esc(today.range) + "</div>" +
      (today.title ? "<h3>" + esc(today.title) + "</h3>" : "") +
      devotionBodyHtml(today);
  }

  // 본문 말씀 + 묵상 해설(또는 짧은 묵상) — 오늘 묵상과 지난 묵상이 함께 씀
  function devotionBodyHtml(item) {
    return (
      (item.scripture ? '<div class="scripture-text"><pre>' + esc(item.scripture) + "</pre></div>" : "") +
      (item.meditation
        ? meditationHtml(item.meditation)
        : item.reflection ? '<p class="reflection">' + esc(item.reflection) + "</p>" : "") +
      (item.reflectionBy ? '<p class="reflection-by">— ' + esc(item.reflectionBy) + "</p>" : "")
    );
  }

  function paragraphs(text) {
    return String(text || "").split(/\n\s*\n/).map(function (p) {
      return "<p>" + esc(p).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>") + "</p>";
    }).join("");
  }

  function meditationHtml(m) {
    return (
      '<div class="meditation">' +
      '<h4 class="meditation-label">묵상을 위한 본문 해설</h4>' +
      (m.title ? '<p class="meditation-title">“' + esc(m.title) + '”</p>' : "") +
      (m.intro ? '<div class="meditation-intro">' + paragraphs(m.intro) + "</div>" : "") +
      (m.sections || []).map(function (s) {
        return (
          '<div class="meditation-section">' +
          '<h5><span class="meditation-icon" aria-hidden="true">' + esc(s.icon || "") + "</span>" + esc(s.heading) + "</h5>" +
          paragraphs(s.body) +
          "</div>"
        );
      }).join("") +
      (m.prayer
        ? '<div class="meditation-prayer"><h5><span class="meditation-icon" aria-hidden="true">🙏</span>마무리 기도</h5>' + paragraphs(m.prayer) + "</div>"
        : "") +
      "</div>"
    );
  }

  function renderDevotionHistory(hostId, data) {
    var host = document.getElementById(hostId);
    if (!host) return;
    var list = (data || []).slice(1); // 오늘 것 제외한 지난 기록
    if (!list.length) {
      host.innerHTML = "";
      return;
    }
    host.innerHTML = list.map(function (item) {
      var d = dparts(item.date);
      return (
        '<div class="history-entry" data-date="' + esc(item.date || "") + '">' +
        '<button type="button" class="list-item history-item" aria-expanded="false">' +
        '<span class="date"><span class="d">' + d.day + '</span><span class="m">' + d.month + "</span></span>" +
        "<span><h4>" + esc(item.title || (item.meditation && item.meditation.title) || item.series || "") + "</h4><p>" + esc(item.range) + "</p></span>" +
        '<span class="history-arrow" aria-hidden="true">▾</span>' +
        "</button>" +
        '<div class="history-body" hidden>' + devotionBodyHtml(item) + "</div>" +
        "</div>"
      );
    }).join("");
    host.querySelectorAll(".history-item").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var body = btn.nextElementSibling;
        var open = body.hidden;
        body.hidden = !open;
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
  }

  function renderArchive() {
    var host = document.getElementById("archiveList");
    if (!host) return;
    var list = window.SERMONS || [];
    if (!list.length) {
      host.innerHTML = '<div class="empty-state">등록된 설교가 없습니다.</div>';
      return;
    }
    host.innerHTML = list.map(function (s) {
      var d = dparts(s.date);
      return (
        '<div class="list-item">' +
        '<div class="date"><span class="d">' + d.day + '</span><span class="m">' + d.month + "</span></div>" +
        "<div><span class=\"tag-pill\">" + esc(s.series || "설교") + "</span><h4>" + esc(s.title) + "</h4>" +
        "<p>" + esc(s.scripture) + " · " + esc(s.preacher) + "</p></div>" +
        '<a class="btn btn-outline" href="sermon.html?date=' + encodeURIComponent(s.date) + '#thisWeekBox">설교 보기</a>' +
        "</div>"
      );
    }).join("");
  }

  document.addEventListener("DOMContentLoaded", function () {
    revealHero();
    renderSermonFeature();
    renderDevotionCard("dailyReadingCard", window.DAILY_READING, { emptyText: "오늘의 성경읽기가 아직 등록되지 않았습니다.", badge: "하루 3장씩 화이팅",
      quote: {
        text: "“성경은 하나님께서 인간에게 주신 가장 위대한 선물이다. 그러므로 우리는 그것을 읽고, 묵상하고, 삶으로 살아내야 한다.”",
        by: "찰스 스펄전 (Charles H. Spurgeon)",
      },
    });
    renderDevotionCard("dawnPrayerCard", window.DAWN_PRAYER, { emptyText: "오늘의 새벽기도 묵상이 아직 등록되지 않았습니다.", series: true });
    renderDevotionHistory("dawnPrayerHistory", window.DAWN_PRAYER);
    renderArchive();

    var prevBtn = document.getElementById("sermonPrev");
    var nextBtn = document.getElementById("sermonNext");
    if (prevBtn) prevBtn.addEventListener("click", function () {
      var list = window.SERMONS || [];
      if (sermonIndex < list.length - 1) { sermonIndex++; renderSermonFeature(); }
    });
    if (nextBtn) nextBtn.addEventListener("click", function () {
      if (sermonIndex > 0) { sermonIndex--; renderSermonFeature(); }
    });

    var historyToggles = document.querySelectorAll("[data-history-toggle]");
    historyToggles.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = document.getElementById(btn.getAttribute("data-history-toggle"));
        if (!target) return;
        var open = target.classList.toggle("open");
        btn.textContent = open ? "묵상 기록 접기" : "지난 묵상 보기";
      });
    });
  });
})();
