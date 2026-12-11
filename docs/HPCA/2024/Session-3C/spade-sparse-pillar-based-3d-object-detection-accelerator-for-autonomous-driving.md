---
title: "SPADE: Sparse Pillar-based 3D Object Detection Accelerator for Autonomous Driving"
description: "HPCA 2024 · Accelerator (non-DNN)"
tags:
  - "HPCA2024"
  - "Accelerator (non-DNN)"
---

# SPADE: Sparse Pillar-based 3D Object Detection Accelerator for Autonomous Driving

**作者：** Minjae Lee, Seongmin Park, Hyungmin Kim, Minyong Yoon, Janghwan Lee, Jun Won Choi, Jungwook Choi（Hanyang University）；Nam Sung Kim（University of Illinois at Urbana-Champaign）；Mingu Kang（University of California San Diego）

**会议：** HPCA 2024，pp. 454–467；[DOI](https://doi.org/10.1109/HPCA57654.2024.00041)

---

## 中文标题

SPADE：面向自动驾驶的稀疏 Pillar 三维目标检测加速器

## 英文摘要

3D object detection using point cloud (PC) data is essential for perception pipelines of autonomous driving, where efficient encoding is key to meeting stringent resource and latency requirements. PointPillars, a widely adopted birds-eye view (BEV) encoding, aggregates 3D point cloud data into 2D pillars for fast and accurate 3D object detection. However, the state-of-the-art methods employing PointPillars overlook the inherent sparsity of pillar encoding where only a valid pillar is encoded with a vector of channel elements, missing opportunities for significant computational reduction. Meanwhile, current sparse convolution accelerators are designed to handle only element-wise activation sparsity and do not effectively address the vector sparsity imposed by pillar encoding. In this paper, we propose SPADE, an algorithm-hardware co-design strategy to maximize vector sparsity in pillar-based 3D object detection and accelerate vector-sparse convolution commensurate with the improved sparsity. SPADE consists of three components: (1) a dynamic vector pruning algorithm balancing accuracy and computation savings from vector sparsity, (2) a sparse coordinate management hardware transforming 2D systolic array into a vector-sparse convolution accelerator, and (3) sparsity-aware dataflow optimization tailoring sparse convolution schedules for hardware efficiency. Taped-out with a commercial technology, SPADE saves the amount of computation by 36.3–89.2% for representative 3D object detection networks and benchmarks, leading to 1.3–10.9× speedup and 1.5–12.6× energy savings compared to the ideal dense accelerator design. These sparsity-proportional performance gains equate to 4.1–28.8× speedup and 90.2–372.3× energy savings compared to the counterpart server and edge platforms.

## 中文摘要

使用点云（point cloud，PC）数据的三维目标检测是自动驾驶感知流水线的关键环节，其中高效编码是满足严苛资源与时延要求的关键。PointPillars 是一种被广泛采用的鸟瞰图（BEV）编码方式，它将三维点云数据聚合为二维 pillar，从而实现快速而准确的三维目标检测。然而，采用 PointPillars 的现有先进方法忽略了 pillar 编码固有的稀疏性——只有有效的 pillar 才以通道元素向量进行编码，因而错失了显著削减计算的机会。同时，现有稀疏卷积加速器仅针对逐元素激活稀疏设计，无法有效处理 pillar 编码带来的向量稀疏性。本文提出 SPADE——一种算法—硬件协同设计策略，以最大化基于 pillar 的三维目标检测中的向量稀疏性，并针对提升后的稀疏度加速向量稀疏卷积。SPADE 由三部分组成：（1）动态向量剪枝算法，在精度与向量稀疏带来的计算节省之间取得平衡；（2）稀疏坐标管理硬件，将二维脉动阵列转变为向量稀疏卷积加速器；（3）稀疏感知的数据流优化，为硬件效率量身定制稀疏卷积调度。SPADE 已用商用工艺流片，在代表性三维目标检测网络与基准上节省 36.3%–89.2% 的计算量，相比理想稠密加速器设计取得 1.3–10.9× 加速与 1.5–12.6× 节能。这些与稀疏度成比例的性能增益，等同于相比同类服务器与边缘平台取得 4.1–28.8× 加速与 90.2–372.3× 节能。

## 英文关键词

3D object detection; point cloud; sparse convolution; systolic array; hardware accelerator

## 中文关键词

三维目标检测；点云；稀疏卷积；脉动阵列；硬件加速器

[返回 Session 3C](index.md) · [HPCA 2024 主页](../index.md)
