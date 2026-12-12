---
title: "HyCaMi: High-Level Synthesis for Cache Side Mitigation"
description: "DAC 2024 · New Frontiers in Hardware Security · HyCaMi：面向缓存侧信道缓解的高层次综合"
tags:
  - "DAC2024"
  - "cache side-channel"
  - "high-level synthesis"
  - "lookup table synthesis"
---

# HyCaMi: High-Level Synthesis for Cache Side Mitigation

**中文标题：** HyCaMi：面向缓存侧信道缓解的高层次综合

**所属 Session：** [New Frontiers in Hardware Security](index.md) · [DAC 2024](../index.md)

**作者：** Heiko Mantel, Joachim Schmidt, Thomas Schneider, Maximilian Stillger, Tim Weißmantel, Hossein Yalame

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a323；[DOI](https://doi.org/10.1145/3649329.3657394)

## 英文摘要

Cache side-channels are a major threat to cryptographic implementations, particularly block ciphers. Traditional manual hardening methods transform block ciphers into Boolean circuits, a practice refined since the late 90s. The only existing automatic approach based on Boolean circuits achieves security but suffers from performance issues. This paper examines the use of Lookup Tables (LUTs) for automatic hardening of block ciphers against cache side-channel attacks. We present a novel method combining LUT-based synthesis with quantitative static analysis in our HyCaMi framework. Applied to seven block cipher implementations, HyCaMi shows significant improvement in efficiency, being 9.5× more efficient than previous methods, while effectively protecting against cache side-channel attacks. Additionally, for the first time, we explore balancing speed with security by adjusting LUT sizes, providing faster performance with slightly reduced leakage guarantees, suitable for scenarios where absolute security and speed must be balanced.

## 中文摘要

缓存侧信道是对密码实现（尤其是分组密码）的重大威胁。传统的手工加固方法将分组密码转换为布尔电路，这一做法自 90 年代末以来不断完善。唯一现有的基于布尔电路的自动化方法虽能达到安全性，但存在性能问题。本文研究了使用查找表（LUT）对分组密码进行自动化加固以抵御缓存侧信道攻击。我们在 HyCaMi 框架中提出一种将基于 LUT 的综合与定量静态分析相结合的新方法。应用于七种分组密码实现时，HyCaMi 在效率上显示出显著提升，比以往方法高效 9.5×，同时有效抵御缓存侧信道攻击。此外，我们首次通过调整 LUT 尺寸来探索速度与安全性的平衡，在略微降低泄漏保证的前提下提供更快的性能，适用于必须在绝对安全性与速度之间取得平衡的场景。

## 英文关键词

cache side-channel ; high-level synthesis ; lookup table synthesis ; block cipher hardening ; quantitative static analysis

## 中文关键词

缓存侧信道；高层次综合；查找表综合；分组密码加固；定量静态分析

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
