---
title: "Graph Neural Networks Automated Design and Deployment on Device-Edge Co-Inference Systems"
description: "DAC 2024 · Empowering Edge Intelligence: When IoT Devices Meet AI · 图神经网络在端-边协同推理系统上的自动化设计与部署"
tags:
  - "DAC2024"
  - "device-edge co-inference"
  - "Graph Neural Networks (GNNs)"
  - "architecture search"
---

# Graph Neural Networks Automated Design and Deployment on Device-Edge Co-Inference Systems

**中文标题：** 图神经网络在端-边协同推理系统上的自动化设计与部署

**所属 Session：** [Empowering Edge Intelligence: When IoT Devices Meet AI](index.md) · [DAC 2024](../index.md)

**作者：** Ao Zhou, Jianlei Yang, Tong Qiao, Yingjie Qi, Zhi Yang, Weisheng Zhao, Chunming Hu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a187；[DOI](https://doi.org/10.1145/3649329.3655938)

## 英文摘要

The key to device-edge co-inference paradigm is to partition models into computation-friendly and computation-intensive parts across the device and the edge, respectively. However, for Graph Neural Networks (GNNs), we find that simply partitioning without altering their structures can hardly achieve the full potential of the co-inference paradigm due to various computational-communication overheads of GNN operations over heterogeneous devices. We present GCoDE, the first automatic framework for GNN that innovatively Co-designs the architecture search and the mapping of each operation on Device-Edge hierarchies. GCoDE abstracts the device communication process into an explicit operation and fuses the search of architecture and the operations mapping in a unified space for joint-optimization. Also, the performance-awareness approach, utilized in the constraint-based search process of GCoDE, enables effective evaluation of architecture efficiency in diverse heterogeneous systems. We implement the co-inference engine and runtime dispatcher in GCoDE to enhance the deployment efficiency. Experimental results show that GCoDE can achieve up to 44.9× speedup and 98.2% energy reduction compared to existing approaches across various applications and system configurations.

## 中文摘要

端-边协同推理范式的关键在于将模型划分为计算友好的部分和计算密集的部分，分别运行在端侧和边缘侧。然而，对于图神经网络（GNN），我们发现仅仅对其进行划分而不改变其结构，由于 GNN 操作在异构设备上存在各种计算-通信开销，几乎无法发挥协同推理范式的全部潜力。我们提出 GCoDE，首个面向 GNN 的自动化框架，创新性地协同设计架构搜索与每个操作在端-边层次上的映射。GCoDE 将设备通信过程抽象为一个显式操作，并将架构搜索与操作映射融合在统一空间中进行联合优化。此外，GCoDE 的基于约束的搜索过程所采用的性能感知方法，使得在多样异构系统中能有效评估架构效率。我们在 GCoDE 中实现了协同推理引擎和运行时调度器，以提升部署效率。实验结果表明，在各种应用和系统配置下，GCoDE 相较于现有方法最高可实现 44.9× 的加速和 98.2% 的能耗降低。

## 英文关键词

device-edge co-inference ; Graph Neural Networks (GNNs) ; architecture search ; operation mapping ; GCoDE

## 中文关键词

端-边协同推理；图神经网络（GNN）；架构搜索；操作映射；GCoDE

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
