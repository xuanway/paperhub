---
title: "High-Performance and Resource-Efficient Dynamic Memory Management in High-Level Synthesis"
description: "DAC 2024 · HLS & Emerging Techniques for Synthesis · 高层次综合中高性能且资源高效的动态内存管理"
tags:
  - "DAC2024"
  - "High-Level Synthesis (HLS)"
  - "Dynamic Memory Management (DMM)"
  - "Cartesian-like Tree Structure"
---

# High-Performance and Resource-Efficient Dynamic Memory Management in High-Level Synthesis

**中文标题：** 高层次综合中高性能且资源高效的动态内存管理

**所属 Session：** [HLS & Emerging Techniques for Synthesis](index.md) · [DAC 2024](../index.md)

**作者：** Xiaofei Liao, Hai Jin

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a203；[DOI](https://doi.org/10.1145/3649329.3655945)

## 英文摘要

With the merits of high productivity and ease of use, high-level synthesis (HLS) tools bring hope to fast FPGA-based architecture development. However, their usability and popularity are still limited due to lack of support for dynamic memory management (DMM). Though HLS-compatible DMM solutions have been proposed recently, nevertheless, based on our investigation, none of them can hit high performance (i.e., minimal memory (de-)allocation latency) and resource efficiency (i.e., managing arbitrarily sized memory with minimal FPGA resource consumption) with one stone, seriously limiting their practicality. In response, we propose HeroDMM, a high-performance and resource-efficient dynamic memory manager for HLS. Specifically, HeroDMM organizes the managed memory area with a novel cartesian-like tree (CT) structure, a key to resolving the dilemma between (de-)allocation latency and resource efficiency standing in front of prior efforts. With the CT structure, HeroDMM further devises a delicate memory management algorithm and specializes the hardware implementation for achieving ever-higher performance while ensuring resource efficiency. Results show that HeroDMM outperforms state-of-the-art HLS-compatible DMM solutions by 61.69%∼99.99% in performance improvement and 23.79%∼97.22% in resource consumption savings. This work is supported by the National Key Research and Development Program of China under Grant No.2023YFB4503400. This work is also funded by China Postdoctoral Science Foundation (No.2023TQ0328, 2023M743256) and Zhejiang Provincial Natural Science Foundation of China (No.LQ24F020027). The corresponding author is Long Zheng.

## 中文摘要

凭借高生产率与易用性的优势，高层次综合（HLS）工具为快速开发基于 FPGA 的架构带来了希望。然而，由于缺乏对动态内存管理（DMM）的支持，其易用性与普及度仍受到限制。尽管近期已提出若干兼容 HLS 的 DMM 方案，但根据我们的调研，它们都无法一举兼顾高性能（即最小的内存（解）分配延迟）与资源高效性（即以最小的 FPGA 资源消耗管理任意大小的内存），这严重限制了其实用性。为此，我们提出 HeroDMM，一种面向 HLS 的高性能且资源高效的动态内存管理器。具体而言，HeroDMM 采用一种新颖的笛卡尔式树（CT）结构来组织所管理的内存区域，该结构是化解先前工作所面临的“（解）分配延迟与资源效率之间两难”的关键。基于 CT 结构，HeroDMM 进一步设计了精巧的内存管理算法，并为其硬件实现进行了专门优化，以在确保资源高效性的同时追求更高的性能。结果表明，HeroDMM 在性能提升方面比最先进的兼容 HLS 的 DMM 方案高出 61.69%∼99.99%，在资源消耗节省方面高出 23.79%∼97.22%。本工作由国家重点研发计划（Grant No.2023YFB4503400）资助。本工作还得到中国博士后科学基金（No.2023TQ0328、2023M743256）以及浙江省自然科学基金（No.LQ24F020027）的资助。通讯作者为 Long Zheng。

## 英文关键词

High-Level Synthesis (HLS) ; Dynamic Memory Management (DMM) ; Cartesian-like Tree Structure ; FPGA Resource Efficiency ; Allocation Latency

## 中文关键词

高层次综合（HLS）；动态内存管理（DMM）；类笛卡尔树结构；FPGA 资源高效性；分配延迟

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
