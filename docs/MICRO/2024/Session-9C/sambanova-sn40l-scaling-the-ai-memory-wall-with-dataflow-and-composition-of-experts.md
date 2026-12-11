---
title: "SambaNova SN40L: Scaling the AI Memory Wall with Dataflow and Composition of Experts"
description: "MICRO 2024 · Session 9C · SambaNova SN40L：以数据流与专家组合突破 AI 内存墙"
tags:
  - "MICRO2024"
  - "Dataflow Architecture"
  - "Composition of Experts"
  - "Large Language Model"
---

# SambaNova SN40L: Scaling the AI Memory Wall with Dataflow and Composition of Experts

**中文标题：** SambaNova SN40L：以数据流与专家组合突破 AI 内存墙

**所属 Session：** [Session 9C](index.md) · [MICRO 2024](../index.md)

**作者：** Raghu Prabhakar, Ram Sivaramakrishnan, Darshan Gandhi, Yun Du, Mingran Wang, Xiangyu Song, Kejie Zhang, Tianren Gao, Angela Wang, Xiaoyan Li, Yongning Sheng, Joshua Brot, Denis Sokolov, Apurv Vivek, Calvin Leung, Arjun Sabnis, Jiayu Bai, Tuowen Zhao, Mark Gottscho, David Jackson, Mark Luttrell, Manish K. Shah, Zhengyu Chen, Kaizhao Liang, Swayambhoo Jain, Urmish Thakker, Dawei Huang, Sumti Jairath, Kevin J. Brown, Kunle Olukotun

**来源：** MICRO 2024，pp. 1353–1366；[DOI](https://doi.org/10.1109/MICRO61859.2024.00100)

## 英文摘要

Monolithic large language models (LLMs) like GPT-4 have paved the way for modern generative AI applications. Training, serving, and maintaining monolithic LLMs at scale, however, remains prohibitively expensive and challenging. The disproportionate increase in compute-to-memory ratio of modern AI accelerators have created a memory wall, necessitating new methods to deploy AI. Recent research has shown that a composition of many smaller expert models, each with several orders of magnitude fewer parameters, can match or exceed the capabilities of monolithic LLMs. Composition of Experts (CoE) is a modular approach that lowers the cost and complexity of training and serving. However, this approach presents two key challenges when using conventional hardware: (1) without fused operations, smaller models have lower operational intensity, which makes high utilization more challenging to achieve; and (2) hosting a large number of models can be either prohibitively expensive or slow when dynamically switching between them. In this paper, we describe how combining CoE, streaming dataflow, and a three-tier memory system scales the AI memory wall. We describe Samba-CoE, a CoE system with 150 experts and a trillion total parameters. We deploy Samba-CoE on the SambaNova SN40L Reconfigurable Dataflow Unit (RDU) – a commercial dataflow accelerator architecture that has been co-designed for enterprise inference and training applications. The chip introduces a new three-tier memory system with on-chip distributed SRAM, on-package HBM, and off-package DDR DRAM. A dedicated inter-RDU network enables scaling up and out over multiple sockets. We demonstrate speedups ranging from 2× to 13× on various benchmarks running on eight RDU sockets compared with an unfused baseline. We show that for CoE inference deployments, the 8-socket RDU Node reduces machine footprint by up to 19×, speeds up model switching time by 15× to 31×, and achieves an overall speedup of 3.7× over a DGX H100 and 6.6× over a DGX A100.

## 中文摘要

GPT-4 等单体式（monolithic）大语言模型（LLM）为现代生成式 AI 应用铺平了道路。然而，大规模地训练、服务与维护单体式 LLM 仍然极其昂贵且具挑战性。现代 AI 加速器的“计算—内存比”不成比例地增长，造就了内存墙，因而需要新的 AI 部署方法。近期研究表明，由众多更小的专家模型（每个模型的参数量少若干数量级）组合而成的系统，能够达到甚至超越单体式 LLM 的能力。专家组合（Composition of Experts，CoE）是一种模块化方法，可降低训练与服务的成本与复杂度。但在使用传统硬件时，该方法面临两项关键挑战：（1）若不使用融合运算，较小的模型运算强度更低，使高利用率更难实现；（2）承载大量模型时，动态切换它们的代价可能极其高昂或非常缓慢。本文阐述如何将 CoE、流式数据流与三级内存系统相结合，以扩展 AI 内存墙。我们介绍 Samba-CoE——一个包含 150 个专家、总参数量达一万亿的 CoE 系统。我们把 Samba-CoE 部署在 SambaNova SN40L 可重构数据流单元（Reconfigurable Dataflow Unit，RDU）上——这是一种为企业级推理与训练应用协同设计的商用数据流加速器架构。该芯片引入了新的三级内存系统：片上分布式 SRAM、封装内 HBM 与封装外 DDR DRAM。专用的 RDU 间网络支持在多个插槽上纵向扩展与横向扩展。在八个 RDU 插槽上运行多种基准，相比未融合的基线，我们展示了 2× 至 13× 的加速。我们表明，对于 CoE 推理部署，8 插槽 RDU 节点可将机器占位缩减至多 19×，将模型切换时间加速 15× 至 31×，并相较 DGX H100 取得 3.7×、相较 DGX A100 取得 6.6× 的整体加速。

## 英文关键词

composition of experts; dataflow architecture; three-tier memory; large language model; reconfigurable dataflow unit

## 中文关键词

专家组合；数据流架构；三级内存；大语言模型；可重构数据流单元

[返回 Session 9C](index.md) · [MICRO 2024 主页](../index.md)
