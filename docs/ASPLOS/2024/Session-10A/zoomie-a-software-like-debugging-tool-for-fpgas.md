---
title: "Zoomie: A Software-like Debugging Tool for FPGAs"
description: "ASPLOS 2024 · Session 10A · Zoomie：一种类软件的 FPGA 调试工具"
tags:
  - "ASPLOS2024"
  - "FPGA prototyping"
  - "incremental compilation"
  - "debugging"
---

# Zoomie: A Software-like Debugging Tool for FPGAs

**中文标题：** Zoomie：一种类软件的 FPGA 调试工具

**所属 Session：** [Session 10A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Tianrui Wei, Kevin Laeufer, Katie Lim, Jerry Zhao, Koushik Sen, Jonathan Balkind, Krste Asanovic

**来源：** ASPLOS 2024 第 3 卷，pp. 1048–1062；[DOI](https://doi.org/10.1145/3620666.3651356)

## 英文摘要

FPGA prototyping has long been an indispensable technique in pre-silicon verification as well as enabling early-stage software development. FPGAs themselves have also gained popularity as hardware accelerators deployed in datacenters. However, FPGA development brings a plethora of problems. These issues constitute a high barrier towards mass adoption of agile development surrounding FPGA-based projects. To address these problems, we have built Zoomie for fast incremental compilation, reusing verification infrastructure, and a software-inspired approach towards open-source emulation. We show that Zoomie achieves 18× speedup over the vendor toolchain in incremental compilation time for million-gate designs. At the same time, Zoomie also provides a software-like debugging experience with breakpoints, stepping the design, and forcing values in a running design.

## 中文摘要

长期以来，FPGA 原型验证一直是硅前验证以及支持早期软件开发不可或缺的技术。FPGA 本身作为部署在数据中心的硬件加速器也日益流行。然而，FPGA 开发带来了诸多问题。这些问题构成了围绕基于 FPGA 的项目开展敏捷开发并实现大规模普及的高门槛。为解决这些问题，我们构建了 Zoomie，用于快速增量编译、复用验证基础设施，并提供一种受软件启发的开源仿真方法。我们表明，对于百万门级设计，Zoomie 在增量编译时间上比厂商工具链快 18×。同时，Zoomie 还提供了类软件的调试体验，支持断点、单步执行设计以及在运行中的设计里强制赋值。

## 英文关键词

FPGA prototyping ; incremental compilation ; debugging ; open-source emulation ; hardware verification

## 中文关键词

FPGA 原型验证；增量编译；调试；开源仿真；硬件验证

[返回 Session 10A](index.md) · [ASPLOS 2024 主页](../index.md)