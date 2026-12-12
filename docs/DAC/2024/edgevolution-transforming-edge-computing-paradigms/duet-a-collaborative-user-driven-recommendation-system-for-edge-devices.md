---
title: "Duet: A Collaborative User Driven Recommendation System for Edge Devices"
description: "DAC 2024 · Edgevolution: Transforming Edge Computing Paradigms · Duet：一种面向边缘设备的协同用户驱动推荐系统"
tags:
  - "DAC2024"
  - "recommendation system"
  - "edge-cloud collaboration"
  - "model decomposition"
---

# Duet: A Collaborative User Driven Recommendation System for Edge Devices

**中文标题：** Duet：一种面向边缘设备的协同用户驱动推荐系统

**所属 Session：** [Edgevolution: Transforming Edge Computing Paradigms](index.md) · [DAC 2024](../index.md)

**作者：** Vidushi Goyal, Valeria Bertacco, Reetuparna Das

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a55；[DOI](https://doi.org/10.1145/3649329.3656225)

## 英文摘要

- Recommendation systems are the backbone for numerous user applications on edge devices. However, the compute and memory-intensive nature of recommendation models renders them unsuitable for edge devices. Nevertheless, by decoupling the model fraction related to user history (e.g., past visited pages, liked posts) and user attributes (such as age, gender), we can offload partial recommendation models onto local edge devices. Hence, we present Duet, a novel collaborative edge-cloud recommendation system that intelligently decomposes the recommendation model into two smaller models – user and item models – that execute simultaneously on the edge device and cloud before coming together to deliver final recommendations. Further, we propose a lightweight Duet architecture to support user models on resource-constrained edge devices. Duet reduces the average latency by 6.4× and improves energy efficiency by 4.6× across five recommendation models.

## 中文摘要

推荐系统是边缘设备上众多用户应用的支柱。然而，推荐模型的计算与内存密集型特性使其不适合边缘设备。不过，通过将与用户历史（例如过去访问的页面、点赞的帖子）相关的模型部分与用户属性（如年龄、性别）解耦，我们可以将部分推荐模型卸载到本地边缘设备上。因此，我们提出 Duet，一种新颖的协同边缘-云推荐系统，它将推荐模型智能地分解为用户模型与物品模型这两个较小的模型，二者分别在边缘设备与云端同时执行，然后汇合以给出最终推荐。此外，我们提出一种轻量级 Duet 架构，以在资源受限的边缘设备上支持用户模型。在五种推荐模型上，Duet 将平均延迟降低 6.4×，并将能效提升 4.6×。

## 英文关键词

recommendation system ; edge-cloud collaboration ; model decomposition ; user model ; edge devices

## 中文关键词

推荐系统；边云协同；模型分解；用户模型；边缘设备

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
