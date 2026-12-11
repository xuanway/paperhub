---
title: "Chaining Transactions for Effective Concurrency Management in Hardware Transactional Memory"
description: "MICRO 2024 · Session 6A · CHATS：为硬件事务内存串联事务以高效管理并发"
tags:
  - "MICRO2024"
  - "Transactional Memory"
  - "Concurrency"
  - "Conflict Resolution"
---

# Chaining Transactions for Effective Concurrency Management in Hardware Transactional Memory

**中文标题：** CHATS：为硬件事务内存串联事务以高效管理并发

**所属 Session：** [Session 6A](index.md) · [MICRO 2024](../index.md)

**作者：** Víctor Nicolás-Conesa, Rubén Titos-Gil, Ricardo Fernández-Pascual, Manuel E. Acacio, Alberto Ros

**来源：** MICRO 2024，pp. 840–855；[DOI](https://doi.org/10.1109/MICRO61859.2024.00067)

## 英文摘要

Hardware Transactional Memory (HTM) offers the opportunity to ease parallel programming. However, driven by hardware limitations, commercial implementations eschew the complexity involved in early sophisticated proposals from academia, and, among other things, opt for simple conflict resolution policies that inevitably increase transaction aborts. To increase thread level parallelism, previous works propose conflict resolution schemes that, instead of aborting, add a second level of speculation consisting in using not-yet-committed data from another transaction. This policy, which we refer to as requester-speculates, has not yet been considered in the context of the kind of best-effort HTM support provided by commercial processors. This work proposes CHAining TransactionS (CHATS), a simple yet effective realization of the requester-speculates conflict resolution policy in which cyclic dependencies between transactions are avoided and the commit ordering respects the dependencies that transactions make once speculative values are communicated. The ultimate result is a best-effort HTM implementation that forces a partial order between transactions in a way that ensures effective utilization of forwarded data and that gets away from the complexity of previous proposals. Simulations using gem5 demonstrate the effectiveness of CHATS in both commercial-like setups and academic state-of-the-art best-effort systems (22% and 16% reduction in execution time, on average, respectively). These improvements are achieved by requiring less than 280 bytes of extra storage.

## 中文摘要

硬件事务内存（HTM）为简化并行编程提供了机会。然而，受硬件限制所驱动，商用实现回避了学术界早期复杂提案所涉及的复杂性，并在诸多方面选择了简单的事务冲突消解策略，而这不可避免地增加了事务中止。为提升线程级并行度，此前工作提出了若干冲突消解方案：不中止事务，而是增加第二层推测——使用另一事务尚未提交的数据。这一策略我们称为“请求方推测”（requester-speculates），但此前尚未在商用处理器所提供的尽力而为（best-effort）型 HTM 支持背景下得到考量。本文提出 CHAining TransactionS（CHATS），一种简单而有效的请求方推测冲突消解策略实现：它避免事务之间形成循环依赖，并让提交顺序遵循事务在传递推测值之后所产生的依赖关系。最终结果是一个尽力而为型 HTM 实现，它以某种方式在事务之间强制偏序，从而确保转发数据得到有效利用，同时摆脱了此前提案的复杂性。基于 gem5 的仿真表明，CHATS 在类商用配置与学术界最先进的尽力而为系统中均有效（执行时间平均分别降低 22% 与 16%）。这些改进所需的额外存储不足 280 字节。

## 英文关键词

hardware transactional memory; conflict resolution; requester-speculates; best-effort HTM; commit ordering

## 中文关键词

硬件事务内存；冲突消解；请求方推测；尽力而为型 HTM；提交定序

[返回 Session 6A](index.md) · [MICRO 2024 主页](../index.md)
