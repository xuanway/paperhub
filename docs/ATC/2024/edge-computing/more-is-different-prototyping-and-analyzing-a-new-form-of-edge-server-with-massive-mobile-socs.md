---
title: "More is Different: Prototyping and Analyzing a New Form of Edge Server with Massive Mobile SoCs"
description: "ATC 2024 · Edge Computing · 多即是不同：一种由大量移动 SoC 构成的新型边缘服务器的原型与剖析"
tags:
  - "ATC2024"
  - "edge server"
  - "mobile SoC"
  - "SoC Cluster"
---

# More is Different: Prototyping and Analyzing a New Form of Edge Server with Massive Mobile SoCs

**中文标题：** 多即是不同：一种由大量移动 SoC 构成的新型边缘服务器的原型与剖析

**所属 Session：** [Edge Computing](index.md) · [ATC 2024](../index.md)

**作者：** Li Zhang, Zhe Fu, Boqing Shi, Xiang Li, Rujin Lai, Chenyang Yang, Ao Zhou, Xiao Ma, Shangguang Wang, Mengwei Xu

**来源：** ATC 2024，pp. 285–302；[官方页面](https://www.usenix.org/conference/atc24/presentation/zhang-li-prototyping)

## 英文摘要

Huge energy consumption poses a significant challenge for edge clouds. In response to this, we introduce a new type of edge server, namely SoC Cluster, that orchestrates multiple low-power mobile system-on-chips (SoCs) through an onchip network. For the first time, we have developed a concrete SoC Cluster consisting of 60 Qualcomm Snapdragon 865 SoCs housed in a 2U rack, which has been successfully commercialized and extensively deployed in edge clouds. Cloud gaming emerges as the principal workload on these deployed SoC Clusters, owing to the compatibility between mobile SoCs and native mobile games. In this study, we aim to demystify whether the SoC Cluster can efficiently serve more generalized, typical edge workloads. Therefore, we developed a benchmark suite that employs state-of-the-art libraries for two critical edge workloads, i.e., video transcoding and deep learning inference. This suite evaluates throughput, latency, power consumption, and other application-specific metrics like video quality. Following this, we conducted a thorough measurement study and directly compared the SoC Cluster with traditional edge servers, with regards to electricity usage and monetary cost. Our results quantitatively reveal when and for which applications mobile SoCs exhibit higher energy efficiency than traditional servers, as well as their ability to proportionally scale power consumption with fluctuating incoming loads. These outcomes provide insightful implications and offer valuable direction for further refinement of the SoC Cluster to facilitate its deployment across wider edge scenarios.

## 中文摘要

巨大的能耗给边缘云带来了重大挑战。为此，我们引入一种新型边缘服务器，即 SoC 集群（SoC Cluster），它通过片上网络编排多个低功耗移动系统级芯片（SoC）。我们首次研制出一个具体的 SoC 集群，它由 60 块高通骁龙 865 SoC 组成并封装在 2U 机架中，已成功商业化并在边缘云中大规模部署。由于移动 SoC 与原生手机游戏的兼容性，云游戏成为这些已部署 SoC 集群上的主要工作负载。在本研究中，我们旨在揭示 SoC 集群能否高效服务更通用、更典型的边缘工作负载。因此，我们开发了一套基准测试套件，针对两类关键边缘工作负载——视频转码与深度学习推理——采用当前最先进的库。该套件评估吞吐量、延迟、功耗以及其他应用特定指标，如视频质量。随后，我们开展了细致的测量研究，就电力消耗与货币成本将 SoC 集群与传统边缘服务器进行了直接比较。我们的结果定量地揭示了移动 SoC 在何时、对哪些应用展现出比传统服务器更高的能效，以及它们随输入负载波动而按比例调节功耗的能力。这些结果为 SoC 集群的进一步改进提供了富有洞见的启示与宝贵的指导，以促进其在更广阔边缘场景中的部署。

## 英文关键词

edge server ; mobile SoC ; SoC Cluster ; energy efficiency ; video transcoding

## 中文关键词

边缘服务器；移动 SoC；SoC 集群；能效；视频转码

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
