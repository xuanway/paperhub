---
title: "Graph-Transformer-based Surrogate Model for Accelerated Converter Circuit Topology Design"
description: "DAC 2024 · Where Analog, Digital, and ML/AI Meet! · 面向加速变换器电路拓扑设计的基于 Graph-Transformer 的代理模型"
tags:
  - "DAC2024"
  - "Graph-Transformer"
  - "surrogate model"
  - "circuit topology optimization"
---

# Graph-Transformer-based Surrogate Model for Accelerated Converter Circuit Topology Design

**中文标题：** 面向加速变换器电路拓扑设计的基于 Graph-Transformer 的代理模型

**所属 Session：** [Where Analog, Digital, and ML/AI Meet!](index.md) · [DAC 2024](../index.md)

**作者：** Shaoze Fan, Haoshu Lu, Shun Zhang, Ningyuan Cao, Xin Zhang, Jing Li

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a172；[DOI](https://doi.org/10.1145/3649329.3656258)

## 英文摘要

Unlike circuit parameter and sizing optimizations, the automated design of analog circuit topologies poses significant challenges for learning-based approaches. One challenge arises from the combinatorial growth of the topology space with circuit size, which limits the topology optimization efficiency. Moreover, traditional circuit evaluation methods are time-consuming, while the presence of data discontinuity in the topology space makes the accurate prediction of circuit performance exceptionally difficult for unseen topologies. To tackle these challenges, we design a novel Graph-Transformerbased Network (GTN) as the surrogate model for circuit evaluation, offering a substantial acceleration in the speed of circuit topology optimization without sacrificing performance. Our GTN model architecture is designed to embed voltage changes in circuit loops and current flows in connected devices, enabling accurate performance predictions for circuits with unseen topologies. Taking the power converter circuit design as an experimental task, our GTN model significantly outperforms an analytical approach and baseline methods directly utilizing graph neural networks. Furthermore, GTN achieves less than 5% relative error and 196× speed-up compared with high-fidelity simulation. Notably, our GTN surrogate model empowers an automatic circuit design framework to discover circuits of comparable quality to those identified through high-fidelity simulation while reducing the time required by up to 98.2%.

## 中文摘要

与电路参数和尺寸优化不同，模拟电路拓扑的自动化设计对基于学习的方法提出了重大挑战。其中一个挑战来自拓扑空间随电路规模呈组合式增长，这限制了拓扑优化效率。此外，传统电路评估方法耗时较长，而拓扑空间中数据的不连续性使得对未见拓扑的电路性能进行准确预测变得异常困难。为应对这些挑战，我们设计了一种新颖的基于 Graph-Transformer 的网络（Graph-Transformer-based Network，GTN）作为电路评估的代理模型，在不牺牲性能的前提下大幅加速电路拓扑优化。我们的 GTN 模型架构旨在嵌入电路回路中的电压变化与相连器件中的电流流动，从而能够对具有未见拓扑的电路进行准确的性能预测。以功率变换器电路设计作为实验任务，我们的 GTN 模型显著优于解析方法以及直接采用图神经网络（GNN）的基线方法。此外，与高保真仿真相比，GTN 实现了低于 5% 的相对误差和 196× 的加速。值得注意的是，我们的 GTN 代理模型使自动电路设计框架能够发现与高保真仿真所识别电路质量相当的电路，同时将所需时间最多减少 98.2%。

## 英文关键词

Graph-Transformer ; surrogate model ; circuit topology optimization ; power converter design ; graph neural network

## 中文关键词

Graph-Transformer；代理模型；电路拓扑优化；功率变换器设计；图神经网络

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
