---
title: "Rearchitecting a Neuromorphic Processor for Spike-Driven Brain-Computer Interfacing"
description: "MICRO 2024 · Session 7C · 面向脉冲驱动脑机接口的神经形态处理器重构"
tags:
  - "MICRO2024"
  - "Brain-Computer Interface"
  - "Neuromorphic Processor"
  - "Spike"
---

# Rearchitecting a Neuromorphic Processor for Spike-Driven Brain-Computer Interfacing

**中文标题：** 面向脉冲驱动脑机接口的神经形态处理器重构

**所属 Session：** [Session 7C](index.md) · [MICRO 2024](../index.md)

**作者：** Hunjun Lee, Yeongwoo Jang, Daye Jung, Seunghyun Song, Jangwoo Kim

**来源：** MICRO 2024，pp. 1073–1089；[DOI](https://doi.org/10.1109/MICRO61859.2024.00082)

## 英文摘要

Brain-computer interfaces (BCIs) are electrophysiological devices (e.g., electrode arrays) that connect the brain to a computer. They offer neuroscientific and technological innovations by utilizing a dedicated processor for continuous BCI signal processing. Recent studies propose a scaled-up BCI that adopts an order of magnitude larger number of electrodes to more precisely interface with the brain. As the BCI scales, utilizing a spike-driven processor emerges as an alternative processing method, where the BCI offloads computations to the processor upon detecting spikes. However, the processor design for spike-driven processing has been relatively unexplored compared to that of the continuous processor. In this work, we propose NeuroLoBe, a flexible and efficient processor design for spike-driven processing. The key idea is to utilize a neuromorphic processor to take advantage of its event-driven computing nature. We carefully rearchitect the existing neuromorphic system for the purpose of flexibly and efficiently deploying the BCI algorithms. First, we extend the instruction set architecture of the existing neuromorphic processor to flexibly deploy representative spike-driven BCI algorithms. Second, we redesign the connection controller and execution path to improve the performance. Third, we design a custom synchronization unit for scalable processing. Fourth, we implement a custom software stack to minimize load imbalance among the cores. Lastly, we design a multitask controller to simultaneously process multiple algorithms. We evaluate NeuroLoBe on four representative BCI algorithms with 11 configurations. Evaluation results show that NeuroLoBe surpasses CPU and GPU in terms of speed and energy efficiency.

## 中文摘要

脑机接口（BCI）是连接大脑与计算机的电生理器件（例如电极阵列）。它们通过专用处理器进行持续的 BCI 信号处理，从而带来神经科学与技术上的创新。近期研究提出了规模扩展的 BCI，采用高出一个数量级的电极数量，以更精确地与大脑对接。随着 BCI 规模扩大，采用脉冲驱动处理器成为一种替代处理方式：BCI 在检测到脉冲时把计算卸载给处理器。然而，相较于连续型处理器，面向脉冲驱动处理的处理器设计尚属研究空白。本工作提出 NeuroLoBe——一种灵活高效的脉冲驱动处理设计。其核心思想是利用神经形态处理器的事件驱动计算特性。我们为灵活且高效地部署 BCI 算法，对现有神经形态系统进行了细致重构：第一，扩展既有神经形态处理器的指令集架构，以灵活部署具有代表性的脉冲驱动 BCI 算法；第二，重新设计连接控制器与执行通路以提升性能；第三，设计定制同步单元以支持可扩展处理；第四，实现定制软件栈以最小化各核之间的负载不均衡；最后，设计多任务控制器以同时处理多种算法。我们在四种代表性 BCI 算法的 11 种配置上评估 NeuroLoBe。评估结果表明，NeuroLoBe 在速度与能效上均优于 CPU 与 GPU。

## 英文关键词

Brain-Computer Interface; Spike; Neuromorphic Processor; Flexibility

## 中文关键词

脑机接口；脉冲；神经形态处理器；灵活性

[返回 Session 7C](index.md) · [MICRO 2024 主页](../index.md)
