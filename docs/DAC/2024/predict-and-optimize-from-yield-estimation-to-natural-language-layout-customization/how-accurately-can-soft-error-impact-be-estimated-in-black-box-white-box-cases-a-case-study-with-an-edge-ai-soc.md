---
title: "How Accurately Can Soft Error Impact Be Estimated in Black-box/White-box Cases? – A Case Study with an Edge AI SoC –"
description: "DAC 2024 · Predict and Optimize: From Yield Estimation to Natural Language Layout Customization · 黑盒/白盒情形下软错误影响能被多准确地估计？——以边缘 AI SoC 为案例的研究——"
tags:
  - "DAC2024"
  - "AI SoC"
  - "Accelerator"
  - "reliability"
---

# How Accurately Can Soft Error Impact Be Estimated in Black-box/White-box Cases? – A Case Study with an Edge AI SoC –

**中文标题：** 黑盒/白盒情形下软错误影响能被多准确地估计？——以边缘 AI SoC 为案例的研究——

**所属 Session：** [Predict and Optimize: From Yield Estimation to Natural Language Layout Customization](index.md) · [DAC 2024](../index.md)

**作者：** Quan Cheng, Qiufeng Li, Longyang Lin, Wang Liao, Liuyao Dai, Hao Yu, Masanori Hashimoto

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a337；[DOI](https://doi.org/10.1145/3649329.3656537)

## 英文摘要

Artificial intelligence (AI) edge devices often feature numerous storage units and sequential logic circuits, making them vulnerable to soft errors. For reliable and critical edge AI applications, assessing System-on-Chip (SoC) reliability in advance is essential. Here, there are two cases: a self-designed SoC (white-box), or a commercial off-the-shelf (COTS) chip (black-box). This study uses alpha particle irradiation results on our 22nm AI SoC as a golden reference to estimate soft error impacts, injecting faults across the entire chip in the white-box case and into the accessible memory and registers in the black-box case. The results demonstrate a high degree of consistency between the white-box case and golden reference, meaning that pre-silicon reliability assessment is feasible. As for the black-box case, the proportion of memory in the SoC remains unchanged and is still significantly larger than that of registers, and hence the simulation results between black-box and white-box are not substantially different.

## 中文摘要

人工智能（AI）边缘设备通常具有大量存储单元与时序逻辑电路，使其易受软错误影响。对于可靠且关键的边缘 AI 应用，预先评估片上系统（SoC）的可靠性至关重要。此处存在两种情形：自行设计的 SoC（白盒），或商用现成（COTS）芯片（黑盒）。本研究以对我们 22nm AI SoC 进行 α 粒子辐照的结果作为黄金参考来估计软错误影响，在白盒情形下对整个芯片注入故障，在黑盒情形下则对可访问的存储器与寄存器注入故障。结果表明，白盒情形与黄金参考之间具有高度一致性，意味着硅前可靠性评估是可行的。至于黑盒情形，SoC 中存储器所占比例保持不变且仍显著大于寄存器所占比例，因此黑盒与白盒之间的仿真结果并无实质性差异。

## 英文关键词

AI SoC ; Accelerator ; reliability ; pre-silicon ; white-box / black-box

## 中文关键词

AI SoC；加速器；可靠性；硅前；白盒 / 黑盒

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
