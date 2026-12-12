---
title: "Codesign of quantum error-correcting codes and modular chiplets in the presence of defects"
description: "ASPLOS 2024 · Session 5D · 存在缺陷时量子纠错码与模块化芯粒的协同设计"
tags:
  - "ASPLOS2024"
  - "fabrication defects"
  - "modular architecture"
  - "quantum error correction"
---

# Codesign of quantum error-correcting codes and modular chiplets in the presence of defects

**中文标题：** 存在缺陷时量子纠错码与模块化芯粒的协同设计

**所属 Session：** [Session 5D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Sophia Fuhui Lin, Joshua Viszlai, Kaitlin N. Smith, Gokul Subramanian Ravi, Charles Yuan, Frederic T. Chong, Benjamin J. Brown

**来源：** ASPLOS 2024 第 2 卷，pp. 216–231；[DOI](https://doi.org/10.1145/3620665.3640362)

## 英文摘要

Fabrication errors pose a significant challenge in scaling up solid-state quantum devices to the sizes required for fault-tolerant (FT) quantum applications. To mitigate the resource overhead caused by fabrication errors, we combine two approaches: (1) leveraging the flexibility of a modular architecture, (2) adapting the procedure of quantum error correction (QEC) to account for fabrication defects. We simulate the surface code adapted to defective qubit arrays to find metrics that characterize how defects affect fidelity. We then use our simulations to determine the impact of defects on the resource overhead of realizing a fault-tolerant quantum computer on a chiplet-based modular architecture. Our QEC simulation adapts the syndrome readout circuit for the surface code to account for an arbitrary distribution of defects. Our simulations show that our strategy for dealing with fabrication defects demonstrates an exponential suppression of logical failure, where error rates of non-defective physical qubits are ∼ 0.1% for a circuit-based noise model. This is a typical regime on which we imagine running the defect-free surface code. We use our numerical results to establish post-selection criteria for assembling a device with defective chiplets. Using our criteria, we then evaluate the resource overhead in terms of the average number of physical qubits fabricated for a logical qubit to obtain a target logical error rate. We find that an optimal choice of chiplet size, based on the defect rate and target performance, is essential to limiting any additional error correction overhead due to defects. When the optimal chiplet size is chosen, at a defect rate of 1% the resource overhead can be reduced to below 3X and 6X respectively for the two defect models we use, for a wide range of target performance. Without tolerance to defects, the overhead grows exponentially as we increase the number of physical qubits in each logical qubit to achieve better performance, and also grows faster with an increase in the defect rate. When the target code distance is 27, the resource overhead of the defect-intolerant, modular approach is 45X and more than 105X higher than the super-stabilizer approach, respectively, at a defect rate of 0.1% and 0.3%. We also determine cutoff fidelity values that help identify whether a qubit should be disabled or kept as part of the QEC code.

## 中文摘要

制造误差对将固态量子器件扩展到容错（FT）量子应用所需的规模构成重大挑战。为缓解制造误差带来的资源开销，我们结合了两种方法：（1）利用模块化架构的灵活性；（2）调整量子纠错（QEC）流程以计入制造缺陷。我们模拟了适配缺陷量子比特阵列的表面码，以找出刻画缺陷如何影响保真度的指标。随后我们用模拟结果确定缺陷对在基于芯粒的模块化架构上实现容错量子计算机的资源开销的影响。我们的 QEC 模拟调整了表面码的综合征读出电路，以计入任意分布的缺陷。模拟表明，我们处理制造缺陷的策略展现出对逻辑失效的指数级抑制，其中基于电路的噪声模型下非缺陷物理量子比特的误差率约为 0.1%。这是我们设想运行无缺陷表面码的典型区间。我们利用数值结果确立了组装含缺陷芯粒器件的事后选择准则。使用该准则，我们进而以“为获得目标逻辑错误率的一个逻辑量子比特所需制造的物理量子比特平均数”来评估资源开销。我们发现，基于缺陷率与目标性能选择最优的芯粒尺寸，对于限制缺陷带来的额外纠错开销至关重要。当选出最优芯粒尺寸时，在 1% 的缺陷率下，对于我们使用的两种缺陷模型，资源开销分别可降至 3X 与 6X 以下，且适用于广泛的目标性能范围。若不容忍缺陷，随着我们为获得更好性能而增加每个逻辑量子比特中的物理量子比特数量，开销呈指数增长，并且随缺陷率上升而增长得更快。当目标码距为 27 时，在 0.1% 与 0.3% 的缺陷率下，不容忍缺陷的模块化方法的资源开销分别比超稳定子（super-stabilizer）方法高 45X 和 105X 以上。我们还确定了截止保真度取值，有助于判断某个量子比特应被禁用还是保留作为 QEC 码的一部分。

## 英文关键词

fabrication defects ; modular architecture ; quantum error correction ; surface code ; resource overhead

## 中文关键词

制造缺陷；模块化架构；量子纠错；表面码；资源开销

[返回 Session 5D](index.md) · [ASPLOS 2024 主页](../index.md)