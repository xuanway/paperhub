---
title: "FaaSMem: Improving Memory Efficiency of Serverless Computing with Memory Pool Architecture"
description: "ASPLOS 2024 · Session 4B · FaaSMem：以内存池架构提升无服务器计算的内存效率"
tags:
  - "ASPLOS2024"
  - "FaaS"
  - "Serverless Computing"
  - "Memory Pool architecture"
---

# FaaSMem: Improving Memory Efficiency of Serverless Computing with Memory Pool Architecture

**中文标题：** FaaSMem：以内存池架构提升无服务器计算的内存效率

**所属 Session：** [Session 4B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Chuhao Xu, Yiyu Liu, Zijun Li, Quan Chen, Han Zhao, Deze Zeng, Qian Peng, Xueqi Wu, Haifeng Zhao, Senbo Fu, Minyi Guo

**来源：** ASPLOS 2024 第 3 卷，pp. 331–348；[DOI](https://doi.org/10.1145/3620666.3651355)

## 英文摘要

In serverless computing, an idle container is not recycled directly, in order to mitigate time-consuming cold container startup. These idle containers still occupy the memory, exasperating the memory shortage of today’s data centers. By offloading their cold memory to remote memory pool could potentially resolve this problem. However, existing offloading policies either hurt the Quality of Service (QoS) or are too coarse-grained in serverless computing scenarios. We therefore propose FaaSMem, a dedicated memory offloading mechanism tailored for serverless computing with memory poor architecture. It is proposed based on our finding that the memory of a serverless container allocated in different stages has different usage patterns. Specifically, FaaSMem proposes Page Bucket (Pucket) to segregate the memory pages in different segments, and applies segment-wise offloading policies for them. FaaSMem also proposes a semi-warm period during keep-alive stage, to seek a sweet spot between the offloading effort and the remote access penalty. Experimental results show that FaaSMem reduces the average local memory footprint by 9.9% – 79.8% and improves the container deployment density to 108% – 218%, with negligible 95%-ile latency increase.

## 中文摘要

在无服务器计算中，为了缓解耗时的冷容器启动，空闲容器不会被直接回收。这些空闲容器仍然占用内存，加剧了当今数据中心的内存短缺。将其冷内存卸载到远程内存池有可能解决这一问题。然而，现有的卸载策略要么损害服务质量（QoS），要么在无服务器计算场景下过于粗粒度。因此，我们提出 FaaSMem，一种为内存资源匮乏架构下的无服务器计算量身定制的专用内存卸载机制。它基于我们的发现：无服务器容器在不同阶段分配的内存具有不同的使用模式。具体而言，FaaSMem 提出页桶（Page Bucket，Pucket）来隔离不同区段（segment）中的内存页，并对它们应用按区段划分的卸载策略。FaaSMem 还在保活（keep-alive）阶段提出半预热期（semi-warm period），以在卸载开销与远程访问代价之间寻求最佳折衷。实验结果表明，FaaSMem 将平均本地内存占用降低 9.9% – 79.8%，并将容器部署密度提升至 108% – 218%，而 95% 分位延迟的增加可忽略不计。

## 英文关键词

FaaS ; Serverless Computing ; Memory Pool architecture ; Memory Offloading

## 中文关键词

FaaS；无服务器计算；内存池架构；内存卸载

[返回 Session 4B](index.md) · [ASPLOS 2024 主页](../index.md)