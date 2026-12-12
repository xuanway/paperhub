---
title: "CMC: Video Transformer Acceleration via CODEC Assisted Matrix Condensing"
description: "ASPLOS 2024 · Session 7A · CMC：借助 CODEC 辅助矩阵压缩的视频 Transformer 加速"
tags:
  - "ASPLOS2024"
  - "Video transformer"
  - "CODEC"
  - "Deep neural network accelerator"
---

# CMC: Video Transformer Acceleration via CODEC Assisted Matrix Condensing

**中文标题：** CMC：借助 CODEC 辅助矩阵压缩的视频 Transformer 加速

**所属 Session：** [Session 7A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Zhuoran Song, Chunyu Qi, Fangxin Liu, Naifeng Jing, Xiaoyao Liang

**来源：** ASPLOS 2024 第 2 卷，pp. 201–215；[DOI](https://doi.org/10.1145/3620665.3640393)

## 英文摘要

Video Transformers (VidTs) have reached the forefront of accuracy in various video understanding tasks. Despite their remarkable achievements, the processing requirements for a large number of video frames still present a significant performance bottleneck, impeding their deployment to resource-constrained platforms. While accelerators meticulously designed for Vision Transformers (ViTs) have emerged, they may not be the optimal solution for VidTs, primarily due to two reasons. These accelerators tend to overlook the inherent temporal redundancy that characterizes VidTs, limiting their chance for further performance enhancement. Moreover, incorporating a sparse attention prediction module within these accelerators incurs a considerable overhead. To this end, we move our attention to the video CODEC, which is essential for video preprocessing and can be utilized to detect the temporal and spatial similarity in raw video frames, showcasing the potential of exploring the temporal and spatial redundancy in VidTs while avoiding significant costs on prediction. This paper proposes CMC, the first CODEC assisted algorithm-accelerator co-design framework (CMC) for VidT acceleration. Specifically, from the algorithm aspects, we offer CODEC-friendly inter- and intra-matrix prediction algorithms to identify the informative data on-the-fly. We then design a recovery algorithm so that we can safely skip the computation on non-informative data in the temporal and spatial domains and recover their results by copying the informative data’s features to reserve accuracy. From the hardware aspects, we propose to augment the video CODEC to make it efficiently implement inter- and intra-matrix prediction algorithms with negligible costs. Additionally, we propose a specialized CMC architecture that includes a recovery engine with fine-grained buffer management to translate the computational saving in the algorithm to real speedup. Experiments show that CMC can achieve 2.1×, 8.8×, and 42.4× speedup over state-of-the-art ViT accelerator HeatViT, A100 GPU, and Xeon CPU with negligible accuracy loss.

## 中文摘要

视频 Transformer（VidT）已在各类视频理解任务中达到最前沿的准确率。尽管取得了显著成就，大量视频帧的处理需求仍然构成显著的性能瓶颈，阻碍其部署到资源受限的平台。虽然已出现专为视觉 Transformer（ViT）精心设计的加速器，但它们可能并非 VidT 的最优方案，主要有两个原因。这些加速器往往忽视了 VidT 固有的时间冗余特性，从而限制了进一步提升性能的空间。此外，在这类加速器中引入稀疏注意力预测模块会带来相当大的开销。为此，我们将注意力转向视频 CODEC，它对视频预处理至关重要，可用于检测原始视频帧中的时间与空间相似性，从而展现出挖掘 VidT 中时间与空间冗余的潜力，同时避免预测带来的显著开销。本文提出 CMC，这是首个面向 VidT 加速的 CODEC 辅助算法-加速器协同设计框架（CMC）。具体而言，在算法层面，我们提供了 CODEC 友好的矩阵间（inter-matrix）与矩阵内（intra-matrix）预测算法，以在运行时（on-the-fly）识别信息量大的数据。随后我们设计了恢复算法，从而可以安全地跳过时间域与空间域上非信息性数据的计算，并通过把信息性数据的特征复制过来恢复其结果，以保持准确率。在硬件层面，我们提出对视频 CODEC 进行增强，使其能以可忽略的开销高效实现矩阵间与矩阵内预测算法。此外，我们提出了一种专用的 CMC 架构，其中包含带有细粒度缓冲区管理的恢复引擎，将算法上的计算节省转化为真实的加速。实验表明，在准确率损失可忽略的情况下，CMC 相比最先进的 ViT 加速器 HeatViT、A100 GPU 和 Xeon CPU 分别可实现 2.1×、8.8× 和 42.4× 的加速。

## 英文关键词

Video transformer ; CODEC ; Deep neural network accelerator

## 中文关键词

视频 Transformer；CODEC；深度神经网络加速器

[返回 Session 7A](index.md) · [ASPLOS 2024 主页](../index.md)