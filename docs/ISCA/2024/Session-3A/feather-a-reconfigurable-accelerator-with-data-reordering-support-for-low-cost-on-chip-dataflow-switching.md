---
title: "FEATHER: A Reconfigurable Accelerator with Data Reordering Support for Low-Cost On-Chip Dataflow Switching"
description: "ISCA 2024 · Session 3A · FEATHER：一种支持数据重排的低开销片上数据流切换可重构加速器"
tags:
  - "ISCA2024"
  - "Reconfigurable Accelerator"
  - "Dataflow"
  - "Layout"
---

# FEATHER: A Reconfigurable Accelerator with Data Reordering Support for Low-Cost On-Chip Dataflow Switching

**中文标题：** FEATHER：一种支持数据重排的低开销片上数据流切换可重构加速器

**所属 Session：** [Session 3A](index.md) · [ISCA 2024](../index.md)

**作者：** Jianming Tong, Anirudh Itagi, Prasanth Chatarasi, Tushar Krishna

**来源：** ISCA 2024，pp. 198–214；[DOI](https://doi.org/10.1109/ISCA59077.2024.00024)

## 英文摘要

The inference of ML models composed of diverse structures, types, and sizes boils down to the execution of different dataflows (i.e. different tiling, ordering, parallelism, and shapes). Using the optimal dataflow for every layer of workload can reduce latency by up to two orders of magnitude over a sub-optimal dataflow. Unfortunately, reconfiguring hardware for different dataflows involves on-chip data layout reordering and datapath reconfigurations, leading to non-trivial overhead that hinders ML accelerators from exploiting different dataflows, resulting in sub-optimal performance. To address this challenge, we propose FEATHER, an innovative accelerator that leverages a novel spatial array termed NEST and a novel multi-stage reduction network called BIRRD for performing flexible data reduction with layout reordering under the hood, enabling seamless switching between optimal dataflows with negligible latency and resources overhead. For systematically evaluating the performance interaction between dataflows and layouts, we enhance Timeloop, a state-of-theart dataflow cost modeling and search framework, with layout assessment capabilities, and term it as Layoutloop. We model FEATHER into Layoutloop and also deploy FEATHER end-to-end on the edge ZCU104 FPGA. FEATHER delivers 1.27 ∼2.89× inference latency speed-up and 1.3 ∼6.43× energy efficiency improvement compared to various SoTAs like NVDLA, SIGMA and Eyeriss under ResNet-50 and MobiletNet-V3 in Layoutloop. On practical FPGA devices, FEATHER achieves 2.65/3.91× higher throughput than Xilinx DPU/Gemmini. Remarkably, such performance and energy efficiency enhancements come at only 6% area over a fixed-dataflow Eyeriss-like accelerator. Our code is released at https://github.com/maeri-project/FEATHER.

## 中文摘要

由结构、类型与规模各异的 ML 模型所构成的推理，归根结底是对不同数据流（dataflow）的执行，即不同的分块（tiling）、顺序（ordering）、并行度（parallelism）与形状（shapes）。对工作负载的每一层都采用最优数据流，相比次优数据流可将时延降低最多两个数量级。遗憾的是，为不同数据流重构硬件涉及片上数据布局重排与数据通路重构，由此产生不可忽视的开销，阻碍 ML 加速器利用不同数据流，导致性能欠佳。为应对这一挑战，我们提出 FEATHER，一种创新的加速器，它利用一种称为 NEST 的新型空间阵列（spatial array）以及一种称为 BIRRD 的新型多级归约网络，在底层完成带布局重排的灵活数据归约，从而以可忽略的时延与资源开销在最优数据流之间无缝切换。为系统地评估数据流与布局之间的性能相互作用，我们对最先进的数据流代价建模与搜索框架 Timeloop 加以增强，加入布局评估能力，并将其命名为 Layoutloop。我们将 FEATHER 建模进 Layoutloop，同时也在边缘端 ZCU104 FPGA 上端到端部署了 FEATHER。在 Layoutloop 中、于 ResNet-50 与 MobileNet-V3 上，与 NVDLA、SIGMA 和 Eyeriss 等多种最先进方案相比，FEATHER 带来 1.27∼2.89× 的推理时延加速与 1.3∼6.43× 的能效提升。在实际 FPGA 器件上，FEATHER 相比 Xilinx DPU/Gemmini 取得 2.65/3.91× 的吞吐率提升。值得注意的是，相对于固定数据流的类 Eyeriss 加速器，这些性能与能效提升仅以 6% 的面积开销为代价。我们的代码发布于 https://github.com/maeri-project/FEATHER。

## 英文关键词

Reconfigurable Accelerator; Dataflow; Layout

## 中文关键词

可重构加速器；数据流；数据布局

## 代码与研究制品

- 代码仓库：[https://github.com/maeri-project/FEATHER](https://github.com/maeri-project/FEATHER)

以上入口来自论文正文或其 Artifact 附录。

[返回 Session 3A](index.md) · [ISCA 2024 主页](../index.md)
