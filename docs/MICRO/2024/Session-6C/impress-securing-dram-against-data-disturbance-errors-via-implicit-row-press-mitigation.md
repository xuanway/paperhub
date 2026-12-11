---
title: "ImPress: Securing DRAM Against Data-Disturbance Errors via Implicit Row-Press Mitigation"
description: "MICRO 2024 · Session 6C · ImPress：通过隐式行按压缓解保护 DRAM 免受数据扰动错误"
tags:
  - "MICRO2024"
  - "DRAM"
  - "Rowhammer"
  - "Hardware Security"
---

# ImPress: Securing DRAM Against Data-Disturbance Errors via Implicit Row-Press Mitigation

**中文标题：** ImPress：通过隐式行按压缓解保护 DRAM 免受数据扰动错误

**所属 Session：** [Session 6C](index.md) · [MICRO 2024](../index.md)

**作者：** Anish Saxena, Aamer Jaleel, Moinuddin Qureshi

**来源：** MICRO 2024，pp. 935–948；[DOI](https://doi.org/10.1109/MICRO61859.2024.00073)

## 英文摘要

DRAM cells are susceptible to Data-Disturbance Errors (DDE), which can be exploited by an attacker to compromise system security. Rowhammer is a well-known DDE vulnerability that occurs when a row is repeatedly activated. Rowhammer can be mitigated by tracking aggressor rows inside DRAM (in-DRAM) or at the Memory Controller (MC). Row-Press (RP) is a new DDE vulnerability that occurs when a row is kept open for a long time. RP significantly reduces the number of activations required to induce an error, thus breaking existing RH solutions. Prior work on Explicit Row-Press mitigation, ExPress, requires the memory controller to limit the maximum row-open-time, and redesign existing Rowhammer solutions with reduced Rowhammer threshold. Unfortunately, ExPress incurs significant performance and storage overheads, and being a memory controller-based solution, it is incompatible with in-DRAM trackers. In this paper, we propose Implicit Row-Press mitigation (ImPress), which does not restrict row-open-time, is compatible with memory controller-based and in-DRAM solutions and does not reduce the tolerated Rowhammer threshold. ImPress treats a row open for a specified time as equivalent to an activation. We design ImPress by developing a Unified Charge-Loss Model, which combines the net effect of both Rowhammer and Row-Press for arbitrary patterns. We analyze both controller-based (Graphene and PARA) and in-DRAM trackers (Mithril and MINT). We show that ImPress makes Rowhammer solutions resilient to Row-Press transparently without affecting the Rowhammer threshold.

## 中文摘要

DRAM 单元易受数据扰动错误（Data-Disturbance Errors，DDE）影响，攻击者可利用其破坏系统安全。Rowhammer 是一种众所周知的 DDE 漏洞，发生于某一行被反复激活之时。Rowhammer 可通过在 DRAM 内（in-DRAM）或内存控制器（MC）处跟踪攻击行来缓解。行按压（Row-Press，RP）是一种新的 DDE 漏洞，发生于某一行被长时间保持打开之时。RP 显著降低了诱发错误所需的激活次数，从而使既有 RH 方案失效。此前关于显式行按压缓解的工作 ExPress 要求内存控制器限制最大行打开时长，并以降低后的 Rowhammer 阈值重新设计现有 Rowhammer 方案。遗憾的是，ExPress 带来显著的性能与存储开销，且作为基于内存控制器的方案，它与 DRAM 内跟踪器不兼容。本文提出隐式行按压缓解（Implicit Row-Press mitigation，ImPress）：它不限制行打开时长，与基于内存控制器的方案及 DRAM 内方案都兼容，并且不降低可容忍的 Rowhammer 阈值。ImPress 将行在指定时长内保持打开视为等价于一次激活。我们通过构建统一的电荷损失模型（Unified Charge-Loss Model）来设计 ImPress，该模型对任意访问模式合并了 Rowhammer 与 Row-Press 的净效应。我们分别分析了基于控制器的方案（Graphene 与 PARA）与 DRAM 内跟踪器（Mithril 与 MINT）。我们表明，ImPress 能在不影响 Rowhammer 阈值的前提下，透明地使 Rowhammer 方案具备抵御 Row-Press 的能力。

## 英文关键词

dram; rowhammer; hardware security

## 中文关键词

DRAM；Rowhammer；硬件安全

## 代码与研究制品

- 代码仓库：[https://github.com/Anish-Saxena/impressmicro2024](https://github.com/Anish-Saxena/impressmicro2024)
- 研究制品归档：[https://doi.org/10.5281/zenodo.13743004](https://doi.org/10.5281/zenodo.13743004)

以上入口来自论文正文或 Artifact 附录。

[返回 Session 6C](index.md) · [MICRO 2024 主页](../index.md)
