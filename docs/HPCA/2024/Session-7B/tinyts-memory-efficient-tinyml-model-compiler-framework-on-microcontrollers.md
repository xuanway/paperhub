---
title: "TinyTS: Memory-Efficient TinyML Model Compiler Framework on Microcontrollers"
description: "HPCA 2024 · IoT/Edge"
tags:
  - "HPCA2024"
  - "IoT/Edge"
---

# TinyTS: Memory-Efficient TinyML Model Compiler Framework on Microcontrollers

**作者：** Yu-Yuan Liu, Hong-Sheng Zheng, Yu-Fang Hu, Chen-Fong Hsu, Tsung Tai Yeh（Department of Computer Science, National Yang Ming Chiao Tung University）

**会议：** HPCA 2024，pp. 848–860；[DOI](https://doi.org/10.1109/HPCA57654.2024.00070)

---

## 中文标题

TinyTS：面向微控制器的内存高效 TinyML 模型编译框架

## 英文摘要

Deploying deep neural network (DNN) models on Microcontroller Units (MCUs) is typically limited by the tightness of the SRAM memory budget. Previously, machine learning system frameworks often allocated tensor memory layer-wise, but this will result in out-of-memory exceptions when a DNN model includes a large tensor. Patch-based inference, another past solution, reduces peak SRAM memory usage by dividing a tensor into small patches and storing one small patch at a time. However, executing these overlapping small patches requires significantly more time to complete the inference and is undesirable for MCUs. We resolve these problems by developing a novel DNN model compiler: TinyTS. In the TinyTS, our tensor partition method creates a tensor-splitting model that eliminates the redundant computation observed in the patch-based inference. Furthermore, the TinyTS memory planner significantly reduces peak SRAM memory usage by releasing the memory space of unused split tensors for other ready split tensors early before the completion of the entire tensor. Finally, TinyTS presents different optimization techniques to eliminate the metadata storage and runtime overhead when executing multiple fine-grained split tensors. Using the TensorFlow Lite for Microcontroller (TFLM) framework as a baseline, we tested the effectiveness of TinyTS. We found that TinyTS reduces the peak SRAM memory usage of 9 TinyML models up to 5.92× over the baseline. TinyTS also achieves a geometric mean of 8.83× speedup over the patch-based inference. In resolving the two key issues when deploying DNN models on MCUs, TinyTS substantially boosts memory usage efficiency for TinyML applications. The source code of TinyTS can be obtained from https://github.com/nycu-caslab/TinyTS.

## 中文摘要

在微控制器单元（MCU）上部署深度神经网络（DNN）模型，通常受制于 SRAM 内存预算的紧张。此前的机器学习系统框架往往按层分配张量内存，但当 DNN 模型包含大张量时会导致内存溢出异常。另一种过往方案——基于分块（patch）的推理——通过把一个张量切成小块、每次只存一个小块来降低 SRAM 峰值占用；然而执行这些相互重叠的小块需要显著更多时间来完成推理，对 MCU 并不理想。我们通过开发一种新颖的 DNN 模型编译器 TinyTS 来解决这些问题。在 TinyTS 中，我们的张量划分方法构建出一种张量切分模型，消除了基于分块推理中观察到的冗余计算。此外，TinyTS 的内存规划器会在整个张量完成之前，提前释放未使用的切分张量所占内存空间给其他就绪的切分张量，从而显著降低 SRAM 峰值占用。最后，TinyTS 提出多种优化技术，以消除执行大量细粒度切分张量时的元数据存储与运行时开销。我们以 TensorFlow Lite for Microcontrollers（TFLM）框架为基线测试了 TinyTS 的有效性。结果发现，TinyTS 将 9 个 TinyML 模型的 SRAM 峰值占用相比基线最多降低 5.92×，并相比基于分块的推理取得几何平均 8.83× 的加速。在解决 MCU 上部署 DNN 模型的两大关键问题方面，TinyTS 大幅提升了 TinyML 应用的内存使用效率。TinyTS 源码见 https://github.com/nycu-caslab/TinyTS。

## 英文关键词

TinyML; Deep Neural Network; Compiler; AIoT

## 中文关键词

TinyML；深度神经网络；编译器；AIoT

[返回 Session 7B](index.md) · [HPCA 2024 主页](../index.md)
