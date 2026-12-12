---
title: "TTLs Matter: Efficient Cache Sizing with TTL-Aware Miss Ratio Curves and Working Set Sizes"
description: "EuroSys 2024 · Session E · TTLs Matter：借助 TTL 感知的缺失率曲线与工作集大小实现高效的缓存容量规划"
tags:
  - "EuroSys2024"
  - "Time to Live (TTL)"
  - "Miss Ratio Curve (MRC)"
  - "Working Set Size (WSS)"
---

# TTLs Matter: Efficient Cache Sizing with TTL-Aware Miss Ratio Curves and Working Set Sizes

**中文标题：** TTLs Matter：借助 TTL 感知的缺失率曲线与工作集大小实现高效的缓存容量规划

**所属 Session：** [Session E](index.md) · [EuroSys 2024](../index.md)

**作者：** Sari Sultan, Kia Shakiba, Albert Lee（University of Toronto）；Paul Chen（Huawei）；Michael Stumm（University of Toronto）

**来源：** EuroSys 2024，pp. 387–404；[DOI](https://doi.org/10.1145/3627703.3650066)

## 英文摘要

In-memory caches play a pivotal role in optimizing distributed systems by significantly reducing query response times. Correctly sizing these caches is critical, especially considering that prominent organizations use terabytes and even petabytes of DRAM for these caches. The Miss Ratio Curve (MRC) and Working Set Size (WSS) are the most widely used tools for sizing these caches. Modern cache workloads employ Time-to-Live (TTL) limits to define the lifespan of cached objects, a feature essential for ensuring data freshness and adhering to regulations like GDPR. Surprisingly, none of the existing MRC and WSS tools accommodate TTLs. Based on 28 real-world cache workloads that contain 113 billion accesses, we show that taking TTL limits into consideration allows an average of 69% (and up to 99%) lower memory footprint for in-memory caches without a degradation in the hit rate. This paper describes how TTLs can be integrated into today's most important MRC generation and WSS estimation algorithms. We also describe how the widely used Hyper LogLog (HLL) cardinality estimator can be extended to accommodate TTLs, and show how it can be used to efficiently estimate the WSS. Our extended algorithms maintain comparable performance levels to the original algorithms. All our extended approximate algorithms are efficient, run in constant space, and enable more resource-efficient and cost-effective cache management.

## 中文摘要

内存缓存在优化分布式系统方面起着关键作用，能够显著缩短查询响应时间。正确地确定这些缓存的容量至关重要，尤其考虑到知名机构会为这类缓存投入数 TB 乃至数 PB 的 DRAM。缺失率曲线（MRC）与工作集大小（WSS）是用于确定这类缓存容量时最广泛使用的工具。现代缓存工作负载采用生存时间（TTL）上限来定义被缓存对象的生命周期，这一特性对于保证数据新鲜度以及遵循 GDPR 等法规至关重要。令人意外的是，现有的 MRC 与 WSS 工具都无法处理 TTL。基于 28 个包含 1130 亿次访问的真实缓存工作负载，我们表明：将 TTL 上限纳入考虑，可以在不降低命中率的前提下，使内存缓存平均降低 69%（最高可达 99%）的内存占用。本文描述了如何将 TTL 集成到当今最重要的 MRC 生成算法与 WSS 估计算法之中。我们还描述了如何扩展被广泛使用的 HyperLogLog（HLL）基数估计器以支持 TTL，并说明如何利用它来高效地估计 WSS。我们扩展后的算法保持了与原算法相当的性能水平。我们所有扩展的近似算法都是高效的，可在常数空间内运行，并能够实现更节约资源、更具成本效益的缓存管理。

## 英文关键词

Time to Live (TTL); Miss Ratio Curve (MRC); Working Set Size (WSS); HyperLogLog (HLL); In-memory; Caches; Key-Value Stores; Cache Sizing

## 中文关键词

生存时间（TTL）；缺失率曲线（MRC）；工作集大小（WSS）；HyperLogLog（HLL）；内存缓存；缓存；键值存储；缓存容量规划

[返回 Session E](index.md) · [EuroSys 2024 主页](../index.md)
