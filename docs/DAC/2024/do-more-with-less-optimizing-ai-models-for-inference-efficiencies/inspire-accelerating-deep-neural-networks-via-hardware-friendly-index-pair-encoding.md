---
title: "INSPIRE: Accelerating Deep Neural Networks via Hardware-friendly Index-Pair Encoding"
description: "DAC 2024 · Do-More-with-Less: Optimizing AI Models for Inference Efficiencies · INSPIRE：通过硬件友好的索引对编码加速深度神经网络"
tags:
  - "DAC2024"
  - "quantization"
  - "index-pair encoding"
  - "lookup table"
---

# INSPIRE: Accelerating Deep Neural Networks via Hardware-friendly Index-Pair Encoding

**中文标题：** INSPIRE：通过硬件友好的索引对编码加速深度神经网络

**所属 Session：** [Do-More-with-Less: Optimizing AI Models for Inference Efficiencies](index.md) · [DAC 2024](../index.md)

**作者：** Fangxin Liu, Ning Yang, Zhiyan Song, Zongwu Wang, Haomin Li, Shiyuan Huang, Zhuoran Song, Songwen Pei, Li Jiang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a10；[DOI](https://doi.org/10.1145/3649329.3655896)

## 英文摘要

Deep Neural Network (DNN) inference consumes significant computing resources and development efforts due to the growing model size. Quantization is a promising technique to reduce the computation and memory cost of DNNs. Most existing quantization methods rely on fixed-point integers or floating-point types, which require more bits to maintain model accuracy. In contrast, variable-length quantization, which combines high precision for values with significant magnitudes (i.e., outliers) and low precision for normal values, offers algorithmic advantages but introduces significant hardware overhead due to variable-length encoding and decoding. Also, existing quantization methods are less effective for both (dynamic) activations and (static) weights due to the presence of outliers. In this work, we propose INSPIRE, an algorithm/architecture co-designed solution that employs an Index-Pair (INP) quantization and handles outliers globally with low hardware overheads and high performance gains. The key insight of INSPIRE lies in identifying typical features associated with important values, encoding them as indexes, and precomputing corresponding results for efficient storage in lookup table. During inference, the results of inputs with paired index can be directly retrieved from the table, which eliminates the need for any computational overhead. Furthermore, we design a unified processing element architecture for INSPIRE and highlight its seamless integration with existing DNN accelerators. As a result, INSPIRE-based accelerator surpasses the state-of-theart quantization accelerators with a remarkable 9.31× speedup and 81.3% energy reduction, respectively, while maintaining superior model accuracy.

## 中文摘要

由于模型规模不断增大，深度神经网络（DNN）推理消耗了大量计算资源与开发投入。量化是一种有望降低 DNN 计算与内存开销的技术。大多数现有量化方法依赖定点整数或浮点类型，需要更多比特才能维持模型精度。相比之下，变长量化对幅值显著的值（即离群值）采用高精度、对普通值采用低精度，具有算法上的优势，但由于变长编码与解码而带来显著的硬件开销。此外，由于离群值的存在，现有量化方法对（动态的）激活与（静态的）权重效果都欠佳。在本工作中，我们提出 INSPIRE，一种算法/架构协同设计的方案，采用索引对（Index-Pair，INP）量化并以较低硬件开销和较高性能收益全局处理离群值。INSPIRE 的关键洞见在于识别与重要值相关的典型特征，将其编码为索引，并预先计算相应结果以便高效存储在查找表中。在推理时，具有配对索引的输入结果可直接从表中取回，从而无需任何计算开销。此外，我们为 INSPIRE 设计了一种统一处理单元架构，并强调其与现有 DNN 加速器的无缝集成。因此，基于 INSPIRE 的加速器以显著的 9.31× 加速和 81.3% 的能耗降低超越了最先进的量化加速器，同时保持更优的模型精度。

## 英文关键词

quantization ; index-pair encoding ; lookup table ; outliers ; DNN accelerators

## 中文关键词

量化；索引对编码；查找表；离群值；DNN 加速器

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
