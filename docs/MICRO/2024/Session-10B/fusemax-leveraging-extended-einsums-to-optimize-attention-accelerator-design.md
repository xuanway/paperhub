---
title: "FuseMax: Leveraging Extended Einsums to Optimize Attention Accelerator Design"
description: "MICRO 2024 · Session 10B · FuseMax：利用扩展 Einsum 优化注意力加速器设计"
tags:
  - "MICRO2024"
  - "Tensor Algebra"
  - "Extended Einsums"
  - "Spatial Architectures"
---

# FuseMax: Leveraging Extended Einsums to Optimize Attention Accelerator Design

**中文标题：** FuseMax：利用扩展 Einsum 优化注意力加速器设计

**所属 Session：** [Session 10B](index.md) · [MICRO 2024](../index.md)

**作者：** Nandeeka Nayak, Xinrui Wu, Toluwanimi O. Odemuyiwa, Michael Pellauer, Joel S. Emer, Christopher W. Fletcher

**来源：** MICRO 2024，pp. 1458–1473；[DOI](https://doi.org/10.1109/MICRO61859.2024.00107)

## 英文摘要

Attention for transformers is a critical workload that has recently received significant 'attention' as a target for custom acceleration. Yet, while prior work succeeds in reducing attention's memory-bandwidth requirements, it creates load imbalance between operators that comprise the attention computation (resulting in severe compute under-utilization) and requires on-chip memory that scales with sequence length (which is expected to grow over time). This paper ameliorates these issues, enabling attention with nearly 100% compute utilization, no off-chip memory traffic bottlenecks, and on-chip buffer size requirements that are independent of sequence length. The main conceptual contribution is to use a recently proposed abstraction—the cascade of Einsums—to describe, formalize, and taxonomize the space of attention algorithms that appear in the literature. In particular, we show how Einsum cascades can be used to infer non-trivial lower bounds on the number of passes a kernel must take through its input data, which has implications for either required on-chip buffer capacity or memory traffic. We show how this notion can be used to meaningfully divide the space of attention algorithms into several categories and use these categories to inform our design process. Based on the above characterization, we propose FuseMax—a novel mapping and binding of attention onto a spatial array-style architecture. On attention, in an iso-area comparison, FuseMax achieves an average 6.7× speedup over the prior state-of-the-art, FLAT, while using 79% of the energy. Similarly, on full end-to-end transformer inference, FuseMax achieves an average 5.3× speedup over FLAT using 83% of the energy.

## 中文摘要

Transformer 中的注意力是一项关键工作负载，近来作为定制加速的目标而备受"关注"。然而，尽管此前工作成功降低了注意力的访存带宽需求，却造成组成注意力计算各算子之间的负载不均衡（导致严重的计算利用不足），并要求片上内存随序列长度增长（而序列长度预计将持续增长）。本文缓解了这些问题，使注意力能够实现接近 100% 的计算利用率、无片外访存瓶颈，且片上缓冲区大小需求与序列长度无关。主要概念贡献在于使用近期提出的一种抽象——Einsum 级联（cascade of Einsums）——来描述、形式化并对文献中出现的注意力算法空间进行分类。特别地，我们展示如何利用 Einsum 级联推断内核必须遍历其输入数据的最小遍数（pass）的非平凡下界，这对所需片上缓冲区容量或访存流量都有影响。我们展示如何借助这一概念把注意力算法空间有意义地划分为若干类别，并利用这些类别指导设计流程。基于上述刻画，我们提出 FuseMax——一种把注意力映射并绑定到空间阵列式架构上的新颖方案。在等面积比较下，FuseMax 在注意力上相比此前最先进的 FLAT 平均取得 6.7× 加速，而其能耗仅为前者的 79%。同样地，在完整的端到端 Transformer 推理上，FuseMax 相比 FLAT 平均取得 5.3× 加速，能耗为前者的 83%。

## 英文关键词

Tensor algebra; Extended Einsums; Spatial architectures; Attention

## 中文关键词

张量代数；扩展 Einsum；空间架构；注意力

[返回 Session 10B](index.md) · [MICRO 2024 主页](../index.md)
