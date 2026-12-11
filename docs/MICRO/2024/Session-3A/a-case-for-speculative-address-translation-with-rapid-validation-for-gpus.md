---
title: "A Case for Speculative Address Translation with Rapid Validation for GPUs"
description: "MICRO 2024 · Session 3A · Avatar：面向 GPU 的推测式地址转换与快速校验"
tags:
  - "MICRO2024"
  - "GPU"
  - "Virtual Memory"
  - "Address Translation"
---

# A Case for Speculative Address Translation with Rapid Validation for GPUs

**中文标题：** Avatar：面向 GPU 的推测式地址转换与快速校验

**所属 Session：** [Session 3A](index.md) · [MICRO 2024](../index.md)

**最佳论文相关信息：** Best Paper Candidate（最佳论文候选）· [官方日程](https://www.microarch.org/micro57/program/)

**作者：** Junhyeok Park, Osang Kwon, Yongho Lee, Seongwook Kim, Gwangeun Byeon, Jihun Yoon, Prashant J. Nair, Seokin Hong

**来源：** MICRO 2024，pp. 278–292；[DOI](https://doi.org/10.1109/MICRO61859.2024.00029)

## 英文摘要

A unified address space is vital for heterogeneous systems as it enables efficient data sharing between CPUs and GPUs. However, GPU address translation faces challenges due to high TLB pressure, particularly with irregular and memory-intensive applications. Compared to an ideal scenario, we observe that address translation overheads cause a slowdown of up to 34.5% in modern heterogeneous systems. This paper introduces Avatar, a novel framework to accelerate address translation in GPUs. Avatar comprises two key components: Contiguity-Aware Speculative Translation (CAST) and In-Cache Validation (CAVA) mechanisms. Avatar identifies the potential for predicting virtual-to-physical address mapping by monitoring contiguous pages that lie in both virtual and physical address spaces. Leveraging this insight, CAST speculatively translates virtual addresses into physical addresses. This speculative address translation enables immediate data fetching into GPUs while addressing translation occurs in the background, reducing TLB-miss overhead. Unfortunately, modern GPUs lack support for speculative execution, which limits CAST's performance gain. Data fetched from speculated physical addresses is unusable until validation. CAVA addresses this limitation by quickly validating speculated physical addresses. To this end, CAVA embeds page mapping information into each 32B sector of 128B cache lines. Thus, CAVA enables fetching a sector block from memory for a speculated address and rapidly validating the speculative translation using the embedded mapping information. Our experiments show that Avatar achieves a 90.3% (high) speculation accuracy and improves GPU performance by 37.2% (on average).

## 中文摘要

统一地址空间对异构系统至关重要，因为它使 CPU 与 GPU 之间能够高效共享数据。然而，GPU 地址转换面临 TLB 压力过大的挑战，在非规则且访存密集的应用中尤为突出。与理想情形相比，我们观察到地址转换开销会使现代异构系统最高变慢 34.5%。本文提出 Avatar，一种加速 GPU 地址转换的新框架。Avatar 包含两个关键组件：连续感知的推测式转换（Contiguity-Aware Speculative Translation，CAST）与缓存内校验（In-Cache Validation，CAVA）机制。Avatar 通过监视在虚拟与物理地址空间中同时连续的页，发现可预测虚拟到物理地址映射的潜力。基于这一洞见，CAST 对虚拟地址到物理地址的转换进行推测。这种推测式地址转换使 GPU 能够立即取回数据，而地址转换在后台同时进行，从而降低 TLB 缺失开销。遗憾的是，现代 GPU 缺乏对推测执行的支持，这限制了 CAST 的性能收益——从推测出的物理地址取回的数据在校验前无法使用。CAVA 通过快速校验推测出的物理地址来解决这一局限：它将页映射信息嵌入 128B 缓存行中的每个 32B 扇区，从而能够为推测地址从内存取回一个扇区块，并利用嵌入的映射信息快速校验该推测式转换。实验表明，Avatar 的推测准确率达到 90.3%，并使 GPU 性能平均提升 37.2%。

## 英文关键词

GPU; virtual memory; address translation; speculation; data compression

## 中文关键词

GPU；虚拟内存；地址转换；推测；数据压缩

[返回 Session 3A](index.md) · [MICRO 2024 主页](../index.md)
