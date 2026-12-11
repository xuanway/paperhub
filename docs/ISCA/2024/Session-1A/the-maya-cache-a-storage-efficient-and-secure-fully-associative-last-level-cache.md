---
title: "The Maya Cache: A Storage-efficient and Secure Fully-associative Last-level Cache"
description: "ISCA 2024 · Session 1A · Maya 缓存：一种存储高效且安全的全相联末级缓存"
tags:
  - "ISCA2024"
  - "Cache"
  - "Security"
  - "Performance"
---

# The Maya Cache: A Storage-efficient and Secure Fully-associative Last-level Cache

**中文标题：** Maya 缓存：一种存储高效且安全的全相联末级缓存

**所属 Session：** [Session 1A](index.md) · [ISCA 2024](../index.md)

**作者：** Anubhav Bhatla, Navneet, Biswabandan Panda

**来源：** ISCA 2024，pp. 32–44；[DOI](https://doi.org/10.1109/ISCA59077.2024.00013)

## 英文摘要

The last-level cache is vulnerable to cross-core conflict-based attacks as the cache is shared among multiple cores. A fully associative last-level cache with a random replacement policy can mitigate these attacks. However, it is impractical to design a large last-level cache that is fully associative. One of the recent works, named Mirage, provides an illusion of a fully associative cache with a decoupled tag and data store and a random replacement policy. However, it incurs a storage overhead of 20%, static power overhead of 18.16%, and area overhead of 6.86% compared to a non-secure baseline cache of 16MB. One of the primary contributors to the additional storage requirements is the usage of extra invalid tag entries that are used in a skewed way without changing the number of data store entries. These invalid tag entries provide a strong security guarantee. We observe that more than 80% of last-level cache's data store entries are dead on arrival, providing negligible utility in terms of performance improvement as they do not get reused in their lifetimes. Also, in general, the data store entries occupy ≈eight times more storage than tag store entries. Based on these observations, we propose Maya, a storage efficient and yet secure last-level randomized cache that compensates for the additional storage of tag store entries by using fewer data store entries. Maya increases the tag store entries for security and reuse detection and uses fewer data store entries that only store the reused data. Our proposal provides a strong security guarantee, which is one set-associative eviction in 1032 line fills at the last-level cache. This is equivalent to a line installed once in 1016 years to mount an eviction attack. Maya provides this security guarantee with a 12MB data store that occupies 28.11% less area and 5.46% less static power when compared to a non-secure baseline of 16MB cache.

## 中文摘要

末级缓存由多个核共享，因而容易受到跨核冲突类攻击。采用随机替换策略的全相联末级缓存可以缓解此类攻击，但设计大规模全相联末级缓存在实际中并不可行。近期一项名为 Mirage 的工作通过解耦的标签存储与数据存储以及随机替换策略，营造出全相联缓存的假象；但与 16MB 的非安全基线缓存相比，它带来 20% 的存储开销、18.16% 的静态功耗开销与 6.86% 的面积开销。额外存储需求的主要来源之一，是使用了额外的无效标签项——这些标签项以倾斜方式使用，却不改变数据存储项的数量——而正是这些无效标签项提供了强有力的安全保障。我们观察到，末级缓存中超过 80% 的数据存储项属于「到达即死」（dead on arrival），在其生命周期内不会被重用，对性能提升的作用微乎其微。此外，数据存储项占用的存储通常是标签存储项的约八倍。基于这些观察，我们提出 Maya——一种存储高效且依然安全的末级随机化缓存，它通过使用更少的数据存储项来补偿标签存储项的额外存储。Maya 为安全与重用检测增加标签存储项，同时使用更少的数据存储项且仅存储被重用的数据。本方案提供了强有力的安全保障：在末级缓存中，1032 次行填充才出现一次组相联驱逐，相当于需要 10¹⁶ 年才能安装一行以发起驱逐攻击。Maya 以 12MB 的数据存储实现该安全保障，相比 16MB 的非安全基线，面积减少 28.11%，静态功耗降低 5.46%。

## 英文关键词

Cache; Security; Performance

## 中文关键词

缓存；安全；性能

[返回 Session 1A](index.md) · [ISCA 2024 主页](../index.md)
