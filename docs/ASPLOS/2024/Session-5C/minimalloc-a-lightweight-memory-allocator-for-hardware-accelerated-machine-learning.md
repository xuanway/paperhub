---
title: "MiniMalloc: A Lightweight Memory Allocator for Hardware-Accelerated Machine Learning"
description: "ASPLOS 2024 · Session 5C · MiniMalloc：面向硬件加速机器学习的轻量级内存分配器"
tags:
  - "ASPLOS2024"
  - "static memory allocation"
  - "machine learning compiler"
  - "depth-first search"
---

# MiniMalloc: A Lightweight Memory Allocator for Hardware-Accelerated Machine Learning

**中文标题：** MiniMalloc：面向硬件加速机器学习的轻量级内存分配器

**所属 Session：** [Session 5C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Michael D. Moffitt

**来源：** ASPLOS 2024 第 4 卷，pp. 238–252；[DOI](https://doi.org/10.1145/3623278.3624752)

## 英文摘要

We present a new approach to static memory allocation, a key problem that arises in the compilation of machine learning models onto the resources of a specialized hardware accelerator. Our methodology involves a recursive depth-first search that limits exploration to a special class of canonical solutions, dramatically reducing the size of the search space. We also develop a spatial inference technique that exploits this special structure by pruning unpromising partial assignments and backtracking more effectively than otherwise possible. Finally, we introduce a new mechanism capable of detecting and eliminating dominated solutions from consideration. Empirical results demonstrate orders of magnitude improvement in performance as compared to the previous state-of-the-art on many benchmarks, as well as a substantial reduction in library size.

## 中文摘要

我们提出一种新的静态内存分配方法，这是将机器学习模型编译到专用硬件加速器资源上时出现的关键问题。我们的方法采用递归深度优先搜索，将探索限制在一类特殊的规范解上，从而大幅缩小搜索空间。我们还提出一种空间推断技术，利用这一特殊结构剪除无前景的部分赋值，并比原本可能的方式更有效地回溯。最后，我们引入一种新机制，能够检测出被支配的解并将其从考虑中剔除。实证结果表明，在许多基准测试上，相对此前的最先进方法性能提升了数个数量级，同时库体积也大幅减小。

## 英文关键词

static memory allocation ; machine learning compiler ; depth-first search ; search space pruning ; hardware accelerator

## 中文关键词

静态内存分配；机器学习编译器；深度优先搜索；搜索空间剪枝；硬件加速器

[返回 Session 5C](index.md) · [ASPLOS 2024 主页](../index.md)