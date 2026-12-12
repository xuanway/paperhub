---
title: "Energy Efficient Dual Designs of FeFET-Based Analog In-Memory Computing with Inherent Shift-Add Capability"
description: "DAC 2024 · Multiverse of Emerging Technologies for Computing and Optimization · 具有固有移位累加能力的 FeFET 模拟存内计算的高能效双设计"
tags:
  - "DAC2024"
  - "in-memory computing"
  - "FeFET analog storage"
  - "shift-add process"
---

# Energy Efficient Dual Designs of FeFET-Based Analog In-Memory Computing with Inherent Shift-Add Capability

**中文标题：** 具有固有移位累加能力的 FeFET 模拟存内计算的高能效双设计

**所属 Session：** [Multiverse of Emerging Technologies for Computing and Optimization](index.md) · [DAC 2024](../index.md)

**作者：** Zeyu Yang, Qingrong Huang, Yu Qian, Kai Ni, Thomas Kämpfe, Xunzhao Yin

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a290；[DOI](https://doi.org/10.1145/3649329.3655990)

## 英文摘要

In-memory computing (IMC) architecture emerges as a promising paradigm, improving the energy efficiency of multiply-andaccumulate (MAC) operations within deep neural networks (DNNs) by integrating the parallel computations within the memory arrays. Various high-precision analog IMC array designs have been developed based on both SRAM and emerging non-volatile memories (NVMs). These designs perform MAC operations of partial input and weight, with the corresponding partial products then fed into shift-add circuitry to produce the final MAC results. However, existing works often present intricate shift-add process for weight. The traditional digital shift-add process is limited in throughput due to time-multiplexing of ADCs, and advancing the shift-add process to the analog domain necessitates customized circuit implementations, resulting in compromises in energy and area efficiency. Furthermore, the joint optimization of the partial MAC operations and the weight shift-add process is rarely explored. In this paper, we propose novel, energy efficient dual designs of ferroelectric FET (FeFET) based high precision analog IMC featuring inherent shiftadd capability. We introduce a FeFET based IMC paradigm that performs partial MAC in each column, and inherently integrates the shift-add process for 4-bit weights by leveraging FeFET's analog storage characteristics. This paradigm supports both 2's complement mode (2CM) and non-2's complement mode (N2CM) MAC, thereby offering flexible support for 4-/8-bit weight data in 2's complement format. Building upon this paradigm, we propose novel FeFET based dual designs, CurFe for the current mode and ChgFe for the charge mode, to accommodate the high precision analog domain IMC architecture. Evaluation results at circuit and system levels indicate that the circuit/system-level energy efficiency of the proposed FeFET-based analog IMC is 1.56×/1.37× higher when compared to the state-of-the-art analog IMC designs.

## 中文摘要

存内计算（IMC）架构作为一种有前景的范式而兴起，它通过在存储阵列内集成并行计算，提升了深度神经网络（DNN）中乘累加（MAC）操作的能效。基于 SRAM 和新兴非易失性存储器（NVM），已发展出多种高精度模拟 IMC 阵列设计。这些设计执行部分输入与权重的 MAC 操作，相应的部分积随后被送入移位累加电路，以产生最终的 MAC 结果。然而，现有工作通常为权重呈现复杂的移位累加过程。传统的数字移位累加过程由于 ADC 的时间复用而在吞吐量上受限，而将移位累加过程推进到模拟域则需要定制化的电路实现，导致在能效和面积效率上做出妥协。此外，对部分 MAC 操作与权重移位累加过程的联合优化鲜有探索。本文提出新颖的高能效双设计，即基于铁电 FET（FeFET）的、具有固有移位累加能力的高精度模拟 IMC。我们引入一种基于 FeFET 的 IMC 范式，在每一列执行部分 MAC，并借助 FeFET 的模拟存储特性，固有地集成针对 4 比特权重的移位累加过程。该范式同时支持二进制补码模式（2CM）与非二进制补码模式（N2CM）的 MAC，从而为二进制补码格式的 4/8 比特权重数据提供灵活支持。在此范式之上，我们提出新颖的基于 FeFET 的双设计——用于电流模式的 CurFe 和用于电荷模式的 ChgFe——以适配高精度模拟域 IMC 架构。电路级和系统级的评估结果表明，与最先进的模拟 IMC 设计相比，所提出的基于 FeFET 的模拟 IMC 在电路级/系统级的能效分别高出 1.56×/1.37×。

## 英文关键词

in-memory computing ; FeFET analog storage ; shift-add process ; 2's complement mode ; energy efficiency

## 中文关键词

存内计算；FeFET 模拟存储；移位累加过程；二进制补码模式；能效

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
