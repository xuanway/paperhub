---
title: "Localizing the Tag Comparisons in the Wakeup Logic to Reduce Energy Consumption of the Issue Queue"
description: "MICRO 2024 · Session 4A · 通过局部化唤醒逻辑中的标签比较降低发射队列能耗"
tags:
  - "MICRO2024"
  - "Superscalar Processor"
  - "Issue Queue"
  - "Wakeup Logic"
---

# Localizing the Tag Comparisons in the Wakeup Logic to Reduce Energy Consumption of the Issue Queue

**中文标题：** 通过局部化唤醒逻辑中的标签比较降低发射队列能耗

**所属 Session：** [Session 4A](index.md) · [MICRO 2024](../index.md)

**作者：** Kenichiro Mori, Sota Kosugi, Hiroto Yoshida, Hajime Shimada, Hideki Ando

**来源：** MICRO 2024，pp. 493–506；[DOI](https://doi.org/10.1109/MICRO61859.2024.00044)

## 英文摘要

There is a high demand to reduce the energy consumption of microprocessors. Among resources in a processor, the issue queue is one of the largest energy consumers, with much of the energy being consumed by the wakeup logic. The wakeup logic comprises the content-addressable memory, where tag comparisons are performed for all entries. Such global tag comparisons consume an appreciable amount of energy. This paper proposes a scheme called segmenting wakeup logic (SegWU), where the wakeup logic is segmented logically. An instruction is dispatched to an available entry in the segment selected based on the partial bits of the source tag values. At the wakeup time, a broadcast destination tag is compared only in the segment that corresponds to the partial bits of the destination tag value. Tag comparisons are not performed in the other segments. This localization of tag comparisons reduces the energy consumption. Our evaluation results for SPEC2017 benchmark programs show that SegWU reduces the number of tag comparisons by 90.3%. This lowers the IQ energy consumption, and the net reduction excluding the secondary effect (activity lowering of the frontend) and overhead is 3.0% in the base core energy consumption with no performance degradation. The overall energy reduction including the secondary effect is 6.9%.

## 中文摘要

降低微处理器能耗的需求十分迫切。在处理器各资源中，发射队列是能耗最大的部件之一，其中大部分能量消耗在唤醒逻辑上。唤醒逻辑由内容可寻址存储器构成，需对所有条目执行标签比较；这种全局标签比较会消耗可观的能量。本文提出一种称为“分段唤醒逻辑”（segmenting wakeup logic，SegWU）的方案，将唤醒逻辑在逻辑上分段。指令被发射到按源标签值部分位所选出的段内的可用条目。在唤醒时刻，广播的目的标签只在与其部分位相对应的段内进行比较，其他段不执行标签比较。这种标签比较的局部化降低了能耗。我们在 SPEC2017 基准程序上的评估结果表明，SegWU 将标签比较次数减少 90.3%，从而降低发射队列能耗；在无性能损失的情况下，扣除次要效应（前端活动降低）与额外开销后的净节能为基线核心能耗的 3.0%，包含次要效应的总体节能为 6.9%。

## 英文关键词

superscalar processor; issue queue; instruction scheduler; wakeup logic; low energy consumption

## 中文关键词

超标量处理器；发射队列；指令调度器；唤醒逻辑；低能耗

[返回 Session 4A](index.md) · [MICRO 2024 主页](../index.md)
