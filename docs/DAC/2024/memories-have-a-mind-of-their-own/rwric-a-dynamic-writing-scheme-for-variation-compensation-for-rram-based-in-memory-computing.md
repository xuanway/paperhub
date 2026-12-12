---
title: "RWriC: A Dynamic Writing Scheme for Variation Compensation for RRAM-based In-Memory Computing"
description: "DAC 2024 · Memories Have a Mind of Their Own · RWriC：面向 RRAM 存内计算的偏差补偿动态写入方案"
tags:
  - "DAC2024"
  - "RRAM-Based CIM"
  - "Programming Variation"
  - "Device-to-Device Variation"
---

# RWriC: A Dynamic Writing Scheme for Variation Compensation for RRAM-based In-Memory Computing

**中文标题：** RWriC：面向 RRAM 存内计算的偏差补偿动态写入方案

**所属 Session：** [Memories Have a Mind of Their Own](index.md) · [DAC 2024](../index.md)

**作者：** Yucong Huang, Jingyu He, Tim Cheng, Chi Ying Tsui, Terry Ye

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a63；[DOI](https://doi.org/10.1145/3649329.3656227)

## 英文摘要

RRAM-based compute-in-memory (CIM) suffers from programming variation issues, specifically device-to-device variation (DDV) and cycle-to-cycle variation (CCV), which can have a detrimental impact on inference accuracy. To address these variation issues, we propose RWriC, a dynamic Writing scheme for variation Compensation for RRAM-based CIM. RWriC sequentially programs the weights, implemented by multiple RRAM cells, starting from the high significance cell (HSC) and moving towards the low significance cell (LSC). This approach leverages the knowledge of current cumulative errors and the programming targets (PTs) of other RRAM cells to dynamically adjust the PT of the RRAM currently under programming. By shifting the PT of HSC, RWriC enables the LSC to compensate for the programming errors of the HSC. Moreover, when the variation is substantial, RWriC allows the magnitude of LSC to be scaled up, providing an even wider compensation range. Through the combined application of the shifting and scaling techniques, experimental results show that the inference accuracy for ResNet50 on the CIFAR-10 dataset only drops by 0.9% under 18% device variation. In comparison to the conventional writing scheme, our RWriC approach achieves a 5-11x improvement in variation robustness for ResNet50 and Yolov8 across different tasks.

## 中文摘要

基于 RRAM 的存内计算（CIM）受到写入偏差问题的困扰，具体表现为器件间偏差（DDV）与周期间偏差（CCV），这些问题会对推理精度造成不利影响。为解决这些偏差问题，我们提出 RWriC，一种面向基于 RRAM 的 CIM 的动态写入偏差补偿方案。RWriC 对由多个 RRAM 单元实现的权重进行顺序写入，从高有效位单元（HSC）开始，逐步向低有效位单元（LSC）推进。该方法利用当前累积误差以及其它 RRAM 单元写入目标（PT）的信息，动态调整当前正在写入的 RRAM 的写入目标。通过偏移 HSC 的写入目标，RWriC 使 LSC 能够补偿 HSC 的写入误差。此外，当偏差较大时，RWriC 允许将 LSC 的量值按比例放大，从而提供更宽的补偿范围。通过偏移与缩放技术的结合应用，实验结果表明，在 18% 的器件偏差下，ResNet50 在 CIFAR-10 数据集上的推理精度仅下降 0.9%。与传统写入方案相比，我们的 RWriC 方法在 ResNet50 与 Yolov8 上跨不同任务实现了 5-11x 的偏差鲁棒性提升。

## 英文关键词

RRAM-Based CIM ; Programming Variation ; Device-to-Device Variation ; Dynamic Writing Scheme ; Inference Accuracy

## 中文关键词

基于 RRAM 的 CIM；写入偏差；器件间偏差；动态写入方案；推理精度

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
