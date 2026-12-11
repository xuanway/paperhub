---
title: "An LPDDR-based CXL-PNM Platform for TCO-efficient Inference of Transformer-based Large Language Models"
description: "HPCA 2024 · Industrial Track"
tags:
  - "HPCA2024"
  - "Industrial Track"
---

# An LPDDR-based CXL-PNM Platform for TCO-efficient Inference of Transformer-based Large Language Models

**作者：** Sang-Soo Park, KyungSoo Kim, Jinin So, Jin Jung, Jonggeon Lee, Kyoungwan Woo, Nayeon Kim, Younghyun Lee, Hyungyo Kim, Jinhyun Kim, Jieun Lee, YeonGon Cho, Jeonghyeon Cho, Hoyoung Song（Samsung Electronics）；Yongsuk Kwon（Samsung Electronics / Seoul National University）；Yongmin Tai（Samsung Electronics）；Jung Ho Ahn（Seoul National University）；Nam Sung Kim（University of Illinois Urbana-Champaign）

**会议：** HPCA 2024，pp. 970–982；[DOI](https://doi.org/10.1109/HPCA57654.2024.00078)

---

## 中文标题

面向 Transformer 大语言模型高性价比推理的 LPDDR 型 CXL-PNM 平台

## 英文摘要

Transformer-based large language models (LLMs) such as Generative Pre-trained Transformer (GPT) have become popular due to their remarkable performance across diverse applications, including text generation and translation. For LLM training and inference, the GPU has been the predominant accelerator with its pervasive software development ecosystem and powerful computing capability. However, as the size of LLMs keeps increasing for higher performance and/or more complex applications, a single GPU cannot efficiently accelerate LLM training and inference due to its limited memory capacity, which demands frequent transfers of the model parameters needed by the GPU to compute the current layer(s) from the host CPU memory/storage. A GPU appliance may provide enough aggregated memory capacity with multiple GPUs, but it suffers from frequent transfers of intermediate values among GPU devices, each accelerating specific layers of a given LLM. As the frequent transfers of these model parameters and intermediate values are performed over relatively slow device-to-device interconnects such as PCIe or NVLink, they become the key bottleneck for efficient acceleration of LLMs. Focusing on accelerating LLM inference, which is essential for many commercial services, we develop CXL-PNM, a processing near memory (PNM) platform based on the emerging interconnect technology, Compute eXpress Link (CXL). Specifically, we first devise an LPDDR5X-based CXL memory architecture with 512GB of capacity and 1.1TB/s of bandwidth, which boasts 16× larger capacity and 10× higher bandwidth than GDDR6- and DDR5-based CXL memory architectures, respectively, under a module form-factor constraint. Second, we design a CXL-PNM controller architecture integrated with an LLM inference accelerator, exploiting the unique capabilities of such CXL memory to overcome the disadvantages of competing technologies such as HBM-PIM and AxDIMM. Lastly, we implement a CXL-PNM software stack that supports seamless and transparent use of CXL-PNM for Python-based LLM programs. Our evaluation shows that a CXL-PNM appliance with 8 CXL-PNM devices offers 23% lower latency, 31% higher throughput, and 2.8× higher energy efficiency at 30% lower hardware cost than a GPU appliance with 8 GPU devices for an LLM inference service.

## 中文摘要

GPT 等基于 Transformer 的大语言模型（LLM）因其在文本生成、翻译等多种应用中的卓越表现而广受欢迎。在 LLM 训练与推理中，GPU 凭借其普及的软件开发生态与强大算力一直是主导加速器。然而，随着为提高性能或应对更复杂应用而不断增大 LLM 规模，单块 GPU 因内存容量有限而无法高效加速 LLM 训练与推理——这需要频繁地从主机 CPU 内存/存储传输 GPU 计算当前层所需的模型参数。GPU 整机可用多块 GPU 提供足够的聚合内存容量，但会因各 GPU 分别加速给定 LLM 的特定层而在 GPU 设备间频繁传输中间值。由于这些模型参数与中间值的频繁传输经由 PCIe、NVLink 等相对较慢的设备间互连完成，它们成为高效加速 LLM 的关键瓶颈。本文聚焦对众多商业服务至关重要的 LLM 推理加速，开发了 CXL-PNM——一个基于新兴互连技术 Compute eXpress Link（CXL）的近存处理（PNM）平台。具体而言：第一，我们设计了一种基于 LPDDR5X 的 CXL 内存架构，容量 512GB、带宽 1.1TB/s，在模块形态约束下其容量分别比基于 GDDR6 与基于 DDR5 的 CXL 内存架构大 16×、带宽高 10×。第二，我们设计了一种与 LLM 推理加速器集成的 CXL-PNM 控制器架构，利用该类 CXL 内存的独特能力克服 HBM-PIM、AxDIMM 等竞争技术的不足。最后，我们实现了 CXL-PNM 软件栈，支持基于 Python 的 LLM 程序无缝、透明地使用 CXL-PNM。评估表明，对于 LLM 推理服务，由 8 台 CXL-PNM 设备构成的 CXL-PNM 整机相比由 8 块 GPU 构成的 GPU 整机，时延低 23%、吞吐高 31%、能效高 2.8×，而硬件成本低 30%。

## 英文关键词

CXL; processing near memory; LPDDR5X; large language model inference; TCO

## 中文关键词

CXL；近存处理；LPDDR5X；大语言模型推理；总拥有成本

[返回 Session 9](index.md) · [HPCA 2024 主页](../index.md)
