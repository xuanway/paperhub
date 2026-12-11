---
title: "Weeding out Front-End Stalls with Uneven Block Size Instruction Cache"
description: "MICRO 2024 · Session 10A · 以非均匀块大小指令缓存消除前端停顿"
tags:
  - "MICRO2024"
  - "Instruction Cache"
  - "Front-End Stalls"
  - "Cache Block Size"
---

# Weeding out Front-End Stalls with Uneven Block Size Instruction Cache

**中文标题：** 以非均匀块大小指令缓存消除前端停顿

**所属 Session：** [Session 10A](index.md) · [MICRO 2024](../index.md)

**作者：** Roman Brunner, Rakesh Kumar

**来源：** MICRO 2024，pp. 1382–1396；[DOI](https://doi.org/10.1109/MICRO61859.2024.00102)

## 英文摘要

The core front-end remains a critical bottleneck in modern server workloads owing to their multi-MB instruction footprints stemming from deep software stacks. Prior work has mainly investigated instruction prefetching and cache replacement policies to mitigate this bottleneck. In this work, we take an orthogonal approach and analyze instruction cache storage efficiency. Our analysis shows that, on average, about 60% of the bytes in a cache block are never accessed before the block is evicted from the instruction cache. This represents a huge storage inefficiency that more than halves the effective cache capacity. We observe that this inefficiency is caused by the fixed cache block sizes which are unable to accommodate the varying spatial locality inherent in the instruction stream. To mitigate this inefficiency, we propose Uneven Block Size (UBS) instruction cache, which supports different cache block sizes in a cache set. Our evaluation shows that UBS cache improves the storage efficiency by 32 percentage points over the baseline instruction cache. Further, by supporting uneven block sizes, UBS cache accommodates more than twice the number of blocks than a conventional cache within a given storage budget. Overall, the additional blocks combined with the better storage efficiency result in UBS cache approaching the performance of a 64KB conventional cache on a set of server workloads while requiring a storage budget similar to a 32KB conventional cache.

## 中文摘要

由于深层软件栈导致的多 MB 指令足迹，核心前端仍是现代服务器工作负载中的关键瓶颈。此前工作主要研究指令预取与缓存替换策略以缓解该瓶颈。本工作采取一条正交路径，分析指令缓存的存储效率。我们的分析表明，平均约有 60% 的缓存块字节在该块被驱逐出指令缓存之前从未被访问，这代表巨大的存储低效，使有效缓存容量减少一半以上。我们观察到，这种低效源于固定的缓存块大小无法适配指令流中固有的变化空间局部性。为缓解该低效，我们提出非均匀块大小（Uneven Block Size，UBS）指令缓存，可在同一缓存组内支持不同的缓存块大小。评估表明，UBS 缓存相比基线指令缓存将存储效率提升 32 个百分点。此外，通过支持非均匀块大小，在给定存储预算下 UBS 缓存可容纳的块数超过传统缓存的两倍。总体而言，额外的块数与更好的存储效率相结合，使 UBS 缓存在一组服务器工作负载上接近 64KB 传统缓存的性能，而所需存储预算与 32KB 传统缓存相当。

## 英文关键词

instruction cache; storage efficiency; front-end stalls; uneven block size; spatial locality

## 中文关键词

指令缓存；存储效率；前端停顿；非均匀块大小；空间局部性

[返回 Session 10A](index.md) · [MICRO 2024 主页](../index.md)
