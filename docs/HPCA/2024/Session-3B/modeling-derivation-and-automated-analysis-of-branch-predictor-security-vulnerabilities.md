---
title: "Modeling, Derivation, and Automated Analysis of Branch Predictor Security Vulnerabilities"
description: "HPCA 2024 · Side-Channel & Microarchitecture"
tags:
  - "HPCA2024"
  - "Side-Channel & Microarchitecture"
---

# Modeling, Derivation, and Automated Analysis of Branch Predictor Security Vulnerabilities

**作者：** Quancheng Wang, Ming Tang, Ke Xu, Han Wang（Key Laboratory of Aerospace Information Security and Trusted Computing, Ministry of Education, School of Cyber Science and Engineering, Wuhan University）

**会议：** HPCA 2024，pp. 409–423；[DOI](https://doi.org/10.1109/HPCA57654.2024.00038)

---

## 中文标题

分支预测器安全漏洞的建模、推导与自动化分析

## 英文摘要

With the intensification of microarchitectural side-channel attacks targeting branch predictors, the security boundary of computer systems and users' security-critical data are under serious threat. Since the root cause of these attacks is the neglect of security issues in the microarchitecture design of branch predictors, an analysis framework that can exhaustively and automatically explore these concerns in the design phase is imminent. In this paper, we propose a comprehensive and automated evaluation framework for inspecting the security guarantees of branch predictors at the microarchitecture design stage. Our technique involves a three-step modeling approach that abstractly characterizes 19 branch predictor states and 53 operations that could affect these states. Subsequently, we develop a symbolic execution-based framework to investigate all three-step combinations and derive 156 valid attack patterns against branch predictors, including 89 novel attacks never considered in the previous work. Finally, we apply our framework to 8 secure branch predictor designs and four typical hardware-based countermeasures against speculative execution attacks to evaluate their security capabilities. The result demonstrates that these security branch predictors provide efficient security guarantees and outperform those hardware-based alleviations against speculative execution attacks, indicating that the security branch predictors are promising in mitigating branch predictor security vulnerabilities.

## 中文摘要

随着针对分支预测器的微架构侧信道攻击日益加剧，计算机系统的安全边界与用户的关键安全数据正受到严重威胁。这些攻击的根因在于分支预测器微架构设计中忽视了安全问题，因此亟需一个能在设计阶段穷尽且自动地探索这些问题的分析框架。本文提出一个全面且自动化的评估框架，用于在微架构设计阶段检验分支预测器的安全保障。我们的技术包含一套三步建模方法，抽象刻画了 19 种分支预测器状态与 53 种可能影响这些状态的操作。随后，我们开发了基于符号执行的框架，考察所有三步组合，推导出 156 个针对分支预测器的有效攻击模式，其中 89 个是此前工作从未考虑过的新攻击。最后，我们将该框架应用于 8 种安全分支预测器设计与 4 种针对推测执行攻击的典型硬件缓解措施，以评估其安全能力。结果表明，这些安全分支预测器能够提供有效的安全保障，并优于那些针对推测执行攻击的硬件缓解措施，说明安全分支预测器在缓解分支预测器安全漏洞方面颇具前景。

## 英文关键词

branch predictor; side-channel attack; symbolic execution; microarchitectural security; speculative execution

## 中文关键词

分支预测器；侧信道攻击；符号执行；微架构安全；推测执行

[返回 Session 3B](index.md) · [HPCA 2024 主页](../index.md)
