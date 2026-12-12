---
title: "Energy-Adaptive Buffering for Efficient, Responsive, and Persistent Batteryless Systems"
description: "ASPLOS 2024 · Session 8D · 面向高效、响应及时且持久无电池系统的能量自适应缓冲"
tags:
  - "ASPLOS2024"
  - "batteryless systems"
  - "energy harvesting"
  - "buffer capacitor"
---

# Energy-Adaptive Buffering for Efficient, Responsive, and Persistent Batteryless Systems

**中文标题：** 面向高效、响应及时且持久无电池系统的能量自适应缓冲

**所属 Session：** [Session 8D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Harrison Williams, Matthew Hicks

**来源：** ASPLOS 2024 第 3 卷，pp. 268–282；[DOI](https://doi.org/10.1145/3620666.3651370)

## 英文摘要

Batteryless energy harvesting systems enable a wide array of new sensing, computation, and communication platforms untethered by power delivery or battery maintenance demands. Energy harvesters charge a buffer capacitor from an unreliable environmental source until enough energy is stored to guarantee a burst of operation despite changes in power input. Current platforms use a fixed-size buffer chosen at design time to meet constraints on charge time or application longevity, but static energy buffers are a poor fit for the highly volatile power sources found in real-world deployments: fixed buffers waste energy both as heat when they reach capacity during a power surplus and as leakage when they fail to charge the system during a power deficit. To maximize batteryless system performance in the face of highly dynamic input power, we propose REACT: a responsive buffering circuit which varies total capacitance according to net input power. REACT uses a variable capacitor bank to expand capacitance to capture incoming energy during a power surplus and reconfigures internal capacitors to reclaim additional energy from each capacitor as power input falls. Compared to fixed-capacity systems, REACT captures more energy, maximizes usable energy, and efficiently decouples system voltage from stored charge—enabling low-power and high-performance designs previously limited by ambient power. Our evaluation on real-world platforms shows that REACT eliminates the tradeoff between responsiveness, efficiency, and longevity, increasing the energy available for useful work by an average 25.6% over static buffers optimized for reactivity and capacity, improving event responsiveness by an average 7.7× without sacrificing capacity, and enabling programmer directed longevity guarantees.

## 中文摘要

无电池能量收集系统能够实现广泛的新的传感、计算和通信平台，这些平台不受供电或电池维护需求的束缚。能量收集器从不可靠的环境源为缓冲电容充电，直到储存足够的能量以保证在一次功率输入变化中仍能维持一段工作突发。当前平台使用在设计时选定的固定尺寸缓冲，以满足对充电时间或应用寿命的约束；但静态能量缓冲很不适合现实部署中高度波动的功率源：固定缓冲在功率盈余期间达到容量时以热的形式浪费能量，在功率亏缺期间又因无法为系统充电而通过漏电浪费能量。为在高度动态的输入功率下最大化无电池系统性能，我们提出 REACT：一种响应式缓冲电路，它根据净输入功率改变总电容。REACT 使用可变电容库，在功率盈余期间扩展电容以捕获输入能量，并在功率输入下降时重构内部电容，从每个电容中回收更多能量。与固定容量系统相比，REACT 捕获更多能量、最大化可用能量，并高效地将系统电压与所存储电荷解耦——从而实现了此前受环境功率限制的低功耗高性能设计。我们在真实平台上的评估表明，REACT 消除了响应性、效率与寿命之间的权衡：相对于为响应性和容量优化的静态缓冲，用于有用工作的可用能量平均增加 25.6%；在不牺牲容量的情况下，事件响应性平均提升 7.7×；并实现了程序员可指定的寿命保证。

## 英文关键词

batteryless systems ; energy harvesting ; buffer capacitor ; dynamic capacitance ; intermittent computing

## 中文关键词

无电池系统；能量收集；缓冲电容；动态电容；间歇计算

[返回 Session 8D](index.md) · [ASPLOS 2024 主页](../index.md)