---
title: "LVF2: A Statistical Timing Model based on Gaussian Mixture for Yield Estimation and Speed Binning"
description: "DAC 2024 · Racing Against Time: Innovations in Timing · LVF2：一种基于高斯混合的统计时序模型，用于良率估计与速度分档"
tags:
  - "DAC2024"
  - "statistical timing model"
  - "Gaussian mixture"
  - "Liberty Variation Format"
---

# LVF2: A Statistical Timing Model based on Gaussian Mixture for Yield Estimation and Speed Binning

**中文标题：** LVF2：一种基于高斯混合的统计时序模型，用于良率估计与速度分档

**所属 Session：** [Racing Against Time: Innovations in Timing](index.md) · [DAC 2024](../index.md)

**作者：** Junzhuo Zhou, Li Huang, Haoxuan Xia, Yihui Cai, Leilei Jin, Xiao Shi, Wei Xing, Ting-Jung Lin, Lei He

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a46；[DOI](https://doi.org/10.1145/3649329.3655670)

## 英文摘要

As transistor size continues to scale down, process variation has become an essential factor determining semiconductor yield and economic return. The Liberty Variation Format (LVF) is the current industrial standard that expresses statistical timing behaviors based on single Gaussian model. However, it loses accuracy when the timing distribution is non-Gaussian due to growing process variations. This paper proposes a novel LVF2 distribution model that combines two weighted skewed-normal (SN) distributions, which better captures the multi-Gaussian timing distribution while maintaining backward compatibility with LVF. Experiments using TSMC 22nm standard cells show that, compared to LVF, LVF2 reduces binning error by 7.74× in delay and 9.56× in transition time, and reduces 3𝜎-yield error by 4.79× and 7.18× in delay and transition time, respectively. The error reduction for path delay is diminished due to Central Limit Theorem (CLT). But it is still 2× for a typical circuit path with 8 Fanout-of-4 (FO4) inverter delays.

## 中文摘要

随着晶体管尺寸持续缩小，工艺偏差已成为决定半导体良率与经济回报的关键因素。Liberty 偏差格式（Liberty Variation Format，LVF）是当前以单一高斯模型表达统计时序行为的工业标准。然而，当工艺偏差不断增大导致时序分布呈非高斯形态时，它会损失精度。本文提出一种新颖的 LVF2 分布模型，它组合两个加权的偏斜正态（skewed-normal，SN）分布，在保持与 LVF 向后兼容的同时更好地刻画多高斯时序分布。使用 TSMC 22nm 标准单元进行的实验表明，与 LVF 相比，LVF2 在延迟上将分档误差降低 7.74×、在转换时间上降低 9.56×，并分别在延迟与转换时间上将 3σ 良率误差降低 4.79× 与 7.18×。由于中心极限定理（Central Limit Theorem，CLT），路径延迟的误差降低幅度有所减弱。但对于一个具有 8 个扇出为 4（Fanout-of-4，FO4）反相器延迟的典型电路路径，仍达到 2×。

## 英文关键词

statistical timing model ; Gaussian mixture ; Liberty Variation Format ; yield estimation ; speed binning

## 中文关键词

统计时序模型；高斯混合；Liberty 偏差格式；良率估计；速度分档

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
