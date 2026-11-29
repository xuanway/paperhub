---
title: "按论文关键词检索"
description: "输入完整、部分或近似论文关键词，检索相关论文。"
hide:
  - toc
---

# 按论文关键词检索

输入完整、部分或近似论文关键词进行检索。输入框为空时，下拉菜单会推荐出现频率最高的 5 个关键词。

<div class="catalog-search" data-catalog-search="keyword">
  <form class="catalog-search__form" role="search" novalidate>
    <label class="catalog-search__label" for="keyword-search-input">关键词</label>
    <div class="catalog-search__control">
      <input
        class="catalog-search__input"
        id="keyword-search-input"
        type="search"
        placeholder="例如：LLM Inference、Memory、量子计算"
        autocomplete="off"
        spellcheck="false"
        aria-autocomplete="list"
        aria-controls="keyword-search-suggestions"
        aria-expanded="false"
      >
      <button class="catalog-search__submit" type="submit">检索</button>
      <div
        class="catalog-search__suggestions"
        id="keyword-search-suggestions"
        role="listbox"
        aria-label="关键词建议"
        hidden
      ></div>
    </div>
    <p class="catalog-search__hint" aria-live="polite">支持模糊匹配和部分关键词匹配。</p>
  </form>
</div>

<div class="wc-results" id="keyword-results">
  <div class="wc-results__eyebrow">Keyword Search</div>
  <div class="wc-results__title" id="keyword-results-title">输入关键词开始检索</div>
  <div class="wc-results__meta" id="keyword-results-meta">也可以从下方完整关键词列表中选择。</div>
  <div class="wc-results__list" id="keyword-results-list">
    <div class="wc-results__empty">匹配结果将显示论文标题、会议信息和简介。</div>
  </div>
</div>

## 浏览全部关键词

点击任一关键词，可查看关联论文、会议信息与简介。

<div class="directions-section">
  <div class="directions-table-wrap">
    <table class="directions-table" aria-label="研究方向关键词表">
      <tbody id="directions-table-body">
        <tr>
          <td class="directions-table__loading">研究方向加载中…</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

[按论文标题检索](../search-title/index.md) · [按论文摘要检索](../search-abstract/index.md) · [按自定义条件检索](../search-custom/index.md) · [返回首页](../index.md)
