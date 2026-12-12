---
title: "Boolean Matching Reversible Circuits: Algorithm and Complexity"
description: "DAC 2024 · Quantum Real Problem Solver · 可逆电路的布尔匹配：算法与复杂度"
tags:
  - "DAC2024"
  - "reversible circuits"
  - "Boolean matching"
  - "swap test"
---

# Boolean Matching Reversible Circuits: Algorithm and Complexity

**中文标题：** 可逆电路的布尔匹配：算法与复杂度

**所属 Session：** [Quantum Real Problem Solver](index.md) · [DAC 2024](../index.md)

**作者：** Tian-Fu Chen, Jie-Hong Roland Jiang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a18；[DOI](https://doi.org/10.1145/3649329.3657312)

## 英文摘要

Boolean matching is an important problem in logic synthesis and verification. Despite being well-studied for conventional Boolean circuits, its treatment for reversible logic circuits remains largely, if not completely, missing. This work provides the first such study. Given two (black-box) reversible logic circuits that are promised to be matchable, we check their equivalences under various input/output negation and permutation conditions subject to the availability/unavailability of their inverse circuits. Notably, among other results, we show that the equivalence up to input negation and permutation is solvable in quantum polynomial time, while its classical complexity is exponential. This result is arguably the first demonstration of quantum exponential speedup in solving design automation problems. Also, as a negative result, we show that the equivalence up to both input and output negations is not solvable in quantum polynomial time unless UNIQUE-SAT is, which is unlikely. This work paves the theoretical foundation of Boolean matching reversible circuits for potential applications, e.g., in quantum circuit synthesis.

## 中文摘要

布尔匹配是逻辑综合与验证中的一个重要问题。尽管针对传统布尔电路已有充分研究，但对可逆逻辑电路的处理在很大程度上仍是空白。本工作提供了首个此类研究。给定两个（黑盒）可逆逻辑电路并承诺它们可匹配，我们在其逆电路可用或不可用的条件下，检查它们在各种输入/输出取反与置换条件下的等价性。值得注意的是，在诸多结果之中，我们证明了输入取反与置换下的等价性可在量子多项式时间内求解，而其经典复杂度为指数级。该结果可以说是量子指数级加速在求解设计自动化问题上的首次展示。此外，作为一个否定性结果，我们证明除非 UNIQUE-SAT 可在量子多项式时间内求解（而这不太可能），否则同时考虑输入与输出取反的等价性无法在量子多项式时间内求解。本工作为可逆电路布尔匹配的潜在应用（例如在量子电路综合中）奠定了理论基础。

## 英文关键词

reversible circuits ; Boolean matching ; swap test ; quantum algorithms ; equivalence checking

## 中文关键词

可逆电路；布尔匹配；交换测试；量子算法；等价性检查

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
