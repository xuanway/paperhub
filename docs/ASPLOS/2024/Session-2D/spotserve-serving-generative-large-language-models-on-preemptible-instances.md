---
title: "SpotServe: Serving Generative Large Language Models on Preemptible Instances"
description: "ASPLOS 2024 · Session 2D · SpotServe：在可抢占实例上服务生成式大语言模型"
tags:
  - "ASPLOS2024"
  - "large language model serving"
  - "preemptible instances"
  - "cloud computing"
---

# SpotServe: Serving Generative Large Language Models on Preemptible Instances

**中文标题：** SpotServe：在可抢占实例上服务生成式大语言模型

**所属 Session：** [Session 2D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Xupeng Miao, Chunan Shi, Jiangfei Duan, Xiaoli Xi, Dahua Lin, Bin Cui, Zhihao Jia

**来源：** ASPLOS 2024 第 2 卷，pp. 1112–1127；[DOI](https://doi.org/10.1145/3620665.3640411)

## 英文摘要

The high computational and memory requirements of generative large language models (LLMs) make it challenging to serve them cheaply. This paper aims to reduce the monetary cost for serving LLMs by leveraging preemptible GPU instances on modern clouds, which offer accesses to spare GPU resources at a much cheaper price than regular instances but may be preempted by the cloud provider at any time. Serving LLMs on preemptible instances requires addressing challenges induced by frequent instance preemptions and the necessity of migrating instances to handle the preemptions. This paper presents SpotServe, the first distributed LLM serving system on preemptible instances. Several key techniques of SpotServe realize fast and reliable serving of generative LLMs on cheap preemptible instances. First, SpotServe dynamically adapts the LLM parallelization configuration for dynamic instance availability and fluctuating workload, while balancing the trade-off among the overall throughput, inference latency and monetary costs. Second, to minimize the cost of migrating instances for dynamic reparallelization, the task of migrating instances is formulated as a bipartite graph matching problem in SpotServe, which uses the Kuhn-Munkres algorithm to identify an optimal migration plan that minimizes communication cost. Finally, to take advantage of the grace period offered by modern cloud platforms, we introduce stateful inference recovery, a new inference mechanism that commits inference progress at a much finer granularity and allows SpotServe to cheaply resume inference upon preemption. We evaluate SpotServe on real spot instance preemption traces and various popular LLMs and show that SpotServe can reduce the P99 tail latency by 2.4 – 9.1× compared with the best existing LLM serving systems. We also show that SpotServe can leverage the price advantage of preemptive instances, saving 54% monetary cost compared with only using on-demand instances. The code is publicly available at: https://github.com/Hsword/SpotServe.

## 中文摘要

生成式大语言模型（LLM）对计算与内存的高需求，使得廉价地服务它们颇具挑战。本文旨在通过利用现代云上的可抢占 GPU 实例来降低服务 LLM 的货币成本，这类实例以远低于常规实例的价格提供对闲置 GPU 资源的访问，但可能随时被云服务商抢占。在可抢占实例上服务 LLM 需要应对频繁的实例抢占以及为处理抢占而迁移实例所带来的挑战。本文提出 SpotServe，第一个在可抢占实例上运行的分布式 LLM 服务系统。SpotServe 的若干关键技实现了在廉价可抢占实例上对生成式 LLM 的快速可靠服务。首先，SpotServe 针对动态的实例可用性与波动的负载，动态调整 LLM 并行化配置，同时在整体吞吐、推理时延与货币成本之间进行权衡。其次，为最小化因动态重并行化而迁移实例的成本，SpotServe 将迁移实例的任务形式化为一个二部图匹配问题，并使用 Kuhn-Munkres 算法找出通信成本最小的最优迁移方案。最后，为利用现代云平台提供的宽限期，我们引入了有状态推理恢复（stateful inference recovery），这是一种新的推理机制，以细得多的粒度提交推理进度，使 SpotServe 能够在抢占发生时廉价地恢复推理。我们在真实 spot 实例抢占踪迹与各种流行 LLM 上评估 SpotServe，表明与现有最佳 LLM 服务系统相比，SpotServe 可将 P99 尾部时延降低 2.4 – 9.1×。我们还表明，SpotServe 能利用可抢占实例的价格优势，相比仅使用按需实例节省 54% 的货币成本。代码已在 https://github.com/Hsword/SpotServe 公开可用。

## 英文关键词

large language model serving ; preemptible instances ; cloud computing

## 中文关键词

大语言模型服务；可抢占实例；云计算

[返回 Session 2D](index.md) · [ASPLOS 2024 主页](../index.md)