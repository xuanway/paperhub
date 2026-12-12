---
title: "MemSnap μCheckpoints: A Data Single Level Store for Fearless Persistence"
description: "ASPLOS 2024 · Session 7C · MemSnap μ检查点：面向无惧持久化的数据单层存储"
tags:
  - "ASPLOS2024"
  - "single level store"
  - "persistence"
  - "virtual memory"
---

# MemSnap μCheckpoints: A Data Single Level Store for Fearless Persistence

**中文标题：** MemSnap μ检查点：面向无惧持久化的数据单层存储

**所属 Session：** [Session 7C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Emil Tsalapatis, Ryan Hancock, Rakeeb Hossain, Ali José Mashtizadeh

**来源：** ASPLOS 2024 第 3 卷，pp. 622–638；[DOI](https://doi.org/10.1145/3620666.3651334)

## 英文摘要

Single level stores (SLSes) have recently resurfaced as a system for persisting application data. SLSes like EROS, Aurora, and TreeSLS use application checkpointing to replace file-based APIs. These systems checkpoint at a coarse granularity and must be combined with file persistence mechanisms like WALs, undermining the benefits of their SLS design. We present MemSnap, a new system that completes the single level store vision by eliminating the need for the WAL API. MemSnap introduces µCheckpoints that persist updates to memory for individual write transactions concurrently with other threads. We introduce a novel per-thread dirty set tracking mechanism in the kernel and use it to transparently persist application data. We use virtual memory techniques to prevent modifications to in-flight µCheckpoints, without blocking the application. MemSnap-based persistence has 4.5×–30× lower latency than file-based random IO and is within 2×of direct disk IO latency. We integrate MemSnap with the SQLite, RocksDB, and PostgreSQL databases, gaining performance while retaining ACID. MemSnap increases the throughput of SQLite by 5× over file APIs and achieves a 4× throughput improvement for RocksDB compared to Aurora.

## 中文摘要

单层存储（SLS）近来作为一种持久化应用数据的系统重新兴起。EROS、Aurora 和 TreeSLS 等 SLS 使用应用检查点来取代基于文件的 API。这些系统以粗粒度进行检查点，并且必须与 WAL 等文件持久化机制结合使用，从而削弱了其 SLS 设计的优势。我们提出 MemSnap，一个新系统，通过消除对 WAL API 的需求来完成单层存储的愿景。MemSnap 引入 μ检查点（μCheckpoints），针对单个写事务持久化对内存的更新，并与其他线程并发执行。我们在内核中引入一种新颖的每线程脏集（dirty set）跟踪机制，并用它透明地持久化应用数据。我们使用虚拟内存技术来防止对进行中的 μ检查点的修改，同时不阻塞应用。基于 MemSnap 的持久化比基于文件的随机 IO 延迟低 4.5×–30×，并且与直接磁盘 IO 延迟相差不超过 2×。我们将 MemSnap 与 SQLite、RocksDB 和 PostgreSQL 数据库集成，在保留 ACID 的同时获得性能收益。MemSnap 使 SQLite 的吞吐量相比文件 API 提升 5×，并使 RocksDB 相比 Aurora 实现 4× 的吞吐量提升。

## 英文关键词

single level store ; persistence ; virtual memory

## 中文关键词

单层存储；持久化；虚拟内存

[返回 Session 7C](index.md) · [ASPLOS 2024 主页](../index.md)