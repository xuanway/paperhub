---
title: "Polynima - Practical Hybrid Recompilation for Multithreaded Binaries"
description: "EuroSys 2024 · Session L · Polynima：面向多线程二进制的实用混合重编译"
tags:
  - "EuroSys2024"
  - "binary analysis"
  - "binary lifting"
  - "recompilation"
---

# Polynima - Practical Hybrid Recompilation for Multithreaded Binaries

**中文标题：** Polynima：面向多线程二进制的实用混合重编译

**所属 Session：** [Session L](index.md) · [EuroSys 2024](../index.md)

**作者：** Chinmay Deshpande, Fabian Parzefall, Felicitas Hetzelt, Michael Franz（University of California, Irvine）

**来源：** EuroSys 2024，pp. 1126–1141；[DOI](https://doi.org/10.1145/3627703.3650065)

## 英文摘要

The maintenance of software distributed in its binary form can become challenging over time, due to the lack of vendor support or obsolete build environments. This can be costly when dealing with critical security vulnerabilities that are difficult to fix on a binary level. Moreover, advances in compiler technologies of the past decades remain unavailable to the users of such legacy binaries for performing optimizations and transformations. Binary recompilers aim to bridge this divide by "lifting" binary executables to compiler-level intermediate representations (IR) and "lowering" them back again. But, current recompilers fail on that promise as they rely on unsound heuristics or impose high tracing overheads. Crucially, no existing recompiler addresses the specific challenges imposed by multithreaded programs that are ubiquitous in the modern software space. To address these challenges, we present Polynima, a binary recompiler that supports the lifting and recompilation of x86/x64 multithreaded binaries while introducing a moderate 1.23 x slowdown. We propose a hybrid control flow recovery approach that combines the benefits of static and dynamic techniques while providing an efficient strategy to handle unknown paths. Polynima enables the use of the rich LLVM compiler ecosystem to fix and improve legacy multithreaded binaries, which we demonstrate by mitigating a critical synchronization issue in a FTP server binary. We also leverage its functional IR to introduce a novel dynamic analysis to detect implicit synchronization primitives in binaries, which we use to further improve performance of the output. Finally, we evaluate the generality and correctness of Polynima by recompiling a diverse set of real-world, multithreaded binaries and benchmark suites. To our knowledge, Polynima is the first recompiler to be able to do so.

## 中文摘要

以二进制形式分发的软件，其维护工作在长期演进中可能变得十分困难，原因包括缺乏厂商支持或构建环境已经过时。当需要处理难以在二进制层面修复的关键安全漏洞时，这种局面代价高昂。此外，过去数十年间编译器技术的诸多进步，对于这类遗留二进制的使用者而言始终无法用来执行优化与变换。二进制重编译器试图弥合这一隔阂：它们把二进制可执行文件「提升」到编译器级别的中间表示（IR），然后再「下降」回二进制。但是，现有的重编译器未能兑现这一承诺，因为它们依赖于不健全的启发式方法，或者会引入高昂的追踪开销。尤为关键的是，现有任何重编译器都没有处理多线程程序所带来的特有挑战，而多线程程序在当今软件领域无处不在。为应对这些挑战，我们提出 Polynima，这是一个二进制重编译器，支持对 x86/x64 多线程二进制进行提升与重编译，同时只引入 1.23× 的适度性能下降。我们提出一种混合的控制流恢复方法，它结合了静态技术与动态技术各自的优点，同时提供了一种处理未知路径的高效策略。Polynima 使丰富的 LLVM 编译器生态得以用于修复和改进遗留的多线程二进制；我们通过缓解一个 FTP 服务器二进制中的关键同步问题来展示这一点。我们还利用其函数式 IR 引入了一种新的动态分析，用以检测二进制中隐式的同步原语，并用它进一步提升输出代码的性能。最后，我们通过重编译一组多样化的真实世界多线程二进制和基准测试套件，来评估 Polynima 的通用性与正确性。据我们所知，Polynima 是首个能够做到这一点的重编译器。

## 英文关键词

binary analysis; binary lifting; recompilation; multithreaded programs

## 中文关键词

二进制分析；二进制提升；重编译；多线程程序

[返回 Session L](index.md) · [EuroSys 2024 主页](../index.md)
