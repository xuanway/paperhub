---
title: "STELLAR: Energy-Efficient and Low-Latency SNN Algorithm and Hardware Co-Design with Spatiotemporal Computation"
description: "HPCA 2024 · Accelerators & Memory Systems"
tags:
  - "HPCA2024"
  - "Accelerators & Memory Systems"
---

# STELLAR: Energy-Efficient and Low-Latency SNN Algorithm and Hardware Co-Design with Spatiotemporal Computation

**作者：** Ruixin Mao, Lin Tang, Xingyu Yuan, Ye Liu, Jun Zhou（University of Electronic Science and Technology of China）

**会议：** HPCA 2024，pp. 172–185；[DOI](https://doi.org/10.1109/HPCA57654.2024.00023)

---

## 中文标题

STELLAR：面向高能效低时延 SNN 的时空计算算法—硬件协同设计

## 英文摘要

The brain-inspired Spiking Neural Network (SNN) has great potential to reduce energy consumption in AI applications. However, the state-of-the-art SNN algorithms focus on high accuracy and large sparsity by constructing complex neuron models with sparse spike generation, leading to low energy efficiency and high latency. The state-of-the-art SNN hardware designs are hard to exploit high data reuse and parallel processing dataflows due to the irregularity and time-dependency of the spikes. To address the above issues, in this work we propose STELLAR, an algorithm-hardware co-design framework exploiting rich spatiotemporal dynamics of the SNN for high energy efficiency and low latency while maintaining high accuracy. Firstly, based on the Few Spikes (FS) neuron, we propose few spikes backpropagation (FSBP) and its training flow with strong hardware awareness to adaptively train the deep SNN for a short time window and few spikes. The resulting sparse SNN enjoys rapid inference with few synaptic operations and competitive accuracy. Secondly, we propose a dedicated SNN architecture and spatiotemporal Row Stationary (stRS) dataflow to exploit large sparsity brought by the proposed algorithm for highly parallel and energy-efficient computation. Several techniques have been proposed to boost energy efficiency and speedup while maintaining accuracy, including the window-based parallel processing technique and the spatiotemporal encoding-based computation architecture. The experimental results show that 1) on the algorithm level, STELLAR outperforms the state-of-the-art SNN models with significantly fewer spikes and shorter time window on both static and neuromorphic datasets with higher or comparable accuracy; 2) on the architecture level, compared with several SOTA SNN hardware designs, STELLAR achieves up to 8.1× energy efficiency and 7.1× speedup.

## 中文摘要

受大脑启发的脉冲神经网络（SNN）在降低 AI 应用能耗方面潜力巨大。然而，当前最先进的 SNN 算法通过构造产生稀疏脉冲的复杂神经元模型来追求高精度与大稀疏度，导致能效低、时延高。同时，由于脉冲的不规则性与时间依赖性，现有 SNN 硬件设计难以充分利用数据复用与并行处理数据流。为解决上述问题，本文提出 STELLAR——一个利用 SNN 丰富时空动力学的算法—硬件协同设计框架，在保持高精度的同时实现高能效与低时延。首先，基于少脉冲（Few Spikes，FS）神经元，我们提出少脉冲反向传播（FSBP）及其训练流程，该流程具有强硬件感知能力，可自适应地训练深度 SNN 以适配短时间窗口与少量脉冲；由此得到的稀疏 SNN 以少量突触运算即可快速推理，并保持有竞争力的精度。其次，我们提出专用的 SNN 架构与时空行驻留（spatiotemporal Row Stationary，stRS）数据流，以利用所提算法带来的大稀疏性实现高并行、高能效计算。我们还提出若干技术，包括基于窗口的并行处理技术与基于时空编码的计算架构，以在保持精度的同时提升能效与速度。实验结果表明：1）在算法层面，STELLAR 在静态数据集与神经形态数据集上均以显著更少的脉冲数与更短的时间窗口超越最先进的 SNN 模型，且精度更高或相当；2）在架构层面，与多种最先进的 SNN 硬件设计相比，STELLAR 取得最高 8.1× 的能效与 7.1× 的加速。

## 英文关键词

spiking neural network; algorithm-hardware co-design; spatiotemporal computation; dataflow; energy efficiency

## 中文关键词

脉冲神经网络；算法—硬件协同设计；时空计算；数据流；能效

[返回 Session 2A](index.md) · [HPCA 2024 主页](../index.md)
