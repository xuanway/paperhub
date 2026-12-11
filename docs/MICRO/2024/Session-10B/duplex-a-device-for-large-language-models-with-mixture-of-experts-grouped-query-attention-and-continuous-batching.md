---
title: "Duplex: A Device for Large Language Models with Mixture of Experts, Grouped Query Attention, and Continuous Batching"
description: "MICRO 2024 · Session 10B · Duplex：面向混合专家、分组查询注意力与连续批处理大语言模型的器件"
tags:
  - "MICRO2024"
  - "Large Language Models"
  - "Processing-in-Memory"
  - "Mixture of Experts"
---

# Duplex: A Device for Large Language Models with Mixture of Experts, Grouped Query Attention, and Continuous Batching

**中文标题：** Duplex：面向混合专家、分组查询注意力与连续批处理大语言模型的器件

**所属 Session：** [Session 10B](index.md) · [MICRO 2024](../index.md)

**作者：** Sungmin Yun, Kwanhee Kyung, Juhwan Cho, Jaewan Choi, Jongmin Kim, Byeongho Kim, Sukhan Lee, Kyomin Sohn, Jung Ho Ahn

**来源：** MICRO 2024，pp. 1429–1443；[DOI](https://doi.org/10.1109/MICRO61859.2024.00105)

## 英文摘要

Large language models (LLMs) have emerged due to their capability to generate high-quality content across diverse contexts. To reduce their explosively increasing demands for computing resources, a mixture of experts (MoE) has emerged. The MoE layer enables exploiting a huge number of parameters with less computation. Applying state-of-the-art continuous batching increases throughput; however, it leads to frequent DRAM access in the MoE and attention layers. We observe that conventional computing devices have limitations when processing the MoE and attention layers, which dominate the total execution time and exhibit low arithmetic intensity (Op/B). Processing MoE layers only with devices targeting low-Op/B such as processing-in-memory (PIM) architectures is challenging due to the fluctuating Op/B in the MoE layer caused by continuous batching. To address these challenges, we propose Duplex, which comprises xPU tailored for high-Op/B and Logic-PIM to effectively perform low-Op/B operation within a single device. Duplex selects the most suitable processor based on the Op/B of each layer within LLMs. As the Op/B of the MoE layer is at least 1 and that of the attention layer has a value of 4–8 for grouped query attention, prior PIM architectures are not efficient, which place processing units inside DRAM dies and only target extremely low-Op/B (under one) operations. Based on recent trends, Logic-PIM adds more through-silicon vias (TSVs) to enable high-bandwidth communication between the DRAM die and the logic die and place powerful processing units on the logic die, which is best suited for handling low-Op/B operations ranging from few to a few dozens. To maximally utilize the xPU and Logic-PIM, we propose expert and attention co-processing. By exploiting proper processing units for MoE and attention layers, Duplex shows up to 2.67× higher throughput and consumes 42.0% less energy compared to GPU systems for LLM inference.

## 中文摘要

大语言模型（LLM）因其能在多样语境下生成高质量内容而崭露头角。为降低其对计算资源爆发式增长的需求，混合专家（MoE）应运而生。MoE 层能够以更少的计算利用海量参数。应用最先进的连续批处理（continuous batching）可提升吞吐，但会使 MoE 层与注意力层出现频繁的 DRAM 访问。我们观察到，传统计算器件在处理主导总执行时间、且算术强度（Op/B）较低的 MoE 与注意力层时存在局限。仅用面向低 Op/B 的器件（如存内处理 PIM 架构）处理 MoE 层颇具挑战，原因在于连续批处理会使 MoE 层的 Op/B 波动。为应对这些挑战，我们提出 Duplex：在单一器件内集成面向高 Op/B 的 xPU 与可高效执行低 Op/B 运算的 Logic-PIM。Duplex 依据 LLM 中各层的 Op/B 选择最合适的处理器。由于 MoE 层的 Op/B 至少为 1，而在分组查询注意力下注意力层的 Op/B 为 4–8，此前把处理单元置于 DRAM 裸片内、仅针对极低 Op/B（小于 1）运算的 PIM 架构并不高效。顺应近期趋势，Logic-PIM 增加更多硅通孔（TSV）以实现 DRAM 裸片与逻辑裸片之间的高带宽通信，并把强大的处理单元置于逻辑裸片上，最适合处理从几个到数十的低 Op/B 运算。为最大化利用 xPU 与 Logic-PIM，我们提出专家与注意力协同处理。通过为 MoE 层与注意力层分别使用恰当的处理单元，Duplex 相比 GPU 系统用于 LLM 推理时吞吐最高提升 2.67×，且能耗降低 42.0%。

## 英文关键词

large language models; processing-in-memory; mixture of experts; grouped query attention; continuous batching

## 中文关键词

大语言模型；存内处理；混合专家；分组查询注意力；连续批处理

[返回 Session 10B](index.md) · [MICRO 2024 主页](../index.md)
