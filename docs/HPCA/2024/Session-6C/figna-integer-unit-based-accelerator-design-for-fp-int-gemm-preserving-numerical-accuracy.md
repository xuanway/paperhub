---
title: "FIGNA: Integer Unit-Based Accelerator Design for FP-INT GEMM Preserving Numerical Accuracy"
description: "HPCA 2024 · Accelerator"
tags:
  - "HPCA2024"
  - "Accelerator"
---

# FIGNA: Integer Unit-Based Accelerator Design for FP-INT GEMM Preserving Numerical Accuracy

**作者：** Jaeyong Jang, Yulhwa Kim, Juheun Lee, Jae-Joon Kim（Seoul National University）

**会议：** HPCA 2024，pp. 760–773；[DOI](https://doi.org/10.1109/HPCA57654.2024.00064)

---

## 中文标题

FIGNA：保持数值精度的 FP-INT GEMM 整数单元加速器设计

## 英文摘要

The weight-only quantization has emerged as a promising technique for alleviating the computational burden of large language models (LLMs) by employing low-precision integer (INT) weights, while retaining full-precision floating point (FP) activations to ensure inference quality. Despite the memory footprint reduction achieved through decreased bit-precision of weight parameters, the actual computing performance is often not improved significantly due to FP-INT multiply-accumulation (MAC) operations being performed on the floating point unit (FPU) after dequantizing the INT weight values to FP values, owing to the lack of dedicated FP-INT arithmetic units. In this study, we investigate the impact of introducing a dedicated FP-INT unit on overall performance and find that such specialization does not yield substantial improvements. As an alternative approach, we propose FIGNA, an accelerator based on INT units designed specifically for FP-INT MAC operations. A key feature of FIGNA is its ability to achieve the same numerical accuracy as the FPU while relying solely on the integer-unit, a departure from prior methods that relied on integer-units with numerical approximations for FP arithmetic results, albeit claiming similar inference accuracy through dedicated network training. Through comprehensive experiments on FP-INT quantized networks for LLMs, including OPT and BLOOM, we demonstrate the superior performance of FIGNA compared to conventional FPUs in terms of performance per area (TOPS/mm²) and energy efficiency (TOPS/W) across various input and weight precision combinations. For instance, in the FP16-INT4 case, FIGNA shows 6.34× higher TOPS/mm² and 2.19× higher TOPS/W compared to the baseline.

## 中文摘要

仅权重量化已成为缓解大语言模型（LLM）计算负担的一种有前景技术：它采用低精度整数（INT）权重，同时保留全精度浮点（FP）激活以确保推理质量。尽管通过降低权重参数的比特精度实现了内存占用下降，但由于缺少专用的 FP-INT 算术单元，FP-INT 乘累加（MAC）运算需先将 INT 权重值反量化为 FP 值、再在浮点单元（FPU）上完成，实际计算性能往往并未显著提升。本研究考察引入专用 FP-INT 单元对整体性能的影响，发现这种专用化并不能带来实质改善。作为替代方案，我们提出 FIGNA——一种专为 FP-INT MAC 运算设计、基于整数单元的加速器。FIGNA 的关键特性在于：它仅依靠整数单元即可达到与 FPU 相同的数值精度——这与此前依赖整数单元对 FP 算术结果作数值近似的方法不同，后者虽通过专门的网络训练宣称推理精度相近。通过在 OPT 与 BLOOM 等 LLM 的 FP-INT 量化网络上开展全面实验，我们证明 FIGNA 在多种输入与权重精度组合下，于单位面积性能（TOPS/mm²）与能效（TOPS/W）方面均优于传统 FPU。例如在 FP16-INT4 情形下，FIGNA 相比基线的 TOPS/mm² 高 6.34×、TOPS/W 高 2.19×。

## 英文关键词

FP-INT GEMM; Numerical Accuracy; Weight Only Quantization; NPU

## 中文关键词

FP-INT GEMM；数值精度；仅权重量化；神经网络处理器

[返回 Session 6C](index.md) · [HPCA 2024 主页](../index.md)
