---
title: "PIVOT- Input-aware Path Selection for Energy-efficient ViT Inference"
description: "DAC 2024 · Do-More-with-Less: Optimizing AI Models for Inference Efficiencies · PIVOT：面向高能效 ViT 推理的输入感知路径选择"
tags:
  - "DAC2024"
  - "Vision Transformers"
  - "Systolic Array Accelerators"
  - "Energy-efficiency"
---

# PIVOT- Input-aware Path Selection for Energy-efficient ViT Inference

**中文标题：** PIVOT：面向高能效 ViT 推理的输入感知路径选择

**所属 Session：** [Do-More-with-Less: Optimizing AI Models for Inference Efficiencies](index.md) · [DAC 2024](../index.md)

**作者：** Abhishek Moitra, Abhiroop Bhattacharjee, Priyadarshini Panda

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a147；[DOI](https://doi.org/10.1145/3649329.3655679)

## 英文摘要

The attention module in vision transformers(ViTs) performs intricate spatial correlations, contributing significantly to accuracy and delay. It is thereby important to modulate the number of attentions according to the input feature complexity for optimal delay-accuracy tradeoffs. To this end, we propose PIVOT - a co-optimization framework which selectively performs attention skipping based on the input difficulty. For this, PIVOT employs a hardwarein-loop co-search to obtain optimal attention skip configurations. Evaluations on the ZCU102 MPSoC FPGA show that PIVOT achieves 2.7× lower EDP at 0.2% accuracy reduction compared to LVViTS ViT. PIVOT also achieves 1.3% and 1.8× higher accuracy and throughput than prior works on traditional CPUs and GPUs. The PIVOT project can be found at this Github link.

## 中文摘要

视觉 Transformer（ViT）中的注意力模块执行错综复杂的空间关联，对精度和延迟有显著贡献。因此，依据输入特征的复杂度来调节注意力数量，对于实现最优的延迟-精度折中十分重要。为此，我们提出 PIVOT——一个依据输入难度有选择地执行注意力跳过的协同优化框架。为此，PIVOT 采用硬件在环的协同搜索来获得最优的注意力跳过配置。在 ZCU102 MPSoC FPGA 上的评估表明，相比 LVViTS ViT，PIVOT 在精度下降 0.2% 的情况下实现了低至 2.7× 的 EDP。在传统 CPU 与 GPU 上，PIVOT 相比先前工作还分别取得高 1.3% 的精度和 1.8× 的吞吐量。PIVOT 项目可在此 Github 链接中找到。

## 英文关键词

Vision Transformers ; Systolic Array Accelerators ; Energy-efficiency ; attention skipping ; hardware-in-loop co-search

## 中文关键词

视觉 Transformer；脉动阵列加速器；能效；注意力跳过；硬件在环协同搜索

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
