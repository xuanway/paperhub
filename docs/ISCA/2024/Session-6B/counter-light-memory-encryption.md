---
title: "Counter-light Memory Encryption"
description: "ISCA 2024 · Session 6B · Counter-light：一种低计数器开销的内存加密技术"
tags:
  - "ISCA2024"
  - "Memory Encryption"
  - "Memory Integrity"
  - "Memory Security"
---

# Counter-light Memory Encryption

**中文标题：** Counter-light：一种低计数器开销的内存加密技术

**所属 Session：** [Session 6B](index.md) · [ISCA 2024](../index.md)

**作者：** Xin Wang, Jagadish Kotra, Alex Jones, Wenjie Xiong, Xun Jian

**来源：** ISCA 2024，pp. 724–738；[DOI](https://doi.org/10.1109/ISCA59077.2024.00058)

## 英文摘要

Unlike the well-known counter mode memory encryption (e.g., SGX1), more recent memory encryption (e.g., SGX2, SEV) has no counters. Without accessing any counters, such counterless memory encryption improves performance over counter mode encryption and gains wide adoption as a result. Counterless encryption, however, still incurs a costly performance overhead. Under counterless encryption, the cipher calculations take data as their direct inputs. As such, the ciphers for decrypting data can only be calculated sequentially after the missing data arrive from memory; this requires every last-level cache miss to stall on the cipher calculations after the needed data arrive from memory. Our real-system measurements find counterless encryption can slow down irregular workloads by 9%, on average. We observe while counter mode encryption incurs costly memory access overhead, its cipher calculations can often complete before data arrive because they take counters as input, instead of data, and counters can fit on-chip much better than data. As such, we explore how to combine both modes of encryption to achieve the best of both worlds – the efficient memory accesses of counterless encryption and fast cipher calculations of counter mode encryption. For irregular workloads, our proposed memory encryption – Counter-light Encryption – achieves 98% the average performance of no memory encryption. When memory bandwidth is starved, Counter-light Encryption is slower than counterless encryption by only 1.4% in the worst case.

## 中文摘要

与广为人知的计数器模式内存加密（counter mode memory encryption，如 SGX1）不同，较新的内存加密方案（如 SGX2、SEV）不使用计数器。这类无计数器（counterless）内存加密无需访问任何计数器，因而在性能上优于计数器模式加密，并因此获得了广泛采用。然而，无计数器加密仍然带来高昂的性能开销。在无计数器加密下，密码运算以数据本身作为直接输入。因此，用于解密数据的密码运算只能在缺失的数据从内存返回之后按序计算；这使得每一次末级缓存（last-level cache）缺失都必须在所需数据从内存返回后停顿等待密码运算完成。我们的真实系统实测发现，无计数器加密可使不规则负载（irregular workload）平均变慢 9%。我们观察到，计数器模式加密虽然带来高昂的内存访问开销，但其密码运算往往可以在数据到达之前完成，因为这类运算以计数器而非数据作为输入，而计数器比数据更适合放在片上。因此，我们探索如何结合这两种加密模式，以兼得两者的优势——无计数器加密的高效内存访问与计数器模式加密的快速密码运算。对于不规则负载，我们提出的内存加密方案 Counter-light Encryption 达到了无内存加密时平均性能的 98%。当内存带宽紧张时，Counter-light Encryption 在最坏情况下仅比无计数器加密慢 1.4%。

## 英文关键词

Memory Encryption; Memory Integrity; Memory Security; Chipkill-correct

## 中文关键词

内存加密；内存完整性；内存安全；Chipkill 纠错

[返回 Session 6B](index.md) · [ISCA 2024 主页](../index.md)
