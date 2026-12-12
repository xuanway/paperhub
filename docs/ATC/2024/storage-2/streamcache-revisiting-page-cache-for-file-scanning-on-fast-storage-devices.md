---
title: "StreamCache: Revisiting Page Cache for File Scanning on Fast Storage Devices"
description: "ATC 2024 · Storage 2 · StreamCache：为快速存储设备上的文件扫描重新审视页缓存"
tags:
  - "ATC2024"
  - "page cache"
  - "file scanning"
  - "fast storage devices"
---

# StreamCache: Revisiting Page Cache for File Scanning on Fast Storage Devices

**中文标题：** StreamCache：为快速存储设备上的文件扫描重新审视页缓存

**所属 Session：** [Storage 2](index.md) · [ATC 2024](../index.md)

**作者：** Zhiyue Li, Guangyan Zhang

**来源：** ATC 2024，pp. 1119–1134；[官方页面](https://www.usenix.org/conference/atc24/presentation/li-zhiyue)

## 英文摘要

Buffered I/O via page cache is used for file scanning in many cases as page cache can provide buffering, data aggregation, I/O alignment and prefetching transparently. However, our study indicates that employing page cache for file scanning on fast storage devices presents two performance issues: it offers limited I/O bandwidth that does not align with the performance of fast storage devices, and the intensive background writeback onto fast storage devices can significantly interfere with foreground I/O requests. In this paper, we propose StreamCache, a new page cache management system for file scanning on fast storage devices. StreamCache exploits three techniques to achieve high I/O performance. First, it uses a lightweight stream tracking method to record the states of cached pages at the granularity of sequential streams. Second, it uses a stream-based page reclaiming method to lower the interference to foreground I/O requests. Third, it uses a two-layer memory management method to accelerate page allocation by leveraging CPU cache locality. We implement StreamCache in XFS. Experimental results show that compared with existing methods, StreamCache can increase the I/O bandwidth of scientific applications by 44%, and reduce the checkpoint/restart time of large language models by 15.7% on average.

## 中文摘要

通过页缓存进行缓冲 I/O 在许多场景下被用于文件扫描，因为页缓存可以透明地提供缓冲、数据聚合、I/O 对齐与预取。然而，我们的研究表明，在快速存储设备上使用页缓存进行文件扫描会带来两个性能问题：它提供的 I/O 带宽有限，与快速存储设备的性能不匹配；而且对快速存储设备密集的后台写回会显著干扰前台 I/O 请求。本文提出 StreamCache，一个面向快速存储设备上文件扫描的新型页缓存管理系统。StreamCache 利用三种技术来实现高 I/O 性能。第一，它使用轻量级的流追踪方法，以顺序流为粒度记录缓存页的状态。第二，它使用基于流的页回收方法，以降低对前台 I/O 请求的干扰。第三，它使用两层内存管理方法，借助 CPU 缓存局部性加速页分配。我们在 XFS 中实现了 StreamCache。实验结果表明，与现有方法相比，StreamCache 可将科学应用的 I/O 带宽提高 44%，并将大语言模型的检查点/重启时间平均减少 15.7%。

## 英文关键词

page cache ; file scanning ; fast storage devices ; stream tracking ; page reclaiming

## 中文关键词

页缓存；文件扫描；快速存储设备；流追踪；页回收

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
