---
title: "An Optimizing Framework on MLIR for Efficient FPGA-based Accelerator Generation"
description: "HPCA 2024 · Reconfigurable Architecture & FPGA"
tags:
  - "HPCA2024"
  - "Reconfigurable Architecture & FPGA"
---

# An Optimizing Framework on MLIR for Efficient FPGA-based Accelerator Generation

**作者：** Weichuang Zhang, Jieru Zhao, Guan Shen, Quan Chen, Chen Chen, Minyi Guo（Department of Computer Science and Engineering, Shanghai Jiao Tong University）

**会议：** HPCA 2024，pp. 75–90；[DOI](https://doi.org/10.1109/HPCA57654.2024.00017)

---

## 中文标题

面向高效 FPGA 加速器生成的 MLIR 优化框架

## 英文摘要

With the increasing demand for computing capability given limited resource and power budgets, it is prominent to deploy applications to customized accelerators like FPGAs. However, FPGA programming is non-trivial. Although existing high-level synthesis (HLS) tools improve productivity to a certain extent, they are limited in scope and capability to support sufficient FPGA-oriented transformations and optimizations.

This paper focuses on FPGA-based accelerators and proposes POM, an end-to-end optimizing framework built on multi-level intermediate representation (MLIR). POM has several features which demonstrate its scope and capability of performance optimization. First, most HLS tools depend exclusively on a single-level IR like LLVM IR to perform all the optimizations, introducing excessive information into the IR and making debugging an arduous task. In contrast, POM explicitly introduces three layers of IR to perform operations at suitable abstraction levels, streamlining the implementation and debugging process and exhibiting better flexibility, extensibility, and systematicness. Second, POM integrates the polyhedral model into MLIR and hence enables advanced dependence analysis and a wide range of FPGA-oriented loop transformations. By representing nested loops with integer sets and maps at suitable IR, loop transformations can be conducted conveniently through a series of manipulations on polyhedral semantics. Finally, to further relieve design effort, POM is equipped with a user-friendly programming interface (DSL) that allows a concise description of computation and includes a rich collection of scheduling primitives. An automatic design space exploration (DSE) engine is also provided to search for high-performance optimization schemes efficiently and generate optimized accelerators automatically. Experimental results show that POM achieves a 6.46× average speedup on typical benchmark suites and a 6.06× average speedup on real-world applications compared to the state-of-the-art.

## 中文摘要

在资源与功耗预算受限而算力需求持续增长的情况下，将应用部署到 FPGA 等定制加速器上具有重要意义。然而，FPGA 编程并非易事。现有高层次综合（HLS）工具虽在一定程度上提升了生产力，但其支持 FPGA 专用变换与优化的范围与能力仍然有限。

本文聚焦基于 FPGA 的加速器，提出 POM——一个构建于多级中间表示（MLIR）之上的端到端优化框架。POM 具备若干特性，体现了其在性能优化上的范围与能力。第一，多数 HLS 工具仅依赖单一层级 IR（如 LLVM IR）完成全部优化，导致 IR 中信息冗余，调试困难。相比之下，POM 显式引入三层 IR，在合适的抽象层次上执行操作，从而简化实现与调试流程，并具备更好的灵活性、可扩展性与系统性。第二，POM 将多面体模型集成进 MLIR，从而实现先进的依赖分析与丰富的 FPGA 专用循环变换。通过在合适的 IR 上用整数集与映射表示嵌套循环，可借助一系列多面体语义操作便捷地完成循环变换。最后，为进一步减轻设计负担，POM 提供了易用的编程接口（DSL），可简洁描述计算，并包含丰富的调度原语；同时配备自动设计空间探索（DSE）引擎，以高效搜索高性能优化方案并自动生成优化后的加速器。实验结果表明，相比当前最先进的工作，POM 在典型基准集上取得 6.46× 的平均加速，在真实应用上取得 6.06× 的平均加速。

## 英文关键词

MLIR; high-level synthesis; FPGA; polyhedral model; design space exploration

## 中文关键词

MLIR；高层次综合；FPGA；多面体模型；设计空间探索

[返回 Session 1B](index.md) · [HPCA 2024 主页](../index.md)
