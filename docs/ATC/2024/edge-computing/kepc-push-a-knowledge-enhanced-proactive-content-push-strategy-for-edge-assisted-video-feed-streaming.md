---
title: "KEPC-Push: A Knowledge-Enhanced Proactive Content Push Strategy for Edge-Assisted Video Feed Streaming"
description: "ATC 2024 · Edge Computing · KEPC-Push：面向边缘辅助视频信息流流媒体的知识增强主动内容推送策略"
tags:
  - "ATC2024"
  - "video feed streaming"
  - "proactive content push"
  - "knowledge graph"
---

# KEPC-Push: A Knowledge-Enhanced Proactive Content Push Strategy for Edge-Assisted Video Feed Streaming

**中文标题：** KEPC-Push：面向边缘辅助视频信息流流媒体的知识增强主动内容推送策略

**所属 Session：** [Edge Computing](index.md) · [ATC 2024](../index.md)

**作者：** Ziwen Ye, Qing Li, Chunyu Qiao, Xiaoteng Ma, Yong Jiang, Qian Ma, Shengbin Meng, Zhenhui Yuan, Zili Meng

**来源：** ATC 2024，pp. 321–338；[官方页面](https://www.usenix.org/conference/atc24/presentation/ye-ziwen)

## 英文摘要

Video Feed Streaming (e.g., TikTok, Reels) is increasingly popular nowadays. Users will be scheduled to the distribution infrastructure, including content distribution network (CDN) and multi-access edge computing (MEC) nodes, to access the content. Our observation is that the existing proactive content push algorithms, which are primarily based on historical access information and designed for on-demand videos, no longer meet the demands of video feed streaming. The main reason is that video feed streaming applications always push recently generated videos to attract users' interests, thus lacking historical information when pushing. In this case, push mismatches and load imbalances will be observed, resulting in degraded bandwidth cost and user experience. To this end, we propose KEPC-Push, a Knowledge-Enhanced Proactive Content Push strategy with the knowledge of video content features. KEPC-Push employs knowledge graphs to determine the popularity correlation among similar videos (with similar authors, contents, length, etc.) and pushes content based on this guidance. Besides, KEPC-Push designs a hierarchical algorithm to optimize the resource allocation in edge nodes with heterogeneous capabilities and runs at the regional level to shorten the communication distance. Trace-driven simulations show that KEPC-Push saves the peak-period CDN bandwidth costs by 20% and improves the average download speeds by 7% against the state-of-the-art solutions.

## 中文摘要

视频信息流流媒体（如 TikTok、Reels）如今日益流行。用户会被调度到分发基础设施，包括内容分发网络（CDN）与多接入边缘计算（MEC）节点，以访问内容。我们观察到，现有主动内容推送算法主要基于历史访问信息并面向点播视频设计，已不再满足视频信息流流媒体的需求。主要原因在于，视频信息流流媒体应用总是推送新近生成的视频以吸引用户兴趣，因而在推送时缺乏历史信息。在这种情况下，会观察到推送失配与负载不均衡，从而导致带宽成本与用户体验下降。为此，我们提出 KEPC-Push，一种具备视频内容特征知识的、知识增强的主动内容推送策略。KEPC-Push 利用知识图谱确定相似视频（作者、内容、时长等相似）之间的热度相关性，并基于这一指导进行内容推送。此外，KEPC-Push 设计了一种层次化算法，以优化能力异构的边缘节点中的资源分配，并在区域级别运行以缩短通信距离。基于 trace 的模拟表明，与当前最先进的方案相比，KEPC-Push 将高峰时段的 CDN 带宽成本降低 20%，并将平均下载速度提升 7%。

## 英文关键词

video feed streaming ; proactive content push ; knowledge graph ; edge computing ; CDN bandwidth cost

## 中文关键词

视频信息流流媒体；主动内容推送；知识图谱；边缘计算；CDN 带宽成本

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
