---
title: "BypassD: Enabling fast userspace access to shared SSDs"
description: "ASPLOS 2024 · Session 9B · BypassD：实现共享 SSD 的快速用户态访问"
tags:
  - "ASPLOS2024"
  - "I/O performance"
  - "low latency"
  - "direct access"
---

# BypassD: Enabling fast userspace access to shared SSDs

**中文标题：** BypassD：实现共享 SSD 的快速用户态访问

**所属 Session：** [Session 9B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Sujay Yadalam, Chloe Alverti, Vasileios Karakostas, Jayneel Gandhi, Michael Swift

**来源：** ASPLOS 2024 第 1 卷，pp. 35–51；[DOI](https://doi.org/10.1145/3617232.3624854)

## 英文摘要

Modern storage devices, such as Optane NVMe SSDs, offer ultra-low latency of a few microseconds and high bandwidth of multiple gigabytes per second. At these speeds, the kernel software I/O stack is a substantial source of overhead. Userspace approaches avoid kernel software overheads but face challenges in supporting shared storage without major changes to file systems, the OS or the hardware. We propose a new I/O architecture, BypassD, for fast, userspace access to shared storage devices. BypassD takes inspiration from virtual memory: it uses virtual addresses to access a device and relies on hardware for translation and protection. Like memory-mapping a file, the OS kernel constructs a mapping for file contents in the page table. Userspace I/O requests then use virtual addresses from these mappings to specify which file and file offset to access. BypassD extends the IOMMU hardware to translate file offsets into device Logical Block Addresses. Existing applications require no modifications to use BypassD. Our evaluation shows that BypassD reduces latency for 4KB accesses by 42% compared to standard Linux kernel and performs close to userspace techniques like SPDK that do not support device sharing. By eliminating software overheads, BypassD improves performance of real workloads, such as the WiredTiger storage engine, by ∼20%.

## 中文摘要

现代存储设备，如 Optane NVMe SSD，提供几微秒的超低延迟和每秒数 GB 的高带宽。在这样的速度下，内核软件 I/O 栈成为显著的开销来源。用户态方法避免了内核软件开销，但在支持共享存储方面面临挑战，除非对文件系统、操作系统或硬件做出重大改动。我们提出一种新的 I/O 架构 BypassD，用于对共享存储设备的快速用户态访问。BypassD 从虚拟内存中汲取灵感：它使用虚拟地址访问设备，并依靠硬件进行地址转换和保护。与文件内存映射类似，OS 内核在页表中为文件内容构造映射。用户态 I/O 请求随后使用这些映射中的虚拟地址来指定要访问的文件和文件偏移。BypassD 扩展 IOMMU 硬件，将文件偏移转换为设备的逻辑块地址。现有应用无需修改即可使用 BypassD。我们的评估表明，与标准 Linux 内核相比，BypassD 将 4KB 访问的延迟降低 42%，并且性能接近不支持设备共享的 SPDK 等用户态技术。通过消除软件开销，BypassD 将真实工作负载（如 WiredTiger 存储引擎）的性能提升约 20%。

## 英文关键词

I/O performance ; low latency ; direct access ; sharing ; userspace ; SSD ; storage systems

## 中文关键词

I/O 性能；低延迟；直接访问；共享；用户态；SSD；存储系统

[返回 Session 9B](index.md) · [ASPLOS 2024 主页](../index.md)