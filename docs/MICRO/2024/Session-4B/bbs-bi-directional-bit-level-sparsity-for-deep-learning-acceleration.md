---
title: "BBS: Bi-directional Bit-level Sparsity for Deep Learning Acceleration"
description: "MICRO 2024 · Session 4B · BBS：面向深度学习加速的双向比特级稀疏"
tags:
  - "MICRO2024"
  - "Deep Learning Accelerator"
  - "Bit-serial Computing"
  - "Sparsity"
---

# BBS: Bi-directional Bit-level Sparsity for Deep Learning Acceleration

**中文标题：** BBS：面向深度学习加速的双向比特级稀疏

**所属 Session：** [Session 4B](index.md) · [MICRO 2024](../index.md)

**作者：** Yuzong Chen, Jian Meng, Jae-sun Seo, Mohamed S. Abdelfattah

**来源：** MICRO 2024，pp. 551–564；[DOI](https://doi.org/10.1109/MICRO61859.2024.00048)

## 英文摘要

Bit-level sparsity methods skip ineffectual zero-bit operations and are typically applicable within bit-serial deep learning accelerators. This type of sparsity at the bit-level is especially interesting because it is both orthogonal and compatible with other deep neural network (DNN) efficiency methods such as quantization and pruning. Furthermore, it comes at little or no accuracy degradation and can be performed completely post-training. However, current bit-sparsity approaches lack practicality because of (1) load imbalance from the random distribution of zero bits, (2) unoptimized external memory access because all bits are fetched from off-chip memory, and (3) high hardware implementation overhead, including large multiplexers and shifters to support sparsity at the bit level. In this work, we improve the practicality and efficiency of bit-level sparsity through a novel algorithmic bit-pruning, averaging, and compression method, and a co-designed efficient bit-serial hardware accelerator. On the algorithmic side, we introduce bi-directional bit sparsity (BBS). The key insight of BBS is that we can leverage bit sparsity in a symmetrical way to prune either zero-bits or one-bits. This significantly improves the load balance of bit-serial computing and guarantees the level of sparsity to be more than 50%. On top of BBS, we further propose two bit-level binary pruning methods that require no retraining, and can be seamlessly applied to quantized DNNs. Combining binary pruning with a new tensor encoding scheme, BBS can both skip computation and reduce the memory footprint associated with bi-directional sparse bit columns. On the hardware side, we demonstrate the potential of BBS through BitVert, a bit-serial architecture with an efficient PE design to accelerate DNNs with low overhead, exploiting our proposed binary pruning. Evaluation on seven representative DNN models shows that our approach achieves: (1) on average 1.66× reduction in model size with negligible accuracy loss of < 0.5%; (2) up to 3.03× speedup and 2.44× energy saving compared to prior DNN accelerators.

## 中文摘要

比特级稀疏方法可跳过无效的零比特运算，通常适用于按位串行（bit-serial）的深度学习加速器。这类比特层面的稀疏之所以特别值得关注，是因为它既与其他深度神经网络（DNN）效率方法（如量化与剪枝）正交，又与之兼容；此外它几乎不带来精度损失，且完全可以在训练后完成。然而，现有比特稀疏方法缺乏实用性，原因在于：（1）零比特的随机分布造成负载不均衡；（2）所有比特均从片外内存取回，外部访存未获优化；（3）硬件实现开销高，需要大型多路选择器与移位器来支持比特级稀疏。本文通过一种新颖的算法级比特剪枝、求平均与压缩方法，以及协同设计的高效比特串行硬件加速器，提升比特级稀疏的实用性与效率。在算法方面，我们提出双向比特稀疏（bi-directional bit sparsity，BBS）。BBS 的关键洞见在于可以对称地利用比特稀疏性来剪除零比特或一比特，这显著改善了比特串行计算的负载均衡，并保证稀疏度高于 50%。在 BBS 基础上，我们进一步提出两种比特级二值剪枝方法，无需重新训练，可直接应用于量化后的 DNN。将二值剪枝与新的张量编码方案结合后，BBS 可同时跳过计算并减少双向稀疏比特列所占的内存开销。在硬件方面，我们通过 BitVert 展示 BBS 的潜力：这是一种比特串行架构，采用高效的 PE 设计，借助我们提出的二值剪枝以低开销加速 DNN。在七个代表性 DNN 模型上的评估表明，我们的方法取得：（1）模型尺寸平均缩小 1.66×，精度损失小于 0.5% 且可忽略；（2）相比此前的 DNN 加速器最高 3.03× 加速与 2.44× 节能。

## 英文关键词

Deep learning accelerator; bit-serial computing; hardware-software co-design; sparsity; model compression

## 中文关键词

深度学习加速器；比特串行计算；软硬件协同设计；稀疏性；模型压缩

[返回 Session 4B](index.md) · [MICRO 2024 主页](../index.md)
