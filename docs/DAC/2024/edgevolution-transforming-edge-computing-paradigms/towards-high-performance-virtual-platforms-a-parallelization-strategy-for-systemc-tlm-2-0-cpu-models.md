---
title: "Towards High-Performance Virtual Platforms: A Parallelization Strategy for SystemC TLM-2.0 CPU Models"
description: "DAC 2024 · Edgevolution: Transforming Edge Computing Paradigms · 面向高性能虚拟平台：SystemC TLM-2.0 CPU 模型的并行化策略"
tags:
  - "DAC2024"
  - "SystemC"
  - "TLM"
  - "CPU"
---

# Towards High-Performance Virtual Platforms: A Parallelization Strategy for SystemC TLM-2.0 CPU Models

**中文标题：** 面向高性能虚拟平台：SystemC TLM-2.0 CPU 模型的并行化策略

**所属 Session：** [Edgevolution: Transforming Edge Computing Paradigms](index.md) · [DAC 2024](../index.md)

**作者：** Nils Bosbach, Niko Zurstraßen, Rebecca Pelke, Lukas Jünger, Jan Weinstock, Rainer Leupers

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a72；[DOI](https://doi.org/10.1145/3649329.3658257)

## 英文摘要

SystemC TLM-2.0 is currently the industry standard for simulating full Systems-on-a-Chip (SoCs). Although SystemC is designed to simulate the behavior of complex, parallel systems, the simulation itself is by default single-threaded. We present a technique to overcome this performance limitation by parallelizing the CPU model of a SystemC-TLM-2.0-based system-level simulator, a so-called Virtual Platform (VP). Our solution is fully compliant with the SystemC standard. To further increase the performance, we developed algorithms for asynchronous DMI pointer caching and we introduced a new tunable parameter called async_rate. This parameter controls the frequency used to annotate timing information to SystemC. Evaluation results demonstrate a significant speedup compared to sequential execution, with a maximum of 7.8 x achieved for octacore VPs on fully parallelizable workloads. For the execution of the NPB suite on the SIM‑V VP, an average speedup of 6.2 x is achieved. This approach is a promising solution for accelerating VPs while adhering to the SystemC standard.

## 中文摘要

SystemC TLM-2.0 目前是仿真完整片上系统（SoC）的行业标准。尽管 SystemC 被设计用于仿真复杂并行系统的行为，但仿真本身默认是单线程的。我们提出一种技术，通过并行化基于 SystemC-TLM-2.0 的系统级仿真器（即所谓虚拟平台，VP）的 CPU 模型来克服这一性能限制。我们的方案完全符合 SystemC 标准。为进一步提升性能，我们开发了异步 DMI 指针缓存算法，并引入一个新的可调参数 async_rate。该参数控制向 SystemC 标注时序信息的频率。评估结果表明，相比顺序执行有显著加速，在完全可并行的工作负载上八核 VP 最高取得 7.8× 的加速。在 SIM‑V VP 上执行 NPB 测试套件时，平均取得 6.2× 的加速。该方法是在遵循 SystemC 标准的前提下加速 VP 的一种有前景的解决方案。

## 英文关键词

SystemC ; TLM ; CPU ; VCML ; sc-during

## 中文关键词

SystemC；TLM；CPU；VCML；sc-during

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
