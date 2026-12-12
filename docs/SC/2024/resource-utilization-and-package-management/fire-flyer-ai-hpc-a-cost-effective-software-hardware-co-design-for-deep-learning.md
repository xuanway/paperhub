---
title: "Fire-Flyer AI-HPC: A Cost-Effective Software-Hardware Co-Design for Deep Learning"
description: "SC 2024 · Resource Utilization and Package Management · Fire-Flyer AI-HPC：面向深度学习的低成本软硬件协同设计"
tags:
  - "SC2024"
  - "Accelerators"
  - "Artificial Intelligence/Machine Learning"
  - "Codesign"
---

# Fire-Flyer AI-HPC: A Cost-Effective Software-Hardware Co-Design for Deep Learning

**中文标题：** Fire-Flyer AI-HPC：面向深度学习的低成本软硬件协同设计

**所属 Session：** [Resource Utilization and Package Management](index.md) · [SC 2024](../index.md)

**作者：** Wei An, Xiao Bi, Guanting Chen, Shanhuang Chen, Chengqi Deng, Honghui Ding, Kai Dong, Qiushi Du, Wenjun Gao, Kang Guan, Jianzhong Guo, Yongqiang Guo, Zhe Fu, Ying He, Panpan Huang, Jiashi Li, Wenfeng Liang, Xiaodong Liu, Xin Liu, Yiyuan Liu, Yuxuan Liu, Shanghao Lu, Xuan Lu, Xiaotao Nie, Tian Pei, Junjie Qiu, Hui Qu, Zehui Ren, Zhangli Sha, Xuecheng Su, Xiaowen Sun, Yixuan Tan, Minghui Tang, Shiyu Wang, Yaohui Wang, Yongji Wang, Ziwei Xie, Yiliang Xiong, Yanhong Xu, Shengfeng Ye, Shuiping Yu, Yukun Zha, Liyue Zhang, Haowei Zhang, Mingchuan Zhang, Wentao Zhang, Yichao Zhang, Chenggang Zhao, Yao Zhao, Shangyan Zhou, Shunfeng Zhou, Yuheng Zou

**来源：** SC 2024，pp. 1314–1336；[DOI](https://doi.org/10.1109/SC41406.2024.00089)

## 英文摘要

The rapid progress in Deep Learning (DL) and Large Language Models (LLMs) has exponentially increased demands of computational power and bandwidth. This, combined with the high costs of faster computing chips and interconnects, has significantly inflated High Performance Computing (HPC) construction costs. To address these challenges, we introduce the Fire-Flyer AI-HPC architecture, a synergistic hardware-software co-design framework and its best practices. For DL training, we deployed the Fire-Flyer 2 with 10,000 PCIe A100 GPUs, achieved performance approximating the DGX-A100 while reducing costs by half and energy consumption by 40%. We specifically engineered HFReduce to accelerate allreduce communication and implemented numerous measures to keep our Computation-Storage Integrated Network congestion-free. Through our software stack, including HaiScale, 3FS, and HAI-Platform, we achieved substantial scalability by overlapping computation and communication. Our system-oriented experience from DL training provides valuable insights to drive future advancements in AI-HPC.

## 中文摘要

深度学习（DL）与大语言模型（LLM）的快速进展使算力与带宽需求呈指数级增长。再加上更快的计算芯片和互连的高昂成本，这大幅推高了高性能计算（HPC）的建设成本。为应对这些挑战，我们提出了 Fire-Flyer AI-HPC 架构，一个软硬件协同设计的协同框架及其最佳实践。在深度学习训练方面，我们部署了拥有 10,000 块 PCIe A100 GPU 的 Fire-Flyer 2，取得了接近 DGX-A100 的性能，同时将成本减半、能耗降低 40%。我们专门设计了 HFReduce 以加速 allreduce 通信，并实施了多项措施以保持我们的计算-存储一体化网络无拥塞。通过我们的软件栈（包括 HaiScale、3FS 和 HAI-Platform），我们通过重叠计算与通信实现了可观的扩展性。我们在深度学习训练中积累的面向系统的经验，为推动 AI-HPC 的未来发展提供了宝贵的洞见。

## 英文关键词

High Performance Computing, Cost-Effective, All-Reduce, Best Practices, Deep Learning, Machine Learning, Large Language Models, Artificial Intelligence Infrastructure

## 中文关键词

高性能计算；低成本；All-Reduce；最佳实践；深度学习；机器学习；大语言模型；人工智能基础设施

[返回 Resource Utilization and Package Management](index.md) · [SC 2024 主页](../index.md)
