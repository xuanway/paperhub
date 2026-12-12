---
title: "High-density Mobile Cloud Gaming on Edge SoC Clusters"
description: "ATC 2024 · Edge Computing · 边缘 SoC 集群上的高密度移动云游戏"
tags:
  - "ATC2024"
  - "mobile cloud gaming"
  - "SoC clusters"
  - "game partitioning"
---

# High-density Mobile Cloud Gaming on Edge SoC Clusters

**中文标题：** 边缘 SoC 集群上的高密度移动云游戏

**所属 Session：** [Edge Computing](index.md) · [ATC 2024](../index.md)

**作者：** Li Zhang, Shangguang Wang, Mengwei Xu

**来源：** ATC 2024，pp. 339–348；[官方页面](https://www.usenix.org/conference/atc24/presentation/zhang-li-gaming)

## 英文摘要

System-on-Chip (SoC) Clusters, i.e., servers consisting of many stacked mobile SoCs, have emerged as a popular platform for serving mobile cloud gaming. Sharing the underlying hardware and OS, these SoC Clusters enable native mobile games to be executed and rendered efficiently without modification. However, the number of deployed game sessions is limited due to conservative deployment strategies and high GPU utilization in current game offloading methods. To address these challenges, we introduce SFG, the first system that enables high-density mobile cloud gaming on SoC Clusters with two novel techniques: (1) It employs a resource-efficient game partitioning and cross-SoC offloading design that maximally preserves GPU optimization intents in the standard graphics rendering pipeline; (2) It proposes an NPU-enhanced game partition coordination strategy to adjust game performance when co-locating partitioned and complete game sessions. Our evaluation of five Unity games shows that SFG achieves up to 4.5× higher game density than existing methods with trivial performance loss. Equally important, SFG extends the lifespan of SoC Clusters, enabling outdated SoC Clusters to serve new games that are unfeasible on a single SoC due to GPU resource shortages.

## 中文摘要

系统级芯片（SoC）集群，即由许多堆叠的移动 SoC 构成的服务器，已成为承载移动云游戏的一种流行平台。这些 SoC 集群共享底层硬件与操作系统，使原生手机游戏无需修改即可高效执行与渲染。然而，由于当前游戏卸载方法中保守的部署策略与高 GPU 利用率，所部署的游戏会话数量受到限制。为应对这些挑战，我们提出 SFG，首个在 SoC 集群上实现高密度移动云游戏的系统，包含两项新颖技术：（1）采用资源高效的游戏划分（game partitioning）与跨 SoC 卸载设计，在标准图形渲染管线中最大限度地保留 GPU 优化意图；（2）提出一种 NPU 增强的游戏划分协调策略，在共置划分式与完整式游戏会话时调节游戏性能。我们对五款 Unity 游戏的评估表明，SFG 达到的游戏密度比现有方法最高提升 4.5×，而性能损失微不足道。同样重要的是，SFG 延长了 SoC 集群的寿命，使过时的 SoC 集群能够服务那些因 GPU 资源短缺而无法在单个 SoC 上运行的新游戏。

## 英文关键词

mobile cloud gaming ; SoC clusters ; game partitioning ; NPU ; GPU utilization

## 中文关键词

移动云游戏；SoC 集群；游戏划分；NPU；GPU 利用率

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
