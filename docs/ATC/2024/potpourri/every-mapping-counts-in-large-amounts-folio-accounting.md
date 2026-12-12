---
title: "Every Mapping Counts in Large Amounts: Folio Accounting"
description: "ATC 2024 · Potpourri · 大量映射每一次都重要：folio 记账"
tags:
  - "ATC2024"
  - "folio accounting"
  - "large contiguous memory regions"
  - "exclusive mapping tracking"
---

# Every Mapping Counts in Large Amounts: Folio Accounting

**中文标题：** 大量映射每一次都重要：folio 记账

**所属 Session：** [Potpourri](index.md) · [ATC 2024](../index.md)

**作者：** David Hildenbrand, Martin Schulz, Nadav Amit

**来源：** ATC 2024，pp. 1273–1292；[官方页面](https://www.usenix.org/conference/atc24/presentation/hildenbrand)

## 英文摘要

Operating systems can significantly enhance performance by utilizing large contiguous memory regions, even when the memory is not mapped using huge pages, by streamlining memory management. To harness these advantages, Linux has introduced "folios," representing multiple contiguous pages. Unlike traditional huge pages, folios can be partially mapped, which complicates folio accounting and hinders both performance and memory savings. Accurate and efficient folio accounting is crucial for optimizing memory management operations, enforcing various memory management policies, and performing Unique Set Size accounting in the operating system. In particular, determining whether a folio is exclusively mapped in a single address space is essential for avoiding unnecessary Copy-OnWrite operations when memory is no longer shared. We introduce a novel tracking scheme to determine, with negligible overhead, whether a folio is exclusively mapped in a single address space. Our solution achieves a memory overhead that grows sublinearly with the number of pages per folio. By implementing our method in Linux, we demonstrate a notable improvement in fork and unmap operations by 1.9x and 4.2x respectively, and in the performance of fork-intensive workloads, such as Redis, achieving up to a 2.2x speedup.

## 中文摘要

操作系统可以通过简化内存管理，利用大的连续内存区域显著提升性能，即使这些内存并非以大页方式映射。为获得这些优势，Linux 引入了“folio”，表示多个连续页。与传统大页不同，folio 可以被部分映射，这使得 folio 记账变得复杂，并妨碍性能与内存节省。准确且高效的 folio 记账对于优化内存管理操作、执行各种内存管理策略以及在操作系统中进行 Unique Set Size 记账都至关重要。特别是，判定一个 folio 是否仅被单一地址空间独占映射，对于在内存不再共享时避免不必要的写时复制（Copy-On-Write）操作十分关键。我们引入一种新颖的追踪方案，以可忽略的开销判定 folio 是否仅被单一地址空间独占映射。我们的方案所实现的内存开销随每个 folio 的页数亚线性增长。通过在 Linux 中实现该方法，我们证明 fork 与 unmap 操作分别提升 1.9× 与 4.2×，并且在 fork 密集型工作负载（例如 Redis）上的性能最多可获得 2.2× 加速。

## 英文关键词

folio accounting ; large contiguous memory regions ; exclusive mapping tracking ; Copy-On-Write ; partial mapping

## 中文关键词

folio 记账；大连续内存区域；独占映射追踪；写时复制；部分映射

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
