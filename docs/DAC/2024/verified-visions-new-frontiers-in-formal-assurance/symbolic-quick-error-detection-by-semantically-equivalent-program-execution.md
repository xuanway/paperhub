---
title: "Symbolic Quick Error Detection by Semantically Equivalent Program Execution"
description: "DAC 2024 · Verified Visions: New Frontiers in Formal Assurance · SEPE-SQED：通过语义等价程序执行的符号化快速错误检测"
tags:
  - "DAC2024"
  - "Formal Verification"
  - "SQED"
  - "Program Synthesis"
---

# Symbolic Quick Error Detection by Semantically Equivalent Program Execution

**中文标题：** SEPE-SQED：通过语义等价程序执行的符号化快速错误检测

**所属 Session：** [Verified Visions: New Frontiers in Formal Assurance](index.md) · [DAC 2024](../index.md)

**作者：** Yufeng Li, Qiusong Yang, Yiwei Ci, Enyuan Tian

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a258；[DOI](https://doi.org/10.1145/3649329.3655958)

## 英文摘要

Symbolic quick error detection (𝑆𝑄𝐸𝐷) has greatly improved efficiency in formal chip verification. However, it has a limitation in detecting single-instruction bugs due to its reliance on the self-consistency property. To address this, we propose a new variant called symbolic quick error detection by semantically equivalent program execution (𝑆𝐸𝑃𝐸 -𝑆𝑄𝐸𝐷), which utilizes program synthesis techniques to find sequences with equivalent meanings to original instructions. 𝑆𝐸𝑃𝐸-𝑆𝑄𝐸𝐷 effectively detects single-instruction bugs by differentiating their impact on the original instruction and its semantically equivalent program (instruction sequence). To manage the search space associated with program synthesis, we introduce the CEGIS based on the highest priority first algorithm. The experimental results show that our proposed CEGIS approach improves the speed of generating the desired set of equivalent programs by 50% in time compared to previous methods. Compared to 𝑆𝑄𝐸𝐷, 𝑆𝐸𝑃𝐸-𝑆𝑄𝐸𝐷 offers a wider variety of instruction combinations and can provide a shorter trace for triggering bugs in certain scenarios.

## 中文摘要

符号化快速错误检测（𝑆𝑄𝐸𝐷）极大提升了形式芯片验证的效率。然而，由于其依赖自洽性（self-consistency）属性，它在检测单指令错误方面存在局限。为此，我们提出一种新变体，称为通过语义等价程序执行的符号化快速错误检测（𝑆𝐸𝑃𝐸-𝑆𝑄𝐸𝐷），它利用程序综合技术来寻找与原始指令具有等价含义的序列。𝑆𝐸𝑃𝐸-𝑆𝑄𝐸𝐷 通过区分单指令错误对原始指令及其语义等价程序（指令序列）的影响，有效检测单指令错误。为管理程序综合所涉及的搜索空间，我们引入了基于最高优先级优先算法的 CEGIS。实验结果表明，与先前方法相比，我们提出的 CEGIS 方法将生成所需等价程序集合的时间加速了 50%。与 𝑆𝑄𝐸𝐷 相比，𝑆𝐸𝑃𝐸-𝑆𝑄𝐸𝐷 提供了更丰富的指令组合，并在某些场景下能够给出更短的触发错误的轨迹。

## 英文关键词

Formal Verification ; SQED ; Program Synthesis ; CEGIS ; Semantically Equivalent Program Execution

## 中文关键词

形式化验证；SQED；程序综合；CEGIS；语义等价程序执行

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
