---
title: "Monarch: A Fuzzing Framework for Distributed File Systems"
description: "ATC 2024 · Correctness · Monarch：面向分布式文件系统的模糊测试框架"
tags:
  - "ATC2024"
  - "distributed file systems"
  - "fuzzing"
  - "multi-node fuzzing"
---

# Monarch: A Fuzzing Framework for Distributed File Systems

**中文标题：** Monarch：面向分布式文件系统的模糊测试框架

**所属 Session：** [Correctness](index.md) · [ATC 2024](../index.md)

**作者：** Tao Lyu, Liyi Zhang, Zhiyao Feng, Yueyang Pan, Yujie Ren, Meng Xu, Mathias Payer, Sanidhya Kashyap

**来源：** ATC 2024，pp. 529–544；[官方页面](https://www.usenix.org/conference/atc24/presentation/lyu)

## 英文摘要

Distributed file systems (DFSes) are prone to bugs. Although numerous bug-finding techniques have been applied to DFSes, static analysis does not scale well with the sheer complexity of DFS codebases while dynamic methods (e.g., regression testing) are limited by the quality of test cases. Although both can be improved by pouring in manual effort, they are less practical when facing a diverse set of real-world DFSes. Fuzzing, on the other hand, has shown great success in local systems. However, several problems exist if we apply existing fuzzers to DFSes as they 1) cannot test multiple components of DFSes holistically; 2) miss the critical testing aspects of DFSes (e.g., distributed faults); 3) have not yet explored the practical state representations as fuzzing feedback; and 4) lack checkers for asserting semantic bugs unique to DFSes. In this paper, we introduce Monarch, a multi-node fuzzing framework to test all POSIX-compliant DFSes under one umbrella. Monarch pioneers push-button fuzzing for DFSes with a new set of building blocks to the fuzzing toolbox: 1) A multi-node fuzzing architecture for testing diverse DFSes from a holistic perspective; 2) A two-step mutator for testing DFSes with syscalls and faults; 3) Practical execution state representations with a unified coverage collection scheme across execution contexts; 4) A new DFS semantic checker SymSC. We applied Monarch to six DFSes and uncovered a total of 48 bugs, including a bug whose existence can be traced back to the initial release of the DFS.

## 中文摘要

分布式文件系统（DFS）容易产生缺陷。尽管已有众多缺陷发现技术被应用于 DFS，但静态分析难以随 DFS 代码库的庞大规模而扩展，而动态方法（如回归测试）受限于测试用例的质量。虽然两者都可以通过投入人力来改进，但面对多样化的真实 DFS 时都不够实用。另一方面，模糊测试在本地系统中已取得巨大成功。然而，若把现有模糊测试器应用于 DFS 则存在若干问题，因为它们 1) 无法整体地测试 DFS 的多个组件；2) 遗漏了 DFS 的关键测试方面（如分布式故障）；3) 尚未探索把实用的执行状态表示作为模糊测试反馈；4) 缺少用于断言 DFS 特有语义缺陷的检查器。本文提出 Monarch，一个多节点模糊测试框架，可在同一个框架下测试所有符合 POSIX 的 DFS。Monarch 通过为模糊测试工具箱新增一组构件，开创了 DFS 的一键式（push-button）模糊测试：(1) 多节点模糊测试架构，从整体视角测试多种 DFS；(2) 两步变异器（two-step mutator），用系统调用与故障来测试 DFS；(3) 实用的执行状态表示，以及跨执行上下文的统一覆盖收集方案；(4) 新的 DFS 语义检查器 SymSC。我们把 Monarch 应用于六个 DFS，总共发现 48 个缺陷，其中一个缺陷的存在可以追溯到该 DFS 的初始发布版本。

## 英文关键词

distributed file systems ; fuzzing ; multi-node fuzzing ; semantic checker ; distributed faults

## 中文关键词

分布式文件系统；模糊测试；多节点模糊测试；语义检查器；分布式故障

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
