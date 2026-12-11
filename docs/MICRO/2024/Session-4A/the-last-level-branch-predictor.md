---
title: "The Last-Level Branch Predictor"
description: "MICRO 2024 · Session 4A · 末级分支预测器"
tags:
  - "MICRO2024"
  - "Branch Prediction"
  - "Microarchitecture"
---

# The Last-Level Branch Predictor

**中文标题：** 末级分支预测器

**所属 Session：** [Session 4A](index.md) · [MICRO 2024](../index.md)

**作者：** David Schall, Andreas Sandberg, Boris Grot

**来源：** MICRO 2024，pp. 464–479；[DOI](https://doi.org/10.1109/MICRO61859.2024.00042)

## 英文摘要

Branch prediction is crucial for modern high-performance processors, ensuring efficient execution by anticipating branch outcomes. Despite decades of research, achieving high prediction accuracy remains challenging, particularly in server workloads, where large branch working sets and hard-to-predict branches are prevalent. State-of-the-art predictors, such as the 64KB TAGE-SC-L design, experience high misprediction rates on server workloads, with 3.6-20% (9.2% on average) of execution cycles wasted due to mispredictions on a modern server CPU. While more predictor capacity can reduce mispredictions by up to 36% in the limit (with infinite storage), realizing meaningful gains in practice requires hundreds of KBs of storage, which is infeasible for a latency- and area-sensitive in-core predictor. This work introduces the Last-Level Branch Predictor (LLBP), a microarchitectural approach that improves branch prediction accuracy through additional high-capacity storage backing the baseline TAGE predictor. LLBP leverages the insight that branches requiring longer histories tend to span multiple program contexts - notionally, function calls. A given program context, which can be thought of as a call chain, localizes the branch prediction state, affording a small number of patterns per context even for hard-to-predict branches. LLBP predicts upcoming contexts and prefetches the associated branch metadata into a small in-core buffer, which is accessed in parallel with the unmodified TAGE predictor. Our results show that a 512KB LLBP backing 64KB TAGE-SC-L reduces MPKI by 0.5-25.9% (avg. 8.9%) over the baseline without LLBP.

## 中文摘要

分支预测对现代高性能处理器至关重要，它通过预判分支结果来保证高效执行。尽管已研究数十年，取得高预测精度仍具挑战，在服务器工作负载中尤为如此——这类负载的分支工作集庞大且存在大量难以预测的分支。最先进的预测器（如 64KB 的 TAGE-SC-L 设计）在服务器工作负载上误预测率偏高：在现代服务器 CPU 上，有 3.6%–20%（平均 9.2%）的执行周期因误预测而被浪费。虽然更大的预测器容量在极限情形下（存储无限时）可将误预测减少多达 36%，但要在实践中获得实质收益需要数百 KB 存储，这对时延与面积敏感的核内预测器不可行。本文提出末级分支预测器（Last-Level Branch Predictor，LLBP），一种通过为基线 TAGE 预测器增加大容量后备存储来提升分支预测精度的微架构方法。LLBP 基于这样一个洞见：需要更长历史的分支往往跨越多个程序上下文——概念上即函数调用。给定程序上下文（可视为一条调用链）使分支预测状态局部化，即便对难以预测的分支，每个上下文也只需少量模式。LLBP 预测即将到来的上下文，并把相应的分支元数据预取到一个小型核内缓冲区，该缓冲区与未经修改的 TAGE 预测器并行访问。结果表明，以 512KB 的 LLBP 为 64KB 的 TAGE-SC-L 提供后备时，相比不带 LLBP 的基线可将 MPKI 降低 0.5%–25.9%（平均 8.9%）。

## 英文关键词

branch prediction; TAGE; microarchitecture; server workloads; prediction metadata prefetching

## 中文关键词

分支预测；TAGE；微架构；服务器工作负载；预测元数据预取

## 代码与研究制品

- 代码仓库：[https://github.com/dhschall/LLBP](https://github.com/dhschall/LLBP)
- 研究制品归档：[https://doi.org/10.5281/zenodo.13133242](https://doi.org/10.5281/zenodo.13133242)

以上入口来自论文正文或 Artifact 附录。

[返回 Session 4A](index.md) · [MICRO 2024 主页](../index.md)
