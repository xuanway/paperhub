---
title: "TraceFormer: S-parameter Prediction Framework for PCB Traces based on Graph Transformer"
description: "DAC 2024 · Analog Design Verification and Layout Synthesis Rethought · TraceFormer：基于图 Transformer 的 PCB 走线 S 参数预测框架"
tags:
  - "DAC2024"
  - "S-parameter Prediction"
  - "Graph Transformer"
  - "PCB Traces"
---

# TraceFormer: S-parameter Prediction Framework for PCB Traces based on Graph Transformer

**中文标题：** TraceFormer：基于图 Transformer 的 PCB 走线 S 参数预测框架

**所属 Session：** [Analog Design Verification and Layout Synthesis Rethought](index.md) · [DAC 2024](../index.md)

**作者：** Doyun Kim, Jaemin Park, Youngmin Oh, Bosun Hwang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a237；[DOI](https://doi.org/10.1145/3649329)

## 英文摘要

Signal integrity becomes more critical to modern digital systems such as solid-state drives due to their high-speed operation. However, one of the challenges in signal integrity analysis is S-parameter modeling process for printed circuit boards (PCB). Due to increasing PCB design complexity, existing numerical methods take too long to solve governing equations for S-parameters. To overcome the issue, we present a novel deep learning framework, TraceFormer, to predict S-parameters of PCB traces. Our framework constructs a graph from PCB traces and tokenizes trace segments with geometric and topological information. A transformer encoder produces PCB representations from the tokens, followed by extraction networks which predict four different types of complex-valued S-parameters together. TraceFormer achieved above 0.99 R-squared score up to 15GHz for 4-port PCB designs, resulting in less than 3.1% and 4.2% errors in terms of the eye diagram's width and height, respectively.

## 中文摘要

由于固态硬盘等现代数字系统的高速运行，信号完整性变得愈发关键。然而，信号完整性分析中的一项挑战是印制电路板（PCB）的 S 参数建模过程。由于 PCB 设计复杂度不断提高，现有数值方法求解 S 参数控制方程耗时过长。为克服该问题，我们提出一种新颖的深度学习框架 TraceFormer，用于预测 PCB 走线的 S 参数。我们的框架从 PCB 走线构建图，并利用几何与拓扑信息对走线段进行标记化（tokenize）。一个 Transformer 编码器由这些标记产生 PCB 表示，随后由提取网络共同预测四种不同类型的复值 S 参数。对于 4 端口 PCB 设计，TraceFormer 在高达 15GHz 的频率范围内取得了高于 0.99 的 R 平方分数，在眼图的宽度与高度方面误差分别小于 3.1% 与 4.2%。

## 英文关键词

S-parameter Prediction ; Graph Transformer ; PCB Traces ; Signal Integrity ; Eye Diagram

## 中文关键词

S 参数预测；图 Transformer；PCB 走线；信号完整性；眼图

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
