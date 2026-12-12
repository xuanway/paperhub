---
title: "Validating Database System Isolation Level Implementations with Version Certificate Recovery"
description: "EuroSys 2024 · Session H · 通过版本证书恢复验证数据库系统隔离级别的实现"
tags:
  - "EuroSys2024"
  - "Isolation levels"
  - "Transaction isolation"
  - "Serializability"
---

# Validating Database System Isolation Level Implementations with Version Certificate Recovery

**中文标题：** 通过版本证书恢复验证数据库系统隔离级别的实现

**所属 Session：** [Session H](index.md) · [EuroSys 2024](../index.md)

**作者：** Jack Clark, Alastair F. Donaldson, John Wickerson（Imperial College London）；Manuel Rigger（National University of Singapore）

**来源：** EuroSys 2024，pp. 754–768；[DOI](https://doi.org/10.1145/3627703.3650080)

**获奖：** EuroSys 2024 **Best Paper Award**

## 英文摘要

Transactions are a key feature of database systems and isolation levels specify the behavior of concurrently executing transactions. Ensuring their correct behavior is crucial. Recently, many isolation anomalies have been found in production database systems. Checkers can be used to validate that a particular execution conforms to a desired isolation level. However, state-of-the-art checkers cannot handle predicate operations, which are both common in real-world workloads and essential for distinguishing between the repeatable read and serializable isolation levels. In thiswork, we address this issue by proposing an efficient white-box checker, Emme. Our key idea is to use information that is easily provided by database systems to efficiently check the isolation level of a given transaction history. We present version certificate recovery, a method of recovering the version order and each operation's version from the database system under test. For efficiency, we also propose the concept of an expected serialization order, which obviates the need to define and recover a version certificate for many serializable concurrency control protocols. We have implemented version certificate recovery for three widely used database systems--PostgreSQL, CockroachDB, and TiDB. We demonstrate that Emme is 1.2-3.6× faster than Elle, a state-of-the-art checker. Using the expected serialization order, we obtain a further speedup of 34-430× compared to Emme when checking histories containing predicate operations. We show that our approach can identify invalid histories that cannot be detected by Elle and also show that it can find realistic bugs purposely introduced by an engineer.

## 中文摘要

事务是数据库系统的关键特性，隔离级别规定了并发执行的事务的行为。确保其行为正确至关重要。近来，在生产环境的数据库系统中已经发现了许多隔离性异常。检查器（checker）可用于验证某次具体执行是否符合所期望的隔离级别。然而，现有最先进的检查器无法处理谓词操作（predicate operations），而谓词操作既在真实工作负载中十分常见，也是区分可重复读（repeatable read）与可串行化（serializable）隔离级别的关键所在。本文通过提出一种高效的白盒检查器 Emme 来解决这一问题。我们的核心思想是利用数据库系统易于提供的信息，来高效地检查给定事务历史的隔离级别。我们提出版本证书恢复（version certificate recovery），一种从被测数据库系统中恢复版本顺序以及每个操作所对应版本的方法。为了提升效率，我们还提出期望串行化顺序（expected serialization order）这一概念，对于许多可串行化的并发控制协议而言，它免去了定义和恢复版本证书的需要。我们为三种广泛使用的数据库系统——PostgreSQL、CockroachDB 和 TiDB——实现了版本证书恢复。我们证明 Emme 比最先进的检查器 Elle 快 1.2-3.6×。在检查包含谓词操作的历史时，借助期望串行化顺序，我们相对 Emme 又获得了 34-430× 的进一步加速。我们展示了本方法能够识别出 Elle 无法检测的非法历史，并且能够发现由工程师有意引入的真实缺陷。

## 英文关键词

Isolation levels; Transaction isolation; Serializability; Version certificate recovery; Database testing

## 中文关键词

隔离级别；事务隔离；可串行化；版本证书恢复；数据库测试

> 原论文未提供 Keywords 字段，以上 5 个关键词依摘要内容选取。

[返回 Session H](index.md) · [EuroSys 2024 主页](../index.md)
