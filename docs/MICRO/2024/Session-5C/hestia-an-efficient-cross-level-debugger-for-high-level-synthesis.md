---
title: "Hestia: An Efficient Cross-level Debugger for High-level Synthesis"
description: "MICRO 2024 · Session 5C · Hestia：面向高层次综合的高效跨层调试器"
tags:
  - "MICRO2024"
  - "HLS"
  - "Intermediate Representation"
  - "Debugging"
---

# Hestia: An Efficient Cross-level Debugger for High-level Synthesis

**中文标题：** Hestia：面向高层次综合的高效跨层调试器

**所属 Session：** [Session 5C](index.md) · [MICRO 2024](../index.md)

**作者：** Ruifan Xu, Jin Luo, Yawen Zhang, Yibo Lin, Runsheng Wang, Ru Huang, Yun Liang

**来源：** MICRO 2024，pp. 765–779；[DOI](https://doi.org/10.1109/MICRO61859.2024.00062)

## 英文摘要

High-level synthesis (HLS) offers an opportunity to design hardware at the software level, which automatically transforms high-level specifications into RTL designs. However, HLS compilers are often considered complex black-box procedures, lacking transparency for designers and hindering the debugging process. Programmers often rely on simulating the HLS design to comprehend the behavior of the generated hardware. RTL simulation, the prevalent hardware debugging method, is time-consuming and inundates designers with excessive details when applied to HLS designs. Conversely, software-level simulation is fast but does not model hardware-specific details. The debugging challenge primarily stems from the semantic gap between software descriptions and RTL implementations. In this paper, we present Hestia, an efficient cross-level debugger enabling debugging HLS designs at different abstraction levels. Hestia provides a multi-level interpreter, aiding in debugging various issues in the HLS procedure with less hardware details and lower time costs. With an equivalent mapping across different levels, Hestia facilitates bug identification and localization, providing breakpoints and stepping at multiple granularities. We demonstrate the effectiveness of Hestia from three aspects: simulation efficiency, debugging capability, and scalability. Experimental results show that Hestia achieves significant simulation speedup compared to RTL simulators and prior work. The experiment of a case study also illustrates how Hestia helps find and localize bugs easily.

## 中文摘要

高层次综合（HLS）提供了在软件层面设计硬件的机会，可将高层规范自动转换为 RTL 设计。然而，HLS 编译器常被视为复杂的黑箱过程，对设计者缺乏透明度，妨碍了调试。程序员往往依赖仿真 HLS 设计来理解所生成硬件的行为。RTL 仿真是最常见的硬件调试方法，但应用于 HLS 设计时耗时冗长，且向设计者倾泻过多细节；相反，软件级仿真速度快，却不建模硬件特有的细节。调试难题主要源于软件描述与 RTL 实现之间的语义鸿沟。本文提出 Hestia——一个高效的跨层调试器，支持在不同抽象层次上调试 HLS 设计。Hestia 提供多级解释器，以更少的硬件细节与更低的时间开销协助调试 HLS 流程中的各类问题。借助跨不同层次的等价映射，Hestia 便于缺陷识别与定位，并提供多粒度的断点与单步功能。我们从仿真效率、调试能力与可扩展性三方面验证了 Hestia 的有效性。实验结果表明，Hestia 相比 RTL 模拟器与此前工作取得显著的仿真加速；案例研究实验也展示了 Hestia 如何轻松地发现并定位缺陷。

## 英文关键词

HLS; Intermediate Representation; Debugging

## 中文关键词

高层次综合；中间表示；调试

## 代码与研究制品

- 代码仓库：[https://github.com/pku-liang/hestia-artifact](https://github.com/pku-liang/hestia-artifact)
- 研究制品归档：[https://doi.org/10.5281/zenodo.13324603](https://doi.org/10.5281/zenodo.13324603)

以上入口来自论文正文或 Artifact 附录。

[返回 Session 5C](index.md) · [MICRO 2024 主页](../index.md)
