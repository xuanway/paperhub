---
title: "MINT: Securely Mitigating Rowhammer with a Minimalist In-DRAM Tracker"
description: "MICRO 2024 · Session 6C · MINT：用极简 DRAM 内跟踪器安全缓解 Rowhammer"
tags:
  - "MICRO2024"
  - "Rowhammer"
  - "DRAM"
  - "Reliability"
---

# MINT: Securely Mitigating Rowhammer with a Minimalist In-DRAM Tracker

**中文标题：** MINT：用极简 DRAM 内跟踪器安全缓解 Rowhammer

**所属 Session：** [Session 6C](index.md) · [MICRO 2024](../index.md)

**作者：** Moinuddin Qureshi, Salman Qazi, Aamer Jaleel

**来源：** MICRO 2024，pp. 899–914；[DOI](https://doi.org/10.1109/MICRO61859.2024.00071)

## 英文摘要

This paper investigates secure low-cost in-DRAM trackers for mitigating Rowhammer (RH). In-DRAM solutions have the potential to solve the RH problem within the DRAM chip without relying on other parts of the system. However, in-DRAM mitigation suffers from two key challenges: First, the mitigations are synchronized with refresh, which means that we cannot mitigate at arbitrary times. Second, the SRAM area available for aggressor tracking is limited to only a few bytes. Existing low-cost in-DRAM trackers (such as TRR) have been broken by well-crafted access patterns, whereas, secure counter-based schemes require impractical overheads of hundreds or thousands of entries per bank. The goal of our paper is to develop an ultra-low-cost secure in-DRAM tracker. Our solution is based on a simple observation: If only one row can be mitigated at refresh, we should ideally need to track only one row. We propose a Minimalist In-DRAM Tracker (MINT), which provides secure mitigation with just a single entry. Unlike prior trackers that decide the row to be mitigated based on the past behavior (select based on activation counts) or solely based on the current activation (select with some probability), MINT decides which row in the future will get mitigated. At each refresh, MINT probabilistically decides which activation in the upcoming interval will be selected for mitigation at the next refresh. MINT provides guaranteed protection against classic single and double-sided attacks. We also derive the minimum RH threshold (TRH*) tolerated by MINT across all patterns. MINT has a TRH* of 1482, which can be lowered to 356 with RFM. The TRH* of MINT is lower than a prior counter-based design with 677 entries per bank, and is within 2x of the TRH* of an idealized design that stores one-counter-per-row. We also analyze the impact of refresh postponement on the TRH* of low-cost in-DRAM trackers, and propose an efficient solution to make such trackers compatible with refresh postponement.

## 中文摘要

本文研究用于缓解 Rowhammer（RH）的安全、低开销 DRAM 内跟踪器。DRAM 内方案有望在 DRAM 芯片内部解决 RH 问题，而不依赖系统的其他部分。然而，DRAM 内缓解面临两项关键挑战：第一，缓解操作与刷新（refresh）同步，这意味着无法在任意时刻进行缓解；第二，可用于攻击行跟踪的 SRAM 面积仅有几个字节。现有低成本 DRAM 内跟踪器（如 TRR）已被精心构造的访问模式攻破，而安全的基于计数器的方案则要求每 bank 数百乃至数千条目的不切实际开销。本文目标是为 DRAM 内设计一种超低成本且安全的跟踪器。我们的方案基于一个简单观察：若每次刷新只能缓解一行，那么理想情况下只需跟踪一行即可。我们提出极简 DRAM 内跟踪器（Minimalist In-DRAM Tracker，MINT），仅用单个条目即可提供安全缓解。与以往根据过去行为（按激活计数选择）或仅依据当前激活（按一定概率选择）来决定待缓解行的跟踪器不同，MINT 决定的是未来哪一行将被缓解：在每次刷新时，MINT 以概率方式决定即将到来的区间内哪次激活将在下一次刷新时被选中缓解。MINT 对经典的单侧与双侧攻击提供有保证的防护。我们还推导了 MINT 在各类模式下的最小 RH 阈值（TRH*）。MINT 的 TRH* 为 1482，配合 RFM 可降至 356。MINT 的 TRH* 低于此前每 bank 677 条目的计数器式设计，并与“每行一个计数器”的理想化设计的 TRH* 相差在 2 倍以内。我们还分析了刷新推迟对低成本 DRAM 内跟踪器 TRH* 的影响，并提出一种高效方案使此类跟踪器与刷新推迟相兼容。

## 英文关键词

rowhammer; dram; reliability

## 中文关键词

Rowhammer；DRAM；可靠性

## 代码与研究制品

- 研究制品归档：[https://doi.org/10.5281/zenodo.13363054](https://doi.org/10.5281/zenodo.13363054)
- 仿真器代码仓库：[https://github.com/mqureshi4/memsim](https://github.com/mqureshi4/memsim)

以上入口来自论文正文或 Artifact 附录。

[返回 Session 6C](index.md) · [MICRO 2024 主页](../index.md)
