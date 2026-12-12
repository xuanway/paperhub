---
title: "Flexible Non-intrusive Dynamic Instrumentation for WebAssembly"
description: "ASPLOS 2024 · Session 3A · WebAssembly 的灵活非侵入式动态插桩"
tags:
  - "ASPLOS2024"
  - "WebAssembly"
  - "dynamic instrumentation"
  - "managed runtime"
---

# Flexible Non-intrusive Dynamic Instrumentation for WebAssembly

**中文标题：** WebAssembly 的灵活非侵入式动态插桩

**所属 Session：** [Session 3A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Ben L. Titzer, Elizabeth Gilbert, Bradley Wei Jie Teo, Yash Anand, Kazuyuki Takayama, Heather Miller

**来源：** ASPLOS 2024 第 3 卷，pp. 398–415；[DOI](https://doi.org/10.1145/3620666.3651338)

## 英文摘要

A key strength of managed runtimes over hardware is the ability to gain detailed insight into the dynamic execution of programs with instrumentation. Analyses such as code coverage, execution frequency, tracing, and debugging, are all made easier in a virtual setting. As a portable, low-level bytecode, WebAssembly offers inexpensive in-process sandboxing with high performance. Yet to date, Wasm engines have not offered much insight into executing programs, supporting at best bytecode-level stepping and basic source maps, but no instrumentation capabilities. In this paper, we show the first non-intrusive dynamic instrumentation system for WebAssembly in the open-source Wizard Research Engine. Our innovative design offers a flexible, complete hierarchy of instrumentation primitives that support building highlevel, complex analyses in terms of low-level, programmable probes. In contrast to emulation or machine code instrumentation, injecting probes at the bytecode level increases expressiveness and vastly simplifies the implementation by reusing the engine’s JIT compiler, interpreter, and deoptimization mechanism rather than building new ones. Wizard supports both dynamic instrumentation insertion and removal while providing consistency guarantees, which is key to composing multiple analyses without interference. We detail a fully-featured implementation in a high-performance https://github.com/titzer/wizard-engine multi-tier Wasm engine, show novel optimizations specifically designed to minimize instrumentation overhead, and evaluate performance characteristics under load from various analyses. This design is well-suited for production engine adoption as probes can be implemented to have no impact on production performance when not in use.

## 中文摘要

相比于硬件，托管运行时的一大关键优势在于能够通过插桩获得对程序动态执行的细致洞察。诸如代码覆盖率、执行频次、跟踪与调试等分析，在虚拟化环境中都变得更加容易。作为一种可移植的低层字节码，WebAssembly 提供了廉价且高性能的进程内沙箱。然而迄今为止，Wasm 引擎并未对执行中的程序提供多少洞察，最多只支持字节码级单步执行与基本的源映射，而不具备插桩能力。在本文中，我们展示了开源 Wizard 研究引擎中第一个面向 WebAssembly 的非侵入式动态插桩系统。我们创新的设计提供了一套灵活、完整的插桩原语层次结构，支持以低层可编程探针来构建高层、复杂的分析。与仿真或机器码插桩相比，在字节码层面注入探针提升了表达能力，并通过复用引擎的 JIT 编译器、解释器与反优化机制而非重新构建它们，极大地简化了实现。Wizard 同时支持动态插桩的插入与移除，并提供一致性保证，这对于组合多个互不干扰的分析至关重要。我们详细描述了在高性能多层级 Wasm 引擎 https://github.com/titzer/wizard-engine 中的一个功能完备的实现，展示了专门为最小化插桩开销而设计的新颖优化，并评估了在多种分析负载下的性能特征。该设计非常适合在生产引擎中采用，因为探针可被实现为在不使用时对生产性能没有任何影响。

## 英文关键词

WebAssembly ; dynamic instrumentation ; managed runtime ; JIT compiler ; deoptimization

## 中文关键词

WebAssembly；动态插桩；托管运行时；JIT 编译器；反优化

[返回 Session 3A](index.md) · [ASPLOS 2024 主页](../index.md)