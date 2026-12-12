---
title: "FDCA: Fine-grained Digital-CIM based CNN Accelerator with Hybrid Quantization and Weight-Stationary Dataflow"
description: "DAC 2024 · Memories Have a Mind of Their Own · FDCA：基于细粒度数字 CIM 的混合量化与权重驻留数据流 CNN 加速器"
tags:
  - "DAC2024"
  - "compute-in-memory-based accelerator"
  - "approximate computing"
  - "hybrid quantization"
---

# FDCA: Fine-grained Digital-CIM based CNN Accelerator with Hybrid Quantization and Weight-Stationary Dataflow

**中文标题：** FDCA：基于细粒度数字 CIM 的混合量化与权重驻留数据流 CNN 加速器

**所属 Session：** [Memories Have a Mind of Their Own](index.md) · [DAC 2024](../index.md)

**作者：** Bo Liu, Qingwen Wei, Yang Zhang, Xingyu Xu, Zihan Zou, Xinxiang Huang, Xin Si, Hao Cai

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a144；[DOI](https://doi.org/10.1145/3649329.3656253)

## 英文摘要

Digital-Compute-in-memory (DCIM) has demonstrated significant energy and area efficiency in convolutional neural network (CNN) accelerators, particularly for high precision applications. However, to mitigate parasitic effects on word and bit lines, most DCIMs employ fine-grained multiply-accumulate operations, which introduces new challenges and opportunities but has not been widely explored. This paper proposes FDCA: a fine-grained digital-CIM based CNN accelerator with hybrid quantization and weight-stationary dataflow, in which the key contributions are :1) a hybrid quantization approach for CNNs leveraging hessian trace and approximation is utilized. This method incorporates the ratio of computation time and storage time into quantization, achieving high efficiency while maintaining accuracy; 2) a Cartesian Genetic Programming based approximate shift and accumulate with error compensation is proposed, where an approximate adder tree is generated to compensate for errors introduced by DCIM; 3) an optimized weight-stationary dataflow is used to improve the utilization of CIM and eliminate dataflow stalls. The experimental results demonstrate that under 28-nm process, when running VGG16 and ResNet50 on CIFAR100, the proposed FDCA achieves 17.1TOPS/W and 18.79TOPS/W with only a slight decrease in accuracy by 0.71% and 0.98%, respectively. Compared to previous works, this work achieves 1.76× and 1.28× better in energy efficiency with less accuracy loss.

## 中文摘要

数字存内计算（DCIM）在卷积神经网络（CNN）加速器中已展现出显著的能效与面积效率，尤其适用于高精度应用。然而，为缓解字线与位线上的寄生效应，大多数 DCIM 采用细粒度乘累加操作，这带来了新的挑战与机遇，但尚未得到广泛探索。本文提出 FDCA：一种基于细粒度数字 CIM 的 CNN 加速器，具备混合量化与权重驻留数据流，其主要贡献为：1）采用了一种利用 Hessian 迹与近似的 CNN 混合量化方法。该方法将计算时间与存储时间的比值纳入量化考量，在保持精度的同时实现高效率；2）提出了一种基于笛卡尔遗传规划的带误差补偿近似移位累加，其中生成近似加法树以补偿 DCIM 引入的误差；3）采用优化的权重驻留数据流以提升 CIM 的利用率并消除数据流停顿。实验结果表明，在 28nm 工艺下，当在 CIFAR100 上运行 VGG16 和 ResNet50 时，所提出的 FDCA 分别达到 17.1TOPS/W 和 18.79TOPS/W，精度仅分别下降 0.71% 和 0.98%。与先前工作相比，本工作在能效上分别提升 1.76× 和 1.28×，且精度损失更小。

## 英文关键词

compute-in-memory-based accelerator ; approximate computing ; hybrid quantization ; convolution neural networks ; weight-stationary dataflow

## 中文关键词

基于存内计算的加速器；近似计算；混合量化；卷积神经网络；权重驻留数据流

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
