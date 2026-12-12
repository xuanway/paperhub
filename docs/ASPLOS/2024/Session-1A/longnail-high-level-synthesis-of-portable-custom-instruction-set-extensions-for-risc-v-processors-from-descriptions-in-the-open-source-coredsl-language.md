---
title: "Longnail: High-Level Synthesis of Portable Custom Instruction Set Extensions for RISC-V Processors from Descriptions in the Open-Source CoreDSL Language"
description: "ASPLOS 2024 · Session 1A · Longnail：从开源 CoreDSL 语言描述出发为 RISC-V 处理器高层次综合可移植定制指令集扩展"
tags:
  - "ASPLOS2024"
  - "RISC-V"
  - "instruction set architecture extensions (ISAX)"
  - "high-level synthesis"
---

# Longnail: High-Level Synthesis of Portable Custom Instruction Set Extensions for RISC-V Processors from Descriptions in the Open-Source CoreDSL Language

**中文标题：** Longnail：从开源 CoreDSL 语言描述出发为 RISC-V 处理器高层次综合可移植定制指令集扩展

**所属 Session：** [Session 1A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Julian Oppermann, Brindusa Mihaela Damian-Kosterhon, Florian Meisel, Tammo Mürmann, Eyck Jentzsch, Andreas Koch

**来源：** ASPLOS 2024 第 3 卷，pp. 591–606；[DOI](https://doi.org/10.1145/3620666.3651375)

## 英文摘要

In the RISC-V ecosystem, custom instruction set architecture extensions (ISAX) are an energy-efficient and cost-effective way to accelerate modern embedded workloads. However, exploring different combinations of base cores and ISAXes for a specific application requires automation and a level of portability across microarchitectures that is not provided by existing approaches. To that end, we present an end-to-end flow for ISAX specification, generation, and integration into a number of host cores having a range of different microarchitectures. For ISAX specification, we propose CoreDSL, a novel behavioral architecture description language that is concise, easy to learn, and open source. Hardware generation is handled by Longnail, a domain-specific high-level synthesis tool that compiles CoreDSL specifications into hardware modules compatible with the recently introduced SCAIE-V extension interface, which we rely on for automatic integration into the host cores. We demonstrate our tooling by generating ISAXes using a mix of features, including complex multi-cycle computations, memory accesses, branch instructions, custom registers, and decoupled execution across four embedded cores and evaluate the quality of results on a 22nm ASIC process.

## 中文摘要

在 RISC-V 生态中，定制指令集架构扩展（ISAX）是加速现代嵌入式负载的一种高能效且高性价比的方式。然而，针对特定应用探索不同基础核心与 ISAX 的组合，需要自动化手段以及一定程度的跨微架构可移植性，而现有方法并不提供这些能力。为此，我们提出了一个用于 ISAX 规范描述、生成以及集成到多个具有不同微架构的宿主核心的端到端流程。在 ISAX 规范描述方面，我们提出 CoreDSL，一种新颖的行为级架构描述语言，它简洁、易于学习并且开源。硬件生成由 Longnail 完成，这是一个领域特定的高层次综合工具，可将 CoreDSL 规范编译为与最近提出的 SCAIE-V 扩展接口兼容的硬件模块，我们依靠该接口实现向宿主核心的自动集成。我们通过生成使用多种特性组合的 ISAX 来演示我们的工具，这些特性包括复杂的多周期计算、内存访问、分支指令、定制寄存器以及跨四个嵌入式核心的解耦执行，并在 22nm ASIC 工艺上评估结果质量。

## 英文关键词

RISC-V ; instruction set architecture extensions (ISAX) ; high-level synthesis ; CoreDSL ; SCAIE-V

## 中文关键词

RISC-V；指令集架构扩展（ISAX）；高层次综合；CoreDSL；SCAIE-V

[返回 Session 1A](index.md) · [ASPLOS 2024 主页](../index.md)