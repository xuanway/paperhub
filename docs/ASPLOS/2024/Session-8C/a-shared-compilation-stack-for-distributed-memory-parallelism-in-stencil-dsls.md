---
title: "A shared compilation stack for distributed-memory parallelism in stencil DSLs"
description: "ASPLOS 2024 · Session 8C · 面向模板 DSL 分布式内存并行性的共享编译栈"
tags:
  - "ASPLOS2024"
  - "message passing"
  - "MPI"
  - "MLIR"
---

# A shared compilation stack for distributed-memory parallelism in stencil DSLs

**中文标题：** 面向模板 DSL 分布式内存并行性的共享编译栈

**所属 Session：** [Session 8C](index.md) · [ASPLOS 2024](../index.md)

**作者：** George Bisbas, Anton Lydike, Emilien Bauer, Nick Brown, Mathieu Fehr, Lawrence Mitchell, Gabriel Rodriguez-Canal, Maurice Jamieson, Paul H J Kelly, Michel Steuwer, Tobias Grosser

**来源：** ASPLOS 2024 第 3 卷，pp. 38–56；[DOI](https://doi.org/10.1145/3620666.3651344)

## 英文摘要

Domain Specific Languages (DSLs) increase programmer productivity and provide high performance. Their targeted abstractions allow scientists to express problems at a high level, providing rich details that optimizing compilers can exploit to target current- and next-generation supercomputers. The convenience and performance of DSLs come with significant development and maintenance costs. The siloed design of DSL compilers and the resulting inability to benefit from shared infrastructure cause uncertainties around longevity and the adoption of DSLs at scale. By tailoring the broadly-adopted MLIR compiler framework to HPC, we bring the same synergies that the machine learning community already exploits across their DSLs (e.g. Tensorflow, PyTorch) to the finite-difference stencil HPC community. We introduce new HPC-specific abstractions for message passing targeting distributed stencil computations. We demonstrate the sharing of common components across three distinct HPC stencil-DSL compilers: Devito, PSyclone, and the Open Earth Compiler, showing that our framework generates high-performance executables based upon a shared compiler ecosystem.

## 中文摘要

领域特定语言（DSL）提高了程序员生产力并提供高性能。它们有针对性的抽象让科学家能够在高层表达问题，提供丰富的细节，使优化编译器能够加以利用以针对当前和下一代超级计算机。DSL 的便利性与性能伴随着显著的开发与维护成本。DSL 编译器各自为政的设计，以及由此导致无法受益于共享基础设施，给 DSL 的长期可持续性和大规模采用带来了不确定性。通过将广泛采用的 MLIR 编译框架裁剪适配到 HPC，我们把机器学习社区已在其 DSL（例如 Tensorflow、PyTorch）之间利用的协同效应带给了有限差分模板 HPC 社区。我们为面向分布式模板计算的消息传递引入了新的 HPC 专用抽象。我们展示了在三个不同的 HPC 模板 DSL 编译器——Devito、PSyclone 和 Open Earth Compiler——之间共享公共组件，表明我们的框架能够基于共享的编译器生态生成高性能可执行程序。

## 英文关键词

message passing ; MPI ; MLIR ; SSA ; domain-specific languages ; intermediate representations ; stencil computations

## 中文关键词

消息传递；MPI；MLIR；SSA；领域特定语言；中间表示；模板计算

[返回 Session 8C](index.md) · [ASPLOS 2024 主页](../index.md)