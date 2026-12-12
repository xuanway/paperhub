---
title: "SEVeriFast: Minimizing the root of trust for fast startup of SEV microVMs"
description: "ASPLOS 2024 · Session 10D · SEVeriFast：最小化信任根以实现 SEV 微虚拟机的快速启动"
tags:
  - "ASPLOS2024"
  - "confidential computing"
  - "SEV"
  - "microVMs"
---

# SEVeriFast: Minimizing the root of trust for fast startup of SEV microVMs

**中文标题：** SEVeriFast：最小化信任根以实现 SEV 微虚拟机的快速启动

**所属 Session：** [Session 10D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Benjamin Holmes, Jason Waterman, Dan Williams

**来源：** ASPLOS 2024 第 2 卷，pp. 1045–1060；[DOI](https://doi.org/10.1145/3620665.3640424)

## 英文摘要

Serverless computing platforms rely on fast container initialization to provide low latency and high throughput for requests. While hardware enforced trusted execution environments (TEEs) have gained popularity, confidential computing has yet to be widely adopted by latency-sensitive platforms due to its additional initialization overhead. We investigate the application of AMD’s Secure Encrypted Virtualization (SEV) to microVMs and find that current startup times for confidential VMs are prohibitively slow due to the high cost of establishing a root of trust for each new VM. We present SEVeriFast, a new bootstrap scheme for SEV VMs that reevaluates current microVM techniques for fast boot, such as eliminating bootstrap stages and bypassing guest kernel decompression. Counter-intuitively, we find that introducing an additional bootstrap component and reintroducing kernel compression optimizes the cold boot performance of SEV microVMs by reducing the cost of measurement on the critical boot path and producing a minimal root of trust. To our knowledge, SEVeriFast is the first work to explore the trade-offs associated with booting confidential microVMs and provide a set of guiding principles as a step toward confidential serverless. We show that SEVeriFast improves cold start performance of SEV VMs over current methods by 86-93%.

## 中文摘要

无服务器计算平台依赖快速的容器初始化来为请求提供低延迟与高吞吐。尽管硬件强制的可信执行环境（TEE）日益流行，但由于其额外的初始化开销，机密计算尚未被对延迟敏感的平台广泛采用。我们研究了把 AMD 的安全加密虚拟化（SEV）应用于微虚拟机（microVM）的情形，发现当前机密虚拟机的启动时间慢得令人难以接受，原因是为每个新虚拟机建立信任根（root of trust）的代价很高。我们提出 SEVeriFast，一种面向 SEV 虚拟机的新引导方案，它重新审视了当前用于快速启动的微虚拟机技术，例如去除引导阶段以及绕过客户机内核解压缩。与直觉相反，我们发现：引入一个额外的引导组件并重新引入内核压缩，反而能优化 SEV 微虚拟机的冷启动性能，因为它降低了关键启动路径上的度量（measurement）开销，并产生最小的信任根。据我们所知，SEVeriFast 是首个探索启动机密微虚拟机相关权衡的工作，并给出了一组指导原则，作为迈向机密无服务器计算的一步。我们表明，相比现有方法，SEVeriFast 将 SEV 虚拟机的冷启动性能提升 86–93%。

## 英文关键词

confidential computing ; SEV ; microVMs ; root of trust ; cold boot

## 中文关键词

机密计算；SEV；微虚拟机；信任根；冷启动

[返回 Session 10D](index.md) · [ASPLOS 2024 主页](../index.md)