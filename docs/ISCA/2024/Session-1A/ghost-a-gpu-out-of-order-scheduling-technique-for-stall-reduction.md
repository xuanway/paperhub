---
title: "GhOST: a GPU Out-of-Order Scheduling Technique for Stall Reduction"
description: "ISCA 2024 · Session 1A · GhOST：一种降低停顿的 GPU 乱序调度技术"
tags:
  - "ISCA2024"
  - "GPU"
  - "Parallelism"
  - "out-of-order execution"
---

# GhOST: a GPU Out-of-Order Scheduling Technique for Stall Reduction

**中文标题：** GhOST：一种降低停顿的 GPU 乱序调度技术

**所属 Session：** [Session 1A](index.md) · [ISCA 2024](../index.md)

**作者：** Ishita Chaturvedi, Bhargav Reddy Godala, Yucan Wu, Ziyang Xu, Konstantinos Iliakis, Panagiotis-Eleftherios Eleftherakis, Sotirios Xydis, Dimitrios Soudris, Tyler Sorensen, Simone Campanoni, Tor M. Aamodt, David I. August

**来源：** ISCA 2024，pp. 1–16；[DOI](https://doi.org/10.1109/ISCA59077.2024.00011)

## 英文摘要

Graphics Processing Units (GPUs) use massive multi-threading coupled with static scheduling to hide instruction latencies. Despite this, memory instructions pose a challenge as their latencies vary throughout the application's execution, leading to stalls. Out-of-order (OoO) execution has been shown to effectively mitigate these types of stalls. However, prior OoO proposals involve costly techniques such as reordering loads and stores, register renaming, or two-phase execution, amplifying implementation overhead and consequently creating a substantial barrier to adoption in GPUs. This paper introduces GhOST, a minimal yet effective OoO technique for GPUs. Without expensive components, GhOST can manifest a substantial portion of the instruction reorderings found in an idealized OoO GPU. GhOST leverages the decode stage's existing pool of decoded instructions and the existing issue stage's information about instructions in the pipeline to select instructions for OoO execution with little additional hardware. A comprehensive evaluation of GhOST and the prior state-of-the-art OoO technique across a range of diverse GPU benchmarks yields two surprising insights: (1) Prior works utilized Nvidia's intermediate representation PTX for evaluation; however, the optimized static instruction scheduling of the final binary form negates many purported improvements from OoO execution; and (2) The prior state-of-the-art OoO technique results in an average slowdown across this set of benchmarks. In contrast, GhOST achieves a 36% maximum and 6.9% geometric mean speed-up on GPU binaries with only a 0.007% area increase, surpassing previous techniques without slowing down any of the measured benchmarks.

## 中文摘要

图形处理器（GPU）通过大规模多线程结合静态调度来隐藏指令延迟。尽管如此，访存指令依然带来挑战：其延迟在应用执行过程中不断变化，从而造成停顿。已有研究表明，乱序（OoO）执行能有效缓解此类停顿。然而，此前的乱序方案涉及重排 load 与 store、寄存器重命名或两阶段执行等昂贵技术，放大了实现开销，从而在 GPU 中形成了巨大的采用障碍。本文提出 GhOST，一种极简但有效的 GPU 乱序技术。GhOST 无需昂贵组件，即可实现理想化乱序 GPU 中相当大一部分的指令重排。GhOST 复用译码阶段已有的译码指令池，以及发射阶段已有的流水线内指令信息，以极少的额外硬件完成乱序执行的指令选择。我们在多种 GPU 基准上对 GhOST 与此前最先进的乱序技术进行了全面评估，得到两点出人意料的洞见：（1）此前的工作使用 NVIDIA 中间表示 PTX 进行评估，但最终二进制形态中经过优化的静态指令调度抵消了乱序执行所声称的诸多改进；（2）此前最先进的乱序技术在该基准集合上平均反而导致性能下降。相比之下，GhOST 在 GPU 二进制上取得最高 36%、几何平均 6.9% 的加速，面积仅增加 0.007%，在所有被测基准上均优于此前技术且没有任何一例变慢。

## 英文关键词

GPU; Parallelism; out-of-order execution; GPU Microarchitecture; low overhead out-of-order execution

## 中文关键词

GPU；并行性；乱序执行；GPU 微架构；低开销乱序执行

[返回 Session 1A](index.md) · [ISCA 2024 主页](../index.md)
