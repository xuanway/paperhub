---
title: "Cambricon-D: Full-Network Differential Acceleration for Diffusion Models"
description: "ISCA 2024 · Session 8A · Cambricon-D：面向扩散模型的全网络差分加速"
tags:
  - "ISCA2024"
  - "Diffusion Models"
  - "Machine Learning"
  - "Computer Architecture"
---

# Cambricon-D: Full-Network Differential Acceleration for Diffusion Models

**中文标题：** Cambricon-D：面向扩散模型的全网络差分加速

**所属 Session：** [Session 8A](index.md) · [ISCA 2024](../index.md)

**作者：** Weihao Kong, Yifan Hao, Qi Guo, Yongwei Zhao, Xinkai Song, Xiaqing Li, Mo Zou, Zidong Du, Rui Zhang, Chang Liu, Yuanbo Wen, Pengwei Jin, Xing Hu, Wei Li, Zhiwei Xu, Tianshi Chen

**来源：** ISCA 2024，pp. 903–914；[DOI](https://doi.org/10.1109/ISCA59077.2024.00070)

## 英文摘要

Diffusion models have made significant progress in current image generation tasks, thus becoming a prominent area of research. Diffusion models necessitate repetitive iterations on minimally altered input data across timesteps, each timestep requiring the recalculation of the entire model, resulting in a remarkable computational redundancy and substantial hardware expenditures. Performing differential computing on input data seems to be a feasible approach for addressing such computational redundancy and improving hardware efficacy. However, non-linear operations (particularly activation functions) necessitate the merging of deltas (i.e., differential values) with raw inputs repeatedly to ensure computational correctness, leading to significant memory access for loading raw inputs, which fragmentedly blocks the forwarding of deltas throughout the network and undermines performance. To solve this problem, we propose Cambricon-D, a full-network differential computing architecture with concise memory access. While maintaining the computational efficiency brought by differential computing, Cambricon-D employs a sign-mask dataflow, which requires only the loading of 1-bit signs (instead of large bitwidth raw inputs), thereby facilitating the seamless forwarding of deltas and effectively mitigating memory access overheads. Experimental results show that, compared to Diffy, Cambricon-D's dataflow reduces 66% ∼82% off-chip memory access. In total, Cambricon-D achieves 1.46× ∼2.38× speed-up over A100 on various diffusion models with different resolutions.

## 中文摘要

扩散模型（diffusion model）在当前图像生成（image generation）任务中已取得了显著的进展，因而成为当前一个十分突出的研究领域。扩散模型需要在各个时间步（timestep）上对仅有极小改动的输入数据进行重复的迭代计算，并且每一个时间步都要求对整个模型重新计算一遍，这就带来了极为可观的计算冗余（computational redundancy）以及相当高昂的硬件开销（hardware expenditure）。对输入数据执行差分计算（differential computing）似乎是应对此类计算冗余、并提升硬件效能的一条可行途径。然而，非线性运算（non-linear operation），尤其是激活函数（activation function），为了保证计算的正确性，必须反复地将增量（delta，即差分值）与原始输入（raw input）合并起来，这导致为了加载原始输入而产生大量的存储器访问（memory access），这种访问零散地阻断了增量在整个网络中的前递（forwarding），进而损害了整体性能。为解决这一问题，我们提出 Cambricon-D，这是一种具有简洁存储器访问的全网络差分计算架构。在保持差分计算所带来的计算效率的同时，Cambricon-D 采用了一种符号掩码（sign-mask）数据流（dataflow），该数据流只需加载 1 比特的符号（sign），而不必加载大位宽的原始输入，从而促成了增量的无缝前递，并有效地缓解了存储器访问开销。实验结果表明，与 Diffy 相比，Cambricon-D 的数据流减少了 66%～82% 的片外存储器访问（off-chip memory access）。总体而言，Cambricon-D 在具有不同分辨率的多种扩散模型上，相对 A100 实现了 1.46×～2.38× 的加速比。

## 英文关键词

Diffusion Models; Machine Learning; Computer Architecture

## 中文关键词

扩散模型；机器学习；计算机体系结构

[返回 Session 8A](index.md) · [ISCA 2024 主页](../index.md)
