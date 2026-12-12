---
title: "Enforcing C/C++ Type and Scope at Runtime for Control-Flow and Data-Flow Integrity"
description: "ASPLOS 2024 · Session 3B · 在运行时强制 C/C++ 类型与作用域以实现控制流与数据流完整性"
tags:
  - "ASPLOS2024"
  - "control-flow integrity"
  - "data-flow integrity"
  - "pointer authentication"
---

# Enforcing C/C++ Type and Scope at Runtime for Control-Flow and Data-Flow Integrity

**中文标题：** 在运行时强制 C/C++ 类型与作用域以实现控制流与数据流完整性

**所属 Session：** [Session 3B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Mohannad Ismail, Christopher Jelesnianski, Yeongjin Jang, Changwoo Min, Wenjie Xiong

**来源：** ASPLOS 2024 第 3 卷，pp. 283–300；[DOI](https://doi.org/10.1145/3620666.3651342)

## 英文摘要

Control-flow hijacking and data-oriented attacks are becoming more sophisticated. These attacks, especially data-oriented attacks, can result in critical security threats, such as leaking an SSL key. Data-oriented attacks are hard to defend against with acceptable performance due to the sheer amount of data pointers present. The root cause of such attacks is using pointers in unintended ways; fundamentally, these attacks rely on abusing pointers to violate the original scope they were used in or the original types that they were declared as. This paper proposes Scope Type Integrity (STI), a new defense policy that enforces all pointers (both code and data pointers) to conform to the original programmer’s intent, as well as Runtime Scope Type Integrity (RSTI) mechanisms to enforce STI at runtime leveraging ARM Pointer Authentication. STI gathers information about the scope, type, and permissions of pointers. This information is then leveraged by RSTI to ensure pointers are legitimately utilized at runtime. We implemented three defense mechanisms of RSTI, with varying levels of security and performance tradeoffs to showcase the versatility of RSTI. We employ these three variants on a variety of benchmarks and real-world applications for a full security and performance evaluation of these mechanisms. Our results show that they have overheads of 5.29%, 2.97%, and 11.12%, respectively.

## 中文摘要

控制流劫持与面向数据的攻击正变得愈发复杂。这些攻击，尤其是面向数据的攻击，可能导致严重的安全威胁，例如泄露 SSL 密钥。由于存在海量数据指针，面向数据的攻击很难在可接受的性能开销下得到防御。此类攻击的根因是以非预期方式使用指针；从根本上说，这些攻击依赖滥用指针，以违反其原本使用的原始作用域或其声明时的原始类型。本文提出作用域类型完整性（Scope Type Integrity, STI），一种新的防御策略，强制所有指针（代码指针与数据指针）符合原程序员的意图，并提出运行时作用域类型完整性（Runtime Scope Type Integrity, RSTI）机制，借助 ARM 指针认证在运行时强制执行 STI。STI 收集关于指针的作用域、类型与权限的信息。这些信息随后被 RSTI 利用，以确保指针在运行时被合法使用。我们实现了 RSTI 的三种防御机制，具有不同级别的安全性与性能权衡，以展示 RSTI 的多功能性。我们在多种基准测试与真实世界应用上部署了这三种变体，以对这些机制进行完整的安全性与性能评估。结果表明，它们的开销分别为 5.29%、2.97% 与 11.12%。

## 英文关键词

control-flow integrity ; data-flow integrity ; pointer authentication ; type safety ; memory safety

## 中文关键词

控制流完整性；数据流完整性；指针认证；类型安全；内存安全

[返回 Session 3B](index.md) · [ASPLOS 2024 主页](../index.md)