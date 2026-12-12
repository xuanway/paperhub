---
title: "Thesios: Synthesizing Accurate Counterfactual I/O Traces from I/O Samples"
description: "ASPLOS 2024 · Session 1C · Thesios：从 I/O 采样合成精确的反事实 I/O 轨迹"
tags:
  - "ASPLOS2024"
  - "I/O trace synthesis"
  - "distributed storage systems"
  - "counterfactual analysis"
---

# Thesios: Synthesizing Accurate Counterfactual I/O Traces from I/O Samples

**中文标题：** Thesios：从 I/O 采样合成精确的反事实 I/O 轨迹

**所属 Session：** [Session 1C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Phitchaya Mangpo Phothilimthana, Saurabh Kadekodi, Soroush Ghodrati, Selene Moon, Martin Maas

**来源：** ASPLOS 2024 第 3 卷，pp. 1016–1032；[DOI](https://doi.org/10.1145/3620666.3651337)

## 英文摘要

Representative modeling of I/O activity is crucial when designing large-scale distributed storage systems. Particularly important use cases are counterfactual “what-if” analyses that assess the impact of anticipated or hypothetical new storage policies or hardware prior to deployment. We propose Thesios, a methodology to accurately synthesize such hypothetical full-resolution I/O traces by carefully combining down-sampled I/O traces collected from multiple disks attached to multiple storage servers. Applying this approach to real-world traces that a real ready routinely sampled at Google, we show that our synthesized traces achieve 95–99.5% accuracy in read/write request numbers, 90–97% accuracy in utilization, and 80–99.8% accuracy in read latency compared to metrics collected from actual disks. We demonstrate how The-sios enables diverse counterfactual I/O trace synthesis and analyses of hypothetical policy, hardware, and server changes through four case studies: (1) studying the effects of changing disk’s utilization, fullness, and capacity, (2) evaluating new data placement policy, (3) analyzing the impact on power and performance of deploying disks with reduced rotations-per-minute (RPM), and (4) understanding the impact of increased buffer cache size on a storage server. Without Thesios, such counterfactual analyses would require costly and potentially risky A/B experiments in production.

## 中文摘要

在设计大规模分布式存储系统时，对 I/O 活动进行有代表性的建模至关重要。尤其重要的用例是反事实的「假设」分析，即在部署之前评估预期的或假设的新存储策略或硬件所带来的影响。我们提出 Thesios，一种通过仔细组合从多台存储服务器上的多个磁盘收集到的下采样 I/O 轨迹，来准确合成此类假设性全分辨率 I/O 轨迹的方法。将这一方法应用于 Google 例行采样的真实世界轨迹，我们表明，与从实际磁盘收集的指标相比，我们合成的轨迹在读/写请求数量上达到 95–99.5% 的准确率，在利用率上达到 90–97% 的准确率，在读时延上达到 80–99.8% 的准确率。我们通过四个案例研究展示了 Thesios 如何支持多样化的反事实 I/O 轨迹合成以及对假设性策略、硬件和服务器变化的分析：（1）研究改变磁盘利用率、满度和容量的影响，（2）评估新的数据放置策略，（3）分析部署降低每分钟转速（RPM）的磁盘对功耗和性能的影响，以及（4）理解增大存储服务器缓冲区缓存大小所带来的影响。没有 Thesios，此类反事实分析将需要在生产环境中进行昂贵且可能有风险的 A/B 实验。

## 英文关键词

I/O trace synthesis ; distributed storage systems ; counterfactual analysis ; read latency ; storage server modeling

## 中文关键词

I/O 轨迹合成；分布式存储系统；反事实分析；读时延；存储服务器建模

[返回 Session 1C](index.md) · [ASPLOS 2024 主页](../index.md)