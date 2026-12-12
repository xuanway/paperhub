---
title: "ScaleFold: Reducing AlphaFold Initial Training Time to 10 Hours"
description: "DAC 2024 · Foundation Models for EDA and Beyond · ScaleFold：将 AlphaFold 初始训练时间缩短至 10 小时"
tags:
  - "DAC2024"
  - "AI for Science"
  - "Alphafold"
  - "Protein Folding"
---

# ScaleFold: Reducing AlphaFold Initial Training Time to 10 Hours

**中文标题：** ScaleFold：将 AlphaFold 初始训练时间缩短至 10 小时

**所属 Session：** [Foundation Models for EDA and Beyond](index.md) · [DAC 2024](../index.md)

**作者：** Feiwen Zhu, Arkadiusz Nowaczynski, Rundong Li, Jie Xin, Yifei Song, Michal Marcinkiewicz, Sukru Eryilmaz, June Yang, Michael Andersch

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a265；[DOI](https://doi.org/10.1145/3649329.3657326)

## 英文摘要

AlphaFold2 has been hailed as a breakthrough in protein folding. It can rapidly predict protein structures with lab-grade accuracy. However, its training procedure is prohibitively time-consuming, and gets diminishing benefits from scaling to more compute resources. In this work, we conducted a comprehensive analysis on the AlphaFold training procedure, identified that inefficient communications and overhead-dominated computations were the key factors that prevented the AlphaFold training from effective scaling. We introduced ScaleFold, a systematic training method that incorporated optimizations specifically for these factors. ScaleFold successfully scaled the AlphaFold training to 2080 NVIDIA H100 GPUs with high resource utilization. In the MLPerf HPC v3.0 benchmark, ScaleFold finished the OpenFold benchmark in 7.51 minutes, shown over 6× speedup than the baseline. For training the AlphaFold model from scratch, ScaleFold completed the pretraining in 10 hours, a significant improvement over the seven days required by the original AlphaFold pretraining baseline.

## 中文摘要

AlphaFold2 被誉为蛋白质折叠领域的突破。它能够以实验室级的精度快速预测蛋白质结构。然而，其训练过程耗时过长，并且从扩展到更多计算资源中获得的收益逐渐递减。在本工作中，我们对 AlphaFold 训练过程进行了全面分析，发现低效的通信和以开销为主的计算是阻碍 AlphaFold 训练有效扩展的关键因素。我们引入 ScaleFold，一种系统化的训练方法，针对这些因素融入了专门的优化。ScaleFold 成功地将 AlphaFold 训练扩展至 2080 块 NVIDIA H100 GPU，并保持高资源利用率。在 MLPerf HPC v3.0 基准中，ScaleFold 在 7.51 分钟内完成了 OpenFold 基准，相比基线展示了超过 6× 的加速。对于从零开始训练 AlphaFold 模型，ScaleFold 在 10 小时内完成了预训练，相比原始 AlphaFold 预训练基线所需的七天是显著的改进。

## 英文关键词

AI for Science ; Alphafold ; Protein Folding ; Distributed Training ; GPU

## 中文关键词

科学智能；AlphaFold；蛋白质折叠；分布式训练；GPU

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
