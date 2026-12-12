---
title: "MTL-Split: Multi-Task Learning for Edge Devices using Split Computing"
description: "DAC 2024 · From Conception to Deployment, a Journey in CPS and IoT Design · MTL-Split：使用拆分计算实现边缘设备上的多任务学习"
tags:
  - "DAC2024"
  - "Split Computing"
  - "Multi-Task Learning"
  - "Deep Neural Networks"
---

# MTL-Split: Multi-Task Learning for Edge Devices using Split Computing

**中文标题：** MTL-Split：使用拆分计算实现边缘设备上的多任务学习

**所属 Session：** [From Conception to Deployment, a Journey in CPS and IoT Design](index.md) · [DAC 2024](../index.md)

**作者：** Luigi Capogrosso, Enrico Fraccaroli, Samarjit Chakraborty, Franco Fummi, Marco Cristani

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a261；[DOI](https://doi.org/10.1145/3649329.3655686)

## 英文摘要

Split Computing (SC), where a Deep Neural Network (DNN) is intelligently split with a part of it deployed on an edge device and the rest on a remote server is emerging as a promising approach. It allows the power of DNNs to be leveraged for latency-sensitive applications that do not allow the entire DNN to be deployed remotely, while not having sufficient computation bandwidth available locally. In many such embedded systems scenarios, such as those in the automotive domain, computational resource constraints also necessitate Multi-Task Learning (MTL), where the same DNN is used for multiple inference tasks instead of having dedicated DNNs for each task, which would need more computing bandwidth. However, how to partition such a multi-tasking DNN to be deployed within a SC framework has not been sufficiently studied. This paper studies this problem, and MTL-Split, our novel proposed architecture, shows encouraging results on both synthetic and real-world data. The source code is available at https://github.com/intelligolabs/MTL-Split.

## 中文摘要

拆分计算（SC）将深度神经网络（DNN）智能地切分，其中一部分部署在边缘设备上、其余部分部署在远程服务器上，正逐渐成为一种有前景的方法。它使得 DNN 的能力可用于延迟敏感型应用，这些应用不允许将整个 DNN 远程部署，而本地又不具备足够的计算带宽。在许多此类嵌入式系统场景中（例如汽车领域），计算资源受限同样使得多任务学习（MTL）成为必需，即用同一个 DNN 完成多个推理任务，而不是为每个任务配置专用 DNN——后者需要更多计算带宽。然而，如何划分这样多任务的 DNN 以部署在 SC 框架内，尚未得到充分研究。本文研究了这一问题，我们提出的新架构 MTL-Split 在合成数据与真实数据上都展现出令人鼓舞的结果。源代码可在 https://github.com/intelligolabs/MTL-Split 获取。

## 英文关键词

Split Computing ; Multi-Task Learning ; Deep Neural Networks ; Edge Devices ; Latency-sensitive applications

## 中文关键词

拆分计算；多任务学习；深度神经网络；边缘设备；延迟敏感型应用

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
