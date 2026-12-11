---
title: "CoMeT: Count-Min-Sketch-based Row Tracking to Mitigate RowHammer at Low Cost"
description: "HPCA 2024 · Rowhammer"
tags:
  - "HPCA2024"
  - "Rowhammer"
---

# CoMeT: Count-Min-Sketch-based Row Tracking to Mitigate RowHammer at Low Cost

**作者：** F. Nisa Bostancı, İsmail Emir Yüksel, Ataberk Olgun, Konstantinos Kanellopoulos, Yahya Can Tuğrul, A. Giray Yağlıkçı, Mohammad Sadrosadati, Onur Mutlu（ETH Zürich）

**会议：** HPCA 2024，pp. 593–612；[DOI](https://doi.org/10.1109/HPCA57654.2024.00050)

---

## 中文标题

CoMeT：基于 Count-Min Sketch 的行跟踪以低成本缓解 RowHammer

## 英文摘要

DRAM chips are increasingly more vulnerable to read-disturbance phenomena (e.g., RowHammer and RowPress), where repeatedly accessing DRAM rows causes bitflips in nearby rows due to DRAM density scaling. Under low RowHammer thresholds, existing RowHammer mitigations either incur high area overheads or degrade performance significantly.

We propose a new RowHammer mitigation mechanism, CoMeT, that prevents RowHammer bitflips with low area, performance, and energy costs in DRAM-based systems at very low RowHammer thresholds. The key idea of CoMeT is to use low-cost and scalable hash-based counters to track DRAM row activations. CoMeT uses the Count-Min Sketch technique that maps each DRAM row to a group of counters, as uniquely as possible, using multiple hash functions. When a DRAM row is activated, CoMeT increments the counters mapped to that DRAM row. Because the mapping from DRAM rows to counters is not completely unique, activating one row can increment one or more counters mapped to another row. Thus, CoMeT may overestimate, but never underestimates, a DRAM row's activation count. This property of CoMeT allows it to securely prevent RowHammer bitflips while properly configuring its hash functions reduces overestimations. As a result, CoMeT 1) implements substantially fewer counters (e.g., thousands of counters) than the number of DRAM rows in a DRAM bank (e.g., 128K rows) and 2) does not significantly overestimate a DRAM row's activation count. We demonstrate that CoMeT securely prevents RowHammer bitflips at low area, performance, and energy cost.

Our comprehensive evaluations show that CoMeT prevents RowHammer bitflips with an average performance overhead of only 0.19% and 4.01% across 61 benign single-core workloads for a RowHammer threshold of 1K and a very low RowHammer threshold of 125, respectively, normalized to a system with no RowHammer mitigation. CoMeT achieves a good trade-off between performance, energy, and area overheads. Compared to the best prior performance- and energy-efficient RowHammer mitigation mechanism, CoMeT requires 5.4× and 74.2× less area overhead at RowHammer thresholds of 1K and 125, respectively, and incurs a small (≤1.75%) performance overhead on average, for all RowHammer thresholds. Compared to the best prior low-area-cost mitigation mechanism, at a very low RowHammer threshold of 125, CoMeT improves performance by up to 39.1% while incurring a similar area overhead. CoMeT is openly and freely available at https://github.com/CMU-SAFARI/CoMeT.

## 中文摘要

DRAM 芯片正日益易受读扰动现象（例如 RowHammer 与 RowPress）影响：由于 DRAM 密度缩放，反复访问某些 DRAM 行会在邻近行引发位翻转。在低 RowHammer 阈值下，现有缓解机制或带来高面积开销，或显著降低性能。

我们提出一种新的 RowHammer 缓解机制 CoMeT，在极低 RowHammer 阈值下以低面积、低性能与低能耗代价阻止 RowHammer 位翻转。CoMeT 的关键思想是使用低成本、可扩展的基于哈希的计数器来跟踪 DRAM 行激活。CoMeT 采用 Count-Min Sketch 技术，通过多个哈希函数把每个 DRAM 行尽可能唯一地映射到一组计数器。当某个 DRAM 行被激活时，CoMeT 递增映射到该行的计数器。由于 DRAM 行到计数器的映射并非完全唯一，激活一行可能递增映射到另一行的一个或多个计数器。因此 CoMeT 可能高估、但绝不会低估某个 DRAM 行的激活次数。这一特性使 CoMeT 能够安全地阻止 RowHammer 位翻转，而妥善配置哈希函数可减少高估。于是，CoMeT 1）实现的计数器数量（例如数千个）远少于一个 DRAM bank 中的行数（例如 128K 行）；2）不会显著高估 DRAM 行的激活次数。我们证明 CoMeT 以低面积、低性能与低能耗代价安全地阻止 RowHammer 位翻转。

我们的全面评估表明，在 RowHammer 阈值为 1K 与极低阈值 125 时，CoMeT 在 61 个良性单核工作负载上阻止 RowHammer 位翻转的平均性能开销分别仅为 0.19% 与 4.01%（相对于无 RowHammer 缓解的系统）。CoMeT 在性能、能耗与面积开销之间取得良好折衷。相比此前性能与能耗最佳的 RowHammer 缓解机制，在阈值为 1K 与 125 时 CoMeT 所需面积开销分别低 5.4× 与 74.2×，且在所有阈值下平均仅带来很小（≤1.75%）的性能开销。相比此前面积开销最低的缓解机制，在极低阈值 125 下，CoMeT 在面积开销相近的情况下将性能最多提升 39.1%。CoMeT 已在 https://github.com/CMU-SAFARI/CoMeT 公开可得。

## 英文关键词

RowHammer; read disturbance; Count-Min Sketch; row activation tracking; DRAM

## 中文关键词

RowHammer；读扰动；Count-Min Sketch；行激活跟踪；DRAM

[返回 Session 5B](index.md) · [HPCA 2024 主页](../index.md)
