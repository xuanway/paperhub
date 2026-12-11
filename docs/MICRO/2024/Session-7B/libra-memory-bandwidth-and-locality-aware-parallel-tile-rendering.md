---
title: "LIBRA: Memory Bandwidth- and Locality-Aware Parallel Tile Rendering"
description: "MICRO 2024 · Session 7B · LIBRA：带宽与局部性感知的并行瓦片渲染"
tags:
  - "MICRO2024"
  - "GPU Microarchitecture"
  - "Graphics"
  - "Scheduling"
---

# LIBRA: Memory Bandwidth- and Locality-Aware Parallel Tile Rendering

**中文标题：** LIBRA：带宽与局部性感知的并行瓦片渲染

**所属 Session：** [Session 7B](index.md) · [MICRO 2024](../index.md)

**作者：** Aurora Tomás, Juan L. Aragón, Joan-Manuel Parcerisa, Antonio González

**来源：** MICRO 2024，pp. 1058–1072；[DOI](https://doi.org/10.1109/MICRO61859.2024.00081)

## 英文摘要

The increasing demand for high-quality graphics requires a significant increase in computational power of modern GPUs. The common approach to follow is augmenting the number of compute units (i.e., shader cores). However, this can result in underutilized resources if the workload is not properly balanced. This is particularly challenging in Tile-Based Rendering (TBR) GPUs, the predominant architecture in mobile GPUs, running graphics applications due to limited per-tile workload. This work proposes parallel tile rendering to efficiently increase the computational capabilities of TBR GPUs. This solves the problem of not having enough work to utilize the additional compute units but causes memory-intensive applications to underperform due to the increased memory pressure. To this end, we introduce LIBRA, a parallel tile rendering architecture that includes a novel locality-aware approach to schedule tiles to Raster Units to evenly distribute memory requests during the rendering of each frame. This alleviates memory congestion, therefore, reducing memory access time. LIBRA leverages frame-to-frame coherence to predict the memory pressure of each tile of a frame without penalizing the hit ratio of the cache memories. Evaluations over a wide range of commercial gaming applications show that LIBRA reduces the average memory latency by 13.5% and achieves an average speedup of 20.9%. It also provides an 11.4% improvement in throughput (frames per second) and a total GPU energy reduction of 9.2%, while adding negligible overhead.

## 中文摘要

对高质量图形日益增长的需求，要求现代 GPU 显著提升计算能力。常见做法是增加计算单元（即着色器核）数量。然而，若工作负载分配不当，这会导致资源利用率不足。这在基于瓦片的渲染（Tile-Based Rendering，TBR）GPU 上尤为困难——TBR 是移动 GPU 的主流架构——因为运行图形应用时每个瓦片的工作量有限。本工作提出并行瓦片渲染，以高效提升 TBR GPU 的计算能力。这解决了没有足够工作来喂饱额外计算单元的问题，但也会因内存压力上升而使访存密集型应用性能下降。为此，我们提出 LIBRA——一种并行瓦片渲染架构，其中包含一种新颖的局部性感知方法，将瓦片调度到光栅单元，以在每帧渲染过程中均衡地分散内存请求。这缓解了内存拥塞，从而降低访存时间。LIBRA 利用帧间一致性（frame-to-frame coherence）预测一帧中每个瓦片的内存压力，且不损害缓存的命中率。在广泛的商业游戏应用上的评估表明，LIBRA 将平均访存时延降低 13.5%，并取得平均 20.9% 的加速；同时吞吐（每秒帧数）提升 11.4%，GPU 总能耗降低 9.2%，而额外开销可忽略。

## 英文关键词

GPU microarchitecture; Graphics; Scheduling; Low-power architectures; Locality

## 中文关键词

GPU 微架构；图形学；调度；低功耗架构；局部性

[返回 Session 7B](index.md) · [MICRO 2024 主页](../index.md)
