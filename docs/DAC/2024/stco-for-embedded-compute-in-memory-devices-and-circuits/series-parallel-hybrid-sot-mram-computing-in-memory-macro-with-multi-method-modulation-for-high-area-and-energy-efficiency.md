---
title: "Series-Parallel Hybrid SOT-MRAM Computing-in-Memory Macro with Multi-Method Modulation for High Area and Energy Efficiency"
description: "DAC 2024 · STCO for Embedded Compute in Memory Devices and Circuits · 面向高面积效率与高能效的串并联混合 SOT-MRAM 存内计算宏单元与多方法调制"
tags:
  - "DAC2024"
  - "SOT-MRAM"
  - "Computing-in-memory"
  - "Series-Parallel hybrid"
---

# Series-Parallel Hybrid SOT-MRAM Computing-in-Memory Macro with Multi-Method Modulation for High Area and Energy Efficiency

**中文标题：** 面向高面积效率与高能效的串并联混合 SOT-MRAM 存内计算宏单元与多方法调制

**所属 Session：** [STCO for Embedded Compute in Memory Devices and Circuits](index.md) · [DAC 2024](../index.md)

**作者：** Weiliang Huang, Jinyu Bai, Wang Kang, Zhaohao Wang, Kaihua Cao, Hongxiu Liu, He Zhang, Weisheng Zhao

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a193；[DOI](https://doi.org/10.1145/3649329.3656214)

## 英文摘要

Computing-in-memory (CIM) shows its superiority in lots of applications like neural network inference. Recently, there are lots - perform computations with the inputs, the intermediate results of each column are accumulated on the Source Line (SL), and then read out through an Analog-to-Digital Converter (ADC). However, MRAM exhibits relatively low resistance in existing process technology, which leads to large operating currents resulting increased power consumption while employing the traditional crossbar array architecture. Samsung adopts the resistance summing strategy to represent the computation results, replacing the current summing strategy [10]. This scheme mitigates the impact of low readout resistance on power consumption. Nevertheless, it cannot effectively accommodate multi-bit input modulation and weight representation. Conversely, Interuniversity Microelectronics Centre (IMEC) uses the conductance difference between SOT devices to store and represent different weight levels [11]. This design allows for flexible adjustment of weight levels, catering to various computational requirements. However, this structure requires specialized bit-cell design and necessitates higher top electrode resistance and operating voltages. On the other hand, the pursuit of higher input precision introduces significant delays or peripheral circuit overhead, like Modulation Pulse Counting (MPC) [12] and proportional capacitor weighting [13]. In this paper, we illustrate a high energy-efficient and low area-cost SOT-MRAM CIM paradigm, as shown in fig. 1(b), based on the SOT-MRAM array pre-fabricated. We also put forward a seriesparallel hybrid bit-cell array architecture to address the issues arising from a single SOT device-connectivity form, like energy consumption and flexibility concerns. A related hybrid-inputprecision scheme is proposed to achieve a configurable-precision SOT-MRAM CIM macro, which enables 2/4/6/8-bit input precision and 5-level weight. Specifically, the multi-bit input Fig. 1. (a) Typical structure of an MRAM CIM macro; (b) Structure of the proposed SOT-MRAM CIM macro. Control Unit CIM Data Process & Output Memory Read/Write Driver Weight Load Input Digital Data other auxiliary circuits DAC Results Output DAC DAC MRAM Cell MRAM Cell MRAM Cell ADC ADC ADC Control Unit CIM Data Process & Output Weight Load Input Digital Data Results Output Input Modulation SOT-MRAM Weight Group Bitcell Array Configurable Current Mirror & Capacitor weighting Module Single-Slope ADC MRAM Cell MRAM Cell MRAM Cell MRAM Cell MRAM Cell MRAM Cell (b)(a) of exploration of the application of Magnetic Random Access Memory (MRAM) in CIM. This paper aims to investigate the potential of Spin-Orbit-Torque-MRAM (SOT-MRAM) in CIM and proposes a high area and energy efficiency SOT-MRAM CIM macro based on a 6T-4J weight group. The bit-cell array adopts series-parallel hybrid architecture, which combines both serial and parallel configurations of Magnetic Tunnel Junction (MTJ) to solve the problem of high energy cost and low flexibility caused by MRAM-series and MRAM-parallel architecture, respectively. Additionally, the proposed SOT-MRAM CIM macro incorporates a multi-method modulation scheme, ranging from input unit to array, which meanwhile allows for configurable input precision (2/4/6/8-bit). The SOT-MRAM CIM macro is designed and verified in both 180nm and 28nm nodes based on the verified , electrical performance of the SOT-MRAM array in a 200-nm wafer pre-fabricated. The simulation results in 28nm show that this macro can achieve energy efficiency of 23.7~29.6 Tops/W at 8-bit input and output precision.

## 中文摘要

存内计算（computing-in-memory，CIM）在神经网络推理等众多应用中展现出其优越性。近年来，人们在探索将磁随机存取存储器（Magnetic Random Access Memory，MRAM）应用于 CIM 方面做了大量工作。本文旨在研究自旋轨道转矩磁随机存储器（Spin-Orbit-Torque-MRAM，SOT-MRAM）在 CIM 中的潜力，并提出一款基于 6T-4J 权重组的具有高面积与能量效率的 SOT-MRAM CIM 宏单元。位单元阵列采用串并联混合架构，它将磁隧道结（Magnetic Tunnel Junction，MTJ）的串联与并联配置结合起来，从而解决 MRAM 串联架构与 MRAM 并联架构分别导致的高能量开销与低灵活性问题。此外，所提出的 SOT-MRAM CIM 宏单元引入了从输入单元到阵列的多方法调制方案，同时支持可配置的输入精度（2/4/6/8 位）。该 SOT-MRAM CIM 宏单元基于在 200 nm 晶圆上预先制造并已验证电学性能的 SOT-MRAM 阵列，在 180 nm 与 28 nm 两种节点下完成设计与验证。28 nm 下的仿真结果表明，该宏单元在 8 位输入与输出精度下可实现 23.7~29.6 Tops/W 的能效。传统基于 MRAM 的 CIM 架构中，外部输入经数模转换器（Digital-to-Analog Converter，DAC）转换为模拟信号后输入阵列；在权重数据写入各单元后，各列的中间结果在源线（Source Line，SL）上累加，随后通过模数转换器（Analog-to-Digital Converter，ADC）读出。然而，现有工艺下 MRAM 的电阻相对较低，采用传统交叉开关阵列架构时会导致工作电流较大，从而增加功耗。三星采用电阻求和策略来表示计算结果，以替代电流求和策略，该方案缓解了低读出电阻对功耗的影响，但无法有效支持多比特输入调制与权重表示。相反，微电子跨校中心（Interuniversity Microelectronics Centre，IMEC）利用 SOT 器件之间的电导差来存储和表示不同权重等级，该设计允许灵活调整权重等级以适配各类计算需求，但这种结构需要专门的位单元设计，并需要更高的顶电极电阻与工作电压。另一方面，对更高输入精度的追求会带来显著的延迟或外围电路开销，例如调制脉冲计数（Modulation Pulse Counting，MPC）与比例电容加权。本文还提出了一种串并联混合位单元阵列架构，以解决单一 SOT 器件连接形式所带来的能耗与灵活性等问题；并提出了一种相关的混合输入精度方案，以实现可配置精度的 SOT-MRAM CIM 宏单元，支持 2/4/6/8 位输入精度与 5 级权重。

## 英文关键词

SOT-MRAM ; Computing-in-memory ; Series-Parallel hybrid ; configurable input precision ; energy efficiency

## 中文关键词

SOT-MRAM；存内计算；串并联混合；可配置输入精度；能效

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
