---
title: "Acamar: A Dynamically Reconfigurable Scientific Computing Accelerator for Robust Convergence and Minimal Resource Underutilization"
description: "MICRO 2024 · Session 11B · Acamar：面向鲁棒收敛与最小资源闲置的动态可重构科学计算加速器"
tags:
  - "MICRO2024"
  - "Scientific Computing"
  - "Reconfigurable Accelerator"
  - "Sparse Linear Algebra"
---

# Acamar: A Dynamically Reconfigurable Scientific Computing Accelerator for Robust Convergence and Minimal Resource Underutilization

**中文标题：** Acamar：面向鲁棒收敛与最小资源闲置的动态可重构科学计算加速器

**所属 Session：** [Session 11B](index.md) · [MICRO 2024](../index.md)

**作者：** Ubaid Bakhtiar, Helya Hosseini, Bahar Asgari

**来源：** MICRO 2024，pp. 1601–1616；[DOI](https://doi.org/10.1109/MICRO61859.2024.00117)

## 英文摘要

Although modern supercomputers are capable of delivering Exaflops now, they do not always achieve their peak performance. For instance, even today's high-end supercomputers achieve only less than 5% of their peak FLOPS when running HPCG, a benchmark designed to represent real-world scientific computing programs. To improve the efficiency of the key kernels in scientific computing, such as those used in solving partial differential equations, computer architects have begun to expand the applications of domain-specific architectures (DSAs) to scientific computing. However, DSAs that often have a fixed design are not likely to be practical solutions, as one specialized solution cannot fit all the diverse scientific computing workloads, making them less effective. The challenges of hardware inefficiency in today's supercomputers and the ineffectiveness of DSAs are further exacerbated by sparsity, a key characteristic of scientific computing workloads. While prior studies have proposed DSA solutions for sparse computations, they too are static and not adaptable to variations in the patterns and levels of sparsity across different scientific workloads. To address these challenges and target not only the diversity of computations in such workloads but also variations in sparsity, we propose Acamar, a dynamically reconfigurable accelerator. Acamar is adaptable to various solvers across different workloads and dynamically optimizes the trade-off between resource utilization and latency for sparse computations. The adaptable design also enables selecting a solver that guarantees convergence. We evaluate Acamar based on its VitIs HLS implementation on Xilinx Alveo U55c. Our experiments show a resource utilization and latency improvement up to 3.5× and 6× as well as improved performance efficiency and achieved throughput over a static design and Nvidia GTX 1650 Super.

## 中文摘要

尽管现代超级计算机如今已能提供百亿亿次（Exaflops）算力，但它们并不总能达到峰值性能。例如，当今高端超级计算机在运行 HPCG（一个旨在代表真实科学计算程序的基准）时，仅能达到峰值 FLOPS 的不到 5%。为提升科学计算中关键内核（例如用于求解偏微分方程的内核）的效率，计算机体系结构研究者开始把领域专用架构（DSA）的应用扩展到科学计算。然而，通常设计固定的 DSA 不太可能成为实用方案：单一专用方案无法适配所有多样的科学计算工作负载，因而效果有限。当今超级计算机硬件低效的挑战与 DSA 的失效，还因稀疏性这一科学计算工作负载的关键特征而进一步加剧。尽管此前研究已为稀疏计算提出 DSA 方案，但它们同样是静态的，无法适应不同科学工作负载之间在稀疏模式与稀疏程度上的变化。为应对这些挑战，并同时针对此类工作负载中计算的多样性与稀疏性的变化，我们提出 Acamar——一种动态可重构加速器。Acamar 可适配不同工作负载下的各类求解器，并动态优化稀疏计算中资源利用率与时延之间的权衡。其可适配设计还使其能够选择可保证收敛的求解器。我们在 Xilinx Alveo U55c 上基于 Vitis HLS 实现并评估了 Acamar。实验表明，相比静态设计与 Nvidia GTX 1650 Super，Acamar 在资源利用率与时延上分别取得最高 3.5× 与 6× 的改善，并在性能效率与可达吞吐上有所提升。

## 英文关键词

scientific computing; dynamically reconfigurable architecture; sparsity; sparse linear algebra; HLS

## 中文关键词

科学计算；动态可重构架构；稀疏性；稀疏线性代数；高层次综合

[返回 Session 11B](index.md) · [MICRO 2024 主页](../index.md)
