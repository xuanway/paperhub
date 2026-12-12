---
title: "Tandem Processor: Grappling with Emerging Operators in Neural Networks"
description: "ASPLOS 2024 · Session 7A · Tandem Processor：应对神经网络中新兴算子的挑战"
tags:
  - "ASPLOS2024"
  - "Neural Processing Unit (NPU)"
  - "Domain Specific Architecture (DSA)"
  - "Accelerator"
---

# Tandem Processor: Grappling with Emerging Operators in Neural Networks

**中文标题：** Tandem Processor：应对神经网络中新兴算子的挑战

**所属 Session：** [Session 7A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Soroush Ghodrati, Sean Kinzer, Hanyang Xu, Rohan Mahapatra, Yoonsung Kim, Byung Hoon Ahn, Dong Kai Wang, Lavanya Karthikeyan, Amir Yazdanbakhsh, Jongse Park, Nam Sung Kim, Hadi Esmaeilzadeh

**来源：** ASPLOS 2024 第 2 卷，pp. 1165–1182；[DOI](https://doi.org/10.1145/3620665.3640365)

## 英文摘要

With the ever increasing prevalence of neural networks and the upheaval from the language models, it is time to rethink neural acceleration. Up to this point, the broader research community, including ourselves, has disproportionately focused on GEneral Matrix Multiplication (GEMM) operations. The supporting argument was that the large majority of the neural operations are GEMM. This argument guided the research in Neural Processing Units (NPUs) for the last decade. However, scant attention was paid to non-GEMM operations and they are rather overlooked. As deep learning evolved and progressed, these operations have grown in diversity and also large variety of structural patterns have emerged that interweave them with the GEMM operations. However, conventional NPU designs have taken rather simplistic approaches by supporting these operations through either a number of dedicated blocks or fall back to general-purpose processors. This work sets out to challenge the conventional wisdom in neural accelerator design and explore the architecture of an on-chip companion, dubbed Tandem Processor, that complements the rather optimized GEMM unit in neural accelerators. This processor needs to be specialized to keep up with the GEMM unit; and yet needs to be programmable to address the (1) structural and (2) operational variations. To strike a balance between specialization and programmability, on the one hand, we specialize its memory access logic with a novel ISA/microarchitecture that alleviates the register file and its associated load/store operations. On the other hand, the calculations of the non-GEMM layers are only supported through primitive arithmetic/logic vector operations. Therefore, programmability is offered at the mathematical level. The enhancements due to the specialization of the memory access logic in the Tandem Processor and its tight integration with the GEMM unit sustain the throughput and the utilization of the neural accelerator. Comprehensive evaluations of the proposed design based on the end-to-end execution of seven diverse DNNs including emerging language models show significant performance improvements and energy reduction enabled by leveraging the Tandem Processor. We provide the RTL code that is synthesizable both for FPGA and ASIC implementations in addition to the associated compiler as part of the open-source GeneSys project (https://actlab-genesys.github.io/). We also present the chip floorplan and post-layout analysis. This work is the result of 10 years of effort in building real NPUs that support end-to-end neural network execution.

## 中文摘要

随着神经网络的日益普及以及语言模型带来的巨大变革，现在正是重新思考神经加速的时候。迄今为止，包括我们在内的更广泛研究社区过度地关注通用矩阵乘法（GEMM）运算。支撑这一观点的理由是，神经网络运算中的绝大多数都是 GEMM。这一论点在过去十年间引导了神经处理单元（NPU）的研究。然而，非 GEMM 运算很少受到关注，并且被相当忽视。随着深度学习的发展与进步，这些运算在多样性上不断增长，同时也出现了大量将它们与 GEMM 运算交织在一起的结构化模式。然而，传统 NPU 设计采取了相当简单的方式，通过若干专用模块或回退到通用处理器来支持这些运算。本工作旨在挑战神经加速器设计中的传统观念，探索一种片上伴随处理器（companion）的架构，称为 Tandem Processor，用以补充神经加速器中经过高度优化的 GEMM 单元。该处理器需要专门化以跟上 GEMM 单元的速度，同时又需要具备可编程性，以应对（1）结构变化与（2）运算变化。为在专门化与可编程性之间取得平衡，一方面，我们通过新颖的 ISA/微架构对访存逻辑进行专门化，减轻了寄存器堆及其相关的加载/存储操作；另一方面，非 GEMM 层的计算仅通过基本的算术/逻辑向量运算来支持。因此，可编程性是在数学层次上提供的。Tandem Processor 中访存逻辑专门化带来的增强及其与 GEMM 单元的紧耦合集成，维持了神经加速器的吞吐量与利用率。基于七个多样化 DNN（包括新兴语言模型）的端到端执行对所提设计进行的全面评估显示，利用 Tandem Processor 可实现显著的性能提升与能耗降低。作为开源 GeneSys 项目（https://actlab-genesys.github.io/）的一部分，我们提供了可综合用于 FPGA 和 ASIC 实现的 RTL 代码以及相关编译器。我们还给出了芯片布局规划与布局后分析。本工作是构建支持端到端神经网络执行的真实 NPU 的 10 年努力成果。

## 英文关键词

Neural Processing Unit (NPU) ; Domain Specific Architecture (DSA) ; Accelerator ; Deep Neural Networks (DNN) ; End-to-End Acceleration ; Non-GEMM Layers ; Large Language Models (LLM) ; Single Instruction Multiple Data (SIMD) ; Instruction Set Architecture (ISA) ; Tandem Processor

## 中文关键词

神经网络处理单元（NPU）；领域专用架构（DSA）；加速器；深度神经网络（DNN）；端到端加速；非 GEMM 层；大语言模型（LLM）；单指令多数据（SIMD）；指令集架构（ISA）；Tandem Processor

[返回 Session 7A](index.md) · [ASPLOS 2024 主页](../index.md)