---
title: "Massively Parallel AIG Resubstitution"
description: "DAC 2024 · Advanced Logic Synthesis - Improving Runtime and Quality · 大规模并行 AIG 重替换"
tags:
  - "DAC2024"
  - "AIG resubstitution"
  - "massively parallel algorithm"
  - "GPU acceleration"
---

# Massively Parallel AIG Resubstitution

**中文标题：** 大规模并行 AIG 重替换

**所属 Session：** [Advanced Logic Synthesis - Improving Runtime and Quality](index.md) · [DAC 2024](../index.md)

**作者：** Yang Sun, Tianji Liu, Martin Wong, Evangeline Young

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a157；[DOI](https://doi.org/10.1145/3649329.3655987)

## 英文摘要

Resubstitution is a flexible algorithmic framework for circuit restructuring that has been incorporated into many high-effort logic optimization flows. It is thus important to speed up resubstitution in order to obtain high-quality realizations of large-scale designs. This paper proposes a massively parallel AIG resubstitution algorithm targeting GPUs, with effective approaches to addressing cyclic dependencies and restructuring conflicts. Compared with ABC and mockturtle, our algorithm achieves 41.9× and 50.3× acceleration on average without quality degradation. When combining our resubstitution with other GPU algorithms, a GPU-based resyn2rs sequence obtains 46.4× speedup over ABC with 0.8% and 5.8% smaller area and delay respectively.

## 中文摘要

重替换（resubstitution）是一种灵活的电路重构算法框架，已被纳入许多高投入的逻辑优化流程中。因此，加速重替换对于获得大规模设计的高质量实现至关重要。本文提出了一种面向 GPU 的大规模并行 AIG 重替换算法，并给出了应对循环依赖和重构冲突的有效方法。与 ABC 和 mockturtle 相比，我们的算法在平均意义下分别取得 41.9× 和 50.3× 的加速，且质量没有退化。当将我们的重替换与其他 GPU 算法结合时，基于 GPU 的 resyn2rs 序列相较 ABC 获得 46.4× 的加速，同时面积和延迟分别缩小 0.8% 和 5.8%。

## 英文关键词

AIG resubstitution ; massively parallel algorithm ; GPU acceleration ; cyclic dependency ; logic optimization

## 中文关键词

AIG 重替换；大规模并行算法；GPU 加速；循环依赖；逻辑优化

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
