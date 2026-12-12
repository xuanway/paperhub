---
title: "Tango: A Cross-layer Approach to Managing I/O Interference over Local Ephemeral Storage"
description: "SC 2024 · High-Performance Compression and I/O Management · Tango：面向本地临时存储 I/O 干扰管理的跨层方法"
tags:
  - "SC2024"
  - "Accelerators"
  - "Algorithms"
  - "Data Compression"
---

# Tango: A Cross-layer Approach to Managing I/O Interference over Local Ephemeral Storage

**中文标题：** Tango：面向本地临时存储 I/O 干扰管理的跨层方法

**所属 Session：** [High-Performance Compression and I/O Management](index.md) · [SC 2024](../index.md)

**作者：** Zhenbo Qiao, Qirui Tian, Zhenlu Qin, Jinzhen Wang, Qin G. Liu, Norbert Podhorszki, Scott Klasky, Hongjian Zhu

**来源：** SC 2024，pp. 173–187；[DOI](https://doi.org/10.1109/SC41406.2024.00020)

## 英文摘要

As simulation-based scientific discovery advances to exascale, a major question that the community is striving to answer is how to co-design data storage and complex physics-rich analytics in a way that the time to knowledge can be minimized for post-processing. A particular challenge is how to accommodate a broad spectrum of data analytics needs– particularly those that become clear only until very late during the post-processing, a scenario where existing methods, such as in situ processing, are unable or less effective in supporting data analytics. As HPC storage systems have become deeper and more complex with the recent addition of NVMe, die-stacked memory, and burst buffer, it requires fundamentally rethinking new paradigms and methods for data storage and analysis. This paper aims to address the issue of I/O interference for data analytics over local ephemeral storage, which is shared by multiple applications in a non-exclusive node usage scenario– often configured for small- to medium-sized clusters. At the core of this work is a coordinated cross-layer approach that reacts to storage interference from both storage and application layers. By decomposing and distributing analysis data across the storage hierarchy, data analytics can adapt to the interference by reducing or completely avoiding access to lower tiers whenever there is a high interference, while maintaining a prescribed error bound to limit the information loss. Meanwhile, proper actions are also taken at the storage layer to ensure sufficient bandwidth is allocated for retrieving an augmentation, which is based upon the cardinality and accuracy of the augmentation as well as the nature of an application. We evaluate three real-world data analytics, XGC, GenASiS, and CFD, on Chameleon, and quantitatively demonstrate that the I/O performance can be vastly improved, e.g., by 52% versus no adaptivity and 36% versus single-layer adaptivity, while maintaining acceptable outcomes of data analysis.

## 中文摘要

随着基于仿真的科学发现迈向百亿亿次（exascale）规模，学术界努力想要回答的一个重大问题是如何协同设计数据存储与复杂的、物理内涵丰富的分析，使得后处理阶段获得洞见所需的时间最短。一个特别的挑战在于如何满足广泛多样的数据分析需求——尤其是那些直到后处理后期才明确下来的需求，在此情形下，诸如原位处理（in situ processing）等现有方法无法或难以有效支持数据分析。随着近期 NVMe、堆叠式内存（die-stacked memory）与突发缓冲（burst buffer）的引入，HPC 存储系统变得更加深层和复杂，这要求从根本上重新思考数据存储与分析的新范式与新方法。本文旨在解决本地临时存储上数据分析所面临的 I/O 干扰问题，在非独占节点使用场景（通常是中小规模集群的配置方式）下，该存储由多个应用共享。本工作的核心是一种协同的跨层方法，它能够同时从存储层和应用层对存储干扰做出响应。通过将分析数据分解并分布到存储层次结构中，数据分析可以在干扰严重时减少乃至完全避免访问较低层级，从而适应这种干扰，同时维持规定的误差界以限制信息损失。与此同时，存储层也采取相应措施，确保为获取增强数据（augmentation）分配充足的带宽，其依据是增强数据的基数与精度以及应用本身的特性。我们在 Chameleon 上评估了三种真实数据分析应用 XGC、GenASiS 和 CFD，定量地表明 I/O 性能可以得到大幅提升，例如相对于无自适应的情况提升 52%，相对于单层自适应的情况提升 36%，同时保持可接受的数据分析结果。

## 英文关键词

High-performance computing, data analysis, data storage

## 中文关键词

高性能计算；数据分析；数据存储

[返回 High-Performance Compression and I/O Management](index.md) · [SC 2024 主页](../index.md)
