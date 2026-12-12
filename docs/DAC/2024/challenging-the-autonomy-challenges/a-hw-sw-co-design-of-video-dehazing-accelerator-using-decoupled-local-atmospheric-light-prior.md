---
title: "A HW/SW Co-Design of Video Dehazing Accelerator Using Decoupled Local Atmospheric Light Prior"
description: "DAC 2024 · Challenging the Autonomy Challenges · 基于解耦局部大气光先验的视频去雾加速器软硬件协同设计"
tags:
  - "DAC2024"
  - "FPGA"
  - "decoupled atmospheric light"
  - "haze removal"
---

# A HW/SW Co-Design of Video Dehazing Accelerator Using Decoupled Local Atmospheric Light Prior

**中文标题：** 基于解耦局部大气光先验的视频去雾加速器软硬件协同设计

**所属 Session：** [Challenging the Autonomy Challenges](index.md) · [DAC 2024](../index.md)

**作者：** Yanjie Tan, Yifu Zhu, Zhaoyang Huang, Feiteng Nie, Huailiang Tan

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a256；[DOI](https://doi.org/10.1145/3649329.3656512)

## 英文摘要

In this paper, we introduce DLAPID, a novel decoupled parallel hardware-software co-design architecture for real-time video dehazing. From a software point of view, DLAPID isolates the atmospheric light operation from the initial transmission estimation to take full advantage of the hardware accelerators' parallelization features. For the hardware implementation, we deploy DLAPID both on FPGA and GPU platforms and validate its effectiveness. Using both real-world driving scenario testing sets and ground-truth datasets, we quantitatively and qualitatively assess the proposed method against several SOTA (state-of-the-art) video dehazing models. The outcomes of our experiments demonstrate that our approach achieves better dehazing performance with lower power consumption and has real-time processing capabilities, thereby preventing potential accidents of autonomous vehicles.

## 中文摘要

本文提出 DLAPID，一种面向实时视频去雾的新型解耦并行软硬件协同设计架构。从软件角度看，DLAPID 将大气光运算与初始透射率估计解耦，以充分利用硬件加速器的并行化特性。在硬件实现方面，我们将 DLAPID 分别部署在 FPGA 与 GPU 平台上并验证其有效性。我们使用真实驾驶场景测试集与真值数据集，从定量与定性两方面将该方法同若干 SOTA（state-of-the-art，最先进）视频去雾模型进行对比评估。实验结果证明，我们的方法在更低的功耗下取得了更好的去雾性能，并具备实时处理能力，从而可避免自动驾驶车辆的潜在事故。

## 英文关键词

FPGA ; decoupled atmospheric light ; haze removal ; real-time ; video dehazing

## 中文关键词

FPGA；解耦大气光；去雾；实时；视频去雾

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
