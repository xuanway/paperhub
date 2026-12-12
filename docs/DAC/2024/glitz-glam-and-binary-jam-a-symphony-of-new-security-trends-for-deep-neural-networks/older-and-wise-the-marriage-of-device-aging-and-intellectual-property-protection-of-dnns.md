---
title: "Older and Wise: The Marriage of Device Aging and Intellectual Property Protection of DNNs"
description: "DAC 2024 · Glitz, Glam, and Binary Jam: A Symphony of New Security Trends for Deep Neural Networks · 越老越智慧：器件老化与深度神经网络知识产权保护的结合"
tags:
  - "DAC2024"
  - "Deep Neural Networks"
  - "Intellectual Property Protection"
  - "Process-in-Memory"
---

# Older and Wise: The Marriage of Device Aging and Intellectual Property Protection of DNNs

**中文标题：** 越老越智慧：器件老化与深度神经网络知识产权保护的结合

**所属 Session：** [Glitz, Glam, and Binary Jam: A Symphony of New Security Trends for Deep Neural Networks](index.md) · [DAC 2024](../index.md)

**作者：** Ning Lin, Shaocong Wang, Yue Zhang, Yangu He, Kwunhang Wong, Arindam Basu, Dashan Shang, Xiaoming Chen, Zhongrui Wang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a48；[DOI](https://doi.org/10.1145/3649329.3656223)

## 英文摘要

Deep neural networks (DNNs), such as the widely-used GPT-3 with billions of parameters, are often kept secret due to high training costs and privacy concerns surrounding the data used to train them. Previous approaches to securing DNNs typically require expensive circuit redesign, resulting in additional overheads such as increased area, energy consumption, and latency. To address these issues, we propose a novel hardware-software co-design approach for DNN intellectual property (IP) protection that capitalizes on the inherent aging characteristics of circuits and a novel differential orientation fine-tuning (DOFT) to ensure effective protection. Hardware-wise, we employ random aging to produce authorized chips. This process circumvents the need for chip redesign, thereby eliminating any additional hardware overhead during the inference procedure of DNNs. Moreover, the authorized chips demonstrate a considerable disparity in DNN inference performance when compared to unauthorized chips. Software-wise, we propose a novel DOFT, which allows pre-trained DNNs to maintain their original accuracy on authorized chips with minimal fine-tuning, while the model's performance on unauthorized chips is reduced to random guessing. Extensive experiments on various models, including MLP, VGG, ResNet, Mixer, and SwinTransformer, with lightweight binary and practical multi-bit weights demonstrate that the proposed method achieves effective IP protection, with only 10% accuracy on unauthorized chips, while preserving nearly the original accuracy on authorized ones.

## 中文摘要

深度神经网络（DNN），例如广泛使用的、拥有数十亿参数的 GPT-3，由于其高昂的训练成本以及训练所用数据带来的隐私顾虑，往往需要保密。以往保护 DNN 的方法通常需要昂贵的电路重新设计，从而带来面积、能耗与延迟等额外开销。为解决这些问题，我们提出一种新颖的软硬件协同设计方法用于 DNN 知识产权（IP）保护，它利用电路固有的老化特性以及一种新颖的差分定向微调（DOFT）来确保有效保护。在硬件层面，我们采用随机老化来生产授权芯片。该过程免除了芯片重新设计的需要，从而在 DNN 推理过程中消除了任何额外的硬件开销。此外，与未授权芯片相比，授权芯片在 DNN 推理性能上表现出相当大的差异。在软件层面，我们提出一种新颖的 DOFT，使预训练的 DNN 在授权芯片上仅需极少微调即可保持其原始精度，而模型在未授权芯片上的性能则降至随机猜测水平。在包括 MLP、VGG、ResNet、Mixer 和 SwinTransformer 等多种模型上、采用轻量级二值与实用多位权重的广泛实验表明，所提方法实现了有效的 IP 保护，在未授权芯片上精度仅为 10%，而在授权芯片上几乎保持原始精度。

## 英文关键词

Deep Neural Networks ; Intellectual Property Protection ; Process-in-Memory ; Device Aging ; Hardware-software co-design

## 中文关键词

深度神经网络（DNN）；知识产权保护；存内计算（PIM）；器件老化；软硬件协同设计

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
