---
title: "OPTIMA: Design-Space Exploration of Discharge-Based In-SRAM Computing: Quantifying Energy-Accuracy Trade-offs"
description: "DAC 2024 · Memories Are Smarter than Ever Before · OPTIMA：基于放电的 In-SRAM 计算的设计空间探索——量化能耗与精度的权衡"
tags:
  - "DAC2024"
  - "Processing-in-Memory"
  - "In-SRAM Computing"
  - "Design-Space Exploration"
---

# OPTIMA: Design-Space Exploration of Discharge-Based In-SRAM Computing: Quantifying Energy-Accuracy Trade-offs

**中文标题：** OPTIMA：基于放电的 In-SRAM 计算的设计空间探索——量化能耗与精度的权衡

**所属 Session：** [Memories Are Smarter than Ever Before](index.md) · [DAC 2024](../index.md)

**作者：** Saeed Seyedfaraji, Severin Jäger, Salar Shakibhamedan, Asad Aftab, Semeen Rehman

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a331；[DOI](https://doi.org/10.1145/3649329.3661852)

## 英文摘要

—In-SRAM computing promises energy efficiency, but circuit nonlinearities and PVT variations pose major challenges in designing robust accelerators. To address this, we introduce OPTIMA, a modeling framework that aids in analyzing bitline discharge and power consumption in 6T-SRAM-based accelerators. It provides insights into limiting factors and enables fast design-space exploration of circuit configurations. Leveraging OPTIMA for in-SRAM multiplications exhibits ∼100 × simulation speed-up while maintaining an RMS modeling error of 0.88 mV. Exploration yields an optimized multiplier with 1.05 pJ energy consumption per 4-bit operation and classification accuracies of 71.8 % (top-1) and 90.4 % (top-5) for ImageNet and 92.5 % for CIFAR-10 datasets respectively when applied in quantized DNNs. To further support research and development efforts, we have made our OPTIMAptima tool flow available as open source [https://github.com/sevjaeg/optima]. Index Terms—processing-in-memory, in-memory computing, SRAM, Deep Neural Networks, Image Classification, Open source I. I NTRODUCTION Over recent decades, semiconductor scaling has significantly advanced computing performance. Despite the exponential growth in transistors, modern processors face limitations in power consumption, operating frequency, and singlethread performance [1]. The memory wall [2] and the power wall [3] constrain applications not by processor throughput but by energy consumption and memory system performance. Although complex memory hierarchies mask these issues, workloads like Machine Learning (ML) and big data suffer from high memory latencies, causing processor idle time and performance degradation [4]. In systems-on-chip, power is not only consumed by the computational logic, but also in the memory system, for example in Static Random Access Memory (SRAM) leakage power and off-chip interconnects for Dynamic Random Access Memory (DRAM). Data movement between memory and computation units dominates, accounting for over 60% of the total energy use [5]. New computing paradigms based on emerging non-volatile memory or vertical memory integration The authors gratefully acknowledge funding from European Union's Horizon 2020 Research and Innovation programme under the Marie Skłodowska Curie grant agreement No. 956090 (APROPOS: Approximate Computing for Power and Energy Optimisation, http://www.apropos.eu/). 0 2 4 6 8 10 0 50 100 150 200 250 [8] [14] [15] [16] Bit Width Clock [MHz] Clock Frequency Bit Width 0 2 4 6 8 10 0 0.2 0.4 0.6 0.8 1 1.2 [8] [14] [15] [16] Bit Width Energy [pJ] MAC Energy Bit Width MAC Energy Reduction PotentialBit Width Increasing Potential Fig. 1: State-of-the-art in-SRAM multiplication design space show potential in reducing energy per data transfer or off-chip communication energy [6], [7]. However, minimizing data movement requires innovative paradigms like Near-Memory Computing (NMC) or In-Memory Computation (IMC). NMC adds computational cores close to the memory system, while IMC enhances the memory itself with computational capabilities. This minimizes data movement and yields optimal energy efficiency. This work specifically explores IMC. IMC targets energy-efficient computation by reducing memory transfer time and energy for tasks like ML inference and operations such as Multiplication and Accumulation (MAC) and matrix-vector multiplication. Leveraging the existing cache area of modern Central Processing Units (CPUs) for SRAM-based IMC can enhance energy efficiency without significant architectural changes. Prior to incorporating IMC methodologies, it is crucial to initially discern the attributes of the diverse alternatives. Within the array of memory technologies employed for IMC, 6T SRAM presents notable subbank divisibility (enabling parallel computing), convenient accessibility, and economical fabrication costs [8], [9]. Hence, 6T SRAM becomes a promising candidate for IMC. In-SRAM computing has two major flavors: bit-line (BL) computing and discharge-based computing. The former relies on concurrent activation of word lines (WLs) and logic primitives in readout amplifiers, often augmented with digital NMC logic. This approach accelerates various applications, including search [10], floating-point arithmetic [11], and neural networks [12]. On the other hand, discharge-based computing utilizes the analog nature of read-out transistors to create a data-dependent discharge on SRAM's BLs. This allows operations like addition [13] or multiplication [8] directly in the memory array, promising even greater energy savings. DAC '24, June 23–27, 2024, San Francisco, CA, USA © 2024 Copyright is held by the owner/author(s).

## 中文摘要

In-SRAM 计算有望带来高能效，但电路非线性与 PVT 偏差为设计鲁棒加速器带来重大挑战。为应对这一问题，我们提出 OPTIMA，一个建模框架，可辅助分析基于 6T-SRAM 的加速器中的位线放电与功耗。它提供了关于限制因素的洞察，并支持对电路配置进行快速的设计空间探索。将 OPTIMA 用于 In-SRAM 乘法运算时，可获得约 100× 的仿真加速，同时保持 0.88 mV 的 RMS 建模误差。通过探索，我们得到一个优化的乘法器，其每 4 比特操作的能耗为 1.05 pJ；当应用于量化 DNN 时，在 ImageNet 数据集上的分类精度分别为 71.8%（top-1）和 90.4%（top-5），在 CIFAR-10 数据集上为 92.5%。为进一步支持研究与开发工作，我们已将 OPTIMA 工具流程开源 [https://github.com/sevjaeg/optima]。索引词——存内处理、存内计算、SRAM、深度神经网络、图像分类、开源。一、引言 近几十年来，半导体缩放显著提升了计算性能。尽管晶体管数量呈指数增长，现代处理器仍在功耗、工作频率与单线程性能方面面临限制 [1]。内存墙 [2] 与功耗墙 [3] 制约应用的不再是处理器吞吐率，而是能耗与存储系统性能。虽然复杂的存储层次结构可掩盖这些问题，但机器学习（ML）与大数据等工作负载仍饱受高内存延迟之苦，导致处理器空转与性能下降 [4]。在片上系统中，功耗不仅被计算逻辑消耗，也被存储系统消耗，例如静态随机存取存储器（SRAM）的漏电功耗以及动态随机存取存储器（DRAM）的片外互连。存储器与计算单元之间的数据移动占据主导地位，占总能耗的 60% 以上 [5]。基于新兴非易失性存储器或垂直存储集成的新型计算范式……（作者感谢欧盟“地平线 2020”研究与创新计划在居里夫人资助协议 No. 956090 下的资助，项目名为 APROPOS: Approximate Computing for Power and Energy Optimisation，http://www.apropos.eu/。）图 1：最先进的 In-SRAM 乘法设计空间，在降低每数据传送能耗或片外通信能耗方面展现出潜力 [6]、[7]。然而，最小化数据移动需要诸如近存计算（NMC）或存内计算（IMC）等创新范式。NMC 在存储系统附近增加计算核心，而 IMC 为存储器本身增强计算能力。这可将数据移动降至最低，并带来最优的能效。本工作专门探索 IMC。IMC 通过减少机器学习推理等任务以及乘累加（MAC）与矩阵-向量乘法等操作的存储传送时间与能耗，实现节能计算。利用现代中央处理器（CPU）已有的缓存区域实现基于 SRAM 的 IMC，可在不进行重大架构改动的情况下提升能效。在引入 IMC 方法之前，首先需要识别各种备选方案的特性。在用于 IMC 的各类存储技术中，6T SRAM 具有显著的子阵列可分割性（可实现并行计算）、便捷的可访问性以及经济的制造成本 [8]、[9]。因此，6T SRAM 成为 IMC 的有前景候选。In-SRAM 计算有两大类：位线（BL）计算与基于放电的计算。前者依赖字线（WL）的并发激活以及读出放大器中的逻辑原语，通常辅以数字 NMC 逻辑。该方法可加速多种应用，包括搜索 [10]、浮点运算 [11] 与神经网络 [12]。另一方面，基于放电的计算利用读出晶体管的模拟特性，在 SRAM 的位线上产生依赖数据的放电。这允许在存储阵列中直接执行加法 [13] 或乘法 [8] 等操作，有望带来更大的能耗节省。

## 英文关键词

Processing-in-Memory ; In-SRAM Computing ; Design-Space Exploration ; 6T-SRAM Modeling ; Energy-Accuracy Trade-off

## 中文关键词

存内处理；In-SRAM 计算；设计空间探索；6T-SRAM 建模；能耗-精度权衡

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
