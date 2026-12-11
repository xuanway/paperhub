---
title: "A Framework for Fine-Grained Program Versioning"
description: "MICRO 2024 · Session 2B · 细粒度程序分版本框架"
tags:
  - "MICRO2024"
  - "Dependence Analysis"
  - "Loop Versioning"
  - "Compilers"
---

# A Framework for Fine-Grained Program Versioning

**中文标题：** 细粒度程序分版本框架

**所属 Session：** [Session 2B](index.md) · [MICRO 2024](../index.md)

**作者：** Yishen Chen, Saman Amarasinghe

**来源：** MICRO 2024，pp. 201–214；[DOI](https://doi.org/10.1109/MICRO61859.2024.00024)

## 英文摘要

Static dependence analysis is critical for optimizations such as vectorization and loop-invariant code motion. However, traditional static dependence analysis is often imprecise, making these optimizations less effective. To address this issue, production compilers use loop versioning to rule out some categories of memory dependencies at run time. However, loop versioning is loop-centric and usually tied to specific optimizations (e.g., loop vectorization), making it less effective for non-loop optimizations such as superword-level parallelism (SLP) vectorization. In this paper, we propose a fine-grained versioning framework to rule out program dependencies at run time. Our framework is general and not tailored to any specific optimizations. To use our system, a client optimization specifies groups of instructions (or loops) whose independence is desired but unprovable statically. In response, our system duplicates the appropriate instructions and guards the original ones with run-time checks to guarantee their independence; if the checks fail, the duplicated instructions execute instead. As a case study, we extended an existing SLP vectorizer with minimal modifications using our framework, resulting in a 1.17× speedup over Clang's vectorizers on TSVC and a 1.51× speedup on PolyBench. In both benchmarks, we encountered programs that could not be vectorized with loop versioning alone. In a second case study, we used our framework to implement a more aggressive variant of redundant load elimination than the one implemented by Clang. Our redundant load elimination results in a 1.012× speedup on the SPEC 2017 Floating Point benchmarks, with the maximum speedup being 1.064×.

## 中文摘要

静态依赖分析对向量化与循环不变量代码外提等优化至关重要。然而，传统的静态依赖分析往往不够精确，使这些优化效果不佳。为解决该问题，生产级编译器采用循环分版本（loop versioning）在运行时排除某些类别的内存依赖。但循环分版本以循环为中心，且通常与特定优化（如循环向量化）绑定，因而对非循环优化（如超字级并行 SLP 向量化）效果有限。本文提出一种细粒度分版本框架，用于在运行时排除程序依赖。该框架具有通用性，并非针对某一特定优化定制。使用本系统时，客户端优化只需指明其希望独立但无法静态证明的指令组（或循环组）；系统随即复制相应指令，并用运行时检查守卫原指令以保证其独立性；若检查失败，则改为执行复制出的指令。作为案例研究，我们用该框架以极小改动扩展了已有的 SLP 向量化器，在 TSVC 上相比 Clang 向量化器取得 1.17× 加速，在 PolyBench 上取得 1.51× 加速；在两个基准中，我们都遇到了仅靠循环分版本无法向量化的程序。第二个案例研究中，我们用该框架实现了一种比 Clang 更激进的冗余加载消除变体，在 SPEC 2017 浮点基准上取得 1.012× 加速，最高加速达 1.064×。

## 英文关键词

static dependence analysis; loop versioning; superword-level parallelism; run-time checks; redundant load elimination

## 中文关键词

静态依赖分析；循环分版本；超字级并行；运行时检查；冗余加载消除

[返回 Session 2B](index.md) · [MICRO 2024 主页](../index.md)
