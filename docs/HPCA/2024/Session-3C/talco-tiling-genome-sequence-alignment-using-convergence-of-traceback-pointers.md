---
title: "TALCO: Tiling Genome Sequence Alignment Using Convergence of Traceback Pointers"
description: "HPCA 2024 · Accelerator (non-DNN)"
tags:
  - "HPCA2024"
  - "Accelerator (non-DNN)"
---

# TALCO: Tiling Genome Sequence Alignment Using Convergence of Traceback Pointers

**作者：** Sumit Walia, Cheng Ye, Arkid Bera, Dhruvi Lodhavia, Yatish Turakhia（University of California San Diego）

**会议：** HPCA 2024，pp. 498–514；[DOI](https://doi.org/10.1109/HPCA57654.2024.00044)

---

## 中文标题

TALCO：利用回溯指针收敛的基因组序列比对分块方法

## 英文摘要

Pairwise sequence alignment is one of the most fundamental and computationally intensive steps in genome analysis. With the improving costs and throughput of third-generation sequencing technologies and the growing availability of whole-genome datasets, longer alignments are becoming more common in the field of bioinformatics. However, the high memory demands of long alignments create significant obstacles to hardware acceleration. Banding techniques allow recovering high-quality alignments with lower memory, but they also require more memory for long alignments than what is typically available on-chip in hardware accelerators. Recently, tiling-based hardware accelerators have made remarkable strides in accelerating sequence alignment, achieving three to four orders of magnitude improvement in alignment throughput over software tools without any restrictions on alignment length. However, it is crucial to note that existing tiling heuristics can cause the alignment quality to degrade, which is a critical concern for the wider adoption of accelerators in the field of bioinformatics. To address this issue, this paper describes TALCO – a novel method for tiling long sequence alignments, that, similar to prior tiling techniques, maintains a constant memory footprint during the acceleration step independent of alignment length. However, unlike previous techniques, TALCO also ensures optimal alignments under banding constraints. TALCO does this by leveraging the convergence of traceback paths beyond a tile to a single point on the boundary of that tile – a strategy that generalizes well to a broad set of sequence alignment algorithms. We demonstrate the advantages of TALCO by applying it to two different and widely-used banded sequence alignment algorithms, X-Drop and WFA-Adapt. To the best of our knowledge, this is the first time that a tiling technique is being applied to a non-classical algorithm for sequence alignment, such as WFA-Adapt. The TALCO tiling strategy is beneficial to both software and hardware. When implemented in software, the TALCO strategy reduces the memory requirements for X-Drop and WFA-Adapt algorithms by up to 39× and 57×, respectively, and when implemented as ASIC accelerator, it provides up to 1,900× and 2,000× improvement in alignment throughput/watt over CPU baselines implementing the same algorithms. Compared to state-of-the-art GPU and ASIC baselines implementing tiling heuristics, TALCO provides up to 50× and 1.1× improvement in alignment throughput, respectively, while also maintaining a higher alignment quality. Code availability: https://github.com/TurakhiaLab/TALCO.

## 中文摘要

双序列比对是基因组分析中最基础且计算最密集的步骤之一。随着第三代测序技术的成本与吞吐不断改善、全基因组数据集日益可得，更长的比对在生物信息学领域愈发常见。然而，长比对的高内存需求为硬件加速带来显著障碍。Banding 技术能够以更低内存恢复高质量比对，但对长比对而言，它们所需内存仍超出硬件加速器片上通常可用的容量。近来，基于分块（tiling）的硬件加速器在加速序列比对方面取得显著进展，在不限制比对长度的前提下，比对吞吐相较软件工具提升三到四个数量级。然而必须指出，现有分块启发式方法可能导致比对质量下降，这对加速器在生物信息学领域的更广泛采用构成关键顾虑。为解决该问题，本文提出 TALCO——一种面向长序列比对的新的分块方法。与前人分块技术类似，TALCO 在加速步骤中保持与比对长度无关的恒定内存足迹；但与以往技术不同，TALCO 还能在 banding 约束下保证最优比对。TALCO 通过利用回溯路径越过某个瓦片后收敛到该瓦片边界上单一指针这一特性实现该目标——该策略可良好地推广到广泛的序列比对算法。我们通过将 TALCO 应用于两种广泛使用的带式序列比对算法 X-Drop 与 WFA-Adapt 来验证其优势。据我们所知，这是首次将分块技术应用于非经典序列比对算法（如 WFA-Adapt）。TALCO 分块策略对软件与硬件均有益：在软件实现中，TALCO 将 X-Drop 与 WFA-Adapt 算法的内存需求分别降低至多 39× 与 57×；在 ASIC 加速器实现中，相比实现相同算法的 CPU 基线，其比对吞吐/瓦特提升至多 1,900× 与 2,000×。相比实现分块启发式的最先进 GPU 与 ASIC 基线，TALCO 的比对吞吐分别提升至多 50× 与 1.1×，同时保持更高的比对质量。代码地址：https://github.com/TurakhiaLab/TALCO。

## 英文关键词

Genome Sequence Alignment; Hardware Accelerator; Banded Alignment; Tiling

## 中文关键词

基因组序列比对；硬件加速器；带式比对；分块

[返回 Session 3C](index.md) · [HPCA 2024 主页](../index.md)
