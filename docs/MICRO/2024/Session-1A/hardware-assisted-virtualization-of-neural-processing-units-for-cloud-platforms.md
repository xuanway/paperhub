---
title: "Hardware-Assisted Virtualization of Neural Processing Units for Cloud Platforms"
description: "MICRO 2024 · Session 1A · Neu10：面向云平台的神经处理单元硬件辅助虚拟化"
tags:
  - "MICRO2024"
  - "Virtualization"
  - "Neural Processing Unit"
  - "Machine Learning Accelerator"
---

# Hardware-Assisted Virtualization of Neural Processing Units for Cloud Platforms

**中文标题：** Neu10：面向云平台的神经处理单元硬件辅助虚拟化

**所属 Session：** [Session 1A](index.md) · [MICRO 2024](../index.md)

**最佳论文相关信息：** Best Paper Runner-up（最佳论文第二名）；官方评语：“Promising approach for improving the efficiency of ML tasks in data centers” · [官方日程](https://www.microarch.org/micro57/program/)

**作者：** Yuqi Xue, Yiqi Liu, Lifeng Nai, Jian Huang

**来源：** MICRO 2024，pp. 1–16；[DOI](https://doi.org/10.1109/MICRO61859.2024.00011)

## 英文摘要

Cloud platforms today have been deploying hardware accelerators like neural processing units (NPUs) for powering machine learning (ML) inference services. To maximize the resource utilization while ensuring reasonable quality of service, a natural approach is to virtualize NPUs for efficient resource sharing for multi-tenant ML services. However, virtualizing NPUs for modern cloud platforms is not easy. This is not only due to the lack of system abstraction support for NPU hardware, but also due to the lack of architectural and ISA support for enabling fine-grained dynamic operator scheduling for virtualized NPUs. We present Neu10, a holistic NPU virtualization framework. We investigate virtualization techniques for NPUs across the entire software and hardware stack. Neu10 consists of (1) a flexible NPU abstraction called vNPU, which enables fine-grained virtualization of the heterogeneous compute units in a physical NPU (pNPU); (2) a vNPU resource allocator that enables pay-as-you-go computing model and flexible vNPU-to-pNPU mappings for improved resource utilization and cost-effectiveness; (3) an ISA extension of modern NPU architecture for facilitating fine-grained tensor operator scheduling for multiple vNPUs. We implement Neu10 based on a production-level NPU simulator. Our experiments show that Neu10 improves the throughput of ML inference services by up to 1.4× and reduces the tail latency by up to 4.6×, while improving the NPU utilization by 1.2× on average, compared to state-of-the-art NPU sharing approaches.

## 中文摘要

云平台目前正在部署神经处理单元（NPU）等硬件加速器来支撑机器学习（ML）推理服务。为在保证合理服务质量的同时最大化资源利用率，一种自然的做法是对 NPU 进行虚拟化，从而为多租户 ML 服务实现高效的资源共享。然而，在现代云平台上虚拟化 NPU 并不容易：这既源于缺少针对 NPU 硬件的系统抽象支持，也源于缺少架构与指令集层面的支持，难以对虚拟化 NPU 进行细粒度的动态算子调度。本文提出 Neu10，一个系统化的 NPU 虚拟化框架，在整个软硬件栈上研究 NPU 的虚拟化技术。Neu10 包含三部分：（1）名为 vNPU 的灵活 NPU 抽象，可对物理 NPU（pNPU）中异构的计算单元进行细粒度虚拟化；（2）vNPU 资源分配器，支持按需付费（pay-as-you-go）的计算模型以及灵活的 vNPU 到 pNPU 映射，以提升资源利用率与成本效益；（3）对现代 NPU 架构的指令集扩展，便于对多个 vNPU 进行细粒度的张量算子调度。我们基于一个产线级 NPU 模拟器实现了 Neu10。实验表明，与当前最先进的 NPU 共享方案相比，Neu10 将 ML 推理服务的吞吐量最高提升 1.4 倍，将尾延迟最高降低 4.6 倍，同时将 NPU 利用率平均提升 1.2 倍。

## 英文关键词

virtualization; neural processing unit; machine learning accelerator

## 中文关键词

虚拟化；神经处理单元；机器学习加速器

[返回 Session 1A](index.md) · [MICRO 2024 主页](../index.md)
