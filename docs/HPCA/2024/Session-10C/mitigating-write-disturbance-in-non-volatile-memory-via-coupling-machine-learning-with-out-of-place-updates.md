---
title: "Mitigating Write Disturbance in Non-Volatile Memory via Coupling Machine Learning with Out-of-Place Updates"
description: "HPCA 2024 · Cache & Memory System"
tags:
  - "HPCA2024"
  - "Cache & Memory System"
---

# Mitigating Write Disturbance in Non-Volatile Memory via Coupling Machine Learning with Out-of-Place Updates

**作者：** Ronglong Wu, Zhirong Shen, Zhiwei Yang, Jiwu Shu（School of Informatics, Xiamen University / Xiamen Key Laboratory of Intelligent Storage and Computing）

**会议：** HPCA 2024，pp. 1260–1274；[DOI](https://doi.org/10.1109/HPCA57654.2024.00092)

---

## 中文标题

通过机器学习与异地更新相结合缓解非易失内存中的写扰动

## 英文摘要

Non-volatile memory (NVM) opens up new opportunities to resolve scaling restrictions of main memory, yet it is still hindered by the write disturbance (WD) problem. The WD problem mistakenly transforms the values of NVM cells, hence seriously deteriorating memory reliability and downgrading access performance. Existing studies mainly mitigate the WD problem via encoding WD-prone data patterns under in-place updates, yet we find that when turning to out-of-place updates, they can gain the potential to reduce more WD errors. We present LearnWD, an approach that mitigates the WD problem in NVM via coupling machine learning with out-of-place updates. LearnWD first employs clustering algorithms to classify the stale data based on the error proneness. To perform a write operation, LearnWD carefully examines the aggressivity of new data and the error proneness of stale data, so as to speculatively minimize the resulting WD errors. We conduct extensive experiments using 15 real-world data sets with different data types, showing that LearnWD can assist a variety of data encoding schemes to further reduce 20.1% of WD errors, shorten 11.0% of write latency, and extend 21.9% of write endurance.

## 中文摘要

非易失内存（NVM）为解决主存的扩展限制开辟了新途径，但仍受写扰动（write disturbance，WD）问题制约。WD 问题会错误地改变 NVM 单元的值，从而严重损害内存可靠性并降低访问性能。现有研究主要在就地更新（in-place update）下通过对易受 WD 影响的数据模式进行编码来缓解该问题；然而我们发现，若转向异地更新（out-of-place update），则有望进一步减少更多 WD 错误。我们提出 LearnWD——一种通过机器学习与异地更新相结合来缓解 NVM 中 WD 问题的方法。LearnWD 首先采用聚类算法，依据易错程度对陈旧数据进行分类。在执行写操作时，LearnWD 仔细考察新数据的侵略性与陈旧数据的易错程度，从而以推测方式最小化由此产生的 WD 错误。我们使用 15 个不同类型真实数据集开展了大量实验，表明 LearnWD 能够辅助多种数据编码方案再减少 20.1% 的 WD 错误、缩短 11.0% 的写时延并延长 21.9% 的写寿命。

## 英文关键词

non-volatile memory; write disturbance; machine learning; out-of-place update; data encoding

## 中文关键词

非易失内存；写扰动；机器学习；异地更新；数据编码

[返回 Session 10C](index.md) · [HPCA 2024 主页](../index.md)
