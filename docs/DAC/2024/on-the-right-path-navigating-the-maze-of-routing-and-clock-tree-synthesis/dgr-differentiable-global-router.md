---
title: "DGR: Differentiable Global Router"
description: "DAC 2024 · On the Right Path: Navigating the Maze of Routing and Clock Tree Synthesis! · DGR：可微全局布线器"
tags:
  - "DAC2024"
  - "differentiable global routing"
  - "routing DAG forest"
  - "Gumbel-Softmax annealing"
---

# DGR: Differentiable Global Router

**中文标题：** DGR：可微全局布线器

**所属 Session：** [On the Right Path: Navigating the Maze of Routing and Clock Tree Synthesis!](index.md) · [DAC 2024](../index.md)

**作者：** Wei Li, Rongjian Liang, Anthony Agnesina, Haoyu Yang, Chia-Tung Ho, Anand Rajaram, Haoxing Ren

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a303；[DOI](https://doi.org/10.1145/3649329.3656530)

## 英文摘要

Modern VLSI design flows necessitate fast and high-quality global 1The source code is released on: https://github.com/NVlabs/Differentiable-GlobalRouter † Work performed while at NVIDIA. Physical pin (a) Original Net Steiner point (b) Generated routing tree (c) A routing DAG by CUGR2 (d) A routing DAG by DGR Figure 1: An example from a multi-pin net (a) to routing DAGs (c or d). (b) is the rectilinear Steiner minimum tree (RSMT) by FLUTE. Edges in a CUGR2 DAG represent interconnect wire segments, whereas edges in a DGR DAG symbolize potential 2D routing paths for 2-pin sub-nets. perspective, possibly leading to unnecessary iterations of rip-up and reroutes. Combinatorial optimization techniques [4, 5] could concurrently optimize multiple nets. But they are often too slow for modern VLSI circuits. In this work, we propose a novel Differentiable Global Router, named DGR, to enable concurrent optimization of hundreds of thousands of nets. It involves the creation of a routing DAG forest (depicted in Figure 2 (a)) to concisely represent the 2D pattern routing space for all nets. Here, a single net may be associated with multiple routing DAGs, with each DAG signifying a distinct routing tree topology candidate for that net (Figure 1(d)). Within each routing DAG, individual edges symbolize potential 2D routing path candidates for 2-pin sub-nets. With a DAG forest, the 2D global routing problem is formulated as selecting a routing DAG for each net, followed by choosing one 2-pin path for each 2-pin sub-net within the DAG, such that the total wire length, via count and overflow are minimized. To enable scalable and effective search within the DAG forest, we relax the discrete search space to be continuous and develop an end-to-end differentiable solver (as shown in Figure 2) accelerated by deep learning toolkits on GPUs. Additionally, we introduce a Gumbel-Softmax technique with temperature annealing and top-p selection to bridge the gap between the continuous search space and discrete routing solutions. We summarize our contributions as follows: • We propose a GPU-accelerated differentiable global routing framework, named DGR, designed for concurrent optimization for hundreds of thousands of nets. To our best knowledge, it is the first GPU-accelerated concurrent global router. • We propose establishing a routing DAG forest to represent the search space encompassing routing tree topologies and 2-pin routing paths for all nets in a given layout. This facilitates the coordinated selection of Steiner trees and routing paths for all nets from a global perspective. • We propose a differentiable algorithm for scalable and efficient search within the DAG forest. Gumbel-Softmax technique with temperature annealing and top-p selection are introduced to further enhance the solution quality. routers. In this paper, we introduce DGR, a differentiable global router capable of concurrent optimization for hundreds of thou1sands of nets . Our innovation lies in the development of a routing Directed Acyclic Graph (DAG) forest to represent the 2D pattern routing space for all nets, enabling coordinated selection of Steiner trees and 2-pin routing paths from a global perspective. For effi- cient search within the DAG forest, we relax the discrete search space to be continuous and develop a differentiable solver accel- erated by deep learning toolkits on GPUs. Experimental results demonstrate that DGR substantially mitigates routing overflow while concurrently reducing total wirelengths from 0.95% to 4.08% and via numbers from 1.28% to 2.54% in congested testcases com- pared to state-of-the-art academic global routers. Additionally, DGR exhibits favorable scalability in both runtime and memory with respect to the number of nets.

## 中文摘要

现代 VLSI 设计流程需要快速且高质量的全局布线器。本文提出 DGR，一种可对数十万条线网进行并发优化的可微全局布线器。我们的创新在于构建布线有向无环图（DAG）森林，用以表示所有线网的二维图案布线空间，从而能够从全局视角协同选择斯坦纳树与两引脚布线路径。为在 DAG 森林中进行高效搜索，我们将离散搜索空间松弛为连续空间，并开发了由 GPU 上的深度学习工具包加速的可微求解器。实验结果表明，与最先进的学术全局布线器相比，在拥塞测试用例中，DGR 大幅缓解了布线溢出，同时将总线长降低 0.95% 至 4.08%，将过孔数量降低 1.28% 至 2.54%。此外，DGR 在运行时间和内存方面相对于线网数量展现出良好的可扩展性。

## 英文关键词

differentiable global routing ; routing DAG forest ; Gumbel-Softmax annealing ; GPU acceleration ; wirelength and overflow optimization

## 中文关键词

可微全局布线；布线 DAG 森林；Gumbel-Softmax 退火；GPU 加速；线长与溢出优化

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
