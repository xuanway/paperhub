---
title: "Elivagar: Efficient Quantum Circuit Search for Classification"
description: "ASPLOS 2024 · Session 6D · Elivagar：面向分类的资源高效量子线路搜索"
tags:
  - "ASPLOS2024"
  - "quantum machine learning"
  - "quantum circuit search"
  - "noise resilience"
---

# Elivagar: Efficient Quantum Circuit Search for Classification

**中文标题：** Elivagar：面向分类的资源高效量子线路搜索

**所属 Session：** [Session 6D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Sashwat Anagolum, Narges Alavisamani, Poulami Das, Moinuddin Qureshi, Yunong Shi

**来源：** ASPLOS 2024 第 2 卷，pp. 336–353；[DOI](https://doi.org/10.1145/3620665.3640354)

## 英文摘要

Designing performant and noise-robust circuits for Quantum Machine Learning (QML) is challenging — the design space scales exponentially with circuit size, and there are few well-supported guiding principles for QML circuit design. Although recent Quantum Circuit Search (QCS) methods attempt to search for such circuits, they directly adopt designs from classical Neural Architecture Search (NAS) that are misaligned with the unique constraints of quantum hardware, resulting in high search overheads and severe performance bottlenecks. We present Élivágar, a novel resource-efficient, noise-guided QCS framework. Élivágar innovates in all three major aspects of QCS — search space, search algorithm and candidate evaluation strategy — to address the design flaws in current classically-inspired QCS methods. Élivágar achieves hardware-efficiency and avoids an expensive circuit-mapping co-search via noise- and device topology-aware candidate generation. By introducing two cheap-to-compute predictors, Clifford noise resilience and representational capacity, Élivágar decouples the evaluation of noise robustness and performance, enabling early rejection of low-fidelity circuits and reducing circuit evaluation costs. Due to its resource-efficiency, Élivágar can further search for data embeddings, significantly improving performance. Based on a comprehensive evaluation of Élivágar on 12 real quantum devices and 9 QML applications, Élivágar achieves 5.3% higher accuracy and a 271× speedup compared to state-of-the-art QCS methods.

## 中文摘要

为量子机器学习（QML）设计高性能且抗噪声的线路颇具挑战——设计空间随线路规模呈指数增长，而且针对 QML 线路设计的可靠指导原则很少。尽管近期的量子线路搜索（QCS）方法尝试搜索此类线路，但它们直接采用经典神经架构搜索（NAS）的设计，与量子硬件的独特约束不匹配，导致搜索开销高且性能瓶颈严重。我们提出 Élivágar，一个新颖的资源高效、噪声引导的 QCS 框架。Élivágar 在 QCS 的三大方面——搜索空间、搜索算法与候选评估策略——均有创新，以解决当前受经典启发的 QCS 方法的设计缺陷。Élivágar 通过噪声与器件拓扑感知的候选生成实现硬件高效性，并避免了昂贵的线路映射协同搜索。通过引入两个易于计算的预测器——Clifford 噪声韧性与表示能力——Élivágar 将噪声鲁棒性与性能的评估解耦，从而能够及早剔除低保真度的线路并降低线路评估成本。得益于其资源高效性，Élivágar 还能进一步搜索数据嵌入，显著提升性能。基于在 12 台真实量子设备与 9 个 QML 应用上对 Élivágar 的全面评估，与最先进的 QCS 方法相比，Élivágar 取得 5.3% 更高的准确率与 271× 的加速。

## 英文关键词

quantum machine learning ; quantum circuit search ; noise resilience ; neural architecture search ; search space

## 中文关键词

量子机器学习；量子线路搜索；噪声鲁棒性；神经架构搜索；搜索空间

[返回 Session 6D](index.md) · [ASPLOS 2024 主页](../index.md)