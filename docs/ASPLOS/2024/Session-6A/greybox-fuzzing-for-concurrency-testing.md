---
title: "Greybox Fuzzing for Concurrency Testing"
description: "ASPLOS 2024 · Session 6A · 面向并发测试的灰盒模糊测试"
tags:
  - "ASPLOS2024"
  - "concurrency testing"
  - "greybox fuzzing"
  - "thread interleavings"
---

# Greybox Fuzzing for Concurrency Testing

**中文标题：** 面向并发测试的灰盒模糊测试

**所属 Session：** [Session 6A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Dylan Wolff, Shi Zheng, Gregory J. Duck, Umang Mathur, Abhik Roychoudhury

**来源：** ASPLOS 2024 第 2 卷，pp. 482–498；[DOI](https://doi.org/10.1145/3620665.3640389)

## 英文摘要

Uncovering bugs in concurrent programs is a challenging problem owing to the exponentially large search space of thread interleavings. Past approaches towards concurrency testing are either optimistic — relying on random sampling of these interleavings — or pessimistic — relying on systematic exploration of a reduced (bounded) search space. In this work, we suggest a fresh, pragmatic solution neither focused only on formal, systematic testing, nor solely on unguided sampling or stress-testing approaches. We employ a biased random search which guides exploration towards neighborhoods which will likely expose new behavior. As such it is thematically similar to greybox fuzz testing, which has proven to be an effective technique for finding bugs in sequential programs. To identify new behaviors in the domain of interleavings, we prune and navigate the search space using the “reads-from” relation. Our approach is significantly more efficient at finding bugs per schedule exercised than other state-of-the art concurrency testing tools and approaches. Experiments on widely used concurrency datasets also show that our greybox fuzzing inspired approach gives a strict improvement over a randomized baseline scheduling algorithm in practice via a more uniform exploration of the schedule space. We make our concurrency testing infrastructure “Reads-From Fuzzer” (RFF) available for experimentation and usage by the wider community to aid future research.

## 中文摘要

由于线程交错构成的搜索空间呈指数级巨大，发现并发程序中的缺陷是一项具有挑战性的问题。以往的并发测试方法要么是乐观的——依赖对这些交错的随机采样，要么是悲观的——依赖对缩小（有界）搜索空间的系统性探索。本文提出一种全新的务实方案，既不只关注形式化的系统化测试，也不只关注无引导的采样或压力测试方法。我们采用有偏随机搜索，将探索引导至很可能暴露新行为的邻域。因此，它在主题上与灰盒模糊测试相似，后者已被证明是发现顺序程序中缺陷的有效技术。为了在交错这一领域中识别新行为，我们使用“reads-from”关系对搜索空间进行剪枝与导航。在每执行一个调度所能发现缺陷的效率上，我们的方法显著优于其他最先进的并发测试工具与方法。在广泛使用的并发数据集上的实验还表明，我们受灰盒模糊测试启发的方案在实践中通过更均匀地探索调度空间，相较随机化基线调度算法取得了严格改进。我们将并发测试基础设施“Reads-From Fuzzer”（RFF）公开，供更广泛的社区开展实验与使用，以助力未来研究。

## 英文关键词

concurrency testing ; greybox fuzzing ; thread interleavings ; reads-from relation ; biased random search

## 中文关键词

并发测试；灰盒模糊测试；线程交错；reads-from 关系；有偏随机搜索

[返回 Session 6A](index.md) · [ASPLOS 2024 主页](../index.md)