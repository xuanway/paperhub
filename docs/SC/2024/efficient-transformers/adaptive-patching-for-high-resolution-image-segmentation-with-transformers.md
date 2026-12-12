---
title: "Adaptive Patching for High-resolution Image Segmentation with Transformers"
description: "SC 2024 · Efficient Transformers · 面向 Transformer 高分辨率图像分割的自适应分块"
tags:
  - "SC2024"
  - "Accelerators"
  - "Algorithms"
  - "Artificial Intelligence/Machine Learning"
---

# Adaptive Patching for High-resolution Image Segmentation with Transformers

**中文标题：** 面向 Transformer 高分辨率图像分割的自适应分块

**所属 Session：** [Efficient Transformers](index.md) · [SC 2024](../index.md)

**作者：** Enzhi Zhang, Isaac Lyngaas, Peng Chen, Xiao Wang, Jun Igarashi, Yuankai Huo, Masaharu Munetomo, Mohamed Wahib

**来源：** SC 2024，pp. 1194–1209；[DOI](https://doi.org/10.1109/SC41406.2024.00082)

## 英文摘要

Attention-based models are proliferating in the space of image analytics, including segmentation. The standard method of feeding images to transformer encoders is to divide the images into patches and then feed the patches to the model as a linear sequence of tokens. For high-resolution images, e.g. microscopic pathology images, the quadratic compute and memory cost prohibits the use of an attention-based model, if we are to use smaller patch sizes that are favorable in segmentation. The solution is to either use custom complex multi-resolution models or approximate attention schemes. We take inspiration from Adapative Mesh Refinement (AMR) methods in HPC by adaptively patching the images, as a pre-processing step, based on the image details to reduce the number of patches being fed to the model, by orders of magnitude. This method has a negligible overhead, and works seamlessly with any attention-based model, i.e. it is a pre-processing step that can be adopted by any attention-based model without friction. We demonstrate superior segmentation quality over SoTA segmentation models for real-world pathology datasets while gaining a geomean speedup of 6.9× for resolutions up to 64K2, on up to 2, 048 GPUs.

## 中文摘要

基于注意力的模型正在图像分析（包括分割）领域迅速普及。将图像送入 transformer 编码器的标准方法是把图像划分为图像块（patch），然后将这些块作为线性 token 序列送入模型。对于高分辨率图像（例如显微病理图像），若采用有利于分割的较小块尺寸，二次方的计算与内存开销会使基于注意力的模型无法使用。解决方案要么是使用定制的复杂多分辨率模型，要么是近似注意力机制。我们受 HPC 中自适应网格细化（AMR）方法的启发，根据图像细节自适应地对图像进行分块，作为预处理步骤，从而将送入模型的块数量减少数个数量级。该方法额外开销可忽略，并且能与任何基于注意力的模型无缝配合，即它是一个可被任何基于注意力的模型无摩擦采用的预处理步骤。我们在真实世界的病理数据集上展示了优于 SoTA 分割模型的分割质量，同时在分辨率高达 64K2、最多 2,048 块 GPU 的条件下取得 6.9× 的几何平均加速。

## 中文关键词

图像分割；Transformer；自适应分块；注意力机制；高分辨率图像处理

[返回 Efficient Transformers](index.md) · [SC 2024 主页](../index.md)
