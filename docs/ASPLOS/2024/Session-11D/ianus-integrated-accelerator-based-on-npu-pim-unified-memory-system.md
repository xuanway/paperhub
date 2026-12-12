---
title: "IANUS: Integrated Accelerator based on NPU-PIM Unified Memory System"
description: "ASPLOS 2024 · Session 11D · IANUS：基于 NPU-PIM 统一内存系统的集成加速器"
tags:
  - "ASPLOS2024"
  - "Accelerators"
  - "Heterogeneous Architectures"
  - "Neural Processing Unit"
---

# IANUS: Integrated Accelerator based on NPU-PIM Unified Memory System

**中文标题：** IANUS：基于 NPU-PIM 统一内存系统的集成加速器

**所属 Session：** [Session 11D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Minseok Seo, Xuan Truong Nguyen, Seok Joong Hwang, Yongkee Kwon, Guhyun Kim, Chanwook Park, Ilkon Kim, Jaehan Park, Jeongbin Kim, Woojae Shin, Jongsoon Won, Haerang Choi, Kyuyoung Kim, Daehan Kwon, Chunseok Jeong, Sangheon Lee, Yongseok Choi, Wooseok Byun, Seungcheol Baek, Hyuk-Jae Lee, John Kim

**来源：** ASPLOS 2024 第 3 卷，pp. 545–560；[DOI](https://doi.org/10.1145/3620666.3651324)

## 英文摘要

Accelerating end-to-end inference of transformer-based large language models (LLMs) is a critical component of AI services in datacenters. However, the diverse compute characteristics of LLMs’ end-to-end inference present challenges as previously proposed accelerators only address certain operations or stages (e.g., self-attention, generation stage, etc.). To address the unique challenges of accelerating end-to-end inference, we propose IANUS – Integrated Accelerator based on NPU-PIM Unified Memory System. IANUS is a domain-specific system architecture that combines a Neural Processing Unit (NPU) with a Processing-in-Memory (PIM) to leverage both the NPU’s high computation throughput and the PIM’s high effective memory bandwidth. In particular, IANUS employs a unified main memory system where the PIM memory is used both for PIM operations and for NPU’s main memory. The unified main memory system ensures that memory capacity is efficiently utilized and the movement of shared data between NPU and PIM is minimized. However, it introduces new challenges since normal memory accesses and PIM computations cannot be performed simultaneously. Thus, we propose novel PIM Access Scheduling that manages not only the scheduling of normal memory accesses and PIM computations but also workload mapping across the PIM and the NPU. Our detailed simulation evaluations show that IANUS improves the performance of GPT-2 by 6.2× and 3.2×, on average, compared to the NVIDIA A100 GPU and the state-of-the-art accelerator. As a proof-of-concept, we develop a prototype of IANUS with a commercial PIM, NPU, and an FPGA-based PIM controller to demonstrate the feasibility of IANUS.

## 中文摘要

加速基于 Transformer 的大型语言模型（LLM）的端到端推理是数据中心中 AI 服务的关键组成部分。然而，LLM 端到端推理的多样化计算特征带来了挑战，因为先前提出的加速器仅针对某些操作或阶段（例如自注意力、生成阶段等）。为应对加速端到端推理的独特挑战，我们提出 IANUS——基于 NPU-PIM 统一内存系统的集成加速器。IANUS 是一种领域专用系统架构，它将神经处理单元（NPU）与存内计算（PIM）相结合，以同时利用 NPU 的高计算吞吐与 PIM 的高有效内存带宽。特别地，IANUS 采用统一的主存系统，其中 PIM 内存既用于 PIM 操作，也用作 NPU 的主存。统一主存系统确保内存容量被高效利用，并使 NPU 与 PIM 之间共享数据的移动最小化。然而，由于常规内存访问与 PIM 计算无法同时进行，这引入了新的挑战。因此，我们提出新颖的 PIM 访问调度（PIM Access Scheduling），它不仅管理常规内存访问与 PIM 计算的调度，还管理跨 PIM 与 NPU 的工作负载映射。我们的详细仿真评估表明，与 NVIDIA A100 GPU 和最先进加速器相比，IANUS 平均将 GPT-2 的性能提升 6.2× 和 3.2×。作为概念验证，我们使用商用 PIM、NPU 以及基于 FPGA 的 PIM 控制器开发了 IANUS 的原型，以证明 IANUS 的可行性。

## 英文关键词

Accelerators ; Heterogeneous Architectures ; Neural Processing Unit ; Processing-in-memory ; Large Language Model ; Workload Mapping ; Scheduling

## 中文关键词

加速器；异构架构；神经处理单元；存内计算；大语言模型；工作负载映射；调度

[返回 Session 11D](index.md) · [ASPLOS 2024 主页](../index.md)