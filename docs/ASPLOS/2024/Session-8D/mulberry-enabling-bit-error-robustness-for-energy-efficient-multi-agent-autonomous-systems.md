---
title: "MulBERRY: Enabling Bit-Error Robustness for Energy-Efficient Multi-Agent Autonomous Systems"
description: "ASPLOS 2024 · Session 8D · MulBERRY：面向高能效多智能体自主系统的位错误鲁棒性使能框架"
tags:
  - "ASPLOS2024"
  - "bit error robustness"
  - "autonomous swarms"
  - "reinforcement learning"
---

# MulBERRY: Enabling Bit-Error Robustness for Energy-Efficient Multi-Agent Autonomous Systems

**中文标题：** MulBERRY：面向高能效多智能体自主系统的位错误鲁棒性使能框架

**所属 Session：** [Session 8D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Zishen Wan, Nandhini Chandramoorthy, Karthik Swaminathan, Pin-Yu Chen, Kshitij Bhardwaj, Vijay Janapa Reddi, Arijit Raychowdhury

**来源：** ASPLOS 2024 第 2 卷，pp. 746–762；[DOI](https://doi.org/10.1145/3620665.3640420)

## 英文摘要

The adoption of autonomous swarms, consisting of a multitude of unmanned aerial vehicles (UAVs), operating in a collaborative manner, has become prevalent in mainstream application domains for both military and civilian purposes. These swarms are expected to collaboratively carry out navigation tasks and employ complex reinforcement learning (RL) models within the stringent onboard size, weight, and power constraints. While techniques such as reducing onboard operating voltage can improve the energy efficiency of both computation and flight missions, they can lead to on-chip bit failures that are detrimental to mission safety and performance. To this end, we propose MulBERRY, a multi-agent robust learning framework to enhance bit error robustness and energy efficiency for resource-constrained autonomous UAV swarms. MulBERRY supports multi-agent robust learning, both offline and on-device, with adaptive and collaborative agent-server optimizations. For the first time, MulBERRY demonstrates the practicality of robust low-voltage operation on multi-UAV systems leading to energy savings in both compute and mission quality-of-flight. We conduct extensive system-level experiments on autonomous multi-UAV navigation by leveraging algorithm-level robust learning techniques, and hardware-level bit error, thermal, and power characterizations. Through evaluations, we demonstrate that MulBERRY achieves robustness-performance-efficiency co-optimizations for autonomous UAV swarms. We also show that MulBERRY generalizes well across fault patterns, environments, UAV types, UAV agent numbers, and RL policies, with up to 18.97% reduction in flight energy, 22.07% increase in the number of successful missions, and 4.16× processing energy reduction.

## 中文摘要

由大量无人机（UAV）以协作方式运行的自主集群的采用，已成为军事和民用主流应用领域中的普遍现象。这些集群被期望在严格的机载尺寸、重量和功耗约束下协作执行导航任务，并采用复杂的强化学习（RL）模型。虽然降低机载工作电压等技术可以提高计算和飞行任务的能效，但它们可能导致片上位失效，从而危害任务安全与性能。为此，我们提出 MulBERRY，一个多智能体鲁棒学习框架，用于增强资源受限自主无人机集群的位错误鲁棒性和能效。MulBERRY 支持离线和在设备上的多智能体鲁棒学习，并具有自适应和协作式的智能体-服务器优化。MulBERRY 首次展示了在多无人机系统上进行鲁棒低电压运行的实用性，从而在计算和任务飞行质量两方面带来节能。我们通过利用算法级鲁棒学习技术以及硬件级位错误、热和功耗表征，对自主多无人机导航开展了广泛的系统级实验。通过评估，我们证明 MulBERRY 为自主无人机集群实现了鲁棒性-性能-效率的协同优化。我们还表明 MulBERRY 在故障模式、环境、无人机类型、无人机智能体数量和 RL 策略方面均具有良好的泛化能力，飞行能量最多降低 18.97%，成功任务数最多增加 22.07%，处理能量降低 4.16×。

## 英文关键词

bit error robustness ; autonomous swarms ; reinforcement learning ; low-voltage operation ; energy efficiency

## 中文关键词

位错误鲁棒性；自主集群；强化学习；低电压运行；能效

[返回 Session 8D](index.md) · [ASPLOS 2024 主页](../index.md)