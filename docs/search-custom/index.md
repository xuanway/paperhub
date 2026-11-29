---
title: "按自定义条件检索"
description: "输入一次检索内容，自由勾选关键词、论文标题、摘要内容中任意一项或多项进行组合检索。"
hide:
  - toc
---

# 按自定义条件检索

输入一次检索内容，勾选它要匹配的项目（关键词 / 论文标题 / 摘要内容），可以只选一项，也可以同时选多项。

<div class="catalog-search catalog-combo" data-custom-search>
  <form class="catalog-combo__form" role="search" novalidate>
    <fieldset class="catalog-combo__mode catalog-combo__fields-picker">
      <legend class="catalog-search__label">检索项目</legend>
      <label class="catalog-combo__mode-option">
        <input type="checkbox" name="catalog-combo-field" value="keyword" checked>
        <span>关键词</span>
      </label>
      <label class="catalog-combo__mode-option">
        <input type="checkbox" name="catalog-combo-field" value="title" checked>
        <span>论文标题</span>
      </label>
      <label class="catalog-combo__mode-option">
        <input type="checkbox" name="catalog-combo-field" value="abstract" checked>
        <span>摘要内容</span>
      </label>
    </fieldset>

    <div class="catalog-search__control">
      <input
        class="catalog-search__input"
        id="custom-search-input"
        type="search"
        placeholder="例如：量化、LLM Inference、significand scaling"
        autocomplete="off"
        spellcheck="false"
      >
      <button class="catalog-search__submit" type="submit">组合检索</button>
    </div>

    <div class="catalog-combo__footer">
      <fieldset class="catalog-combo__mode catalog-combo__match-mode">
        <legend class="catalog-search__label">组合方式</legend>
        <label class="catalog-combo__mode-option">
          <input type="radio" name="catalog-combo-mode" value="any" checked>
          <span>满足任一条件（OR）</span>
        </label>
        <label class="catalog-combo__mode-option">
          <input type="radio" name="catalog-combo-mode" value="all">
          <span>同时满足全部条件（AND）</span>
        </label>
      </fieldset>
      <button class="catalog-combo__reset" type="reset">清空条件</button>
    </div>

    <p class="catalog-search__hint" id="custom-search-hint" aria-live="polite">
      关键词支持中英文别名；标题与摘要支持中英文连续片段。勾选多项时，“满足任一”更宽松，“同时满足”更精确。
    </p>
  </form>
</div>

<div class="wc-results" id="custom-search-results">
  <div class="wc-results__eyebrow">Custom Search</div>
  <div class="wc-results__title" id="custom-search-results-title">组合检索</div>
  <div class="wc-results__meta" id="custom-search-results-meta">
    输入检索内容并勾选检索项目后开始检索，结果会显示命中数与论文列表。
  </div>
  <div class="wc-results__list" id="custom-search-results-list">
    <div class="wc-results__empty">组合结果将显示论文标题、会议信息与命中片段。</div>
  </div>
</div>

[按论文关键词检索](../search-keyword/index.md) · [按论文标题检索](../search-title/index.md) · [按论文摘要检索](../search-abstract/index.md) · [返回首页](../index.md)
