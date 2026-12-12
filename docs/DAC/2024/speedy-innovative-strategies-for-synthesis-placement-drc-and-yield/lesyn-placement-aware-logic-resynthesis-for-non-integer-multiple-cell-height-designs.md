---
title: "Lesyn: Placement-Aware Logic Resynthesis for Non-Integer Multiple-Cell-Height Designs"
description: "DAC 2024 · SPeeDY: Innovative Strategies for Synthesis, Placement, DRC, and Yield · Lesyn：面向非整数倍单元高度设计的布局感知逻辑重综合"
tags:
  - "DAC2024"
  - "non-integer multiple cell height"
  - "logic resynthesis"
  - "placement-aware optimization"
---

# Lesyn: Placement-Aware Logic Resynthesis for Non-Integer Multiple-Cell-Height Designs

**中文标题：** Lesyn：面向非整数倍单元高度设计的布局感知逻辑重综合

**所属 Session：** [SPeeDY: Innovative Strategies for Synthesis, Placement, DRC, and Yield](index.md) · [DAC 2024](../index.md)

**作者：** Yuan Pu, Fangzhou Liu, Yu Zhang, Zhuolun He, Yibo Lin, Kai-Yuan Chao, Bei Yu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a116；[DOI](https://doi.org/10.1145/3649329.3656243)

## 英文摘要

Non-integer multiple cell height (NIMCH) standard-cell libraries offer promising co-optimization for power, performance and area in advanced technology nodes. However, such non-uniform design introduces new layout constraints where any sub-region can only accommodate gates of the same cell height due to manufacturability concerns. The existing physical design flow for NIMCH circuits, which handles the layout constraint by clustering and relocating gates according to their cell heights, often leads to substantial gate displacement that harms circuit performance. To alleviate the above issue, this paper proposes a row-based logic resynthesis procedure that explicitly adjusts cell heights after initial placement without changing cell positions. Experiment results demonstrate that compared with the conventional NIMCH physical design flow, our proposed approach can reduce the maximal delay by 26.1%.

## 中文摘要

非整数倍单元高度（non-integer multiple cell height，NIMCH）标准单元库在先进技术节点上为功耗、性能与面积提供了有前景的协同优化。然而，这种非均匀设计引入了新的版图约束：出于可制造性考虑，任何子区域只能容纳相同单元高度的门。现有的 NIMCH 电路物理设计流程通过根据单元高度对门进行聚类与重新定位来处理该版图约束，往往导致大量的门位移，从而损害电路性能。为缓解上述问题，本文提出了一种基于行的逻辑重综合流程，在不改变单元位置的前提下，于初始布局之后显式调整单元高度。实验结果表明，与传统的 NIMCH 物理设计流程相比，我们提出的方法能够将最大延迟降低 26.1%。

## 英文关键词

non-integer multiple cell height ; logic resynthesis ; placement-aware optimization ; standard cell library ; layout constraint

## 中文关键词

非整数倍单元高度；逻辑重综合；布局感知优化；标准单元库；版图约束

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
