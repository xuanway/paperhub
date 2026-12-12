---
title: "Getting a Handle on Unmanaged Memory"
description: "ASPLOS 2024 · Session 5C · 为非托管内存引入句柄"
tags:
  - "ASPLOS2024"
  - "unmanaged languages"
  - "memory fragmentation"
  - "handles"
---

# Getting a Handle on Unmanaged Memory

**中文标题：** 为非托管内存引入句柄

**所属 Session：** [Session 5C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Nick Wanninger, Tommy McMichen, Simone Campanoni, Peter Dinda

**来源：** ASPLOS 2024 第 3 卷，pp. 448–463；[DOI](https://doi.org/10.1145/3620666.3651326)

## 英文摘要

The inability to relocate objects in unmanaged languages brings with it a menagerie of problems. Perhaps the most impactful is memory fragmentation, which has long plagued applications such as databases and web servers. These issues either fester or require Herculean programmer effort to address on a per-application basis because, in general, heap objects cannot be moved in unmanaged languages. In contrast, managed languages like C# cleanly address fragmentation through the use of compacting garbage collection techniques built upon heap object movement. In this work, we bridge this gap between unmanaged and managed languages through the use of handles, a level of indirection allowing heap object movement. Handles open the door to seamlessly employing runtime features from managed languages in existing, unmodified code written in unmanaged languages. We describe a new compiler and runtime system, ALASKA, that acts as a drop-in replacement for malloc. Without any programmer effort, the ALASKA compiler transforms pointer-based code to utilize handles, with optimizations to minimize performance impact. A codesigned runtime system manages this new level of indirection and exploits heap object movement via an extensible service interface. We investigate the overheads of ALASKA on large benchmarks and applications spanning multiple domains. To show the power and extensibility of handles, we use ALASKA to eliminate fragmentation on the heap through defragmentation, reducing memory usage by up to 40% in Redis.

## 中文摘要

在非托管语言中无法重定位对象，由此带来一系列问题。其中影响最大的也许是内存碎片，它长期困扰着数据库和 Web 服务器等应用。由于在非托管语言中堆对象通常无法移动，这些问题要么被搁置，要么需要程序员付出极大的努力逐应用解决。相比之下，C# 等托管语言借助以堆对象移动为基础的压缩式垃圾回收技术，干净地解决了碎片问题。本文通过使用句柄（一种允许堆对象移动的间接层）弥合了非托管语言与托管语言之间的这一鸿沟。句柄为在现有的、未经修改的非托管语言代码中无缝引入托管语言的运行时特性打开了大门。我们描述了一个新的编译器与运行时系统 ALASKA，它可作为 malloc 的直接替代。无需程序员付出任何精力，ALASKA 编译器即可把基于指针的代码转换为使用句柄的代码，并通过优化将性能影响降到最低。与之协同设计的运行时系统负责管理这一新的间接层，并通过可扩展的服务接口利用堆对象移动。我们在跨越多个领域的大型基准测试与应用上考察了 ALASKA 的开销。为展示句柄的强大能力与可扩展性，我们用 ALASKA 通过碎片整理消除堆上的碎片，在 Redis 中将内存使用量最多降低 40%。

## 英文关键词

unmanaged languages ; memory fragmentation ; handles ; heap object movement ; defragmentation

## 中文关键词

非托管语言；内存碎片；句柄；堆对象移动；碎片整理

[返回 Session 5C](index.md) · [ASPLOS 2024 主页](../index.md)