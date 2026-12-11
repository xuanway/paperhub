---
title: "Usás: A Sustainable Continuous-Learning Framework for Edge Servers"
description: "HPCA 2024 · IoT/Edge"
tags:
  - "HPCA2024"
  - "IoT/Edge"
---

# Usás: A Sustainable Continuous-Learning Framework for Edge Servers

**作者：** Cyan Subhra Mishra, Jack Sampson, Mahmut Taylan Kandemir, Vijaykrishnan Narayanan, Chita R. Das（Department of Computer Science and Engineering, The Pennsylvania State University）

**会议：** HPCA 2024，pp. 891–907；[DOI](https://doi.org/10.1109/HPCA57654.2024.00073)

---

## 中文标题

Usás：面向边缘服务器的可持续持续学习框架

## 英文摘要

Edge servers have recently become very popular for performing localized analytics, especially on video, as they reduce data traffic and protect privacy. However, due to their resource constraints, these servers often employ compressed models, which are typically prone to data drift. Consequently, for edge servers to provide cloud-comparable quality, they must also perform continuous learning to mitigate this drift. However, at expected deployment scales, performing continuous training on every edge server is not sustainable due to their aggregate power demands on grid supply and associated sustainability footprints. To address these challenges, we propose Usás, an approach combining algorithmic adjustments, hardware-software co-design, and morphable acceleration hardware to enable the training of workloads on these edge servers to be powered by renewable, but intermittent, solar power that can sustainably scale alongside data sources. Our evaluation of Usás on a real-world traffic dataset indicates that our continuous learning approach simultaneously improves both accuracy and efficiency: Usás offers a 4.96% greater mean accuracy than prior approaches while our morphable accelerator that adapts to solar variance can save up to {234.95 kWh, 2.63 MWh}/year/edge-server compared to a {DNN accelerator, data center scale GPU}, respectively.

## 中文摘要

边缘服务器近来在本地化分析（尤其是视频分析）方面非常流行，因为它们既能减少数据流量又能保护隐私。然而，受资源限制，这类服务器常采用压缩模型，而压缩模型通常易受数据漂移影响。因此，边缘服务器要提供可与云端比肩的质量，就必须同时进行持续学习以缓解这种漂移。然而，在预期的部署规模下，对每台边缘服务器都进行持续训练是不可持续的——因为它们对电网供电的总功耗需求及相关可持续性足迹过大。为应对这些挑战，我们提出 Usás：一种结合算法调整、软硬件协同设计与可变形加速硬件的方法，使这些边缘服务器上的工作负载训练能够由可再生但间歇性的太阳能供电，从而随数据源一同可持续扩展。我们在真实交通数据集上对 Usás 的评估表明，我们的持续学习方法同时提升了精度与效率：Usás 的平均精度比此前方法高 4.96%，而我们能适应太阳能波动的可变形加速器，相比 {DNN 加速器、数据中心级 GPU} 分别可为每台边缘服务器每年节省多达 {234.95 kWh、2.63 MWh}。

## 英文关键词

Intermittent Computing; IoT and edge computing; Machine Learning Training; Sustainability; Edge Servers

## 中文关键词

间歇性计算；物联网与边缘计算；机器学习训练；可持续性；边缘服务器

[返回 Session 7B](index.md) · [HPCA 2024 主页](../index.md)
