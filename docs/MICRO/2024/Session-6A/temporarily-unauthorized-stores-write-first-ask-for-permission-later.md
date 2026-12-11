---
title: "Temporarily Unauthorized Stores: Write First, Ask for Permission Later"
description: "MICRO 2024 · Session 6A · TUS：先写入、后取权限的临时未授权存储"
tags:
  - "MICRO2024"
  - "Store Buffer"
  - "Cache Coherence"
  - "Multi-Core Architecture"
---

# Temporarily Unauthorized Stores: Write First, Ask for Permission Later

**中文标题：** TUS：先写入、后取权限的临时未授权存储

**所属 Session：** [Session 6A](index.md) · [MICRO 2024](../index.md)

**作者：** Juan M. Cebrian, Magnus Jahre, Alberto Ros

**来源：** MICRO 2024，pp. 810–822；[DOI](https://doi.org/10.1109/MICRO61859.2024.00065)

## 英文摘要

x86 processors implement a total store order (x86-TSO) consistency model, which requires stores to update memory in a sequenced manner. The latency of stores is then hidden by the store buffer (SB), which holds stores until the write is performed. On a long latency cache miss, however, stores block the SB, eventually stalling the processor and degrading performance. Contemporary industrial high-performance processors deal with this situation by overprovisioning the size of the SB, but this comes at the cost of energy and latency overheads. In this work, we remove the stalls caused by stores blocked at the head of the SB while reusing existing processor resources, either improving performance when SB size is kept constant or maintaining performance while reducing SB size. Our proposal, Temporarily Unauthorized Stores (TUS), achieves this by extending the functionality of 1) the write combining buffers, to allow them to coalesce stores while maintaining x86-TSO consistency, and 2) immediately write data to the first-level cache upon a miss (i.e., providing an always-hit illusion) but temporarily keeping the data invisible to the cache coherence protocol, i.e., these stores are temporarily unauthorized. TUS makes temporarily unauthorized stores visible in x86-TSO order without speculation or rollbacks once write permission is obtained. In essence, TUS logically transforms the write combining buffers and the first-level cache into an "extension" of the SB. TUS improves performance by up to 26% (3.2% on average) while reducing the total energy-delay-product (EDP) by up to 35.9% (6.4% on average) for SB-bound benchmarks with a 114-entry SB compared to our baseline architecture with an SB of the same size. When configured with a 32-entry SB, TUS yields a performance improvement of 2% over a 114-entry SB baseline while reducing SB energy per search by a factor of 2×, SB area by 21%, and store-to-load forwarding latency from 5 to 3 cycles.

## 中文摘要

x86 处理器实现了全序存储（x86-TSO）一致性模型，要求存储操作按序更新内存。存储的时延由存储缓冲（store buffer，SB）隐藏，SB 会一直持有存储直至写入完成。然而，在长时间缓存缺失时，存储会阻塞 SB，最终使处理器停顿并降低性能。当代工业界高性能处理器通过超额配置 SB 容量来应对该情形，但这带来能耗与时延开销。本文在不新增处理器资源、复用既有资源的前提下，消除因存储阻塞在 SB 队首所造成的停顿：既可在 SB 容量不变时提升性能，也可在保持性能的同时缩小 SB 容量。我们的方案“临时未授权存储”（Temporarily Unauthorized Stores，TUS）通过扩展两项功能实现这一点：1）扩展写合并缓冲（write combining buffers），使其在保持 x86-TSO 一致性的前提下合并存储；2）在缺失时立即将数据写入一级缓存（即营造“总是命中”的假象），但暂时对缓存一致性协议不可见，即这些存储处于“临时未授权”状态。一旦获得写权限，TUS 无需推测或回滚即可按 x86-TSO 顺序使这些临时未授权存储可见。本质上，TUS 将写合并缓冲与一级缓存在逻辑上改造为 SB 的“延伸”。对于受 SB 限制的基准测试，在两者 SB 同为 114 项的条件下，TUS 相比基线架构最高提升性能 26%（平均 3.2%），同时将总能耗—延迟积（EDP）最高降低 35.9%（平均 6.4%）。当 TUS 配置为 32 项 SB 时，相比 114 项 SB 的基线仍取得 2% 的性能提升，同时使 SB 每次搜索能耗降低 2×、SB 面积减少 21%，并将存储到加载的转发时延由 5 周期降至 3 周期。

## 英文关键词

Store buffer; write operations; cache coherence protocols; multi-core architectures

## 中文关键词

存储缓冲；写操作；缓存一致性协议；多核架构

[返回 Session 6A](index.md) · [MICRO 2024 主页](../index.md)
