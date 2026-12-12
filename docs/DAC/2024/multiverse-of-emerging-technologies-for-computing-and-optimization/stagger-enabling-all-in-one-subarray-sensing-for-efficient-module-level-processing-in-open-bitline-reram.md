---
title: "STAGGER: Enabling All-in-One Subarray Sensing for Efficient Module-level Processing in Open-Bitline ReRAM"
description: "DAC 2024 · Multiverse of Emerging Technologies for Computing and Optimization · STAGGER：在开位线 ReRAM 中实现一体化子阵列感测以支持高效的模块级处理"
tags:
  - "DAC2024"
  - "interconnect parasitic effects"
  - "RC latency"
  - "resistive devices"
---

# STAGGER: Enabling All-in-One Subarray Sensing for Efficient Module-level Processing in Open-Bitline ReRAM

**中文标题：** STAGGER：在开位线 ReRAM 中实现一体化子阵列感测以支持高效的模块级处理

**所属 Session：** [Multiverse of Emerging Technologies for Computing and Optimization](index.md) · [DAC 2024](../index.md)

**作者：** Chengning Wang, Dan Feng, Yuchong Hu, Wei Tong, Jingning Liu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a27；[DOI](https://doi.org/10.1145/3649329.3655968)

## 英文摘要

Emerging resistive RAM (ReRAM) devices can in-situ execute vectormatrix-multiplication (VMM) and is able to achieve energy-efficient in-memory scientific computing. However, the peripheral separated S&Hs and ADCs for row buffering and sensing in conventional designs are the system bottleneck. We propose an ADC-less allin-one processing-in-ReRAM design that enables the precharge once, readout multiple-bits (PORM) functionality for overlapping the tRCD latencies of different-significance result bits sensed out on the same bitline. Specifically, to support PORM sensing, we propose a cascaded-feedback bitline sensing architecture for VMM and a buffering-and-sensing-collocated sense amplifier elemental design with the bitline and the storage node fully decoupled for enabling conflict-free column accesses. We further propose cross-level interleaving mechanism for successive column VMM accesses to reduce the overall latency through improving the hardware spatiotemporal utilization. Experimental results show that our proposed design achieves 297% overall performance improvement and 85.8% energy reduction, compared with an aggressive baseline.

## 中文摘要

新兴的阻变存储器（ReRAM）器件能够原位执行向量-矩阵乘法（VMM），并可实现能效高的存内科学计算。然而，传统设计中用于行缓冲与感测的外围独立 S&H 和 ADC 是系统瓶颈。我们提出一种无 ADC 的一体化存内 ReRAM 处理设计，它实现了“一次预充电、多比特读出”（PORM）功能，用于将同一根位线上感测出的不同有效位结果比特的 tRCD 延迟相互重叠。具体而言，为支持 PORM 感测，我们提出一种面向 VMM 的级联反馈位线感测架构，以及一种缓冲与感测共址的灵敏放大器单元设计，该设计将位线与存储节点完全解耦，从而实现无冲突的列访问。我们进一步提出跨层级交织机制，用于连续列 VMM 访问，通过提升硬件的时空利用率来降低整体延迟。实验结果表明，与激进的基线相比，我们提出的设计实现了 297% 的整体性能提升和 85.8% 的能耗降低。

## 英文关键词

interconnect parasitic effects ; RC latency ; resistive devices ; processing-in-ReRAM ; bitline sensing

## 中文关键词

互连寄生效应；RC 延迟；阻变器件；存内 ReRAM 处理；位线感测

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
