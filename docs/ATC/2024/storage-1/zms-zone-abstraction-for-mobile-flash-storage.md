---
title: "ZMS: Zone Abstraction for Mobile Flash Storage"
description: "ATC 2024 · Storage 1 · ZMS：面向移动闪存存储的分区抽象"
tags:
  - "ATC2024"
  - "ZNS"
  - "zone abstraction"
  - "write amplification"
---

# ZMS: Zone Abstraction for Mobile Flash Storage

**中文标题：** ZMS：面向移动闪存存储的分区抽象

**所属 Session：** [Storage 1](index.md) · [ATC 2024](../index.md)

**作者：** Joo-Young Hwang, Seokhwan Kim, Daejun Park, Yong-Gil Song, Junyoung Han, Seunghyun Choi, Sangyeun Cho, Youjip Won

**来源：** ATC 2024，pp. 173–190；[官方页面](https://www.usenix.org/conference/atc24/presentation/hwang)

## 英文摘要

We propose an I/O stack for ZNS based flash storage in mobile environment, ZMS. The zone interface is known to save the flash storage from two fundamental issues which modern flash storage suffers from: logical-to-physical mapping table size and garbage collection overhead. Through extensive study, we find that realizing the zone interface in mobile environment is more than a challenge due to the unique characteristics of mobile environment: the lack of on-device memory in mobile flash storage and the frequent fsync() calls in mobile applications. Aligned with this, we identify the root causes that need to be addressed in realizing the zone interface in mobile I/O stack: write buffer thrashing and tiny synchronous file update. We develop a filesystem, block I/O layer, and device firmware techniques to address the above mentioned two issues. The three key techniques in ZMS are (i) IOTailor, (ii) budget-based in-place update, and (iii) multi-granularity logical-to-physical mapping. Evaluation on a real production platform shows that ZMS improves write amplification by 2.9–6.4× and random write performance by 5.0–13.6×. With the three techniques, ZMS shows significant performance improvement in writing to the multiple zones concurrently, executing SQLite transactions, and launching the applications.

## 中文摘要

我们提出 ZMS，一种面向移动环境中基于 ZNS 的闪存存储的 I/O 栈。众所周知，分区（zone）接口可使闪存存储摆脱现代闪存存储所面临的两个根本问题：逻辑到物理映射表的规模以及垃圾回收开销。通过大量研究，我们发现，由于移动环境的独特特性——移动闪存存储中缺乏片上内存，以及移动应用中频繁的 fsync() 调用——在移动环境中实现分区接口远非易事。据此，我们识别出在移动 I/O 栈中实现分区接口需要解决的根因：写缓冲抖动（write buffer thrashing）与微小的同步文件更新。我们开发了文件系统、块 I/O 层与设备固件方面的技术来解决上述两个问题。ZMS 的三项关键技术是：（i）IOTailor；（ii）基于预算的原地更新；（iii）多粒度的逻辑到物理映射。在真实生产平台上的评估表明，ZMS 将写放大改善 2.9–6.4×，随机写性能提升 5.0–13.6×。借助这三项技术，ZMS 在并发写入多个分区、执行 SQLite 事务以及启动应用等方面都展现出显著的性能提升。

## 英文关键词

ZNS ; zone abstraction ; write amplification ; mobile flash storage ; logical-to-physical mapping

## 中文关键词

ZNS；分区抽象；写放大；移动闪存存储；逻辑到物理映射

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
