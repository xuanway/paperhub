---
title: "Multi-order Differential Neural Network for TCAD Simulation of the Semiconductor Devices"
description: "DAC 2024 · Predict and Optimize: From Yield Estimation to Natural Language Layout Customization · 用于半导体器件 TCAD 仿真的多阶微分神经网络"
tags:
  - "DAC2024"
  - "TCAD simulation"
  - "physics-informed neural networks"
  - "radial basis function network"
---

# Multi-order Differential Neural Network for TCAD Simulation of the Semiconductor Devices

**中文标题：** 用于半导体器件 TCAD 仿真的多阶微分神经网络

**所属 Session：** [Predict and Optimize: From Yield Estimation to Natural Language Layout Customization](index.md) · [DAC 2024](../index.md)

**作者：** Zifei Cai, Fengwei An, Aoxue Huang, Yifeng Xiong, Dejiang Mu, Xiangshui Miao

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a198；[DOI](https://doi.org/10.1145/3649329.3656215)

## 英文摘要

Technology Computer Aided Design (TCAD) is a crucial step in the design and manufacturing of semiconductor devices. It involves solving physical equations that describe the behavior of semiconductor devices to predict various device parameters. Traditional TCAD methods, such as finite volume and finite element methods, discretize relevant physical equations to achieve numerical simulations of devices, significantly burdening the computation resources. For the first time, this paper proposes a novel method for TCAD simulation based on Physics-Informed Neural Networks (PINNs). We proposed multi-order differential neural network (MDNN), an improved Radial Basis Function Neural Network (RBFNN) model. By training MDNN, it achieves the couple solution of the Poisson equation and drift-diffusion equation under steady-state conditions, without the need for a pre-existing dataset. To the best of our knowledge, this marks the first instance of an ML-TCAD simulation that does not require any pre-existing data. For an example of PN junction diode, this method effectively simulates the basic physical characteristics of the device, with a self-consistent solution error of less than 1×10 -5.

## 中文摘要

技术计算机辅助设计（TCAD）是半导体器件设计与制造中的关键步骤，涉及求解描述半导体器件行为的物理方程以预测各种器件参数。传统的 TCAD 方法，如有限体积法与有限元法，通过对相关物理方程进行离散化来实现器件的数值仿真，给计算资源带来沉重负担。本文首次提出一种基于物理信息神经网络（Physics-Informed Neural Network，PINN）的 TCAD 仿真新方法。我们提出多阶微分神经网络（multi-order differential neural network，MDNN），一种改进的径向基函数神经网络（RBFNN）模型。通过训练 MDNN，可在稳态条件下实现泊松方程与漂移扩散方程的耦合求解，而无需预先存在的数据集。据我们所知，这是首个无需任何预先存在数据的机器学习 TCAD 仿真实例。以 PN 结二极管为例，该方法有效仿真了器件的基本物理特性，自洽求解误差小于 1×10 -5。

## 英文关键词

TCAD simulation ; physics-informed neural networks ; radial basis function network ; drift-diffusion equation ; PN junction diode

## 中文关键词

TCAD 仿真；物理信息神经网络；径向基函数网络；漂移扩散方程；PN 结二极管

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
