---
title: "ICED: An Integrated CGRA Framework Enabling DVFS-Aware Acceleration"
description: "MICRO 2024 · Session 9C · ICED：支持 DVFS 感知加速的集成 CGRA 框架"
tags:
  - "MICRO2024"
  - "CGRA"
  - "DVFS"
  - "Compiler Framework"
---

# ICED: An Integrated CGRA Framework Enabling DVFS-Aware Acceleration

**中文标题：** ICED：支持 DVFS 感知加速的集成 CGRA 框架

**所属 Session：** [Session 9C](index.md) · [MICRO 2024](../index.md)

**作者：** Cheng Tan, Miaomiao Jiang, Deepak Patil, Yanghui Ou, Zhaoying Li, Lei Ju, Tulika Mitra, Hyunchul Park, Antonino Tumeo, Jeff Zhang

**来源：** MICRO 2024，pp. 1338–1352；[DOI](https://doi.org/10.1109/MICRO61859.2024.00099)

## 英文摘要

Coarse-grained reconfigurable arrays (CGRAs) are a promising solution to enable energy-efficient acceleration of applications from different domains. By leveraging reconfiguration at the functional level, they can adapt to significantly different computational patterns. However, the relationships of voltage and frequency with the utilization of CGRA resources and the dynamic management of them are not well explored, leading to inefficient designs. CGRAs have also been successful in accelerating data-dependent streaming applications. However, in these applications, the execution time of each kernel in the pipeline might dynamically vary depending on the characteristics of the input. This also leads to under-utilization of resources for the dynamically changing kernels that do not limit the application throughput. DVFS can also improve energy efficiency for these applications by dynamically changing the voltage and frequency levels of tiles that host non-performance-constraining kernels. This paper proposes ICED – an integrated DVFS-aware framework to map applications on CGRAs that support power islands. ICED proposes a CGRA architecture supporting DVFS islands at varying granularity (from a single tile to a group of tiles) and the related DVFS-aware compilation and mapping toolchain. ICED is the first work that introduces DVFS support for spatio-temporal CGRAs at power-island levels. The experimental evaluation shows that ICED improves average utilization by 2.3× and energy-efficiency by 1.32× over a conventional CGRA. With streaming applications, ICED can achieve up to 1.26× energy-efficiency compared with a state-of-the-art CGRA that introduces partial dynamic reconfiguration to adapt to variations in kernels' throughput.

## 中文摘要

粗粒度可重构阵列（CGRA）是为不同领域应用提供高能效加速的一条有前景的途径。通过在功能层面利用可重构性，它们能够适应差异显著的计算模式。然而，电压与频率同 CGRA 资源利用率之间的关系、以及对其的动态管理，尚未得到充分探索，导致设计效率不高。CGRA 在加速数据依赖的流式应用方面也取得了成功。然而在这类应用中，流水线中每个内核的执行时间可能依输入特征而动态变化，这也会导致那些并不限制应用吞吐的内核出现资源利用不足。DVFS 还可通过动态改变承载非性能约束内核的瓦片的电压与频率水平，提升这些应用的能效。本文提出 ICED——一个集成的 DVFS 感知框架，用于把应用映射到支持功率岛（power island）的 CGRA 上。ICED 提出一种支持不同粒度 DVFS 岛（从单个瓦片到一组瓦片）的 CGRA 架构，以及相关的 DVFS 感知编译与映射工具链。ICED 是首个在功率岛层面为时空（spatio-temporal）CGRA 引入 DVFS 支持的工作。实验评估表明，ICED 相比传统 CGRA 平均将利用率提升 2.3×、能效提升 1.32×。在流式应用上，ICED 相比一种引入部分动态重配置以适应内核吞吐变化的最先进 CGRA，能效最高可达 1.26×。

## 英文关键词

CGRA; DVFS; power islands; compilation and mapping; spatio-temporal reconfiguration

## 中文关键词

粗粒度可重构阵列；动态电压频率调节；功率岛；编译与映射；时空重构

## 代码与研究制品

- 研究制品归档：[https://doi.org/10.5281/zenodo.13743425](https://doi.org/10.5281/zenodo.13743425)

以上入口来自论文正文或 Artifact 附录。

[返回 Session 9C](index.md) · [MICRO 2024 主页](../index.md)
