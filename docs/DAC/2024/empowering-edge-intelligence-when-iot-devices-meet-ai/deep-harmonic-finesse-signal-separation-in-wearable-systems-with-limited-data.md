---
title: "Deep Harmonic Finesse: Signal Separation in Wearable Systems with Limited Data"
description: "DAC 2024 · Empowering Edge Intelligence: When IoT Devices Meet AI · Deep Harmonic Finesse：有限数据下可穿戴系统中的信号分离"
tags:
  - "DAC2024"
  - "non-stationary quasi-periodic signals"
  - "deep harmonic neural network"
  - "pattern alignment"
---

# Deep Harmonic Finesse: Signal Separation in Wearable Systems with Limited Data

**中文标题：** Deep Harmonic Finesse：有限数据下可穿戴系统中的信号分离

**所属 Session：** [Empowering Edge Intelligence: When IoT Devices Meet AI](index.md) · [DAC 2024](../index.md)

**作者：** Mahya Saffarpour, Weitai Qian, Kourosh Vali, Begum Kasap, Herman Hedriana, Soheil Ghiasi

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a312；[DOI](https://doi.org/10.1145/3649329.3657339)

## 英文摘要

We present a method, referred to as Deep Harmonic Finesse (DHF), for separation of non-stationary quasi-periodic signals when limited data is available. The problem frequently arises in wearable systems in which, a combination of quasi-periodic physiological phenomena give rise to the sensed signal, and excessive data collection is prohibitive. Our approach utilizes prior knowledge of time-frequency patterns in the signals to mask and in-paint spectrograms. This is achieved through an application-inspired deep harmonic neural network coupled with an integrated pattern alignment component. The network's structure embeds the implicit harmonic priors within the time-frequency domain, while the pattern-alignment method transforms the sensed signal, ensuring a strong alignment with the network. The effectiveness of the algorithm is demonstrated in the context of non-invasive fetal monitoring using both synthesized and in vivo data. When applied to the synthesized data, our method exhibits significant improvements in signal-to-distortion ratio (26% on average) and mean squared error (80% on average), compared to the best competing method. When applied to in vivo data captured in pregnant animal studies, our method improves the correlation error between estimated fetal blood oxygen saturation and the ground truth by 80.5% compared to the state of the art.

## 中文摘要

我们提出一种称为 Deep Harmonic Finesse（DHF）的方法，用于在可用数据有限时分离非平稳准周期信号。该问题常见于可穿戴系统中：多种准周期生理现象共同产生传感信号，而过量数据采集又不可行。我们的方法利用信号中时频模式的先验知识来掩蔽和修复（in-paint）频谱图。这通过一个受应用启发的深度谐波神经网络与集成的模式对齐组件相结合来实现。网络结构在时频域中嵌入了隐含的谐波先验，而模式对齐方法对传感信号进行变换，确保其与网络高度对齐。该算法的有效性在无创胎儿监测场景中通过合成数据和活体数据得到了验证。应用于合成数据时，与最佳对比方法相比，我们的方法在信号失真比（平均 26%）和均方误差（平均 80%）上均有显著改善。应用于怀孕动物研究中采集的活体数据时，与当前最优方法相比，我们的方法将估计的胎儿血氧饱和度与真实值之间的相关性误差改善了 80.5%。

## 英文关键词

non-stationary quasi-periodic signals ; deep harmonic neural network ; pattern alignment ; spectrogram in-painting ; fetal monitoring

## 中文关键词

非平稳准周期信号；深度谐波神经网络；模式对齐；频谱图修复；胎儿监测

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
