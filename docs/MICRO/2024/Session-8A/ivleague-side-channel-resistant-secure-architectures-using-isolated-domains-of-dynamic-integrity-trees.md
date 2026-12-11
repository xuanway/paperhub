---
title: "IvLeague: Side Channel-Resistant Secure Architectures Using Isolated Domains of Dynamic Integrity Trees"
description: "MICRO 2024 · Session 8A · IvLeague：基于动态完整性树隔离域的抗侧信道安全架构"
tags:
  - "MICRO2024"
  - "Secure Architectures"
  - "Metadata Side Channels"
  - "Trusted Execution Environment"
---

# IvLeague: Side Channel-Resistant Secure Architectures Using Isolated Domains of Dynamic Integrity Trees

**中文标题：** IvLeague：基于动态完整性树隔离域的抗侧信道安全架构

**所属 Session：** [Session 8A](index.md) · [MICRO 2024](../index.md)

**作者：** Md Hafizul Islam Chowdhuryy, Fan Yao

**来源：** MICRO 2024，pp. 1153–1168；[DOI](https://doi.org/10.1109/MICRO61859.2024.00087)

## 英文摘要

Modern secure processors rely on hardware-assisted encryption and tree-based integrity verification to protect off-chip data. However, despite extensive research on performance optimization, there is a significant lack of emphasis on side channel vulnerabilities in secure architectures. Given the strong focus on data security, it is critical to ensure that the integration of new design elements into secure architectures does not inadvertently introduce additional vulnerabilities. Existing integrity verification mechanisms use a global integrity tree shared across security domains, which can introduce side channel leakage through integrity tree metadata sharing. In this work, we present IvLeague framework – a novel integrity verification mechanism for side channel-resistant isolated integrity trees among dynamic domains in secure processors. Specifically, IvLeague splits the global tree into multiple fixed-size subtrees, dynamically allocating these subtrees to domains during runtime. IvLeague enables efficient runtime scaling of memory coverage for individual domains. Additionally, we IvLeague-Invert, an optimization which shortens the integrity verification path by mapping data pages to high-level tree nodes. Finally, IvLeague-Pro further improves the integrity verification of hotpages by enabling efficient hotpage tracking and migrating hotpages closer to the root. We extensively evaluate all three IvLeague schemes using 16 real-world workloads with varying memory footprints. IvLeague scheme, along with its optimizations, demonstrates a 5%-19% speedup over the insecure baseline, while providing effective side channel protection for the integrity tree. Moreover, IvLeague ensures high utilization of TreeLings (over 99.5%) and supports workloads with highly skewed memory footprints.

## 中文摘要

现代安全处理器依赖硬件辅助加密与基于树的完整性校验来保护片外数据。然而，尽管在性能优化方面已有大量研究，对安全架构中侧信道脆弱性的关注却明显不足。鉴于对数据安全的高度重视，确保在安全架构中集成新设计要素时不会无意引入额外脆弱性至关重要。现有完整性校验机制使用跨安全域共享的全局完整性树，这会因完整性树的元数据共享而引入侧信道泄漏。本工作提出 IvLeague 框架——一种面向安全处理器中动态域之间、抗侧信道的隔离完整性树的新颖完整性校验机制。具体而言，IvLeague 将全局树切分为多个固定大小的子树，并在运行时将这些子树动态分配给各域。IvLeague 使各域的内存覆盖范围可在运行时高效伸缩。此外，我们提出 IvLeague-Invert 优化：通过将数据页映射到高层树节点，缩短完整性校验路径。最后，IvLeague-Pro 通过支持高效的热页跟踪并将热页迁移至更靠近根的位置，进一步改进热页的完整性校验。我们使用 16 个具有不同内存占用的真实工作负载对全部三种 IvLeague 方案进行了广泛评估。IvLeague 方案及其优化相比不安全基线取得 5%–19% 的加速，同时为完整性树提供了有效的侧信道防护。此外，IvLeague 保证了 TreeLing 的高利用率（超过 99.5%），并能支持内存占用高度倾斜的工作负载。

## 英文关键词

Secure architectures; Metadata Side channels; Trusted execution environment; Isolated integrity trees

## 中文关键词

安全架构；元数据侧信道；可信执行环境；隔离完整性树

[返回 Session 8A](index.md) · [MICRO 2024 主页](../index.md)
