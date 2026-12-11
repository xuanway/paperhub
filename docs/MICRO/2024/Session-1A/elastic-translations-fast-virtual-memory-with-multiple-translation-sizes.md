---
title: "Elastic Translations: Fast Virtual Memory with Multiple Translation Sizes"
description: "MICRO 2024 · Session 1A · Elastic Translations：支持多种转换尺寸的快速虚拟内存"
tags:
  - "MICRO2024"
  - "Virtual Memory"
  - "Address Translation"
  - "TLB"
---

# Elastic Translations: Fast Virtual Memory with Multiple Translation Sizes

**中文标题：** Elastic Translations：支持多种转换尺寸的快速虚拟内存

**所属 Session：** [Session 1A](index.md) · [MICRO 2024](../index.md)

**作者：** Stratos Psomadakis, Chloe Alverti, Vasileios Karakostas, Christos Katsakioris, Dimitrios Siakavaras, Konstantinos Nikas, Georgios Goumas, Nectarios Koziris

**来源：** MICRO 2024，pp. 17–35；[DOI](https://doi.org/10.1109/MICRO61859.2024.00012)

## 英文摘要

Large pages have been the de facto mitigation technique to address the translation overheads of virtual memory, with prior work mostly focusing on the large page sizes supported by the x86 architecture, i.e., 2MiB and 1GiB. ARMv8-A and RISC-V support additional intermediate translation sizes, i.e., 64KiB and 32MiB, via OS-assisted TLB coalescing, but their performance potential has largely fallen under the radar due to the limited system software support. In this paper, we propose Elastic Translations (ET), a holistic memory management solution, to fully explore and exploit the aforementioned translation sizes for both native and virtualized execution. ET implements mechanisms that make the OS memory manager coalescing-aware, enabling the transparent and efficient use of intermediate-sized translations. ET also employs policies to guide translation size selection at runtime using lightweight HW-assisted TLB miss sampling. We design and implement ET for ARMv8-A in Linux and KVM. Our real-system evaluation of ET shows that ET improves the performance of memory intensive workloads by up to 39% in native execution and by 30% on average in virtualized execution.

## 中文摘要

大页一直是缓解虚拟内存地址转换开销的事实标准手段，此前研究大多集中于 x86 架构所支持的大页尺寸，即 2MiB 与 1GiB。ARMv8-A 和 RISC-V 通过操作系统辅助的 TLB 合并（TLB coalescing）支持额外的中间转换尺寸，即 64KiB 与 32MiB，但由于系统软件支持有限，其性能潜力在很大程度上未被充分认识。本文提出 Elastic Translations（ET），一个整体性的内存管理方案，在原生执行与虚拟化执行两种场景下充分探索并利用上述转换尺寸。ET 实现了使操作系统内存管理器具备合并感知能力的机制，从而实现中间尺寸转换的透明且高效使用；ET 还引入相应策略，利用轻量级硬件辅助的 TLB 未命中采样在运行时指导转换尺寸的选择。我们在 Linux 与 KVM 中针对 ARMv8-A 设计并实现了 ET。基于真实系统的评估表明，ET 将访存密集型工作负载的性能在原生执行下最高提升 39%，在虚拟化执行下平均提升 30%。

## 英文关键词

Operating Systems; Memory Management; Virtual Memory; Address Translation; TLB

## 中文关键词

操作系统；内存管理；虚拟内存；地址转换；TLB

## 代码与研究制品

- 代码仓库：[https://github.com/cslab-ntua/elastic-translations-MICRO2024](https://github.com/cslab-ntua/elastic-translations-MICRO2024)
- 研究制品归档（Artifact VM bundle）：[https://doi.org/10.5281/zenodo.13621499](https://doi.org/10.5281/zenodo.13621499)

以上入口来自论文正文或 Artifact 附录。

[返回 Session 1A](index.md) · [MICRO 2024 主页](../index.md)
