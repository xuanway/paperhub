---
title: "Error-controlled Progressive Retrieval of Scientific Data under Derivable Quantities of Interest"
description: "SC 2024 · Scientific Data Processing and Visualization · 可导出关注量约束下误差可控的科学数据渐进式检索"
tags:
  - "SC2024"
  - "Algorithms"
  - "Data Movement and Memory"
  - "I/O, Storage, Archive"
---

# Error-controlled Progressive Retrieval of Scientific Data under Derivable Quantities of Interest

**中文标题：** 可导出关注量约束下误差可控的科学数据渐进式检索

**所属 Session：** [Scientific Data Processing and Visualization](index.md) · [SC 2024](../index.md)

**作者：** Xuan Wu, Qian Gong, Jieyang Chen, Qing Liu, Norbert Podhorszki, Xin Liang, Scott Klasky

**来源：** SC 2024，pp. 1368–1383；[DOI](https://doi.org/10.1109/SC41406.2024.00092)

## 英文摘要

The unprecedented amount of scientific data has introduced heavy pressure on the current data storage and transmission systems. Progressive compression has been proposed to mitigate this problem, which offers data access with on-demand precision. However, existing approaches only consider precision control on primary data, leaving uncertainties on the quantities of interest (QoIs) derived from it. In this work, we present a progressive data retrieval framework with guaranteed error control on derivable QoIs. Our contributions are three-fold. (1) We carefully derive the theories to strictly control QoI errors during progressive retrieval. Our theory is generic and can be applied to any QoIs that can be composited by the basis of derivable QoIs proved in the paper. (2) We design and develop a generic progressive retrieval framework based on the proposed theories, and optimize it by exploring feasible progressive representations. (3) We evaluate our framework using five real-world datasets with a diverse set of QoIs. Experiments demonstrate that our framework can faithfully respect any user-specified QoI error bounds in the evaluated applications. This leads to over 2.02× performance gain in data transfer tasks compared to transferring the primary data while guaranteeing a QoI error that is less than 1E-5.

## 中文摘要

空前规模的科学数据给当前的数据存储与传输系统带来了沉重压力。渐进式压缩已被提出以缓解这一问题，它按需提供具有所需精度的数据访问。然而，现有方法仅考虑对原始数据的精度控制，而由原始数据导出的关注量（QoI）仍存在不确定性。在本工作中，我们提出了一个渐进式数据检索框架，对可导出的 QoI 提供有保证的误差控制。我们的贡献有三方面。（1）我们仔细推导了在渐进式检索过程中严格控制 QoI 误差的理论。我们的理论具有通用性，可应用于任何能够由本文所证明的可导出 QoI 基组合而成的 QoI。（2）我们基于所提出的理论设计并开发了一个通用的渐进式检索框架，并通过探索可行的渐进式表示对其进行了优化。（3）我们使用五个真实世界数据集和多样化的 QoI 集合评估了该框架。实验表明，我们的框架在所评估的应用中能够忠实满足任何用户指定的 QoI 误差界。这使得在保证 QoI 误差小于 1E-5 的同时，数据传输任务相比传输原始数据获得超过 2.02× 的性能提升。

## 英文关键词

High-performance computing, data compression, progressive retrieval, scientific data, error control

## 中文关键词

高性能计算；数据压缩；渐进式检索；科学数据；误差控制

[返回 Scientific Data Processing and Visualization](index.md) · [SC 2024 主页](../index.md)
