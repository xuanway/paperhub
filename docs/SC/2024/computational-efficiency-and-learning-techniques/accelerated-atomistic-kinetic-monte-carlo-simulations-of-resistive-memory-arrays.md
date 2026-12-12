---
title: "Accelerated Atomistic Kinetic Monte Carlo Simulations of Resistive Memory Arrays"
description: "SC 2024 · Computational Efficiency and Learning Techniques · 阻变存储器阵列的加速原子级动力学蒙特卡洛模拟"
tags:
  - "SC2024"
  - "Accelerators"
  - "Applications and Application Frameworks"
  - "Artificial Intelligence/Machine Learning"
---

# Accelerated Atomistic Kinetic Monte Carlo Simulations of Resistive Memory Arrays

**中文标题：** 阻变存储器阵列的加速原子级动力学蒙特卡洛模拟

**所属 Session：** [Computational Efficiency and Learning Techniques](index.md) · [SC 2024](../index.md)

**作者：** Manasa Kaniselvan, Alexander Maeder, Marko Mladenovic, Mathieu Luisier, Alexandros N. Ziogas

**来源：** SC 2024，pp. 1450–1465；[DOI](https://doi.org/10.1109/SC41406.2024.00097)

## 英文摘要

Simulating emerging resistive switching memory devices, such as memristors, requires modeling frameworks that can treat the motion of point defects across nanoscale domains. Field-driven Kinetic Monte Carlo (d-KMC) methods that simulate the discrete structural evolution of atomic coordinates in the presence of external potential and heat fields can be used for this purpose. While physically similar to conventional KMC methods, field-driven approaches present different computational motifs and introduce global communication. Here, we develop the first scalable d-KMC code for resistive memory arrays at atomistic resolution. We accelerate this latency-sensitive simulation on the GPU partition of the LUMI Supercomputer, exploiting the high-speed interconnects between GPUs on the same node. Applied to the technologically relevant HfOx material stack, our code enables the first atomistic simulation of 3×3 arrays of resistive switching memory cells with more than 1 million atoms, matching the dimensions of fabricated structures.

## 中文摘要

模拟新兴的阻变存储器器件（如忆阻器）需要能够处理点缺陷在纳米尺度域内运动的建模框架。场驱动动力学蒙特卡洛（d-KMC）方法可以在外部电势场和热场存在的情况下模拟原子坐标的离散结构演化，因而可用于这一目的。虽然该方法在物理上与传统的 KMC 方法相似，但场驱动方法呈现出不同的计算模式，并引入了全局通信。在此，我们开发了首个面向阻变存储器阵列、达到原子级分辨率的可扩展 d-KMC 代码。我们在 LUMI 超级计算机的 GPU 分区上加速这一对延迟敏感的模拟，利用同一节点上 GPU 之间的高速互连。将该代码应用于具有技术相关性的 HfOx 材料叠层，我们首次实现了对包含超过 100 万个原子的 3×3 阻变存储单元阵列的原子级模拟，其尺寸与已制造的结构相匹配。

## 英文关键词

KMC, conjugate gradient, multi-GPU, mesh-free, emerging non-volatile memory

## 中文关键词

KMC；共轭梯度；多 GPU；无网格；新兴非易失性存储器

[返回 Computational Efficiency and Learning Techniques](index.md) · [SC 2024 主页](../index.md)
