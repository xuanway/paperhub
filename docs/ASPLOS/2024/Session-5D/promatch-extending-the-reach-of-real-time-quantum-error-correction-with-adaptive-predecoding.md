---
title: "Promatch: Extending the Reach of Real-Time Quantum Error Correction with Adaptive Predecoding"
description: "ASPLOS 2024 · Session 5D · Promatch：以自适应预解码拓展实时量子纠错的可达范围"
tags:
  - "ASPLOS2024"
  - "quantum error correction"
  - "real-time decoding"
  - "minimum weight perfect matching"
---

# Promatch: Extending the Reach of Real-Time Quantum Error Correction with Adaptive Predecoding

**中文标题：** Promatch：以自适应预解码拓展实时量子纠错的可达范围

**所属 Session：** [Session 5D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Narges Alavisamani, Suhas Vittal, Ramin Ayanzadeh, Poulami Das, Moinuddin Qureshi

**来源：** ASPLOS 2024 第 3 卷，pp. 818–833；[DOI](https://doi.org/10.1145/3620666.3651339)

## 英文摘要

Fault-tolerant quantum computing relies on Quantum Error Correction (QEC), which encodes logical qubits into data and parity qubits. Error decoding is the process of translating the measured parity bits into types and locations of errors. To prevent a backlog of errors, error decoding must be performed in real-time (i.e., within 1μs on superconducting machines). Minimum Weight Perfect Matching (MWPM) is an accurate decoding algorithm for surface code, and recent research has demonstrated real-time implementations of MWPM (RT-MWPM) for a distance of up to 9. Unfortunately, beyond d=9, the number of flipped parity bits in the syndrome, referred to as the Hamming weight of the syndrome, exceeds the capabilities of existing RT-MWPM decoders. In this work, our goal is to enable larger distance RT-MWPM decoders by using adaptive predecoding that converts high Hamming weight syndromes into low Hamming weight syndromes, which are accurately decoded by the RT-MWPM decoder. An effective predecoder must balance both accuracy (as any erroneous decoding by the predecoder contributes to the overall Logical Error Rate, termed as LER) and coverage (as the predecoder must ensure that the hamming weight of the syndrome is within the capability of the final decoder). In this paper, we propose Promatch, a real-time adaptive predecoder that predecodes both simple and complex patterns using a locality-aware, greedy approach. Our approach ensures two crucial factors: 1) high accuracy in prematching flipped bits, ensuring that the decoding accuracy is not hampered by the predecoder, and 2) enough coverage adjusted based on the main decoder’s capability given the time constraints. Promatch represents the first real-time decoding framework capable of decoding surface codes of distances 11 and 13, achieving an LER of 2.6 × 10−14 for distance 13. Moreover, we demonstrate that running Promatch concurrently with the recently proposed Astrea-G achieves LER equivalent to MWPM LER, 3.4 × 10−15, for distance 13, representing the first real-time accurate decoder for up-to a distance of 13.

## 中文摘要

容错量子计算依赖于量子纠错（QEC），后者将逻辑量子比特编码到数据与奇偶校验量子比特中。错误解码是将测得的奇偶校验位转换为错误类型与位置的过程。为防止错误积压，错误解码必须实时完成（即在超导机器上于 1 μs 内完成）。最小权重完美匹配（MWPM）是表面码的一种精确解码算法，近期研究已证明实时 MWPM（RT-MWPM）可用于最高 9 的码距。遗憾的是，超过 d=9 后，综合征中翻转的奇偶校验位数量（称为综合征的汉明重量）超出了现有 RT-MWPM 解码器的能力。本文的目标是通过自适应预解码，把高汉明重量的综合征转换为低汉明重量的综合征（这些综合征由 RT-MWPM 解码器精确解码），从而让 RT-MWPM 解码器支持更大的码距。有效的预解码器必须在精度（因为预解码器的任何错误解码都会计入总体逻辑错误率，即 LER）与覆盖度（因为预解码器必须确保综合征的汉明重量落在最终解码器的能力范围之内）之间取得平衡。本文提出 Promatch，一种实时自适应预解码器，它采用局部性感知的贪心方法对简单与复杂的模式进行预解码。我们的方法确保了两个关键因素：1）对翻转比特进行预匹配的高精度，确保解码精度不受预解码器拖累；2）在时间约束下依据主解码器的能力调整出足够的覆盖度。Promatch 是首个能够解码码距 11 与 13 的表面码的实时解码框架，在码距 13 下达到 2.6×10⁻¹⁴ 的 LER。此外，我们证明，与新近提出的 Astrea-G 并发运行 Promatch 时，在码距 13 下可达到与 MWPM 相当的 LER，即 3.4×10⁻¹⁵，这代表了首个可对最高码距 13 实时精确解码的解码器。

## 英文关键词

quantum error correction ; real-time decoding ; minimum weight perfect matching ; adaptive predecoding ; logical error rate

## 中文关键词

量子纠错；实时解码；最小权重完美匹配；自适应预解码；逻辑错误率

[返回 Session 5D](index.md) · [ASPLOS 2024 主页](../index.md)