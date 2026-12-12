---
title: "FastCommit: resource-efficient, performant and cost-effective file system journaling"
description: "ATC 2024 · Storage 1 · FastCommit：资源高效、高性能且高性价比的文件系统日志机制"
tags:
  - "ATC2024"
  - "file system journaling"
  - "Ext4"
  - "JBD2"
---

# FastCommit: resource-efficient, performant and cost-effective file system journaling

**中文标题：** FastCommit：资源高效、高性能且高性价比的文件系统日志机制

**所属 Session：** [Storage 1](index.md) · [ATC 2024](../index.md)

**作者：** Harshad Shirwadkar, Saurabh Kadekodi, Theodore Tso

**来源：** ATC 2024，pp. 157–172；[官方页面](https://www.usenix.org/conference/atc24/presentation/shirwadkar)

## 英文摘要

JBD2, the current physical journaling mechanism in Ext4 is bulky and resource-hungry. Specifically, in case of metadataheavy workloads, fsyncs issued by applications cause JBD2 to write copies of changed metadata blocks, incurring high byte and IO overhead. When storing data in Ext4 via NFS (a popular setup), the NFS protocol issues fsyncs for every file metadata update which further exacerbates the problem. In a simple multi-threaded mail-server workload, JBD2 consumed approximately 76% of the disk's write bandwidth. Higher byte and IO utilization of JBD2 results in reduced application throughput, higher wear-out of flash based media and increased performance provisioning costs in cloud-based storage services. We present FASTCOMMIT : a hybrid journaling approach for Ext4 which performs logical journaling for simple and frequent file system modifications, while relying on JBD2 for more complex and rare modifications. Key design elements of FASTCOMMIT are compact logging, selective flushing and inline journaling. The first two techniques work together to ensure that over 80% commits are contained within a single 4KB block and are written to disk without requiring an expensive cache flush operation. Inline journaling minimizes context switching delays. With faster and efficient fsyncs, FASTCOMMIT reduces throughput interference of JBD2 by over 2× along with throughput improvements of up to 120%. We implemented FASTCOMMIT in Ext4 and successfully merged our code to the upstream Linux kernel.

## 中文摘要

JBD2 是 Ext4 中当前的物理日志机制，它笨重且资源消耗大。具体而言，在元数据密集型工作负载下，应用发出的 fsync 会使 JBD2 写入已修改元数据块的副本，从而带来很高的字节开销与 IO 开销。当通过 NFS 在 Ext4 中存储数据时（一种流行的部署方式），NFS 协议会为每次文件元数据更新发出 fsync，进一步加剧了该问题。在一个简单的多线程邮件服务器工作负载中，JBD2 消耗了磁盘约 76% 的写带宽。JBD2 更高的字节与 IO 利用率会导致应用吞吐量下降、基于闪存的介质磨损加剧，以及云存储服务中性能资源供给成本的上升。我们提出 FastCommit：一种面向 Ext4 的混合日志方法，对简单且频繁的文件系统修改执行逻辑日志，而对更复杂、更少见的修改则依赖 JBD2。FastCommit 的关键设计要素是紧凑日志、选择性刷写与内联日志。前两项技术协同工作，确保超过 80% 的提交被包含在单个 4KB 块中，并且写入磁盘时无需昂贵的缓存刷写操作。内联日志则最小化了上下文切换的延迟。凭借更快速、更高效的 fsync，FastCommit 将 JBD2 的吞吐干扰降低 2 倍以上，同时带来最高 120% 的吞吐提升。我们在 Ext4 中实现了 FastCommit，并成功将代码合入上游 Linux 内核。

## 英文关键词

file system journaling ; Ext4 ; JBD2 ; fsync ; write amplification

## 中文关键词

文件系统日志；Ext4；JBD2；fsync；写放大

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
