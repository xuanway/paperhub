---
title: "An Evaluation of the Effect of Network Cost Optimization for Leadership Class Supercomputers"
description: "SC 2024 · Leadership-class Supercomputers · 面向领导级超级计算机的网络成本优化效果评估"
tags:
  - "SC2024"
  - "Accelerators"
  - "HPC Infrastructure"
  - "Performance Evaluation and/or Optimization Tools"
---

# An Evaluation of the Effect of Network Cost Optimization for Leadership Class Supercomputers

**中文标题：** 面向领导级超级计算机的网络成本优化效果评估

**所属 Session：** [Leadership-class Supercomputers](index.md) · [SC 2024](../index.md)

**作者：** Awais Khan, John R. Lange, Nick Hagerty, Edwin F. Posada, John Holmen, James B. White,

**来源：** SC 2024，pp. 452–467；[DOI](https://doi.org/10.1109/SC41406.2024.00037)

## 英文摘要

Dragonfly-based networks are an extensively deployed network topology in large-scale high-performance computing due to their cost-effectiveness and efficiency. The US will soon have three Exascale supercomputers for leadership class workloads deployed using dragonfly networks. Compared to indirect networks of similar scale, the dragonfly network has considerably reduced cable lengths, cable counts, and switch counts, resulting in significant network cost savings for a given system size, however, these cost reductions result in reduced global minimal paths and more challenging routing. Additionally, large scale dragonfly networks often require a taper at the global link level, resulting in less bisection bandwidth than is achievable in other traditional non-blocking topologies of equivalent scale. While dragonfly networks have been extensively studied, they have yet to be fully evaluated in an extreme scale (i.e., exascale) system that targets capability workloads. In this paper, we present the results of the first large scale evaluation of a dragonfly network on an exascale system (Frontier) and compare its behavior to a similar scale fat-tree network on a previous generation TOP500 system (Summit). This evaluation aims to determine the effect of network cost optimizations by measuring a tapered topology’s impact on capability workloads. Our evaluation is based on a collection of synthetic micro-benchmarks, mini-apps, and full scale applications. It compares the scaling efficiencies of each benchmark between the dragonfly-based Frontier and the fat-tree-based Summit systems. Our results show that a dragonfly network is ∼30% more cost efficient than a fat-tree topology, which amortizes to ∼3% of an exascale system cost. Furthermore, while tapered dragonfly networks impose significant tradeoffs, the impacts are not as broad as initially thought and are mostly seen in applications with global communication patterns, particularly all-to-all (e.g., FFT-based algorithms), but also local communication patterns (e.g., nearest-neighbor algorithms) that are sensitive to network performance variability.

## 中文摘要

基于 Dragonfly 拓扑的网络因其成本效益和高效性，已在大规模高性能计算中得到广泛部署。美国不久将拥有三台采用 Dragonfly 网络部署、面向领导级工作负载的百亿亿次（Exascale）超级计算机。与同等规模的间接网络相比，Dragonfly 网络显著缩短了线缆长度、减少了线缆数量和交换机数量，从而在给定系统规模下带来可观的网络成本节省；然而，这些成本降低也导致全局最短路径减少、路由更具挑战性。此外，大规模 Dragonfly 网络通常需要在全局链路层面进行裁剪（taper），导致其二分带宽低于同等规模的其他传统非阻塞拓扑所能达到的水平。尽管 Dragonfly 网络已被广泛研究，但尚未在面向能力型（capability）工作负载的极端规模（即百亿亿次）系统上得到充分评估。本文给出了在百亿亿次系统（Frontier）上对 Dragonfly 网络进行的首次大规模评估结果，并将其行为与上一代 TOP500 系统（Summit）上同等规模的胖树（fat-tree）网络进行了比较。该评估旨在通过测量裁剪式拓扑对能力型工作负载的影响，确定网络成本优化的效果。我们的评估基于一系列合成微基准测试、迷你应用和全规模应用，比较了基于 Dragonfly 的 Frontier 与基于胖树的 Summit 两个系统上各基准的扩展效率。我们的结果表明，Dragonfly 网络的成本效率比胖树拓扑高约 30%，折算下来约相当于百亿亿次系统成本的 3%。此外，尽管裁剪式 Dragonfly 网络带来了显著的权衡，但其影响并不像最初认为的那样广泛，主要出现在具有全局通信模式的应用中，尤其是全对全（all-to-all）通信（例如基于 FFT 的算法），同时也会影响对网络性能波动敏感的局部通信模式（例如最近邻算法）。

## 英文关键词

HPC systems, Dragonfly & Fat-tree network topologies, network cost optimization

## 中文关键词

HPC 系统；Dragonfly 与胖树网络拓扑；网络成本优化

[返回 Leadership-class Supercomputers](index.md) · [SC 2024 主页](../index.md)
