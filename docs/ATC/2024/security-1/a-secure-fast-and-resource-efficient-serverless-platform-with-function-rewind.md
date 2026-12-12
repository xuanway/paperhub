---
title: "A Secure, Fast, and Resource-Efficient Serverless Platform with Function REWIND"
description: "ATC 2024 · Security 1 · 基于函数 REWIND 的安全、快速且资源高效的无服务器平台"
tags:
  - "ATC2024"
  - "serverless computing"
  - "warm container"
  - "kernel-level memory snapshot"
---

# A Secure, Fast, and Resource-Efficient Serverless Platform with Function REWIND

**中文标题：** 基于函数 REWIND 的安全、快速且资源高效的无服务器平台

**所属 Session：** [Security 1](index.md) · [ATC 2024](../index.md)

**作者：** Jaehyun Song, Bumsuk Kim, Minwoo Kwak, Byoungyoung Lee, Euiseong Seo, Jinkyu Jeong

**来源：** ATC 2024，pp. 597–614；[官方页面](https://www.usenix.org/conference/atc24/presentation/song)

## 英文摘要

Serverless computing often utilizes the warm container technique to improve response times. However, this method, which allows the reuse of function containers across different function requests of the same type, creates persistent vulnerabilities in memory and file systems. These vulnerabilities can lead to security breaches such as data leaks. Traditional approaches to address these issues often suffer from performance drawbacks and high memory requirements due to the extensive use of user-level snapshots and complex restoration process. The paper introduces REWIND, an innovative and efficient serverless function execution platform designed to address these security and efficiency concerns. REWIND ensures that after each function request, the container is reset to an initial state free of any sensitive data, including a thorough restoration of the file system to prevent data leakage. It incorporates a kernel-level memory snapshot management system, which significantly lowers memory usage and accelerates the rewind process. Additionally, REWIND optimizes runtime by reusing memory regions and leveraging the temporal locality of function executions, enhancing performance while maintaining strict data isolation between requests. The prototype of REWIND is implemented on OpenWhisk and Linux and evaluated with serverless benchmark workloads. The evaluation results have demonstrated that REWIND provides substantial memory savings while providing high function execution performance. Especially, the low memory usage makes more warm containers kept alive thereby improving the throughput as well as the latency of function executions while providing isolation between function requests.

## 中文摘要

无服务器计算常利用热容器技术来改善响应时间。然而，该方法允许同类型的函数容器在不同函数请求间复用，从而在内存与文件系统中造成持久性漏洞。这些漏洞可能导致数据泄露等安全破坏。解决这些问题的传统方法由于大量使用用户态快照与复杂的恢复过程，往往存在性能损失和内存需求高的缺点。本文提出 REWIND，一个创新且高效的无服务器函数执行平台，旨在解决这些安全与效率问题。REWIND 确保在每个函数请求之后，容器被重置为不含任何敏感数据的初始状态，包括彻底恢复文件系统以防止数据泄露。它引入内核级内存快照管理系统，显著降低内存使用并加速 rewind 过程。此外，REWIND 通过复用内存区域并利用函数执行的时间局部性来优化运行时，在保持请求间严格数据隔离的同时提升性能。REWIND 的原型在 OpenWhisk 与 Linux 上实现，并使用无服务器基准工作负载进行评估。评估结果表明，REWIND 在提供高函数执行性能的同时带来可观的内存节省。特别是，较低的内存占用使更多热容器得以保持存活，从而在提供函数请求间隔离的同时改善函数执行的吞吐量与延迟。

## 英文关键词

serverless computing ; warm container ; kernel-level memory snapshot ; data isolation ; function execution

## 中文关键词

无服务器计算；热容器；内核级内存快照；数据隔离；函数执行

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
