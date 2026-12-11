---
title: "GauSPU: 3D Gaussian Splatting Processor for Real-Time SLAM Systems"
description: "MICRO 2024 · Session 11A · GauSPU：面向实时 SLAM 系统的三维高斯泼溅处理器"
tags:
  - "MICRO2024"
  - "3D Gaussian Splatting"
  - "Simultaneous Localization and Mapping"
  - "Accelerator"
---

# GauSPU: 3D Gaussian Splatting Processor for Real-Time SLAM Systems

**中文标题：** GauSPU：面向实时 SLAM 系统的三维高斯泼溅处理器

**所属 Session：** [Session 11A](index.md) · [MICRO 2024](../index.md)

**作者：** Lizhou Wu, Haozhe Zhu, Siqi He, Jiapei Zheng, Chixiao Chen, Xiaoyang Zeng

**来源：** MICRO 2024，pp. 1562–1573；[DOI](https://doi.org/10.1109/MICRO61859.2024.00114)

## 英文摘要

3D Gaussian Splatting (3DGS) has recently emerged as a promising technique in the realms of 3D vision and robotics. Its capacity for rapid rendering and high-fidelity reconstruction makes it an attractive candidate for integration into Simultaneous Localization and Mapping (SLAM) systems. However, existing 3DGS-based SLAM systems still suffer from inadequate tracking throughput due to tremendous recursion in volume rendering and irregular memory access for gradient backpropagation. To address these challenges, this paper proposes GauSPU, an algorithm-hardware co-designed accelerator for supporting real-time 3DGS-based SLAM. On the algorithm side, we present a sparse-tile-sampling (STS) method for efficient pose tracking. The STS focuses on informative image regions, discarding the rest to alleviate computational workload while maintaining accuracy. At the hardware level, we make twofold efforts. Firstly, we design a sparsity-adaptive ray recursion unit (SA-RRU) to accelerate volume rendering by leveraging irregular spatial sparsity. The SA-RRU introduces a sub-tile-wise execution pattern and a Morton-based thread allocation scheme to optimize sparsity utilization. Additionally, a sparsity-aware task dispatcher ensures efficient fine-grained task scheduling. Secondly, we propose a memory-access-relaxed backpropagation engine (MAR-BE) for efficient gradient aggregation. It comprises a gradient buffer unit (GBU) for coalescing partial gradients and a pose backward unit (PBU) for pipeline-fused backpropagation, collaboratively eliminating the costly atomic operations. Sufficient experiments demonstrate that, through the integration of GauSPU and GPU, the system achieves a throughput of 33.6 FPS for real-time pose tracking in 3DGS-SLAM, presenting a significant 63.9× improvement in energy efficiency compared to the RTX3090 baseline.

## 中文摘要

三维高斯泼溅（3DGS）近来在三维视觉与机器人领域崭露头角，成为一种颇具前景的技术。其快速渲染与高保真重建能力，使其成为集成到即时定位与建图（SLAM）系统中的有吸引力的候选方案。然而，由于体渲染中的巨量递归以及梯度反向传播的不规则访存，现有基于 3DGS 的 SLAM 系统仍受制于跟踪吞吐不足。为应对这些挑战，本文提出 GauSPU——一个算法—硬件协同设计的加速器，用以支撑实时的基于 3DGS 的 SLAM。在算法层面，我们提出稀疏瓦片采样（sparse-tile-sampling，STS）方法以实现高效位姿跟踪。STS 聚焦于信息量大的图像区域，舍弃其余部分，从而在保持精度的同时减轻计算负载。在硬件层面，我们做了两方面工作。其一，我们设计稀疏自适应光线递归单元（sparsity-adaptive ray recursion unit，SA-RRU），利用不规则的空间稀疏性加速体渲染。SA-RRU 引入子瓦片级执行模式与基于 Morton 序的线程分配方案，以优化稀疏性利用；此外，稀疏感知任务分派器确保高效的细粒度任务调度。其二，我们提出访存宽松的反向传播引擎（memory-access-relaxed backpropagation engine，MAR-BE）以实现高效梯度聚合，它由用于合并部分梯度的梯度缓冲单元（GBU）与用于流水线融合反向传播的位姿反向单元（PBU）组成，二者协同消除了代价高昂的原子操作。充分实验表明，通过 GauSPU 与 GPU 的集成，系统在 3DGS-SLAM 的实时位姿跟踪中达到 33.6 FPS 的吞吐，相比 RTX3090 基线取得 63.9× 的显著能效提升。

## 英文关键词

3D Gaussian Splatting; Simultaneous Localization and Mapping; Accelerator; Graphic Processing Unit

## 中文关键词

三维高斯泼溅；即时定位与建图；加速器；图形处理器

[返回 Session 11A](index.md) · [MICRO 2024 主页](../index.md)
