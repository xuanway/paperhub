---
title: "KaMPIng: Flexible and (Near) Zero-Overhead C++ Bindings for MPI"
description: "SC 2024 · Parallel Programming Frameworks, Libraries and Runtimes · KaMPIng：灵活且（近乎）零开销的 MPI C++ 绑定"
tags:
  - "SC2024"
  - "Distributed Computing"
  - "Heterogeneous Computing"
  - "Programming Frameworks and System Software"
---

# KaMPIng: Flexible and (Near) Zero-Overhead C++ Bindings for MPI

**中文标题：** KaMPIng：灵活且（近乎）零开销的 MPI C++ 绑定

**所属 Session：** [Parallel Programming Frameworks, Libraries and Runtimes](index.md) · [SC 2024](../index.md)

**作者：** Tim N. Uhl, Matthias Schimek, Lukas Hübner, Demian Hespe, Florian Kurpicz, Daniel Seemaier, Christoph Stelz, Peter Sanders

**来源：** SC 2024，pp. 689–709；[DOI](https://doi.org/10.1109/SC41406.2024.00050)

## 英文摘要

The Message-Passing Interface (MPI) and C++ form the backbone of high-performance computing, but MPI only provides C and Fortran bindings. While this offers great language interoperability, high-level programming languages like C++ make software development quicker and less error-prone. We propose novel C++ language bindings that cover all abstraction levels from low-level MPI calls to convenient STL-style bindings, where most parameters are inferred from a small subset of parameters, by bringing named parameters to C++. This enables rapid prototyping and fine-tuning runtime behavior and memory management. A flexible type system and additional safety guarantees help to prevent programming errors. By exploiting C++’s template metaprogramming capabilities, this has (near) zero overhead, as only required code paths are generated at compile time. We demonstrate that our library is a strong foundation for a future distributed standard library using multiple application benchmarks, ranging from text-book sorting algorithms to phylogenetic interference.

## 中文摘要

消息传递接口（MPI）与 C++ 共同构成高性能计算的骨干，但 MPI 仅提供 C 和 Fortran 绑定。虽然这带来了良好的语言互操作性，但像 C++ 这样的高级编程语言能让软件开发更快速、更少出错。我们提出新颖的 C++ 语言绑定，涵盖从底层 MPI 调用到便捷的 STL 风格绑定的所有抽象层次，其中大多数参数可通过将具名参数引入 C++ 而由一小部分参数推断得出。这支持快速原型设计，并可精细调优运行时行为与内存管理。灵活的类型系统与额外的安全保证有助于防止编程错误。通过利用 C++ 的模板元编程能力，该方案具有（近乎）零开销，因为编译期只生成所需的代码路径。我们借助多个应用基准测试（从教科书式排序算法到系统发育干扰）证明，我们的库是未来分布式标准库的坚实基础。

## 英文关键词

Message passing, Parallel programming, Software libraries, Distributed computing, C++

## 中文关键词

消息传递；并行编程；软件库；分布式计算；C++

[返回 Parallel Programming Frameworks, Libraries and Runtimes](index.md) · [SC 2024 主页](../index.md)
