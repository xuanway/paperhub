---
title: "BreakHammer: Enhancing RowHammer Mitigations by Carefully Throttling Suspect Threads"
description: "MICRO 2024 · Session 6C · BreakHammer：通过谨慎限流可疑线程增强 RowHammer 缓解"
tags:
  - "MICRO2024"
  - "RowHammer"
  - "Read Disturbance"
  - "Memory Controller"
---

# BreakHammer: Enhancing RowHammer Mitigations by Carefully Throttling Suspect Threads

**中文标题：** BreakHammer：通过谨慎限流可疑线程增强 RowHammer 缓解

**所属 Session：** [Session 6C](index.md) · [MICRO 2024](../index.md)

**作者：** Oğuzhan Canpolat, A. Giray Yağlıkçı, Ataberk Olgun, Ismail Emir Yüksel, Yahya Can Tuğrul, Konstantinos Kanellopoulos, Oğuz Ergin, Onur Mutlu

**来源：** MICRO 2024，pp. 915–934；[DOI](https://doi.org/10.1109/MICRO61859.2024.00072)

## 英文摘要

RowHammer is a major read disturbance mechanism in DRAM where repeatedly accessing (hammering) a row of DRAM cells (DRAM row) induces bitflips in other physically nearby DRAM rows. RowHammer solutions perform preventive actions (e.g., refresh neighbor rows of the hammered row) that mitigate such bitflips to preserve memory isolation, a fundamental building block of security and privacy in modern computing systems. However, preventive actions induce non-negligible memory request latency and system performance overheads as they interfere with memory requests. As shrinking technology node size over DRAM chip generations exacerbates RowHammer, the overheads of RowHammer solutions become prohibitively expensive. As a result, a malicious program can effectively hog the memory system and deny service to benign applications by causing many RowHammer-preventive actions. In this work, we tackle the performance overheads of RowHammer solutions by tracking and throttling the generators of memory accesses that trigger RowHammer solutions. To this end, we propose BreakHammer. BreakHammer 1) observes the time-consuming RowHammer-preventive actions of existing RowHammer mitigation mechanisms, 2) identifies hardware threads that trigger many of these actions, and 3) reduces the memory bandwidth usage of each identified thread. As such, BreakHammer significantly reduces the number of RowHammer-preventive actions performed, thereby improving 1) system performance and 2) DRAM energy, and 2) reducing the maximum slowdown induced on a benign application, with near-zero area overhead. Our extensive evaluations demonstrate that BreakHammer effectively reduces the negative performance, energy, and fairness effects of eight RowHammer mitigation mechanisms. To foster further research we open-source our BreakHammer implementation and scripts at https://github.com/CMU-SAFARI/BreakHammer.

## 中文摘要

RowHammer 是 DRAM 中的一种主要读扰动机制：反复访问（敲击）某一行 DRAM 单元会在物理上邻近的其他 DRAM 行中引发位翻转。RowHammer 解决方案会执行预防性动作（例如刷新被敲击行的邻近行）以缓解此类位翻转，从而维持内存隔离——这是现代计算系统中安全与隐私的基本构件。然而，预防性动作会干扰内存请求，带来不可忽视的访存时延与系统性能开销。随着 DRAM 芯片世代推进、工艺节点不断缩小，RowHammer 愈发严重，使 RowHammer 解决方案的开销变得高昂得难以承受。其结果是，恶意程序可通过触发大量 RowHammer 预防性动作来有效霸占内存系统，令良性应用遭受拒绝服务。本文通过跟踪并限流触发 RowHammer 解决方案的访存产生者，来应对 RowHammer 解决方案的性能开销。为此我们提出 BreakHammer：它 1）观测现有 RowHammer 缓解机制中耗时的预防性动作，2）识别触发大量此类动作的硬件线程，3）降低每个被识别线程的内存带宽使用量。由此，BreakHammer 显著减少所执行的 RowHammer 预防性动作数量，进而 1）改善系统性能、2）改善 DRAM 能耗，并降低对良性应用造成的最大减速幅度，且面积开销接近于零。我们的大量评估表明，BreakHammer 能有效削弱八种 RowHammer 缓解机制在性能、能耗与公平性方面的负面效应。为促进后续研究，我们在 https://github.com/CMU-SAFARI/BreakHammer 开源了 BreakHammer 的实现与脚本。

## 英文关键词

RowHammer; read disturbance; suspect thread throttling; memory controller; DRAM bandwidth

## 中文关键词

RowHammer；读扰动；可疑线程限流；内存控制器；DRAM 带宽

## 代码与研究制品

- 代码仓库（论文声明开源）：[https://github.com/CMU-SAFARI/BreakHammer](https://github.com/CMU-SAFARI/BreakHammer)

以上入口来自论文正文或 Artifact 附录。

[返回 Session 6C](index.md) · [MICRO 2024 主页](../index.md)
