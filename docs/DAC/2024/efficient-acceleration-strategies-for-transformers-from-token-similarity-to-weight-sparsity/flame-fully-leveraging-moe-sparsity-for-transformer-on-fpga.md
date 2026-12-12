---
title: "FLAME: Fully Leveraging MoE Sparsity for Transformer on FPGA"
description: "DAC 2024 · Efficient Acceleration Strategies for Transformers: From Token Similarity to Weight Sparsity · FLAME：在 FPGA 上充分挖掘 MoE 稀疏性"
tags:
  - "DAC2024"
  - "Mixture-of-Experts (MoE)"
  - "expert weight sparsity"
  - "circular expert prediction (CEPR)"
---

# FLAME: Fully Leveraging MoE Sparsity for Transformer on FPGA

**中文标题：** FLAME：在 FPGA 上充分挖掘 MoE 稀疏性

**所属 Session：** [Efficient Acceleration Strategies for Transformers: From Token Similarity to Weight Sparsity](index.md) · [DAC 2024](../index.md)

**作者：** Xuanda Lin, Huinan Tian, Wenxiao Xue, Lanqi Ma, Jialin Cao, Manting Zhang, Jun Yu, Kun Wang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a248；[DOI](https://doi.org/10.1145/3649329.3656507)

## 英文摘要

MoE (Mixture-of-Experts) mechanism has been widely adopted in transformer-based models to facilitate further expansion of model parameter size and enhance generalization capabilities. However, the practical deployment of MoE mechanism for transformer on resource-constrained platforms, such as FPGA, remains challenging due to heavy memory footprints and impractical runtime costs introduced by the MoE mechanism. Diving into the MoE mechanism, we raise two key observations: (1) Expert weights are heavy but cold, making it ideal to leverage expert weight sparsity. (2) There exists highly skewed expert activation paths for MoE layers in transformer-based models, making it feasible to conduct expert prediction and prefetching. Motivated by these two observations, we propose FLAME, the first algorithm-hardware co-optimized MoE accelerating framework designed to fully leverage MoE sparsity for efficient transformer deployment on FPGA. First, to leverage expert weight sparsity, we integrate an N:M pruning algorithm, allowing for the pruning of expert weights without significantly compromising model accuracy. Second, to settle expert activation sparsity, we propose a circular expert prediction (CEPR) strategy. CEPR prefetches expert weights from external storage to on-chip cache before the activated expert index is determined. Last, we cooptimize both MoE sparsity through the introduction of an efficient pruning-aware expert buffering (PA-BUF) mechanism. Experimental results demonstrate that FLAME achieves 84.4% accuracy of expert prediction with merely two expert caches on-chip. In comparison with CPU and GPU, FLAME achieves 4.12× and 1.49× speedup, respectively.

## 中文摘要

MoE（混合专家）机制已被广泛应用于基于 Transformer 的模型中，以进一步扩展模型参数量并增强泛化能力。然而，由于 MoE 机制带来的沉重内存占用和不切实际的运行时开销，在 FPGA 等资源受限平台上为 Transformer 实际部署 MoE 机制仍然充满挑战。深入分析 MoE 机制后，我们提出两个关键观察：(1) 专家权重体量大但访问冷，因此非常适合利用专家权重稀疏性。(2) 基于 Transformer 的模型中 MoE 层存在高度倾斜的专家激活路径，使得进行专家预测与预取变得可行。受这两个观察启发，我们提出 FLAME，首个算法-硬件协同优化的 MoE 加速框架，旨在充分挖掘 MoE 稀疏性，以在 FPGA 上高效部署 Transformer。首先，为利用专家权重稀疏性，我们集成了 N:M 剪枝算法，能够在不显著损害模型精度的前提下剪枝专家权重。其次，为解决专家激活稀疏性，我们提出循环专家预测（CEPR）策略。CEPR 在激活的专家索引确定之前，将专家权重从外部存储预取到片上缓存。最后，我们通过引入高效的剪枝感知专家缓冲（PA-BUF）机制，对两种 MoE 稀疏性进行协同优化。实验结果表明，FLAME 仅需片上两个专家缓存即可达到 84.4% 的专家预测准确率。与 CPU 和 GPU 相比，FLAME 分别实现了 4.12× 和 1.49× 的加速。

## 英文关键词

Mixture-of-Experts (MoE) ; expert weight sparsity ; circular expert prediction (CEPR) ; N:M pruning ; FPGA transformer acceleration

## 中文关键词

混合专家（MoE）；专家权重稀疏性；循环专家预测（CEPR）；N:M 剪枝；FPGA Transformer 加速

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
