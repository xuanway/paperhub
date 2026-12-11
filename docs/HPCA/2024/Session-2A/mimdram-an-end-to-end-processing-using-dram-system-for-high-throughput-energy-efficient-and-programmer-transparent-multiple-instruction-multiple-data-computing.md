---
title: "MIMDRAM: An End-to-End Processing-Using-DRAM System for High-Throughput, Energy-Efficient and Programmer-Transparent Multiple-Instruction Multiple-Data Computing"
description: "HPCA 2024 · Accelerators & Memory Systems"
tags:
  - "HPCA2024"
  - "Accelerators & Memory Systems"
---

# MIMDRAM: An End-to-End Processing-Using-DRAM System for High-Throughput, Energy-Efficient and Programmer-Transparent Multiple-Instruction Multiple-Data Computing

**作者：** Geraldo F. Oliveira, Ataberk Olgun, Abdullah Giray Yağlıkçı, F. Nisa Bostancı, Juan Gómez-Luna, Onur Mutlu（ETH Zürich）；Saugata Ghose（University of Illinois Urbana-Champaign）

**会议：** HPCA 2024，pp. 186–203；[DOI](https://doi.org/10.1109/HPCA57654.2024.00024)

---

## 中文标题

MIMDRAM：面向高吞吐、高能效且对程序员透明的多指令多数据计算的全流程利用 DRAM 处理系统

## 英文摘要

Processing-using-DRAM (PUD) is a processing-in-memory (PIM) approach that uses a DRAM array's massive internal parallelism to execute very-wide (e.g., 16,384–262,144-bit-wide) data-parallel operations, in a single-instruction multiple-data (SIMD) fashion. However, DRAM rows' large and rigid granularity limit the effectiveness and applicability of PUD in three ways. First, since applications have varying degrees of SIMD parallelism (which is often smaller than the DRAM row granularity), PUD execution often leads to underutilization, throughput loss, and energy waste. Second, due to the high area cost of implementing interconnects that connect columns in a wide DRAM row, most PUD architectures are limited to the execution of parallel map operations, where a single operation is performed over equally-sized input and output arrays. Third, the need to feed the wide DRAM row with tens of thousands of data elements combined with the lack of adequate compiler support for PUD systems create a programmability barrier, since programmers need to manually extract SIMD parallelism from an application and map computation to the PUD hardware.

Our goal is to design a flexible PUD system that overcomes the limitations caused by the large and rigid granularity of PUD. To this end, we propose MIMDRAM, a hardware/software co-designed PUD system that introduces new mechanisms to allocate and control only the necessary resources for a given PUD operation. The key idea of MIMDRAM is to leverage fine-grained DRAM (i.e., the ability to independently access smaller segments of a large DRAM row) for PUD computation. MIMDRAM exploits this key idea to enable a multiple-instruction multiple-data (MIMD) execution model in each DRAM subarray (and SIMD execution within each DRAM row segment).

We evaluate MIMDRAM using twelve real-world applications and 495 multi-programmed application mixes. Our evaluation shows that MIMDRAM provides 34× the performance, 14.3× the energy efficiency, 1.7× the throughput, and 1.3× the fairness of a state-of-the-art PUD framework, along with 30.6× and 6.8× the energy efficiency of a high-end CPU and GPU, respectively. MIMDRAM adds small area cost to a DRAM chip (1.11%) and CPU die (0.6%). We hope and believe that MIMDRAM's ideas and results will help to enable more efficient and easy-to-program PUD systems. To this end, we open source MIMDRAM at https://github.com/CMU-SAFARI/MIMDRAM.

## 中文摘要

利用 DRAM 处理（Processing-Using-DRAM，PUD）是一种存内处理（PIM）方法，它利用 DRAM 阵列巨大的内部并行性，以单指令多数据（SIMD）方式执行超宽（例如 16,384–262,144 比特宽）的数据并行操作。然而，DRAM 行的大而成整的粒度从三方面限制了 PUD 的有效性与适用性。第一，由于应用的 SIMD 并行度各不相同（且往往小于 DRAM 行粒度），PUD 执行常导致利用率低下、吞吐损失与能量浪费。第二，由于在宽 DRAM 行内连接各列所需互连的面积成本很高，多数 PUD 架构只能执行并行的 map 操作——即对等长的输入与输出数组施加单一操作。第三，宽 DRAM 行需要数万个数据元素来喂入，加之 PUD 系统缺乏充分的编译器支持，形成了可编程性障碍：程序员必须手工从应用中提取 SIMD 并行性，并把计算映射到 PUD 硬件上。

我们的目标是设计一种灵活的 PUD 系统，克服由 PUD 大而成整粒度造成的局限。为此，我们提出 MIMDRAM——一个软硬件协同设计的 PUD 系统，引入新机制，只为给定的 PUD 操作分配并控制必要的资源。MIMDRAM 的核心思想是利用细粒度 DRAM（即能够独立访问大 DRAM 行中更小片段的能力）完成 PUD 计算。MIMDRAM 借助这一思想，在每个 DRAM 子阵列内实现多指令多数据（MIMD）执行模型（并在每个 DRAM 行片段内保持 SIMD 执行）。

我们使用 12 个真实应用与 495 种多程序混合负载评估 MIMDRAM。评估表明，相比最先进的 PUD 框架，MIMDRAM 提供 34× 的性能、14.3× 的能效、1.7× 的吞吐与 1.3× 的公平性；其能效分别为高端 CPU 与 GPU 的 30.6× 与 6.8×。MIMDRAM 给 DRAM 芯片与 CPU 裸片带来的面积开销很小（分别为 1.11% 与 0.6%）。我们希望并相信，MIMDRAM 的思想与结果将有助于实现更高效、更易编程的 PUD 系统。为此，我们在 https://github.com/CMU-SAFARI/MIMDRAM 开源了 MIMDRAM。

## 英文关键词

processing-in-memory; DRAM; energy-efficiency; hardware/software co-design; memory-centric computing

## 中文关键词

存内处理；DRAM；能效；软硬件协同设计；以内存为中心的计算

[返回 Session 2A](index.md) · [HPCA 2024 主页](../index.md)
