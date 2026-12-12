---
title: "RPG^2: Robust Profile-Guided Runtime Prefetch Generation"
description: "ASPLOS 2024 · Session 8A · RPG^2：鲁棒的剖析引导运行时预取生成"
tags:
  - "ASPLOS2024"
  - "data cache prefetching"
  - "profile-guided optimization"
  - "runtime tuning"
---

# RPG^2: Robust Profile-Guided Runtime Prefetch Generation

**中文标题：** RPG^2：鲁棒的剖析引导运行时预取生成

**所属 Session：** [Session 8A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Yuxuan Zhang, Nathan Sobotka, Soyoon Park, Saba Jamilan, Tanvir Ahmed Khan, Baris Kasikci, Gilles A Pokam, Heiner Litz, Joseph Devietti

**来源：** ASPLOS 2024 第 2 卷，pp. 999–1013；[DOI](https://doi.org/10.1145/3620665.3640396)

## 英文摘要

Data cache prefetching is a well-established optimization to overcome the limits of the cache hierarchy and keep the processor pipeline fed with data. In principle, accurate, well-timed prefetches can sidestep the majority of cache misses and dramatically improve performance. In practice, however, it is challenging to identify which data to prefetch and when to do so. In particular, data can be easily requested too early, causing eviction of useful data from the cache, or requested too late, failing to avoid cache misses. Competition for limited off-chip memory bandwidth must also be balanced between prefetches and a program’s regular “demand” accesses. Due to these challenges, prefetching can both help and hurt performance, and the outcome can depend on program structure, decisions about what to prefetch and when to do it, and, as we demonstrate in a series of experiments, program input, processor microarchitecture, and their interaction as well. To try to meet these challenges, we have designed the RPG2 system for online prefetch injection and tuning. RPG2 is a pure-software system that operates on running C/C++ programs, profiling them, injecting prefetch instructions, and then tuning those prefetches to maximize performance. Across dozens of inputs, we find that RPG2 can provide speedups of up to 2.15×, comparable to the best profile-guided prefetching compilers, but can also respond when prefetching ends up being harmful and roll back to the original code – something that static compilers cannot. RPG2 improves prefetching robustness by preserving its performance benefits, while avoiding slowdowns.

## 中文摘要

数据缓存预取是一种成熟的优化手段，用于克服缓存层次的限制并使处理器流水线持续获得数据。原则上，精确且时机恰当的预取可以规避大多数缓存缺失并大幅提升性能。但在实践中，识别哪些数据需要预取以及何时预取颇具挑战性。特别是，数据可能被过早请求，导致有用数据被从缓存中逐出；也可能被过晚请求，无法避免缓存缺失。有限的片外内存带宽还必须在预取与程序常规的“需求”访问之间取得平衡。由于这些挑战，预取既可能帮助也可能损害性能，而结果取决于程序结构、关于预取什么以及何时预取的决策，以及（正如我们在系列实验中所展示的）程序输入、处理器微架构及其相互作用。为应对这些挑战，我们设计了 RPG2 系统，用于在线预取注入与调优。RPG2 是一个纯软件系统，作用于运行中的 C/C++ 程序，对其进行分析（profiling）、注入预取指令，然后对这些预取进行调优以最大化性能。在数十种输入上，我们发现 RPG2 可提供最高 2.15× 的加速，与最佳的剖析引导预取编译器相当；但当预取最终有害时它也能做出响应，回滚到原始代码——这是静态编译器无法做到的。RPG2 通过保留其性能收益并避免性能下降，提升了预取的鲁棒性。

## 英文关键词

data cache prefetching ; profile-guided optimization ; runtime tuning ; prefetch injection ; robustness

## 中文关键词

数据缓存预取；剖析引导优化；运行时调优；预取注入；鲁棒性

[返回 Session 8A](index.md) · [ASPLOS 2024 主页](../index.md)