---
title: "VarSaw: Application-tailored Measurement Error Mitigation for Variational Quantum Algorithms"
description: "ASPLOS 2024 · Session 6D · VarSaw：面向变分量子算法的应用定制化测量误差缓解"
tags:
  - "ASPLOS2024"
  - "variational quantum algorithms"
  - "measurement error mitigation"
  - "subset circuits"
---

# VarSaw: Application-tailored Measurement Error Mitigation for Variational Quantum Algorithms

**中文标题：** VarSaw：面向变分量子算法的应用定制化测量误差缓解

**所属 Session：** [Session 6D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Siddharth Dangwal, Gokul Subramanian Ravi, Poulami Das, Kaitlin N. Smith, Jonathan Mark Baker, Frederic T. Chong

**来源：** ASPLOS 2024 第 4 卷，pp. 362–377；[DOI](https://doi.org/10.1145/3623278.3624764)

## 英文摘要

For potential quantum advantage, Variational Quantum Algorithms (VQAs) need high accuracy beyond the capability of today’s NISQ devices, and thus will benefit from error mitigation. In this work we are interested in mitigating measurement errors which occur during qubit measurements after circuit execution and tend to be the most error-prone operations, especially detrimental to VQAs. Prior work, JigSaw, has shown that measuring only small subsets of circuit qubits at a time and collecting results across all such ‘subset’ circuits can reduce measurement errors. Then, running the entire (‘global’) original circuit and extracting the qubit-qubit measurement correlations can be used in conjunction with the subsets to construct a high-fidelity output distribution of the original circuit. Unfortunately, the execution cost of JigSaw scales polynomially in the number of qubits in the circuit, and when compounded by the number of circuits and iterations in VQAs, the resulting execution cost quickly turns insurmountable. To combat this, we propose VarSaw, which improves JigSaw in an application-tailored manner, by identifying considerable redundancy in the JigSaw approach for VQAs: spatial redundancy across subsets from different VQA circuits and temporal redundancy across globals from different VQA iterations. VarSaw then eliminates these forms of redundancy by commuting the subset circuits and selectively executing the global circuits, reducing computational cost (in terms of the number of circuits executed) over naive JigSaw for VQA by 25x on average and up to 1000x, for the same VQA accuracy. Further, it can recover, on average, 45% of the infidelity from measurement errors in the noisy VQA baseline. Finally, it improves fidelity by 55%, on average, over JigSaw for a fixed computational budget. VarSaw can be accessed here: https://github.com/siddharthdangwal/VarSaw

## 中文摘要

为获得潜在的量子优势，变分量子算法（VQA）需要超越当今 NISQ 器件能力的高精度，因此将从错误缓解中受益。本文关注缓解测量误差，这类误差发生在电路执行之后的量子比特测量期间，往往是最易出错的操作，对 VQA 尤为不利。此前的工作 JigSaw 表明，每次仅测量电路量子比特的一个小子集，并汇总所有此类“子集”电路的结果，可以减少测量误差。随后，运行整个（“全局”）原始电路并提取量子比特间的测量关联，可与这些子集结合，构建原始电路的高保真度输出分布。遗憾的是，JigSaw 的执行开销随电路量子比特数呈多项式增长，当与 VQA 中电路数量与迭代次数叠加时，由此产生的执行开销很快变得难以承受。为此，我们提出 VarSaw，它以应用定制化的方式改进 JigSaw，其做法是识别出 JigSaw 方法用于 VQA 时存在的大量冗余：来自不同 VQA 电路的不同子集之间的空间冗余，以及来自不同 VQA 迭代的不同全局电路之间的时间冗余。VarSaw 随后通过交换（commuting）子集电路并有选择地执行全局电路来消除这些冗余，在相同 VQA 精度下，相较用于 VQA 的朴素 JigSaw 将计算开销（以执行的电路数量衡量）平均降低 25 倍、最高降低 1000 倍。此外，它平均能挽回含噪 VQA 基线中由测量误差造成的 45% 的不保真度。最后，在固定计算预算下，它相较 JigSaw 平均将保真度提升 55%。VarSaw 可在此获取：https://github.com/siddharthdangwal/VarSaw

## 英文关键词

variational quantum algorithms ; measurement error mitigation ; subset circuits ; execution cost ; fidelity

## 中文关键词

变分量子算法；测量误差缓解；子集线路；执行开销；保真度

[返回 Session 6D](index.md) · [ASPLOS 2024 主页](../index.md)