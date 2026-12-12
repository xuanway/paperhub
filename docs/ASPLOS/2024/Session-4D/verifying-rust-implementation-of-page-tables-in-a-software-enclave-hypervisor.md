---
title: "Verifying Rust Implementation of Page Tables in a Software Enclave Hypervisor"
description: "ASPLOS 2024 · Session 4D · 验证软件 enclave hypervisor 中页表的 Rust 实现"
tags:
  - "ASPLOS2024"
  - "Formal verification"
  - "Rust"
  - "trusted execution environments"
---

# Verifying Rust Implementation of Page Tables in a Software Enclave Hypervisor

**中文标题：** 验证软件 enclave hypervisor 中页表的 Rust 实现

**所属 Session：** [Session 4D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Zhenyang Dai, Shuang Liu, Vilhelm Sjoberg, Xupeng Li, Yu Chen, Wenhao Wang, Yuekai Jia, Sean Noble Anderson, Laila Elbeheiry, Shubham Sondhi, Yu Zhang, Zhaozhong Ni, Shoumeng Yan, Ronghui Gu, Zhengyu He

**来源：** ASPLOS 2024 第 2 卷，pp. 1218–1232；[DOI](https://doi.org/10.1145/3620665.3640398)

## 英文摘要

As trusted execution environments (TEE) have become the corner stone for secure cloud computing, it is critical that they are reliable and enforce proper isolation, of which a key ingredient is spatial isolation. Many TEEs are implemented in software such as hypervisors for flexibility, and in a memory-safe language, namely Rust to alleviate potential memory bugs. Still, even if memory bugs are absent from the TEE, it may contain semantic errors such as mis-configurations in its memory subsystem which breaks spatial isolation. In this paper, we present the verification of the memory subsystem of a software TEE in Rust, namely HyperEnclave. We prove spatial isolation for the secure enclave though correct configuration of page tables for an early prototype of HyperEnclave. To formally model Rust code, we introduce a lightweight formal semantics for the Mid-level intermediate representation (MIR) of Rust. To make verification scalable for such a complex system, we incorporate the MIR semantics with a layered proof framework.

## 中文摘要

随着可信执行环境（TEE）成为安全云计算的基石，它们必须是可靠的并强制实施恰当的隔离，其中一个关键要素是空间隔离。许多 TEE 以软件形式（如 hypervisor）实现以获得灵活性，并采用内存安全语言即 Rust 编写，以缓解潜在的内存错误。然而，即使 TEE 中不存在内存错误，它仍可能包含语义错误，例如其内存子系统中的错误配置会破坏空间隔离。本文给出对一个用 Rust 编写的软件 TEE——HyperEnclave——的内存子系统的验证。我们通过对 HyperEnclave 早期原型中页表的正确配置，证明了安全 enclave 的空间隔离。为了形式化建模 Rust 代码，我们为 Rust 的中级中间表示（Mid-level intermediate representation，MIR）引入了一种轻量级形式化语义。为使验证对如此复杂的系统具有可扩展性，我们将 MIR 语义与分层证明框架相结合。

## 英文关键词

Formal verification ; Rust ; trusted execution environments ; extended page tables

## 中文关键词

形式化验证；Rust；可信执行环境；扩展页表

[返回 Session 4D](index.md) · [ASPLOS 2024 主页](../index.md)