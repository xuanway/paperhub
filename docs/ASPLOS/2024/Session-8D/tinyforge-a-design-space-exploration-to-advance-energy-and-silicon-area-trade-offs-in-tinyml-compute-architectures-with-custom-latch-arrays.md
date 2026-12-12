---
title: "TinyForge: A Design Space Exploration to Advance Energy and Silicon Area Trade-offs in tinyML Compute Architectures with Custom Latch Arrays"
description: "ASPLOS 2024 · Session 8D · TinyForge：利用定制锁存器阵列推进 tinyML 计算架构能耗与硅面积权衡的设计空间探索"
tags:
  - "ASPLOS2024"
  - "tinyML"
  - "On-Device Inference"
  - "Design Space Exploration"
---

# TinyForge: A Design Space Exploration to Advance Energy and Silicon Area Trade-offs in tinyML Compute Architectures with Custom Latch Arrays

**中文标题：** TinyForge：利用定制锁存器阵列推进 tinyML 计算架构能耗与硅面积权衡的设计空间探索

**所属 Session：** [Session 8D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Massimo Giordano, Rohan Doshi, Qianyun Lu, Boris Murmann

**来源：** ASPLOS 2024 第 3 卷，pp. 1033–1047；[DOI](https://doi.org/10.1145/3620666.3651328)

## 英文摘要

The proliferation of smart IoT devices has given rise to tinyML, which deploys deep neural networks on resource-constrained systems, benefitting from custom hardware that optimizes for low silicon area and high energy efficiency amidst tinyML’s characteristic small model sizes (50-500 KB) and low target frequencies (1-100 MHz). We introduce a novel custom latch array integrated with a compute memory fabric, achieving 8 μm2/B density and 11 fJ/B read energy, surpassing synthesized implementations by 7x in density and 5x in read energy. This advancement enables dataflows that do not require activation buffers, reducing memory overheads. By optimizing systolic vs. combinational scaling in a 2D compute array and using bit-serial instead of bit-parallel compute, we achieve a reduction of 4.8x in area and 2.3x in multiply-accumulate energy. To study the advantages of the proposed architecture and its performance at the system level, we architect tinyForge, a design space exploration to obtain Pareto-optimal architectures and compare the trade-offs with respect to traditional approaches. tinyForge comprises (1) a parameterized template for memory hierarchies and compute fabric, (2) estimations of power, area, and latency for hardware components, (3) a dataflow optimizer for efficient workload scheduling, (4) a genetic algorithm performing multi-objective optimization to find Pareto-optimal architectures. We evaluate the performance of our proposed architecture on all of the MLPerf Tiny Inference Benchmark workloads, and the BERT-Tiny transformer model, demonstrating its effectiveness in lowering the energy per inference while addressing the introduced area overheads. We show the importance of storing all the weights on-chip, reducing the energy per inference by 7.5x vs. utilizing off-chip memories. Finally, we demonstrate the potential of the custom latch arrays and bit-serial digital compute arrays to reduce by up to 1.8x the energy per inference, 2.2x the latency per inference, and 3.7x the silicon area.

## 中文摘要

智能 IoT 设备的普及催生了 tinyML，它把深度神经网络部署到资源受限的系统上，并受益于针对低硅面积和高能效优化的定制硬件，以适配 tinyML 典型的小模型尺寸（50-500 KB）和低目标频率（1-100 MHz）。我们引入一种与计算存储结构集成的新型定制锁存器阵列，实现了 8 μm2/B 的密度和 11 fJ/B 的读能量，在密度上超过综合实现 7 倍，在读能量上超过 5 倍。这一进展使无需激活缓冲的数据流成为可能，从而降低存储开销。通过在二维计算阵列中优化脉动式与组合式的缩放比例，并使用位串行而非位并行的计算方式，我们在面积上实现了 4.8 倍的缩减，在乘累加能量上实现了 2.3 倍的缩减。为了研究所提出架构的优势及其系统级性能，我们构建了 tinyForge，一个用于获得 Pareto 最优架构并比较相对于传统方法权衡的设计空间探索。tinyForge 包括（1）存储层次与计算结构的参数化模板，（2）硬件组件的功耗、面积和延迟估计，（3）用于高效工作负载调度的数据流优化器，（4）执行多目标优化以寻找 Pareto 最优架构的遗传算法。我们在所有 MLPerf Tiny 推理基准工作负载以及 BERT-Tiny transformer 模型上评估了我们所提出架构的性能，证明其在降低每次推理能量的同时应对了所引入的面积开销。我们展示了将所有权重存储在片上（相对于使用片外存储器）可将每次推理能量降低 7.5 倍的重要性。最后，我们展示了定制锁存器阵列和位串行数字计算阵列的潜力：可将每次推理能量最多降低 1.8 倍、每次推理延迟最多降低 2.2 倍、硅面积最多缩小 3.7 倍。

## 英文关键词

tinyML ; On-Device Inference ; Design Space Exploration ; Memory Hierarchy ; Custom Latch Arrays ; Energy-Latency-Area Optimization

## 中文关键词

tinyML；端侧推理；设计空间探索；存储层次；定制锁存器阵列；能量-延迟-面积优化

[返回 Session 8D](index.md) · [ASPLOS 2024 主页](../index.md)