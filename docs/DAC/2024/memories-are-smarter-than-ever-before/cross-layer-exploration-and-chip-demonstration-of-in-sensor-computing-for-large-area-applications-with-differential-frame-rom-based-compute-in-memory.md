---
title: "Cross-Layer Exploration and Chip Demonstration of In-Sensor Computing for Large-Area Applications with Differential-Frame ROM-Based Compute-In-Memory"
description: "DAC 2024 · Memories Are Smarter than Ever Before · 面向大面积应用的在传感器内计算：基于差分帧 ROM 存内计算的跨层探索与芯片验证"
tags:
  - "DAC2024"
  - "Compute-in-memory"
  - "in-sensor computing"
  - "thin-film transistors"
---

# Cross-Layer Exploration and Chip Demonstration of In-Sensor Computing for Large-Area Applications with Differential-Frame ROM-Based Compute-In-Memory

**中文标题：** 面向大面积应用的在传感器内计算：基于差分帧 ROM 存内计算的跨层探索与芯片验证

**所属 Session：** [Memories Are Smarter than Ever Before](index.md) · [DAC 2024](../index.md)

**作者：** Jialong Liu, Wenjun Tang, Deyun Chen, Chen Jiang, Huazhong Yang, Xueqing Li

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a262；[DOI](https://doi.org/10.1145/3649329.3657324)

## 英文摘要

In-sensor computing has emerged as a promising approach to mitigating huge data transmission costs between sensors and processing units. Recently, the emerging application scenarios have raised more demands of sensory technology for large-area and flexible integration. However, with thin-film technologies that are capable of providing flexible and large-area integration support, the implementation of in-sensor computing can be strongly restricted due to the low device performance, large-area integration variation, and costly interface between sensors and CMOS processors. To address this challenge, we propose an in-sensor computing architecture to facilitate high-parallelism NN pre-processing and effective data compression. The boundaries of computing parallelism are expanded by adopting compact ROM-based compute-in-memory scheme next to sensing array. Differential-frame computing provides not only excellent robustness, but also high data sparsity. A bio-inspired data compression method with residual recovery caches and zero-skip circuits further enhances output sparsity without accumulated error. Based on the proposed cross-layer design optimization, an LTPS TFT-based ROM CiM chip has been fabricated and experimentally measured. The system-level evaluation demonstrates 3.85× speedup and 5.10× energy efficiency improvement compared with traditional architecture with separated sensors and processors, outperforming existing in-sensor computing works in large-area thin-film technology scenarios.

## 中文摘要

在传感器内计算已成为缓解传感器与处理单元之间巨额数据传输开销的一种有前景的方法。近来，新兴应用场景对大面积与柔性集成的传感技术提出了更多需求。然而，在能够提供柔性与大面积集成支持的薄膜技术中，由于器件性能低、大面积集成偏差大以及传感器与 CMOS 处理器之间接口代价高昂，在传感器内计算的实现可能受到严重制约。为应对这一挑战，我们提出一种在传感器内计算架构，以促进高并行度的神经网络预处理与有效的数据压缩。通过在传感阵列旁采用紧凑的基于 ROM 的存内计算方案，计算并行度的边界得以扩展。差分帧计算不仅提供了优异的鲁棒性，还带来高数据稀疏度。一种带有残差恢复缓存与零值跳过电路的仿生数据压缩方法进一步提升了输出稀疏度，且不产生累积误差。基于所提出的跨层设计优化，我们制备并实验测量了一款基于 LTPS TFT 的 ROM 存内计算（CiM）芯片。系统级评估表明，与传统传感器与处理器分离的架构相比，该方案取得 3.85× 的加速和 5.10× 的能效提升，在大面积薄膜技术场景中优于现有在传感器内计算的工作。

## 英文关键词

Compute-in-memory ; in-sensor computing ; thin-film transistors ; Differential-frame computing ; Data compression

## 中文关键词

存内计算；在传感器内计算；薄膜晶体管；差分帧计算；数据压缩

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
