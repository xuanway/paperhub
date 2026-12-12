---
title: "FUYAO: DPU-enabled Direct Data Transfer for Serverless Computing"
description: "ASPLOS 2024 · Session 10B · FUYAO：面向无服务器计算的 DPU 使能直接数据传输"
tags:
  - "ASPLOS2024"
  - "Serverless Computing"
  - "DPU"
  - "Data Transfer"
---

# FUYAO: DPU-enabled Direct Data Transfer for Serverless Computing

**中文标题：** FUYAO：面向无服务器计算的 DPU 使能直接数据传输

**所属 Session：** [Session 10B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Guowei Liu, Laiping Zhao, Yiming Li, Zhaolin Duan, Sheng Chen, Yitao Hu, Zhiyuan Su, Wenyu Qu

**来源：** ASPLOS 2024 第 3 卷，pp. 431–447；[DOI](https://doi.org/10.1145/3620666.3651327)

## 英文摘要

Serverless computing typically relies on the third-party forwarding method to transmit data between functions. This method couples control flow and data flow together, resulting in significantly slow data transmission speeds. This challenge makes it difficult for the serverless computing paradigm to meet the low-latency requirements of web services. To solve this problem, we propose decoupling the control flow from the data flow, enabling direct data transfer between functions. We introduce Fuyao, the first intermediate data transfer solution capable of reducing data transfer latency to the sub-millisecond level. Fuyao provides four different data transfer methods to cater to diverse data transfer requirements within or between nodes. For function pairs that communicate frequently, Fuyao builds a stateful direct connection between them, enabling rapid inter-function data exchange. We evaluate Fuyao using real-world representative benchmarks. Experimental results show that Fuyao outperforms state-of-the-art systems by up to 57× on latency.

## 中文摘要

无服务器计算通常依赖第三方转发方式在函数之间传输数据。这种方式把控制流与数据流耦合在一起，导致数据传输速度显著变慢。这一挑战使得无服务器计算范式难以满足 Web 服务的低延迟需求。为解决该问题，我们提出将控制流与数据流解耦，实现函数之间的直接数据传输。我们引入 Fuyao，这是首个能够把数据传输延迟降低到亚毫秒级的中间数据传输方案。Fuyao 提供四种不同的数据传输方法，以满足节点内部或节点之间多样化的数据传输需求。对于通信频繁的函数对，Fuyao 在它们之间建立有状态的直接连接，从而实现函数间快速的数据交换。我们使用真实世界的代表性基准评估了 Fuyao。实验结果表明，Fuyao 在延迟上最多优于最先进的系统 57×。

## 英文关键词

Serverless Computing ; DPU ; Data Transfer

## 中文关键词

无服务器计算；DPU；数据传输

[返回 Session 10B](index.md) · [ASPLOS 2024 主页](../index.md)