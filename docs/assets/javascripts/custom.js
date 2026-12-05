/**
 * PaperHub Custom JS v4
 *
 * 1. Homepage button — injected next to the site title in header
 * 2. Search box    — top-10 word-cloud keywords as quick suggestions
 * 3. Conference nav strip — rendered server-side (overrides/main.html)
 * 4. Catalog search — fuzzy keyword, bilingual paper-title, and abstract lookup
 * 5. Word cloud    — full-English, loaded from assets/word_data.json
 *    · Skeleton screen while loading
 *    · Hover tooltip: conference name + paper count
 *    · Click: trigger MkDocs search
 *    · Responsive (redraws on window resize)
 */
(function () {
  "use strict";

  /* ───────────────────────────────────────────────────────────
     UTILITY
  ─────────────────────────────────────────────────────────── */
  // Resolve the script path before instant navigation changes the document URL.
  var siteBase = (function () {
    var script = document.querySelector('script[src*="assets/javascripts/custom.js"]');
    if (script) {
      try {
        var url = new URL(script.getAttribute("src"), window.location.href);
        return url.pathname.replace(/assets\/javascripts\/custom\.js.*$/, "");
      } catch (_err) {}
    }

    var parts = location.pathname.split("/").filter(Boolean);
    if (parts.length === 0) return "/";
    if (parts.length > 1 && parts[0] === "paperhub") return "/paperhub/";
    return "/";
  })();

  function getBase() {
    return siteBase;
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  /* ───────────────────────────────────────────────────────────
     1. HOMEPAGE BUTTON  (injected after site title in header)
  ─────────────────────────────────────────────────────────── */
  function initHomeBtn() {
    if (document.getElementById("ph-homebtn")) return;
    var title = document.querySelector(".md-header__title");
    if (!title) return;

    var btn = document.createElement("a");
    btn.id = "ph-homebtn";
    btn.className = "ph-homebtn";
    btn.href = getBase();
    btn.title = "Return to Homepage";
    btn.setAttribute("aria-label", "Homepage");
    btn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">' +
      '<path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>';
    // btn.innerHTML =
    //   '<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true">' +
    //   '<path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>' +
    //   '<span>Home</span>';

    title.after(btn);
  }

  /* ───────────────────────────────────────────────────────────
     2. WORD CLOUD DATA  (fetched once, cached)
  ─────────────────────────────────────────────────────────── */
  var _wcd = null;
  var _wcdPromise = null;
  var _paperData = null;
  var _paperDataPromise = null;
  var _abstractData = null;
  var _abstractDataPromise = null;

  function loadWCD() {
    if (_wcd) return Promise.resolve(_wcd);
    if (_wcdPromise) return _wcdPromise;
    var url = getBase() + "assets/word_data.json";
    _wcdPromise = fetch(url)
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function (d) {
        _wcd = d;
        _wcdPromise = null;
        return d;
      })
      .catch(function (err) {
        _wcdPromise = null;
        throw err;
      });
    return _wcdPromise;
  }

  function loadPaperData() {
    if (_paperData) return Promise.resolve(_paperData);
    if (_paperDataPromise) return _paperDataPromise;
    var url = getBase() + "assets/paper_data.json";
    _paperDataPromise = fetch(url)
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function (d) {
        _paperData = d;
        _paperDataPromise = null;
        return d;
      })
      .catch(function (err) {
        _paperDataPromise = null;
        throw err;
      });
    return _paperDataPromise;
  }

  function loadAbstractData() {
    if (_abstractData) return Promise.resolve(_abstractData);
    if (_abstractDataPromise) return _abstractDataPromise;
    var url = getBase() + "assets/abstract_data.json";
    _abstractDataPromise = fetch(url)
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function (d) {
        _abstractData = d;
        _abstractDataPromise = null;
        return d;
      })
      .catch(function (err) {
        _abstractDataPromise = null;
        throw err;
      });
    return _abstractDataPromise;
  }

  /* ───────────────────────────────────────────────────────────
     3. CATALOG SEARCH  (keywords and all paper titles)
  ─────────────────────────────────────────────────────────── */
  var CATALOG_RESULT_LIMIT = 200;

  // Keywords exist on two tiers: curated tags written by hand, and keywords
  // derived from title/abstract for papers that ship without any.  Both are
  // searchable and both appear in the "browse all keywords" table, but only
  // curated ones feed the word cloud and trending suggestions, which are meant
  // to highlight research directions rather than generic vocabulary.
  function curatedKeywords(data) {
    var all = (data && data.keywords) || [];
    var curated = all.filter(function (kw) { return !kw.auto; });
    return curated.length ? curated : all;
  }

  function normalizeSearchText(value) {
    var text = String(value || "");
    try { text = text.normalize("NFKD"); } catch (_err) {}
    return text
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[’']/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9\u4e00-\u9fff]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function compactSearchText(value) {
    return String(value || "").replace(/\s+/g, "");
  }

  var _catalogTextCache = typeof WeakMap === "function" ? new WeakMap() : null;

  function hasChineseText(value) {
    return /[\u4e00-\u9fff]/.test(String(value || ""));
  }

  function editDistance(left, right) {
    var a = String(left || "");
    var b = String(right || "");
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    var previous = [];
    for (var j = 0; j <= b.length; j++) previous[j] = j;
    for (var i = 1; i <= a.length; i++) {
      var current = [i];
      for (j = 1; j <= b.length; j++) {
        current[j] = Math.min(
          current[j - 1] + 1,
          previous[j] + 1,
          previous[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1)
        );
      }
      previous = current;
    }
    return previous[b.length];
  }

  function wordMatchScore(queryWord, candidateWord, allowSubstitution) {
    if (queryWord === candidateWord) return 100;
    if (candidateWord.indexOf(queryWord) === 0) return 94;
    if (candidateWord.indexOf(queryWord) !== -1) return 84;
    if (!allowSubstitution || queryWord.length < 3 || candidateWord.length < 3) return 0;

    var distance = editDistance(queryWord, candidateWord);
    var similarity = 1 - (distance / Math.max(queryWord.length, candidateWord.length));
    return similarity >= 0.62 ? Math.round(45 + similarity * 35) : 0;
  }

  function catalogItemSearchText(item, textKey) {
    if (textKey === "title") {
      return [item.title || "", item.title_zh || ""].join(" ");
    }
    if (textKey === "abstract") {
      return [
        item.abstract_en || "",
        item.abstract_zh || "",
        item.abstract_other || "",
      ].join(" ");
    }
    return [item[textKey] || "", (item.aliases || []).join(" ")].join(" ");
  }

  function prepareCatalogText(item, textKey) {
    var cached = _catalogTextCache ? _catalogTextCache.get(item) : null;
    if (cached && cached[textKey]) return cached[textKey];

    // Abstract search normalises several megabytes of text, so cache the
    // normalised form per item and text field instead of rebuilding per keypress.
    var normalized = normalizeSearchText(catalogItemSearchText(item, textKey));
    var prepared = { normalized: normalized, compact: compactSearchText(normalized) };
    if (_catalogTextCache) {
      if (!cached) {
        cached = {};
        _catalogTextCache.set(item, cached);
      }
      cached[textKey] = prepared;
    }
    return prepared;
  }

  function prepareCatalogQuery(query) {
    var normalized = normalizeSearchText(query);
    return { normalized: normalized, compact: compactSearchText(normalized) };
  }

  function catalogMatchScore(q, prepared, allowSubstitution) {
    var value = prepared.normalized;
    if (!q.normalized || !value) return -1;
    if (q.normalized === value) return 10000;
    if (value.indexOf(q.normalized) === 0) return 9200 - Math.min(500, value.length - q.normalized.length);
    var position = value.indexOf(q.normalized);
    if (position !== -1) return 8500 - Math.min(700, position);

    if (prepared.compact.indexOf(q.compact) === 0) return 8100;
    if (prepared.compact.indexOf(q.compact) !== -1) return 7700;

    var queryWords = q.normalized.split(" ");
    var candidateWords = value.split(" ");
    var total = 0;
    for (var i = 0; i < queryWords.length; i++) {
      var best = 0;
      for (var j = 0; j < candidateWords.length; j++) {
        best = Math.max(best, wordMatchScore(queryWords[i], candidateWords[j], allowSubstitution));
      }
      if (best < 45) return -1;
      total += best;
    }
    return 5000 + Math.round(total / queryWords.length * 10) - Math.min(400, candidateWords.length * 4);
  }

  function findCatalogMatches(items, query, textKey) {
    // Paper title/abstract lookup deliberately uses containment only. Acronyms
    // such as "FHE" may match "FHEX" or "YFHE", but must never be rewritten
    // to nearby spellings such as "FLE" through edit-distance substitution.
    var q = prepareCatalogQuery(query);
    var allowSubstitution = textKey === "text";
    if (!q.normalized) return [];
    return (items || []).map(function (item) {
      return {
        item: item,
        score: catalogMatchScore(q, prepareCatalogText(item, textKey), allowSubstitution),
      };
    }).filter(function (match) {
      return match.score >= 0;
    }).sort(function (left, right) {
      if (right.score !== left.score) return right.score - left.score;
      var rightCount = right.item.count || 0;
      var leftCount = left.item.count || 0;
      if (rightCount !== leftCount) return rightCount - leftCount;
      var leftLabel = left.item.title || left.item[textKey] || "";
      var rightLabel = right.item.title || right.item[textKey] || "";
      return String(leftLabel).localeCompare(String(rightLabel));
    });
  }

  function prewarmCatalogText(items, textKey) {
    (items || []).forEach(function (item) { prepareCatalogText(item, textKey); });
  }

  function randomSample(items, count) {
    var copy = (items || []).slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = copy[i];
      copy[i] = copy[j];
      copy[j] = temp;
    }
    return copy.slice(0, count);
  }

  function setSearchParam(name, value) {
    try {
      var url = new URL(window.location.href);
      if (value) url.searchParams.set(name, value);
      else url.searchParams.delete(name);
      history.replaceState(null, "", url.toString());
    } catch (_err) {}
  }

  function getSearchParam(name) {
    try {
      return new URL(window.location.href).searchParams.get(name) || "";
    } catch (_err) {
      return "";
    }
  }

  var _keywordFallbackSeq = 0;

  function renderKeywordSearchResults(query, matches, shouldScroll) {
    _keywordFallbackSeq++;  // cancel any in-flight fallback render
    var section = document.getElementById("keyword-results");
    var title = document.getElementById("keyword-results-title");
    var meta = document.getElementById("keyword-results-meta");
    var list = document.getElementById("keyword-results-list");
    if (!section || !title || !meta || !list) return;

    var uniquePapers = {};
    (matches || []).forEach(function (match) {
      (match.item.papers || []).forEach(function (paper) {
        if (!uniquePapers[paper.url]) uniquePapers[paper.url] = paper;
      });
    });
    var papers = Object.keys(uniquePapers).map(function (url) { return uniquePapers[url]; });

    if (!matches.length) {
      title.textContent = "未找到匹配关键词";
      meta.textContent = "请尝试更短的关键词、不同拼写或选择下拉建议。";
      list.innerHTML = '<div class="wc-results__empty">没有与“' + esc(query) + '”匹配的关键词。</div>';
      section.classList.remove("is-active");
      setSearchParam("keyword", query);
      return;
    }

    var exact = matches.length === 1 && normalizeSearchText(matches[0].item.text) === normalizeSearchText(query);
    title.textContent = exact ? matches[0].item.text : "“" + query + "”的关键词检索结果";
    meta.textContent = matches.length + " 个匹配关键词 · " + papers.length + " 篇相关论文" +
      (papers.length > CATALOG_RESULT_LIMIT ? " · 显示前 " + CATALOG_RESULT_LIMIT + " 篇" : "");
    list.innerHTML = renderPaperCards(papers.slice(0, CATALOG_RESULT_LIMIT), query, true);
    section.classList.add("is-active");
    setSearchParam("keyword", query);
    if (shouldScroll) section.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Keyword search only knows the tag vocabulary; when a query is not in it we
  // still want to surface papers whose title or abstract mentions it.
  function renderKeywordFallbackResults(query, titleMatches, abstractMatches, complete) {
    var section = document.getElementById("keyword-results");
    var title = document.getElementById("keyword-results-title");
    var meta = document.getElementById("keyword-results-meta");
    var list = document.getElementById("keyword-results-list");
    if (!section || !title || !meta || !list) return;

    var seen = {};
    var merged = [];
    (abstractMatches || []).forEach(function (match) {
      var paper = match.item;
      if (!paper || !paper.url || seen[paper.url]) return;
      seen[paper.url] = true;
      merged.push({ paper: paper, score: match.score, fromAbstract: true });
    });
    (titleMatches || []).forEach(function (match) {
      var paper = match.item;
      if (!paper || !paper.url || seen[paper.url]) return;
      seen[paper.url] = true;
      merged.push({ paper: paper, score: match.score, fromAbstract: false });
    });
    merged.sort(function (left, right) { return right.score - left.score; });

    var counts = [];
    if ((titleMatches || []).length) counts.push("标题 " + titleMatches.length + " 篇");
    if ((abstractMatches || []).length) counts.push("摘要 " + abstractMatches.length + " 篇");

    title.textContent = "“" + query + "”的标题与摘要检索结果";
    meta.textContent = "关键词库暂未收录该词，已回退到标题与摘要检索" +
      (counts.length ? " · " + counts.join(" · ") : "") +
      (complete ? "" : " · 正在补全摘要结果…");

    if (!merged.length) {
      list.innerHTML = '<div class="wc-results__empty">没有与“' + esc(query) + '”匹配的关键词、标题或摘要。</div>';
    } else {
      list.innerHTML = merged.slice(0, CATALOG_RESULT_LIMIT).map(function (entry) {
        return entry.fromAbstract
          ? renderAbstractCards([entry.paper], query)
          : renderPaperCards([entry.paper], query, false);
      }).join("");
    }
    section.classList.add("is-active");
    setSearchParam("keyword", query);
  }

  function runKeywordFallback(query, shouldScroll) {
    var section = document.getElementById("keyword-results");
    var title = document.getElementById("keyword-results-title");
    var meta = document.getElementById("keyword-results-meta");
    var list = document.getElementById("keyword-results-list");
    if (!section || !title || !meta || !list) return;

    var token = ++_keywordFallbackSeq;
    title.textContent = "“" + query + "”的标题与摘要检索结果";
    meta.textContent = "关键词库暂未收录该词，正在检索论文标题与摘要…";
    list.innerHTML = '<div class="wc-results__empty">正在检索标题与摘要，请稍候…</div>';
    section.classList.add("is-active");
    setSearchParam("keyword", query);
    if (shouldScroll) section.scrollIntoView({ behavior: "smooth", block: "start" });

    loadPaperData().then(function (paperData) {
      if (token !== _keywordFallbackSeq) return null;
      var titleMatches = findCatalogMatches(paperData.papers || [], query, "title");
      renderKeywordFallbackResults(query, titleMatches, [], false);
      return loadAbstractData().then(function (abstractData) {
        if (token !== _keywordFallbackSeq) return;
        var abstractMatches = findCatalogMatches(abstractData.papers || [], query, "abstract");
        renderKeywordFallbackResults(query, titleMatches, abstractMatches, true);
      });
    }).catch(function () {
      if (token !== _keywordFallbackSeq) return;
      meta.textContent = "回退检索失败，请刷新页面后重试。";
      list.innerHTML = '<div class="wc-results__empty">标题/摘要数据加载失败。</div>';
    });
  }

  function renderPaperSearchResults(query, matches, shouldScroll) {
    var section = document.getElementById("paper-search-results");
    var title = document.getElementById("paper-search-results-title");
    var meta = document.getElementById("paper-search-results-meta");
    var list = document.getElementById("paper-search-results-list");
    if (!section || !title || !meta || !list) return;

    var papers = (matches || []).map(function (match) { return match.item; });
    if (!papers.length) {
      title.textContent = "未找到匹配论文";
      meta.textContent = "请尝试缩短标题、检查拼写或选择下拉建议。";
      list.innerHTML = '<div class="wc-results__empty">没有与“' + esc(query) + '”匹配的论文标题。</div>';
      section.classList.remove("is-active");
      setSearchParam("title", query);
      return;
    }

    title.textContent = "“" + query + "”的标题检索结果";
    meta.textContent = "找到 " + papers.length + " 篇论文" +
      (papers.length > CATALOG_RESULT_LIMIT ? " · 显示匹配度最高的前 " + CATALOG_RESULT_LIMIT + " 篇" : "");
    list.innerHTML = renderPaperCards(papers.slice(0, CATALOG_RESULT_LIMIT), query, false);
    section.classList.add("is-active");
    setSearchParam("title", query);
    if (shouldScroll) section.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function abstractSourceForQuery(paper, query) {
    var sources = hasChineseText(query)
      ? [paper.abstract_zh, paper.abstract_other, paper.abstract_en]
      : [paper.abstract_en, paper.abstract_other, paper.abstract_zh];
    var normalizedQuery = normalizeSearchText(query);
    for (var i = 0; i < sources.length; i++) {
      if (sources[i] && normalizeSearchText(sources[i]).indexOf(normalizedQuery) !== -1) {
        return sources[i];
      }
    }
    return sources.find(function (source) { return !!source; }) || "";
  }

  function searchableCharacterMap(text) {
    var source = String(text || "");
    var out = "";
    var map = [];
    var pendingSpace = false;
    for (var i = 0; i < source.length; i++) {
      var ch = source.charAt(i);
      if (ch === "’" || ch === "'") continue;
      var normalized = ch;
      try { normalized = normalized.normalize("NFKD"); } catch (_err) {}
      var kept = normalized.toLowerCase().replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\u4e00-\u9fff]/g, "");
      if (!kept) {
        if (out) pendingSpace = true;
        continue;
      }
      if (pendingSpace) {
        out += " ";
        map.push(i);
        pendingSpace = false;
      }
      for (var j = 0; j < kept.length; j++) {
        out += kept.charAt(j);
        map.push(i);
      }
    }
    return { text: out, map: map };
  }

  function locateSnippetIndex(source, query) {
    var lowerSource = source.toLowerCase();
    var lowerQuery = String(query || "").toLowerCase().trim();
    if (!lowerQuery) return -1;
    var direct = lowerSource.indexOf(lowerQuery);
    if (direct >= 0) return direct;

    // Abstracts may separate the same phrase with punctuation or line breaks,
    // so locate the match on a normalised copy and map it back to raw offsets.
    var mapped = searchableCharacterMap(source);
    var normalizedQuery = normalizeSearchText(query);
    var position = mapped.text.indexOf(normalizedQuery);
    if (position >= 0) return mapped.map[position] === undefined ? -1 : mapped.map[position];

    var words = normalizedQuery.split(" ").filter(function (word) { return word.length >= 2; });
    for (var i = 0; i < words.length; i++) {
      position = mapped.text.indexOf(words[i]);
      if (position >= 0 && mapped.map[position] !== undefined) return mapped.map[position];
    }
    return -1;
  }

  function abstractSnippet(paper, query) {
    var source = abstractSourceForQuery(paper, query);
    if (!source) return "";
    var limit = 320;
    var index = locateSnippetIndex(source, query);
    var start = index >= 0 ? Math.max(0, index - 110) : 0;
    var end = Math.min(source.length, start + limit);
    if (end - start < limit && start > 0) start = Math.max(0, end - limit);
    return (start > 0 ? "…" : "") + source.slice(start, end).trim() + (end < source.length ? "…" : "");
  }

  function renderAbstractCards(papers, query) {
    if (!papers || !papers.length) {
      return '<div class="wc-results__empty">暂无可展示的摘要。</div>';
    }
    return papers.map(function (paper) {
      var snippet = abstractSnippet(paper, query);
      var titles = paperTitlePair(paper, query);
      return (
        '<article class="wc-paper-card">' +
          '<div class="wc-paper-card__conf">' + esc(paper.conf || "") + '</div>' +
          '<a class="wc-paper-card__title" href="' + esc(paperHref(paper.url)) + '">' + esc(titles.primary || "论文详情") + '</a>' +
          (titles.secondary ? '<div class="wc-paper-card__title-alt">' + esc(titles.secondary) + '</div>' : '') +
          '<p class="wc-paper-card__summary wc-paper-card__summary--match">' + esc(snippet || "打开论文页面查看摘要。") + '</p>' +
        '</article>'
      );
    }).join("");
  }

  function renderAbstractSearchResults(query, matches, shouldScroll) {
    var section = document.getElementById("abstract-search-results");
    var title = document.getElementById("abstract-search-results-title");
    var meta = document.getElementById("abstract-search-results-meta");
    var list = document.getElementById("abstract-search-results-list");
    if (!section || !title || !meta || !list) return;

    var papers = (matches || []).map(function (match) { return match.item; });
    if (!papers.length) {
      title.textContent = "未找到匹配摘要";
      meta.textContent = "请尝试更短的连续词组或选择下拉建议。";
      list.innerHTML = '<div class="wc-results__empty">没有与“' + esc(query) + '”匹配的中英文摘要。</div>';
      section.classList.remove("is-active");
      setSearchParam("abstract", query);
      return;
    }

    title.textContent = query ? "“" + query + "”的摘要检索结果" : "随机摘要推荐";
    meta.textContent = "找到 " + papers.length + " 篇论文" +
      (papers.length > CATALOG_RESULT_LIMIT ? " · 显示匹配度最高的前 " + CATALOG_RESULT_LIMIT + " 篇" : "");
    list.innerHTML = renderAbstractCards(papers.slice(0, CATALOG_RESULT_LIMIT), query);
    section.classList.add("is-active");
    setSearchParam("abstract", query);
    if (shouldScroll) section.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  var CATALOG_MODES = {
    keyword: {
      textKey: "text",
      param: "keyword",
      emptyHint: "当前显示出现频率最高的 5 个关键词。",
    },
    paper: {
      textKey: "title",
      param: "title",
      emptyHint: "当前随机显示 5 篇论文。",
    },
    abstract: {
      textKey: "abstract",
      param: "abstract",
      emptyHint: "当前随机显示 5 篇论文摘要。",
    },
  };

  function initCatalogSearch() {
    document.querySelectorAll("[data-catalog-search]").forEach(function (root) {
      if (root._phCatalogInit) return;
      root._phCatalogInit = true;

      var mode = root.getAttribute("data-catalog-search");
      var config = CATALOG_MODES[mode] || CATALOG_MODES.keyword;
      var form = root.querySelector(".catalog-search__form");
      var input = root.querySelector(".catalog-search__input");
      var dropdown = root.querySelector(".catalog-search__suggestions");
      var hint = root.querySelector(".catalog-search__hint");
      if (!form || !input || !dropdown) return;
      var defaultHint = hint ? hint.textContent : "";

      var items = [];
      var shown = [];
      var activeIndex = -1;
      var ready = false;

      function suggestionLabel(item, query) {
        if (mode === "keyword") return item.text || "";
        return paperTitlePair(item, query).primary;
      }

      function suggestionMeta(item) {
        return mode === "keyword" ? item.count + " 篇" : (item.conf || "");
      }

      function closeDropdown() {
        dropdown.hidden = true;
        input.setAttribute("aria-expanded", "false");
        input.removeAttribute("aria-activedescendant");
        activeIndex = -1;
      }

      function setActive(index) {
        var options = dropdown.querySelectorAll("[role=option]");
        if (!options.length) return;
        activeIndex = (index + options.length) % options.length;
        options.forEach(function (option, optionIndex) {
          option.classList.toggle("is-active", optionIndex === activeIndex);
          option.setAttribute("aria-selected", optionIndex === activeIndex ? "true" : "false");
        });
        input.setAttribute("aria-activedescendant", options[activeIndex].id);
      }

      function selectItem(item) {
        var query = input.value.trim();
        if (mode === "keyword") {
          input.value = item.text || "";
          closeDropdown();
          renderKeywordSearchResults(item.text || "", [{ item: item, score: 10000 }], true);
        } else if (mode === "abstract") {
          closeDropdown();
          renderAbstractSearchResults(query, [{ item: item, score: 10000 }], true);
        } else {
          input.value = suggestionLabel(item, query) || item.title || "";
          closeDropdown();
          renderPaperSearchResults(input.value, [{ item: item, score: 10000 }], true);
        }
        input.focus();
      }

      function renderSuggestions(suggestions, query) {
        var seenSuggestionText = {};
        shown = suggestions.filter(function (item) {
          var text = suggestionLabel(item, query);
          var key = normalizeSearchText(text);
          if (!key || seenSuggestionText[key]) return false;
          seenSuggestionText[key] = true;
          return true;
        }).slice(0, 5);
        activeIndex = -1;
        if (!shown.length) {
          dropdown.innerHTML = '<div class="catalog-search__no-suggestion">没有匹配建议，按 Enter 继续检索</div>';
        } else {
          dropdown.innerHTML = shown.map(function (item, index) {
            var text = suggestionLabel(item, query);
            var metaText = suggestionMeta(item);
            return '<button type="button" class="catalog-search__suggestion" role="option"' +
              ' id="catalog-search-option-' + mode + '-' + index + '" aria-selected="false" data-index="' + index + '">' +
              '<span class="catalog-search__suggestion-text">' + esc(text) + '</span>' +
              '<span class="catalog-search__suggestion-meta">' + esc(metaText) + '</span>' +
              '</button>';
          }).join("");
        }

        dropdown.querySelectorAll("[role=option]").forEach(function (option) {
          option.addEventListener("mousedown", function (event) {
            event.preventDefault();
            selectItem(shown[parseInt(option.getAttribute("data-index"), 10)]);
          });
        });
        dropdown.hidden = false;
        input.setAttribute("aria-expanded", "true");
        if (hint) {
          hint.textContent = query
            ? (shown.length ? "找到相关建议，按 Enter 检索全部匹配结果。" : "未找到直接建议，按 Enter 尝试模糊检索。")
            : config.emptyHint;
        }
      }

      function updateSuggestions() {
        if (!ready) return;
        var query = input.value.trim();
        if (!query) {
          renderSuggestions(mode === "keyword" ? items : randomSample(items, 25), "");
          return;
        }
        renderSuggestions(findCatalogMatches(items, query, config.textKey).slice(0, 25).map(function (match) {
          return match.item;
        }), query);
      }

      function runSearch(rawQuery, shouldScroll) {
        var query = String(rawQuery || "").trim();
        if (!query || !ready) return;
        var matches = findCatalogMatches(items, query, config.textKey);
        if (mode === "keyword") {
          if (matches.length) renderKeywordSearchResults(query, matches, shouldScroll);
          else runKeywordFallback(query, shouldScroll);
        }
        else if (mode === "abstract") renderAbstractSearchResults(query, matches, shouldScroll);
        else renderPaperSearchResults(query, matches, shouldScroll);
        closeDropdown();
      }

      input.addEventListener("focus", function () { updateSuggestions(); });
      input.addEventListener("click", function () {
        if (dropdown.hidden) updateSuggestions();
      });
      input.addEventListener("input", function () { updateSuggestions(); });
      input.addEventListener("keydown", function (event) {
        if (event.key === "ArrowDown" && !dropdown.hidden) {
          event.preventDefault(); setActive(activeIndex + 1);
        } else if (event.key === "ArrowUp" && !dropdown.hidden) {
          event.preventDefault(); setActive(activeIndex - 1);
        } else if (event.key === "Enter" && activeIndex >= 0 && shown[activeIndex]) {
          event.preventDefault(); selectItem(shown[activeIndex]);
        } else if (event.key === "Escape") {
          closeDropdown();
        }
      });
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        runSearch(input.value, true);
      });
      document.addEventListener("click", function (event) {
        if (!root.contains(event.target)) closeDropdown();
      });

      if (hint && mode === "abstract") hint.textContent = "摘要数据加载中，请稍候…";

      var dataPromise = mode === "keyword"
        ? loadWCD()
        : (mode === "abstract" ? loadAbstractData() : loadPaperData());
      dataPromise.then(function (data) {
        items = mode === "keyword" ? (data.keywords || []) : (data.papers || []);
        if (mode === "abstract") prewarmCatalogText(items, "abstract");
        ready = true;
        var initial = getSearchParam(config.param);
        if (initial) {
          input.value = initial;
          runSearch(initial, false);
        }
        if (hint) hint.textContent = defaultHint;
      }).catch(function () {
        if (hint) hint.textContent = "检索数据加载失败，请刷新页面后重试。";
      });
    });
  }

  /* ───────────────────────────────────────────────────────────
     3b. CUSTOM SEARCH  (one query, applied to selected fields)
  ─────────────────────────────────────────────────────────── */
  var CATALOG_COMBO_FIELDS = {
    keyword: { label: "关键词", textKey: "text" },
    title: { label: "论文标题", textKey: "title" },
    abstract: { label: "摘要内容", textKey: "abstract" },
  };

  var CATALOG_COMBO_MODES = {
    all: { label: "同时满足全部条件（AND）" },
    any: { label: "满足任一条件（OR）" },
  };

  function comboPaperIndex(paperData, abstractData) {
    var index = {};
    (paperData && paperData.papers || []).forEach(function (paper) {
      if (paper && paper.url) index[paper.url] = { meta: paper, abstract: null };
    });
    (abstractData && abstractData.papers || []).forEach(function (paper) {
      if (!paper || !paper.url) return;
      if (!index[paper.url]) index[paper.url] = { meta: paper, abstract: paper };
      else index[paper.url].abstract = paper;
    });
    return index;
  }

  function initCustomSearch() {
    var root = document.querySelector("[data-custom-search]");
    if (!root || root._phCustomInit) return;
    root._phCustomInit = true;

    var form = root.querySelector("form");
    var input = root.querySelector("#custom-search-input");
    var hint = document.getElementById("custom-search-hint");
    var section = document.getElementById("custom-search-results");
    var sectionTitle = document.getElementById("custom-search-results-title");
    var sectionMeta = document.getElementById("custom-search-results-meta");
    var list = document.getElementById("custom-search-results-list");
    if (!form || !input || !section || !list) return;

    var defaultHint = hint ? hint.textContent.trim() : "";
    var searchToken = 0;

    function fieldInputs() {
      return Array.prototype.slice.call(
        form.querySelectorAll("input[name=catalog-combo-field]")
      );
    }

    function selectedFields() {
      return fieldInputs()
        .filter(function (box) { return box.checked; })
        .map(function (box) { return box.value; })
        .filter(function (value) { return CATALOG_COMBO_FIELDS[value]; });
    }

    function currentMode() {
      var checked = form.querySelector("input[name=catalog-combo-mode]:checked");
      var value = checked ? checked.value : "any";
      return CATALOG_COMBO_MODES[value] ? value : "any";
    }

    function fieldsLabel(fields) {
      return fields.map(function (field) { return CATALOG_COMBO_FIELDS[field].label; }).join(" + ");
    }

    function renderResults(query, fields, mode, counts, papers, shouldScroll) {
      var modeInfo = CATALOG_COMBO_MODES[mode];
      sectionTitle.textContent = "“" + query + "”的组合检索结果";

      var countParts = fields.map(function (field) {
        return CATALOG_COMBO_FIELDS[field].label + " " + counts[field] + " 篇";
      });
      sectionMeta.textContent = countParts.join(" · ") +
        " · " + modeInfo.label + "后 " + papers.length + " 篇";

      if (!papers.length) {
        list.innerHTML = mode === "all"
          ? '<div class="wc-results__empty">没有同时满足全部勾选项目的论文，可切换为“满足任一条件”，或减少勾选项目。</div>'
          : '<div class="wc-results__empty">没有与“' + esc(query) + '”匹配的论文，可更换检索内容或勾选更多检索项目。</div>';
      } else {
        list.innerHTML = papers.slice(0, CATALOG_RESULT_LIMIT).map(function (entry) {
          return entry.abstract
            ? renderAbstractCards([entry.abstract], entry.abstractQuery)
            : renderPaperCards([entry.meta], query, true);
        }).join("");
      }
      section.classList.add("is-active");
      if (shouldScroll) section.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function runSearch(shouldScroll) {
      var query = input.value.trim();
      var fields = selectedFields();
      var mode = currentMode();

      if (!fields.length) {
        if (hint) hint.textContent = "请至少勾选一个检索项目（关键词、论文标题或摘要内容）。";
        return;
      }
      if (!query) {
        if (hint) hint.textContent = "请输入要检索的内容。";
        return;
      }

      var token = ++searchToken;
      if (hint) hint.textContent = "正在检索“" + fieldsLabel(fields) + "”，请稍候…";
      sectionMeta.textContent = "正在组合检索…";
      list.innerHTML = '<div class="wc-results__empty">正在加载检索数据，请稍候…</div>';
      section.classList.add("is-active");

      Promise.all([loadWCD(), loadPaperData(), loadAbstractData()]).then(function (results) {
        if (token !== searchToken) return;
        var wordData = results[0], paperData = results[1], abstractData = results[2];
        var sources = {
          keyword: wordData.keywords || [],
          title: paperData.papers || [],
          abstract: abstractData.papers || [],
        };

        var matched = {};
        var counts = {};
        fields.forEach(function (field) {
          matched[field] = findCatalogMatches(
            sources[field], query, CATALOG_COMBO_FIELDS[field].textKey
          );
        });

        var sets = [];
        var scores = {};
        var abstractUrls = {};
        function addSet(field) {
          var urls = {};
          matched[field].forEach(function (match) {
            var urls_ = field === "keyword"
              ? (match.item.papers || []).map(function (paper) { return paper.url; })
              : [match.item.url];
            urls_.forEach(function (url) {
              urls[url] = true;
              scores[url] = (scores[url] || 0) + match.score;
            });
            if (field === "abstract") abstractUrls[match.item.url] = true;
          });
          counts[field] = Object.keys(urls).length;
          sets.push(urls);
        }
        fields.forEach(addSet);

        var combined;
        if (mode === "any") {
          combined = {};
          sets.forEach(function (set) {
            Object.keys(set).forEach(function (url) { combined[url] = true; });
          });
        } else {
          combined = Object.assign({}, sets[0]);
          for (var i = 1; i < sets.length; i++) {
            Object.keys(combined).forEach(function (url) {
              if (!sets[i][url]) delete combined[url];
            });
          }
        }

        var index = comboPaperIndex(paperData, abstractData);
        var papers = Object.keys(combined)
          .filter(function (url) { return index[url]; })
          .sort(function (left, right) {
            var diff = (scores[right] || 0) - (scores[left] || 0);
            if (diff) return diff;
            return String(index[left].meta.title || "").localeCompare(String(index[right].meta.title || ""));
          })
          .map(function (url) {
            return {
              meta: index[url].meta,
              abstract: abstractUrls[url] ? index[url].abstract : null,
              abstractQuery: query,
            };
          });

        setSearchParams(query, fields, mode);
        renderResults(query, fields, mode, counts, papers, shouldScroll);
        if (hint) hint.textContent = defaultHint;
      }).catch(function () {
        if (token !== searchToken) return;
        if (hint) hint.textContent = "检索数据加载失败，请刷新页面后重试。";
        sectionMeta.textContent = "检索数据加载失败。";
        list.innerHTML = '<div class="wc-results__empty">请检查网络后刷新页面重试。</div>';
      });
    }

    function setSearchParams(query, fields, mode) {
      try {
        var url = new URL(window.location.href);
        url.searchParams.set("q", query);
        url.searchParams.set("fields", fields.join(","));
        url.searchParams.set("mode", mode);
        history.replaceState(null, "", url.toString());
      } catch (_err) {}
    }

    function readSearchParams() {
      var params;
      try {
        params = new URL(window.location.href).searchParams;
      } catch (_err) {
        return null;
      }
      var query = params.get("q") || "";
      if (!query) return null;
      var fields = (params.get("fields") || "keyword,title,abstract")
        .split(",")
        .filter(function (value) { return CATALOG_COMBO_FIELDS[value]; });
      return {
        query: query,
        fields: fields.length ? fields : ["keyword"],
        mode: params.get("mode") === "all" ? "all" : "any",
      };
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      runSearch(true);
    });

    form.addEventListener("reset", function () {
      searchToken++;
      section.classList.remove("is-active");
      sectionTitle.textContent = "组合检索";
      sectionMeta.textContent = "输入检索内容并勾选检索项目后开始检索，结果会显示命中数与论文列表。";
      list.innerHTML = '<div class="wc-results__empty">组合结果将显示论文标题、会议信息与命中片段。</div>';
      if (hint) hint.textContent = defaultHint;
      try {
        var url = new URL(window.location.href);
        ["q", "fields", "mode"].forEach(function (key) { url.searchParams.delete(key); });
        history.replaceState(null, "", url.toString());
      } catch (_err) {}
    });

    var initial = readSearchParams();
    if (!initial) return;
    input.value = initial.query;
    fieldInputs().forEach(function (box) {
      box.checked = initial.fields.indexOf(box.value) !== -1;
    });
    var modeInput = form.querySelector('input[name=catalog-combo-mode][value="' + initial.mode + '"]');
    if (modeInput) modeInput.checked = true;
    runSearch(false);
  }

  /* ───────────────────────────────────────────────────────────
     4. SITE SEARCH SUGGESTIONS  (top-10 keywords on focus)
  ─────────────────────────────────────────────────────────── */
  function initSearch() {
    var inp = document.querySelector(".md-search__input");
    if (!inp || inp._phInit) return;
    inp._phInit = true;

    inp.placeholder = "Search papers";

    var form = document.querySelector(".md-search__form");
    if (!form) return;
    form.style.position = "relative";

    var drop = document.createElement("div");
    drop.className = "ph-sdrop";
    drop.setAttribute("role", "listbox");
    drop.setAttribute("aria-label", "Trending keywords");
    form.appendChild(drop);

    function showSuggestions() {
      if (inp.value.trim()) {
        drop.style.display = "none";
        return;
      }

      if (_wcd) {
        populate(curatedKeywords(_wcd));
        return;
      }

      drop.innerHTML = '<div class="ph-sdrop-hd">Loading\u2026</div>';
      drop.style.display = "block";
      loadWCD()
        .then(function (d) {
          if (document.activeElement === inp && !inp.value.trim()) populate(curatedKeywords(d));
        })
        .catch(function () { drop.style.display = "none"; });
    }

    function populate(keywords) {
      var html = '<div class="ph-sdrop-hd">&#x1F525; Trending Keywords</div>';
      keywords.slice(0, 10).forEach(function (kw) {
        html += '<div class="ph-sdrop-item" role="option">' +
          '<span class="ph-sdrop-kw">' + esc(kw.text) + '</span>' +
          '<span class="ph-sdrop-cnt">' + kw.count + ' paper' + (kw.count !== 1 ? 's' : '') + '</span>' +
          '</div>';
      });
      drop.innerHTML = html;

      drop.querySelectorAll(".ph-sdrop-item").forEach(function (it, i) {
        it.addEventListener("mousedown", function (e) {
          e.preventDefault();
          inp.value = keywords[i].text;
          inp.dispatchEvent(new Event("input", { bubbles: true }));
          drop.style.display = "none";
          inp.focus();
        });
      });

      drop.style.display = "block";
    }

    inp.addEventListener("focus", showSuggestions);
    inp.addEventListener("click", showSuggestions);
    form.addEventListener("focusin", function (e) {
      if (e.target === inp) showSuggestions();
    });

    inp.addEventListener("input", function () {
      if (inp.value.trim()) {
        drop.style.display = "none";
      } else if (document.activeElement === inp) {
        showSuggestions();
      }
    });
    inp.addEventListener("keydown", function (e) { if (e.key === "Escape") drop.style.display = "none"; });
    document.addEventListener("click", function (e) {
      if (!form.contains(e.target)) drop.style.display = "none";
    });
  }

  /* ───────────────────────────────────────────────────────────
     5. WORD CLOUD
  ─────────────────────────────────────────────────────────── */
  var _ci = [0, 0, 0];
  var PALETTES = [
    ["#7c5cbf","#9575cd","#8667b8","#a887d8","#6b4fa8"],   // declining
    ["#4a1d96","#5c2eb5","#3b1278","#6333c0","#3e1a8a"],   // stable
    ["#1a0550","#0d2b7a","#162054","#0a3366","#1e1060"],   // rising
  ];

  function nextColor(trend) {
    var b = trend < 0 ? 0 : trend === 0 ? 1 : 2;
    var c = PALETTES[b][_ci[b] % PALETTES[b].length];
    _ci[b]++;
    return c;
  }

  function showSkeleton(wrap) {
    if (!wrap || wrap.querySelector(".wc-skel")) return;
    var skel = document.createElement("div");
    skel.className = "wc-skel";
    [[100,28],[70,22],[120,30],[55,18],[85,24],[90,22],[60,20],
     [75,24],[105,28],[50,18],[80,22],[45,16],[95,26],[65,20],[115,30]
    ].forEach(function (s) {
      var d = document.createElement("div");
      d.className = "wc-skel-w";
      d.style.width = s[0] + "px";
      d.style.height = s[1] + "px";
      skel.appendChild(d);
    });
    wrap.prepend(skel);
  }

  function hideSkeleton(wrap) {
    if (!wrap) return;
    var s = wrap.querySelector(".wc-skel");
    if (s) { s.style.opacity = "0"; setTimeout(function () { s.remove(); }, 400); }
    var l = wrap.querySelector(".wc-loading");
    if (l) l.style.display = "none";
  }

  function getTip() {
    var t = document.getElementById("wc-tip");
    if (!t) {
      t = document.createElement("div");
      t.id = "wc-tip";
      document.body.appendChild(t);
    }
    return t;
  }

  var _resizeTmr = null;
  var _lastData  = null;
  var _scrollTipBound = false;
  var _resizeListenerAdded = false;
  var _directionsData = null;
  var _directionsResizeTmr = null;
  var _directionsResizeAdded = false;

  function getKeywordParam() {
    try {
      return new URL(window.location.href).searchParams.get("keyword") || "";
    } catch (_err) {
      return "";
    }
  }

  function setKeywordParam(keyword) {
    try {
      var url = new URL(window.location.href);
      if (keyword) {
        url.searchParams.set("keyword", keyword);
      } else {
        url.searchParams.delete("keyword");
      }
      history.replaceState(null, "", url.toString());
    } catch (_err) {}
  }

  function paperHref(relUrl) {
    return getBase() + String(relUrl || "").replace(/^\/+/, "");
  }

  function paperTitlePair(paper, query) {
    var preferChinese = hasChineseText(query);
    var primary = preferChinese ? (paper.title_zh || paper.title) : (paper.title || paper.title_zh);
    var secondary = preferChinese ? paper.title : paper.title_zh;
    return {
      primary: primary || "",
      secondary: secondary && secondary !== primary ? secondary : "",
    };
  }

  function renderPaperCards(papers, fallbackTitle, includeSummary, query) {
    if (!papers || !papers.length) {
      return '<div class="wc-results__empty">暂无可展示的论文。</div>';
    }
    return papers.map(function (paper) {
      var summary = paper.summary || "打开论文页面查看完整内容。";
      var titles = paperTitlePair(paper, query || fallbackTitle);
      return (
        '<article class="wc-paper-card">' +
          '<div class="wc-paper-card__conf">' + esc(paper.conf || "") + '</div>' +
          '<a class="wc-paper-card__title" href="' + esc(paperHref(paper.url)) + '">' + esc(titles.primary || fallbackTitle) + '</a>' +
          (titles.secondary ? '<div class="wc-paper-card__title-alt">' + esc(titles.secondary) + '</div>' : '') +
          (includeSummary ? '<p class="wc-paper-card__summary">' + esc(summary) + '</p>' : '') +
        '</article>'
      );
    }).join("");
  }

  function renderKeywordResults(keyword, keywordData, shouldScroll) {
    var section = document.getElementById("keyword-results");
    var title = document.getElementById("keyword-results-title");
    var meta = document.getElementById("keyword-results-meta");
    var list = document.getElementById("keyword-results-list");
    if (!section || !title || !meta || !list) return;

    if (!keywordData || !keywordData.papers || !keywordData.papers.length) {
      title.textContent = "没有找到对应论文";
      meta.textContent = keyword ? (keyword + " 当前没有可展示的论文列表。") : "点击下方研究方向查看对应论文列表";
      list.innerHTML = '<div class="wc-results__empty">选择一个研究方向后，这里会展示匹配论文的标题、会议信息和简介。</div>';
      section.classList.remove("is-active");
      setKeywordParam("");
      return;
    }

    title.textContent = keyword;
    meta.textContent = keywordData.count + " 篇相关论文 · " + (keywordData.conf_info || "");
    list.innerHTML = renderPaperCards(keywordData.papers, keyword, true);

    section.classList.add("is-active");
    setKeywordParam(keyword);

    if (shouldScroll) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function getDirectionsColumnCount(width) {
    if (width >= 1440) return 6;
    if (width >= 1120) return 5;
    if (width >= 840) return 4;
    if (width >= 620) return 3;
    return 2;
  }

  function renderDirectionsTable(data) {
    var body = document.getElementById("directions-table-body");
    if (!body) return;

    _directionsData = data;

    var keywords = (data.keywords || []).slice().sort(function (left, right) {
      if (right.count !== left.count) return right.count - left.count;
      return String(left.text).localeCompare(String(right.text));
    });

    if (!keywords.length) {
      body.innerHTML = '<tr><td class="directions-table__loading">暂无研究方向数据</td></tr>';
      return;
    }

    var tableWrap = body.closest(".directions-table-wrap");
    var width = tableWrap ? tableWrap.clientWidth : window.innerWidth;
    var columns = getDirectionsColumnCount(width);
    var directionsCount = keywords.length;
    var html = '<tr><td class="directions-table__heading" colspan="' + columns + '">研究方向（' + directionsCount + '）</td></tr>';

    for (var index = 0; index < keywords.length; index += columns) {
      html += "<tr>";
      for (var offset = 0; offset < columns; offset++) {
        var keywordData = keywords[index + offset];
        if (keywordData) {
          html +=
            '<td class="directions-table__cell">' +
              '<button type="button" class="directions-table__button" data-keyword-index="' + (index + offset) + '">' +
                '<span class="directions-table__text">' + esc(keywordData.text) + '</span>' +
                '<span class="directions-table__count">' + keywordData.count + '</span>' +
              '</button>' +
            '</td>';
        } else {
          html += '<td class="directions-table__cell directions-table__cell--empty"></td>';
        }
      }
      html += "</tr>";
    }

    body.innerHTML = html;

    body.querySelectorAll(".directions-table__button").forEach(function (button) {
      button.addEventListener("click", function () {
        var keywordIndex = parseInt(button.getAttribute("data-keyword-index") || "-1", 10);
        var selected = keywordIndex >= 0 ? (keywords[keywordIndex] || null) : null;
        var keyword = selected ? selected.text : "";
        var searchInput = document.getElementById("keyword-search-input");
        if (searchInput) searchInput.value = keyword;
        renderKeywordSearchResults(keyword, selected ? [{ item: selected, score: 10000 }] : [], true);
      });
    });
  }

  function initDirectionsTable() {
    var body = document.getElementById("directions-table-body");
    if (!body) return;

    loadWCD()
      .then(function (data) {
        renderDirectionsTable(data);
      })
      .catch(function () {
        body.innerHTML = '<tr><td class="directions-table__loading">研究方向加载失败</td></tr>';
      });

    if (!_directionsResizeAdded) {
      window.addEventListener("resize", function () {
        clearTimeout(_directionsResizeTmr);
        _directionsResizeTmr = setTimeout(function () {
          if (_directionsData && document.getElementById("directions-table-body")) {
            renderDirectionsTable(_directionsData);
          }
        }, 180);
      });
      _directionsResizeAdded = true;
    }
  }

  function renderCloud(data) {
    var canvas = document.getElementById("wordcloud-canvas");
    if (!canvas || typeof WordCloud === "undefined") return;

    _lastData = data;
    _ci = [0, 0, 0];

    var wrap = canvas.closest(".wc-canvas-wrap");
    var width = wrap ? Math.max(200, wrap.clientWidth - 4) : 920;
    var height = wrap ? Math.max(420, wrap.clientHeight - 4) : 576;
    canvas.width  = width;
    canvas.height = height;
    canvas.style.opacity = "1";

    var kws = curatedKeywords(data);
    var infoMap = {}, trendMap = {}, keywordMap = {};
    kws.forEach(function (k) {
      infoMap[k.text]  = k.conf_info || "";
      trendMap[k.text] = typeof k.trend === "number" ? k.trend : 0;
      keywordMap[k.text] = k;
    });

    var list = kws.map(function (k) { return [k.text, k.count]; });

    WordCloud(canvas, {
      list: list,
      weightFactor: function (s) {
        return Math.pow(s, 0.68) * (Math.min(canvas.width, canvas.height) / 54);
      },
      fontFamily: "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif",
      fontWeight: "700",
      color: function (word) { return nextColor(trendMap[word] || 0); },
      backgroundColor: "transparent",
      rotateRatio: 0,
      rotationSteps: 1,
      shape: "square",
      ellipticity: 0.92,
      gridSize: Math.max(5, Math.round(Math.min(canvas.width, canvas.height) / 120)),
      minSize: 10,
      drawOutOfBound: false,
      shrinkToFit: true,

      click: function (item) {
        var keywordData = keywordMap[item[0]] || null;
        renderKeywordResults(item[0], keywordData, true);
        getTip().style.display = "none";
        var drop = document.querySelector(".ph-sdrop");
        if (drop) drop.style.display = "none";
      },

      hover: function (item, _dim, evt) {
        canvas.style.cursor = item ? "pointer" : "default";
        var tip = getTip();
        if (item) {
          var kw  = kws.find(function (k) { return k.text === item[0]; });
          var cnt = kw ? kw.count : 0;
          var conf = infoMap[item[0]] || "";
          tip.innerHTML =
            '<div class="wc-tip-kw">'   + esc(item[0]) + "</div>" +
            '<div class="wc-tip-cnt">'  + cnt + " paper" + (cnt !== 1 ? "s" : "") + "</div>" +
            (conf ? '<div class="wc-tip-conf">' + esc(conf) + "</div>" : "");
          tip.style.cssText =
            "display:block;left:" + (evt.clientX + 14) + "px;top:" + (evt.clientY - 8) + "px";
        } else {
          tip.style.display = "none";
        }
      },
    });

    function revealCanvas() {
      hideSkeleton(wrap);
      canvas.style.transition = "opacity 0.45s";
      canvas.style.opacity = "1";
    }

    canvas.addEventListener("wordclouddrawn", revealCanvas, { once: true });
    canvas.addEventListener("wordcloudstop", revealCanvas, { once: true });
    setTimeout(revealCanvas, 1200);

    var initialKeyword = getKeywordParam();
    if (initialKeyword && keywordMap[initialKeyword]) {
      renderKeywordResults(initialKeyword, keywordMap[initialKeyword], false);
    }

    if (!_scrollTipBound) {
      document.addEventListener("scroll", function () {
        getTip().style.display = "none";
      }, { passive: true });
      _scrollTipBound = true;
    }
  }

  function initWordCloud() {
    var canvas = document.getElementById("wordcloud-canvas");
    if (!canvas) return;

    var wrap = canvas.closest(".wc-canvas-wrap");
    showSkeleton(wrap);

    loadWCD()
      .then(function (data) {
        function tryRender() {
          if (typeof WordCloud !== "undefined") {
            renderCloud(data);
          } else {
            var tries = 0;
            var tid = setInterval(function () {
              if (typeof WordCloud !== "undefined") {
                clearInterval(tid); renderCloud(data);
              } else if (++tries > 60) {
                clearInterval(tid); hideSkeleton(wrap);
              }
            }, 80);
          }
        }
        tryRender();
      })
      .catch(function (err) {
        console.warn("[PaperHub] word cloud data failed:", err);
        hideSkeleton(wrap);
      });

    if (!_resizeListenerAdded) {
      window.addEventListener("resize", function () {
        clearTimeout(_resizeTmr);
        _resizeTmr = setTimeout(function () {
          if (_lastData && document.getElementById("wordcloud-canvas")) renderCloud(_lastData);
        }, 320);
      });
      _resizeListenerAdded = true;
    }
  }

  /* ───────────────────────────────────────────────────────────
     6. HERO STATS  (read from word_data.json, update homepage)
  ─────────────────────────────────────────────────────────── */
  function initHeroStats() {
    // Stat numbers (data-stat-key="papers|conferences|directions")
    var statEls = document.querySelectorAll("[data-stat-key]");
    // Conf-count divs (data-conf-key="HPCA 2025" etc.)
    var confEls = document.querySelectorAll("[data-conf-key]");
    // Area-tags (data-track-key="HPCA/2025/fhe" etc.)
    var trackEls = document.querySelectorAll("[data-track-key]");

    if (!statEls.length && !confEls.length && !trackEls.length) return;

    loadWCD().then(function (data) {
      var stats = data.stats || {};

      // Hero stats
      statEls.forEach(function (el) {
        var key = el.getAttribute("data-stat-key");
        if (key === "papers" && stats.total_papers != null) {
          el.textContent = stats.total_papers;
        } else if (key === "conferences" && stats.conferences_count != null) {
          el.textContent = stats.conferences_count;
        } else if (key === "directions" && stats.directions_count != null) {
          el.textContent = stats.directions_count;
        }
      });

      // Conf-card counts (e.g. "19 篇 · Las Vegas, NV, USA")
      if (stats.per_conf) {
        confEls.forEach(function (el) {
          var key = el.getAttribute("data-conf-key");
          var location = el.getAttribute("data-conf-location") || "";
          var info = stats.per_conf[key];
          if (info) {
            el.textContent =
              info.total + " 篇" +
              (location ? " · " + location : "");
          }
        });
      }

      // Area-tag counts (e.g. "同态加密 4")
      if (stats.per_track) {
        trackEls.forEach(function (el) {
          var key = el.getAttribute("data-track-key");
          var label = el.getAttribute("data-track-label") || "";
          var count = stats.per_track[key];
          if (count != null) {
            el.textContent = label + " " + count;
          }
        });
      }
    }).catch(function () {});
  }

  /* ───────────────────────────────────────────────────────────
     7. VISIT MAP
  ─────────────────────────────────────────────────────────── */
  var _MMV_SRC = "https://mapmyvisitors.com/map.js?d=VK6_Uhjas4vA0CDps3EFeB0Fotb8hU50SYT4Fcq5nUI&cl=ffffff&w=a";
  var _VISITOR_GEO_API = "https://ipwho.is/?lang=zh";
  var _mmvLoadTimer = null;
  var _mmvPollTimer = null;
  var _visitorHintPromise = null;

  function loadVisitorHint() {
    if (_visitorHintPromise) return _visitorHintPromise;

    _visitorHintPromise = fetch(_VISITOR_GEO_API, { cache: "no-store" })
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function (d) {
        if (!d || d.success === false) throw new Error("geo lookup failed");
        var city = d.city || d.region || "未知城市";
        var country = d.country || "未知国家";
        return "当前访问来源：" + city + "，" + country;
      })
      .catch(function () {
        var tz = "";
        try {
          tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
        } catch (_err) {}
        return tz
          ? "当前访问时区：" + tz + "（定位服务受限）"
          : "当前访问来源：定位信息暂不可用";
      });

    return _visitorHintPromise;
  }

  function clearVisitMapState(container) {
    clearInterval(_mmvPollTimer);
    clearTimeout(_mmvLoadTimer);
    _mmvPollTimer = null;
    _mmvLoadTimer = null;
    while (container.firstChild) container.removeChild(container.firstChild);
    var oldScript = document.getElementById("mapmyvisitors");
    if (oldScript) oldScript.remove();
    var oldWidget = document.getElementById("mapmyvisitors-widget");
    if (oldWidget) oldWidget.remove();
  }

  function renderVisitMapFallback(container, reason) {
    clearVisitMapState(container);

    var panel = document.createElement("div");
    panel.className = "homepage-pageviews__fallback";

    var mapFrame = document.createElement("div");
    mapFrame.className = "homepage-pageviews__fallback-mapframe";

    var mapImg = document.createElement("img");
    mapImg.className = "homepage-pageviews__fallback-map";
    mapImg.src = getBase() + "assets/world.svg";
    mapImg.alt = "世界地图底图";
    mapFrame.appendChild(mapImg);

    var title = document.createElement("div");
    title.className = "homepage-pageviews__fallback-title";
    title.textContent = "实时访客地图服务不可达";

    var desc = document.createElement("div");
    desc.className = "homepage-pageviews__fallback-desc";
    desc.textContent = reason || "地图服务连接超时，请稍后重试。";

    var loc = document.createElement("div");
    loc.className = "homepage-pageviews__fallback-loc";
    loc.textContent = "正在获取当前访问来源...";
    loadVisitorHint().then(function (msg) {
      loc.textContent = msg;
    });

    var retry = document.createElement("button");
    retry.type = "button";
    retry.className = "homepage-pageviews__retry";
    retry.textContent = "重试实时地图";
    retry.addEventListener("click", function () {
      initVisitMap();
    });

    panel.appendChild(mapFrame);
    panel.appendChild(title);
    panel.appendChild(desc);
    panel.appendChild(loc);
    panel.appendChild(retry);
    container.appendChild(panel);
  }

  function hasVisitMapWidget(container) {
    if (!container) return false;
    if (document.getElementById("mapmyvisitors-widget")) return true;

    var script = document.getElementById("mapmyvisitors");
    if (script && script.nextElementSibling) {
      var html = script.nextElementSibling.outerHTML || "";
      if (/mapmyvisitors/i.test(html)) return true;
    }

    return false;
  }

  // Called on SPA navigation back to home — clears old widget and reinjects the script.
  // map.js has no $(window).load dependency: it auto-runs once its jQuery CDN load
  // completes, finds #mapmyvisitors, and inserts #mapmyvisitors-widget after it.
  function initVisitMap() {
    var container = document.getElementById("mmvst_globe_container");
    if (!container) return;

    clearVisitMapState(container);

    var loading = document.createElement("div");
    loading.className = "homepage-pageviews__loading";
    loading.textContent = "访客地图加载中...";
    container.appendChild(loading);

    var s = document.createElement("script");
    s.id = "mapmyvisitors";
    s.type = "text/javascript";
    s.src = _MMV_SRC;
    s.async = true;

    s.onerror = function () {
      renderVisitMapFallback(container, "无法连接地图服务（网络或服务端不可达）。");
    };

    s.onload = function () {
      // map.js may inject the widget asynchronously after script load.
      var checks = 0;
      var maxChecks = 6;
      _mmvPollTimer = setInterval(function () {
        checks += 1;
        if (hasVisitMapWidget(container)) {
          clearInterval(_mmvPollTimer);
          _mmvPollTimer = null;
          var loadingNode = container.querySelector(".homepage-pageviews__loading");
          if (loadingNode) loadingNode.remove();
        } else if (checks >= maxChecks) {
          clearInterval(_mmvPollTimer);
          _mmvPollTimer = null;
          renderVisitMapFallback(container, "地图脚本已加载，但未返回可渲染内容。");
        }
      }, 500);
    };

    container.appendChild(s);

    _mmvLoadTimer = setTimeout(function () {
      if (!hasVisitMapWidget(container)) {
        renderVisitMapFallback(container, "地图加载超时，请检查网络后重试。");
      }
    }, 3500);
  }

  /* ───────────────────────────────────────────────────────────
     8. BOOT
  ─────────────────────────────────────────────────────────── */

  function reinit() {
    initHomeBtn();
    initSearch();
    initHeroStats();
    initCatalogSearch();
    initCustomSearch();
    initDirectionsTable();
    initVisitMap();
  }

  function boot() {
    initHomeBtn();
    initSearch();
    initHeroStats();
    initCatalogSearch();
    initCustomSearch();
    initDirectionsTable();
    initVisitMap();
    loadWCD().catch(function () {});
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  // MkDocs Material instant navigation: subscribe to document$ (RxJS Subject)
  // This fires on every page swap including back-navigation.
  // Fall back to legacy DOMContentSwitch for non-Material environments.
  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(function () {
      reinit();
    });
  } else {
    document.addEventListener("DOMContentSwitch", function () {
      setTimeout(reinit, 60);
    });
  }

})();
