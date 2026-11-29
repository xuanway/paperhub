---
title: "按论文摘要检索"
description: "输入完整或部分词组，检索全部收录论文的中英文摘要。"
hide:
  - toc
---

# 按论文摘要检索

输入完整词组或连续的摘要片段进行检索，检索范围覆盖站点已收录的全部英文摘要和中文摘要（含其他语言摘要）。输入框为空时，下拉菜单会随机推荐 5 篇论文。

<div class="catalog-search" data-catalog-search="abstract">
  <form class="catalog-search__form" role="search" novalidate>
    <label class="catalog-search__label" for="abstract-search-input">摘要内容</label>
    <div class="catalog-search__control">
      <input
        class="catalog-search__input"
        id="abstract-search-input"
        type="search"
        placeholder="例如：near-storage processing、长上下文推理"
        autocomplete="off"
        spellcheck="false"
        aria-autocomplete="list"
        aria-controls="abstract-search-suggestions"
        aria-expanded="false"
      >
      <button class="catalog-search__submit" type="submit">检索</button>
      <div
        class="catalog-search__suggestions"
        id="abstract-search-suggestions"
        role="listbox"
        aria-label="论文摘要建议"
        hidden
      ></div>
    </div>
    <p class="catalog-search__hint" aria-live="polite">支持中英文摘要的部分词组及连续字符匹配，不进行字符替换推测；检索范围覆盖全部已收录摘要。</p>
  </form>
</div>

<div class="wc-results" id="abstract-search-results">
  <div class="wc-results__eyebrow">Paper Abstract Search</div>
  <div class="wc-results__title" id="abstract-search-results-title">输入摘要片段开始检索</div>
  <div class="wc-results__meta" id="abstract-search-results-meta">可直接选择随机推荐，也可输入任意中英文摘要片段。</div>
  <div class="wc-results__list" id="abstract-search-results-list">
    <div class="wc-results__empty">匹配结果将显示论文标题、会议信息与摘要片段。</div>
  </div>
</div>

[按论文关键词检索](../search-keyword/index.md) · [按论文标题检索](../search-title/index.md) · [按自定义条件检索](../search-custom/index.md) · [返回首页](../index.md)
