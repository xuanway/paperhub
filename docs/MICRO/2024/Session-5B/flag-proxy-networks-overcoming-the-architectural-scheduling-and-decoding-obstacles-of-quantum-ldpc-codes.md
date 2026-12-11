---
title: "Flag-Proxy Networks: Overcoming the Architectural, Scheduling and Decoding Obstacles of Quantum LDPC Codes"
description: "MICRO 2024 · Session 5B · Flag-Proxy Networks：突破量子 LDPC 码在架构、调度与解码上的障碍"
tags:
  - "MICRO2024"
  - "Quantum Error Correction"
  - "Quantum Error Decoding"
  - "Syndrome Extraction"
---

# Flag-Proxy Networks: Overcoming the Architectural, Scheduling and Decoding Obstacles of Quantum LDPC Codes

**中文标题：** Flag-Proxy Networks：突破量子 LDPC 码在架构、调度与解码上的障碍

**所属 Session：** [Session 5B](index.md) · [MICRO 2024](../index.md)

**作者：** Suhas Vittal, Ali Javadi-Abhari, Andrew W. Cross, Lev S. Bishop, Moinuddin Qureshi

**来源：** MICRO 2024，pp. 718–734；[DOI](https://doi.org/10.1109/MICRO61859.2024.00059)

## 英文摘要

Quantum error correction is necessary for achieving exponential speedups on important applications. The planar surface code has remained the most studied error-correcting code for the last two decades because of its relative simplicity. However, encoding a singular logical qubit with the planar surface code requires physical qubits quadratic in the code distance (d), making it space-inefficient for the large-distance codes necessary for promising applications. Thus, Quantum Low-Density Parity-Check (QLDPC) have emerged as an alternative to the planar surface code but require a higher degree of connectivity. Furthermore, the problems of fault-tolerant syndrome extraction and decoding are understudied for these codes and also remain obstacles to their usage. In this paper, we consider two under-studied families of QLDPC codes: hyperbolic surface codes and hyperbolic color codes. We tackle the three challenges mentioned above as follows. First, we propose Flag-Proxy Networks (FPNs), a generalizable architecture for quantum codes that achieves low connectivity through flag and proxy qubits. Second, we propose a greedy syndrome extraction scheduling algorithm for general quantum codes and further use this algorithm for fault-tolerant syndrome extraction on FPNs. Third, we present two decoders that leverage flag measurements to decode the hyperbolic codes accurately. Our work finds that degree-4 FPNs of the hyperbolic surface and color codes are respectively 2.9× and 5.5× more space-efficient than the d = 5 planar surface code, and become even more space-efficient when considering higher distances. The hyperbolic codes also have error rates comparable to their planar counterparts.

## 中文摘要

量子纠错是实现重要应用上指数级加速的必要前提。平面表面码（planar surface code）因相对简单，在过去二十年中一直是研究最多的纠错码。然而，用平面表面码编码单个逻辑量子比特所需的物理量子比特数与码距（d）的平方成正比，对于有前景的应用所必需的大码距而言空间效率很低。因此，量子低密度奇偶校验（QLDPC）码作为平面表面码的替代方案出现，但需要更高的连接度。此外，针对这些码的容错症候提取（syndrome extraction）与解码问题研究不足，也仍是其应用的障碍。本文考察两类研究较少的 QLDPC 码族：双曲表面码与双曲颜色码。我们按如下方式应对上述三项挑战：第一，提出 Flag-Proxy Networks（FPN）——一种可推广的量子码架构，通过 flag 与 proxy 量子比特实现低连接度；第二，提出面向一般量子码的贪心症候提取调度算法，并将其用于 FPN 上的容错症候提取；第三，提出两种利用 flag 测量精确解码双曲码的解码器。我们的工作发现，双曲表面码与双曲颜色码的度-4 FPN 在空间效率上分别比 d = 5 的平面表面码高 2.9× 与 5.5×，且在考虑更大码距时空间效率更优。双曲码的错误率也可与对应的平面码相当。

## 英文关键词

Quantum Error Correction; Quantum Error Decoding; Syndrome Extraction

## 中文关键词

量子纠错；量子错误解码；症候提取

## 代码与研究制品

- 研究制品归档：[https://doi.org/10.5281/zenodo.13325358](https://doi.org/10.5281/zenodo.13325358)（MIT 许可）

以上入口来自论文正文或 Artifact 附录。

[返回 Session 5B](index.md) · [MICRO 2024 主页](../index.md)
