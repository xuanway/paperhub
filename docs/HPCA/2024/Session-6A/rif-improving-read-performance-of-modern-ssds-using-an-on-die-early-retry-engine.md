---
title: "RiF: Improving Read Performance of Modern SSDs Using an On-Die Early-Retry Engine"
description: "HPCA 2024 · SSD"
tags:
  - "HPCA2024"
  - "SSD"
---

# RiF: Improving Read Performance of Modern SSDs Using an On-Die Early-Retry Engine

**作者：** Myoungjun Chun, Jaeyong Lee, Myungsuk Kim, Jisung Park, Jihong Kim（Seoul National University）

**会议：** HPCA 2024，pp. 643–656；[DOI](https://doi.org/10.1109/HPCA57654.2024.00056)

---

## 中文标题

RiF：利用片上提前重试引擎提升现代 SSD 的读取性能

## 英文摘要

Modern high-performance SSDs have multiple flash channels operating in parallel to achieve their high I/O bandwidth. However, when the effective bandwidth of these flash channels declines, the SSD's overall bandwidth is substantially impacted. In contemporary SSDs featuring high-density 3D NAND flash memory, frequent invocations of a read-retry procedure pose a significant challenge to fully utilizing the maximum I/O bandwidth of a flash channel. In this paper, we propose a novel read-retry optimization scheme, Retry-in-Flash (RiF), which proactively minimizes the amount of time wasted in conventional read-retry procedures. Unlike existing read-retry solutions that focus on identifying an optimal read-reference voltage for a sensed page, the RiF scheme focuses on determining early on whether a read-retry will be required for the sensed data. To know if a read-retry is needed or not at the earliest possible time, we propose a RiF-enabled flash chip with an on-die early-retry (ODEAR) engine. When the ODEAR engine determines that a sensed page requires a read-retry, a read-reference voltage is immediately adjusted and the same page is re-read while ignoring the previously sensed page. By performing the key steps of a read-retry procedure inside a RiF flash chip without transferring the sensed uncorrectable page to an off-chip controller, the RiF scheme prevents the read bandwidth of a flash channel from being wasted due to failed read data. To evaluate the RiF scheme, we developed a prototype RiF-enabled flash chip and constructed a RiF-aware SSD simulator using RiF flash chips. Our evaluation results show that the proposed RiF scheme improves the effective SSD bandwidth by 72.1% on average over a state-of-the-art read-retry solution at 2K P/E cycles with negligible power and area overheads.

## 中文摘要

现代高性能 SSD 通过多个并行工作的闪存通道来实现高 I/O 带宽。然而，当这些闪存通道的有效带宽下降时，SSD 的整体带宽会受到显著影响。在采用高密度 3D NAND 闪存的当代 SSD 中，读重试（read-retry）过程的频繁触发，对充分利用闪存通道的最大 I/O 带宽构成重大挑战。本文提出一种新颖的读重试优化方案 Retry-in-Flash（RiF），主动最小化传统读重试过程中被浪费的时间。与现有侧重于为被感知页寻找最优读参考电压的读重试方案不同，RiF 方案着眼于尽早判定被感知数据是否需要读重试。为了尽可能早地判断是否需要读重试，我们提出一种带片上提前重试（on-die early-retry，ODEAR）引擎的 RiF 闪存芯片。当 ODEAR 引擎判定某被感知页需要读重试时，立即调整读参考电压并重新读取同一页，同时忽略先前感知的页。通过将读重试过程的关键步骤放在 RiF 闪存芯片内部完成、而不把无法纠错的被感知页传输给片外控制器，RiF 方案避免了闪存通道的读带宽因读数据失败而被浪费。为评估 RiF 方案，我们研制了启用 RiF 的闪存芯片原型，并用该芯片构建了 RiF 感知的 SSD 模拟器。评估结果表明，在 2K 次 P/E 周期下，所提 RiF 方案相比最先进的读重试方案将有效 SSD 带宽平均提升 72.1%，且功耗与面积开销可忽略。

## 英文关键词

solid-state drive; read retry; 3D NAND flash; on-die engine; read bandwidth

## 中文关键词

固态硬盘；读重试；三维 NAND 闪存；片上引擎；读取带宽

[返回 Session 6A](index.md) · [HPCA 2024 主页](../index.md)
