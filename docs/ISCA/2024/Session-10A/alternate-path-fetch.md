---
title: "Alternate Path Fetch"
description: "ISCA 2024 · Session 10A · 交替路径取指"
tags:
  - "ISCA2024"
  - "Branch Prediction"
  - "Predication"
---

# Alternate Path Fetch

**中文标题：** 交替路径取指

**所属 Session：** [Session 10A](index.md) · [ISCA 2024](../index.md)

**作者：** Aniket Deshmukh, Lingzhe Chester Cai, Yale N. Patt

**来源：** ISCA 2024，pp. 1217–1229；[DOI](https://doi.org/10.1109/ISCA59077.2024.00091)

## 英文摘要

Modern out-of-order cores rely on a large instruction supply from the processor front-end to achieve high performance. This requires building wider pipelines with more accurate branch predictors. However, scaling the pipeline width is becoming more challenging due to limitations on the number of instructions that can be renamed and branches that can be predicted in a single cycle. Moreover, mispredictions reduce the useful fetch bandwidth that can be extracted from a wider front-end. Our work, Alternate Path Fetch (APF), effectively uses a wide front-end by dividing the pipeline into two parallel sections. One processes regular instructions, and the other uses a separate pipeline to Branch Predict, Fetch, Decode, and partially Rename instructions on the alternate path of hard-to-predict (H2P) branches. The pipelines operate simultaneously using a Parallel-Fetch scheme we developed. This allows APF to more efficiently utilize the bandwidth of a wider front-end without the overhead associated with building a monolithic, wider pipeline. APF improves performance by reducing the pipeline re-fill delay on branch mispredictions. Unlike other solutions that fully rename and execute instructions on both sides of a branch, we show that stopping after partial Renaming on the alternate path provides better performance through improved coverage and avoids the complexity associated with further processing. APF provides a 5% geomean speed-up over an aggressive 8-wide out-of-order core.

## 中文摘要

现代乱序核依赖处理器前端提供的大量指令供给来实现高性能。这要求构建更宽的流水线并配备更准确的分支预测器。然而，由于单周期内可重命名指令数量和可预测分支数量的限制，扩展流水线宽度正变得愈发困难。此外，预测错误会减少可从更宽前端中提取的有效取指带宽。我们的工作——交替路径取指（Alternate Path Fetch，APF）——通过把流水线划分为两个并行的部分来有效利用宽前端。其中一个部分处理常规指令，另一部分则使用独立的流水线，对难预测（hard-to-predict，H2P）分支的交替路径进行分支预测、取指、译码和部分重命名。两条流水线借助我们开发的并行取指（Parallel-Fetch）方案同时运行。这使得 APF 能更高效地利用宽前端的带宽，同时避免构建单体式更宽流水线所带来的开销。APF 通过降低分支预测错误时的流水线重新填充延迟来提升性能。与其他在分支两侧都完全重命名并执行指令的方案不同，我们表明在交替路径上停在部分重命名之后，可通过更高的覆盖率获得更好的性能，并避免进一步处理所带来的复杂性。APF 在激进的 8 宽乱序核上取得 5% 的几何平均加速。

## 英文关键词

Branch Prediction; Predication

## 中文关键词

分支预测；谓词化

[返回 Session 10A](index.md) · [ISCA 2024 主页](../index.md)
