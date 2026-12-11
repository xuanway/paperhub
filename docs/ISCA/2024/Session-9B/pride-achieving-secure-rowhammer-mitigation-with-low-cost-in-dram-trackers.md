---
title: "PrIDE: Achieving Secure Rowhammer Mitigation with Low-Cost In-DRAM Trackers"
description: "ISCA 2024 · Session 9B · PrIDE：以低成本 DRAM 内跟踪器实现安全的 RowHammer 缓解"
tags:
  - "ISCA2024"
  - "Rowhammer"
  - "DRAM"
  - "Security"
---

# PrIDE: Achieving Secure Rowhammer Mitigation with Low-Cost In-DRAM Trackers

**中文标题：** PrIDE：以低成本 DRAM 内跟踪器实现安全的 RowHammer 缓解

**所属 Session：** [Session 9B](index.md) · [ISCA 2024](../index.md)

**作者：** Aamer Jaleel, Gururaj Saileshwar, Stephen W. Keckler, Moinuddin Qureshi

**来源：** ISCA 2024，pp. 1157–1172；[DOI](https://doi.org/10.1109/ISCA59077.2024.00087)

## 英文摘要

Rowhammer-induced bit-flips are a threat to DRAM security. To mitigate Rowhammer, DDR4 devices employ TRR, an in-DRAM tracker, to identify aggressor rows. In-DRAM trackers tend to be severely resource-constrained (1-30 entries), which means they cannot reliably track all the aggressor rows and are bound to fail for some access patterns. Unfortunately, for existing in-DRAM trackers, it is difficult to a priori determine how often they will fail when subjected to the worst-case pattern. Unsurprisingly, all the current low-cost in-DRAM trackers have been broken with specific access patterns within a few minutes. While provably secure alternatives for in-DRAM tracking exist, they require thousands of tracking entries, making them unappealing for commercial adoption. The goal of our paper is to develop a low-cost in-DRAM tracker that is secure (guarantees a time-tofailure in the range of years) against all access patterns. We contend that the root cause of the vulnerability of current low-cost in-DRAM trackers stems from the use of activation counters to direct policy decisions (e.g. which rows to insert, which to evict, and which to mitigate). Therefore, an attacker can perform frequent accesses to dummy rows to evade the mitigation of an aggressor row. The key insight of our paper is that to ensure security, the policy decisions of an in-DRAM tracker must not depend on the access pattern. To that end, we propose a secure and low-cost in-DRAM tracker called PrIDE, which consists of a FIFO buffer with probabilistic insertion. As the policy decisions of PrIDE do not depend on the access pattern, we develop a framework to calculate the time-to-failure. Our analysis with DDR5 shows that PrIDE (with 4 entries, 10- byte storage) can tolerate Rowhammer thresholds of 1.9K while guaranteeing per-bank time-to-failure of more than 10,000 years for all access patterns. We also co-design PrIDE with RFM to tolerate thresholds as low as 400 with only 1.6% slowdown. To the best of our knowledge, PrIDE is the first low-cost in-DRAM tracker to achieve provably secure Rowhammer mitigation.

## 中文摘要

Rowhammer 引发的位翻转是对 DRAM 安全的威胁。为缓解 Rowhammer，DDR4 器件采用 TRR，即一种 DRAM 内跟踪器（in-DRAM tracker），来识别攻击者行（aggressor row）。DRAM 内跟踪器往往资源严重受限（1–30 个表项），这意味着它们无法可靠地跟踪所有攻击者行，并且对某些访问模式必然会失效。不幸的是，对于现有的 DRAM 内跟踪器而言，难以事先确定它们在面对最坏情况访问模式时的失效频率。不出所料，当前所有低成本的 DRAM 内跟踪器都已被特定的访问模式在数分钟内攻破。虽然存在可证明安全的 DRAM 内跟踪替代方案，但它们需要数千个跟踪表项，使其在商业采用上缺乏吸引力。本文的目标是开发一种低成本的 DRAM 内跟踪器，它对所有访问模式都是安全的（保证失效时间处于数年级别）。我们认为，当前低成本 DRAM 内跟踪器脆弱性的根本原因在于使用激活计数器（activation counters）来指导策略决策（例如插入哪些行、逐出哪些行以及缓解哪些行）。因此，攻击者可以通过频繁访问哑行（dummy rows）来规避对攻击者行的缓解。本文的关键洞见是：为确保安全，DRAM 内跟踪器的策略决策不得依赖于访问模式。为此，我们提出了一种安全且低成本的 DRAM 内跟踪器 PrIDE，它由一个带概率插入（probabilistic insertion）的 FIFO 缓冲区构成。由于 PrIDE 的策略决策不依赖于访问模式，我们开发了一个用于计算失效时间（time-to-failure）的框架。我们针对 DDR5 的分析表明，PrIDE（具有 4 个表项、10 字节存储）可以容忍 1.9K 的 Rowhammer 阈值，同时保证对所有访问模式的每 bank 失效时间超过 10,000 年。我们还将 PrIDE 与 RFM 协同设计，从而在仅 1.6% 的性能下降下容忍低至 400 的阈值。据我们所知，PrIDE 是首个实现可证明安全 RowHammer 缓解的低成本 DRAM 内跟踪器。

## 英文关键词

Rowhammer; DRAM; Security; Tracker; RFM

## 中文关键词

Rowhammer；DRAM；安全；跟踪器；RFM

[返回 Session 9B](index.md) · [ISCA 2024 主页](../index.md)
