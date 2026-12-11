---
title: "SuperCore: An Ultra-Fast Superconducting Processor for Cryogenic Applications"
description: "MICRO 2024 · Session 11A · SuperCore：面向低温应用的超高速超导处理器"
tags:
  - "MICRO2024"
  - "Single Flux Quantum (SFQ)"
  - "Cryogenic Computing"
  - "CPU Microarchitecture"
---

# SuperCore: An Ultra-Fast Superconducting Processor for Cryogenic Applications

**中文标题：** SuperCore：面向低温应用的超高速超导处理器

**所属 Session：** [Session 11A](index.md) · [MICRO 2024](../index.md)

**作者：** Junhyuk Choi, Ilkwon Byun, Juwon Hong, Dongmoon Min, Junpyo Kim, Jungmin Cho, Hyeonseong Jeong, Masamitsu Tanaka, Koji Inoue, Jangwoo Kim

**来源：** MICRO 2024，pp. 1532–1547；[DOI](https://doi.org/10.1109/MICRO61859.2024.00112)

## 英文摘要

Superconductor single-flux-quantum (SFQ) logic family has been recognized as a promising technology for cryogenic applications (e.g., quantum computing, astronomy, metrology) thanks to its ultra-fast and low-energy characteristics. Therefore, recent efforts in SFQ-based computing have focused on developing fast and low-power SFQ processors for cryogenic applications. However, there still has been little progress toward a convincing SFQ processor design due to the critical performance challenges originating from its extremely deep pipeline. In this paper, we propose a super-fast and low-power in-order SFQ processor by tackling the challenges from the deep pipeline. First, we develop a minimal-depth SFQ processor pipeline with novel architecture-level ideas. Next, we conduct in-depth performance analyses and identify three real performance bottlenecks in the deeply pipelined SFQ processors (i.e., stall/flush logic, RAW stall, fetch unit). Finally, we propose SuperCore, our super-fast SFQ-based processor architecture, with three SFQ-friendly solutions that effectively resolve the identified bottlenecks. With our solutions applied, SuperCore achieves 11 times speedup over the SFQ processor baseline. In addition, SuperCore achieves six times speedup and consumes up to 193 times less power compared to in-order CMOS processors running at 4K.

## 中文摘要

超导单磁通量子（SFQ）逻辑族因其超高速与低能耗特性，被视为低温应用（例如量子计算、天文学、计量学）中颇具前景的技术。因此，近期基于 SFQ 的计算研究聚焦于为低温应用开发快速低功耗的 SFQ 处理器。然而，由于其极深的流水线带来严峻的性能挑战，面向令人信服的 SFQ 处理器设计进展仍然有限。本文通过应对深流水线带来的挑战，提出一种超高速、低功耗的有序 SFQ 处理器。首先，我们以新颖的架构层面思路开发了一条最浅的 SFQ 处理器流水线。其次，我们开展深入的性能分析，识别出深流水线 SFQ 处理器中的三个真实性能瓶颈（即停顿/冲刷逻辑、RAW 停顿、取指单元）。最后，我们提出 SuperCore——我们的超高速 SFQ 处理器架构，并配以三项对 SFQ 友好的方案，有效化解已识别的瓶颈。应用这些方案后，SuperCore 相比 SFQ 处理器基线取得 11 倍加速。此外，与在 4K 下运行的有序 CMOS 处理器相比，SuperCore 取得 6 倍加速，且功耗最高降低 193 倍。

## 英文关键词

Single flux quantum (SFQ); Cryogenic computing; CPU Microarchitecture

## 中文关键词

单磁通量子（SFQ）；低温计算；CPU 微架构

[返回 Session 11A](index.md) · [MICRO 2024 主页](../index.md)
