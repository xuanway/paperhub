---
title: "ThermalScope: A Practical Interrupt Side Channel Attack Based On Thermal Event Interrupts"
description: "DAC 2024 · What's Your Best Side? · ThermalScope：一种基于热事件中断的实用中断侧信道攻击"
tags:
  - "DAC2024"
  - "thermal event interrupts"
  - "interrupt side channel"
  - "covert channel"
---

# ThermalScope: A Practical Interrupt Side Channel Attack Based On Thermal Event Interrupts

**中文标题：** ThermalScope：一种基于热事件中断的实用中断侧信道攻击

**所属 Session：** [What's Your Best Side?](index.md) · [DAC 2024](../index.md)

**作者：** Xin Zhang, Zhi Zhang, Qingni Shen, Wenhao Wang, Yansong Gao, Zhuoxi Yang, Zhonghai Wu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a28；[DOI](https://doi.org/10.1145/3649329.3656525)

## 英文摘要

While interrupts play a critical role in modern OSes, they have been exploited as a wide range of side channel attacks to break system confidentiality, such as keystroke interrupts, graphic interrupts and network interrupts. In this paper, we propose ThermalScope, a new side channel that exploits thermal event interrupts, which is adaptable for both native and browser scenarios and incorporates two heat amplifying techniques. The thermal event interrupts are activated only when the CPU package temperature reaches a fixed threshold that is determined by manufacturers. Our key observation is that workloads running on CPUs inevitably generates their distinct heat, which can be correlated with the thermal event interrupts. To demonstrate the viability of ThermalScope, we conduct a comprehensive evaluation on multiple Ubuntu OSes with different Intel-based CPUs. First, we show that the activation of thermal event interrupts correlates with the level of CPU temperature. We then apply ThermalScope to mount different side channel attacks, i.e., building covert channels with a transmission rate of 0.1 b/s, fingerprinting DNN model architectures with an accuracy of over 90% and breaking KASLR within 8.2 hours.

## 中文摘要

尽管中断在现代操作系统中起着关键作用，但它们也已被用于开展一系列广泛的侧信道攻击，以破坏系统机密性，例如击键中断、图形中断和网络中断。在本文中，我们提出了 ThermalScope，一种利用热事件中断的新型侧信道，它同时适用于原生（native）场景和浏览器场景，并融合了两项热量放大技术。热事件中断仅在 CPU 封装温度达到由制造商确定的固定阈值时才会被激活。我们的关键观察是：在 CPU 上运行的工作负载不可避免地会产生各自特有的热量，而该热量可以与热事件中断相关联。为证明 ThermalScope 的可行性，我们在搭载不同 Intel CPU 的多个 Ubuntu 操作系统上开展了全面评估。首先，我们表明热事件中断的激活与 CPU 温度水平相关。随后，我们应用 ThermalScope 发起不同的侧信道攻击，即：构建传输速率为 0.1 b/s 的隐蔽信道、以超过 90% 的准确率对 DNN 模型架构进行指纹识别，以及在 8.2 小时内破解 KASLR。

## 英文关键词

thermal event interrupts ; interrupt side channel ; covert channel ; DNN model architecture fingerprinting ; KASLR

## 中文关键词

热事件中断；中断侧信道；隐蔽信道；DNN 模型架构指纹识别；KASLR

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
