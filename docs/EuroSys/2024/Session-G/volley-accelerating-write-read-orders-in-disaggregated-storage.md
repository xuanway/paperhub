---
title: "Volley: Accelerating Write-Read Orders in Disaggregated Storage"
description: "EuroSys 2024 · Session G · Volley：加速分离式存储中的写-读顺序"
tags:
  - "EuroSys2024"
  - "Storage Order"
  - "Disaggregated Storage"
  - "NVMe over Fabrics"
---

# Volley: Accelerating Write-Read Orders in Disaggregated Storage

**中文标题：** Volley：加速分离式存储中的写-读顺序

**所属 Session：** [Session G](index.md) · [EuroSys 2024](../index.md)

**作者：** Shaoxun Zeng, Xiaojian Liao, Hao Guo, Youyou Lu（Tsinghua University）

**来源：** EuroSys 2024，pp. 657–673；[DOI](https://doi.org/10.1145/3627703.3650090)

## 英文摘要

Modern data centers deploy disaggregated storage systems (e.g.,NVMeoverFabrics,NVMe-oF)forfine-grained resource elasticity and high resource utilization. A client-side writeback cache is used to absorb writes and buffer frequently accessed data, thereby eliminating unnecessary remote storage accesses and improving performance. Yet, a cache miss on the full cache triggers an evict-and-fetch operation which evicts the old entries before new data blocks are fetched. Existing systems perform the evict-and-fetch operation by sequentially executing write and read I/Ooperations, which reduces the concurrency and makes it challenging to fully utilize the fast network and storage devices. To overcome this problem, we propose Volley, a network storage protocol that guarantees the execution order of the write and read I/Ooperations, enabling the writeback cache to issue eviction and fetch operations simultaneously. We implement the Volleyprotocolby extending NVMe-oF atop commodity network and storage hardware and further the ACK free-rides and notification acceleration techniques to reduce the network overhead. We adopt Volley into two writeback caching systems (V-Cache and V-TriCache) for virtual machine storage and out-of-core computing, respectively. Evaluations show that V-Cache outperforms Linux page cache and SPDK OCF (a state-of-the-art caching system) by up to 6.84× and 3.01×. Experiments on a production workload of Facebook (Mixgraph) show that V-TriCache reducesthetotalrunningtimebyupto16.7%comparedwith the state-of-the-art out-of-core computing system, TriCache.

## 中文摘要

现代数据中心部署分离式存储系统（例如 NVMe over Fabrics、NVMe-oF），以实现细粒度的资源弹性和高资源利用率。客户端回写缓存被用来吸收写入并缓冲频繁访问的数据，从而消除不必要的远程存储访问并提升性能。然而，当缓存已满时，一次缓存缺失会触发一次淘汰并取回（evict-and-fetch）操作，该操作会在取回新的数据块之前先淘汰旧条目。现有系统通过顺序执行写和读 I/O 操作来完成淘汰并取回操作，这降低了并发度，并使充分利用高速网络和存储设备变得困难。为解决这一问题，我们提出 Volley，一种保证写和读 I/O 操作执行顺序的网络存储协议，使回写缓存能够同时发起淘汰与取回操作。我们通过在商用网络和存储硬件之上扩展 NVMe-oF 来实现 Volley 协议，并进一步采用 ACK 搭便车（free-ride）与通知加速技术来降低网络开销。我们将 Volley 用于两个回写缓存系统（V-Cache 和 V-TriCache），分别面向虚拟机存储与核外计算。评估表明，V-Cache 相比 Linux 页缓存和 SPDK OCF（一种最先进的缓存系统）分别最高快 6.84× 和 3.01×。在 Facebook 的生产负载（Mixgraph）上的实验表明，相比最先进的核外计算系统 TriCache，V-TriCache 将总运行时间最高降低 16.7%。

## 英文关键词

Storage Order; Disaggregated Storage; NVMe over Fabrics; Cache; File System; SSD

## 中文关键词

存储顺序；分离式存储；NVMe over Fabrics；缓存；文件系统；固态硬盘

[返回 Session G](index.md) · [EuroSys 2024 主页](../index.md)
