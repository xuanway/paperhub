---
title: "Effective Bug Detection with Unused Definitions"
description: "EuroSys 2024 · Session H · 利用未使用的定义进行有效的缺陷检测"
tags:
  - "EuroSys2024"
  - "Static Analysis"
  - "Software Engineering"
---

# Effective Bug Detection with Unused Definitions

**中文标题：** 利用未使用的定义进行有效的缺陷检测

**所属 Session：** [Session H](index.md) · [EuroSys 2024](../index.md)

**作者：** Li Zhong（UCSD）；Chengcheng Xiang（Meta）；Haochen Huang（Whova）；Bingyu Shen（Meta）；Eric Mugnier（UC San Diego）；Yuanyuan Zhou（UCSD）

**来源：** EuroSys 2024，pp. 720–735；[DOI](https://doi.org/10.1145/3627703.3629576)

## 英文摘要

Unused definitions are values assigned to variables but not used. Since unused definitions a re u sually c onsidered redundant code causing no severe consequences except for wasting CPU cycles, system developers usually treat them as mild warnings and simply remove them. In this paper, we reevaluate the effect of unused definitions and discover that some unused definitions could indicate non-trivial bugs like security issues or data corruption, which calls for more attention from developers. Although there are existing techniques to detect unused definitions, it is still challenging to detect critical bugs from unused definitions because only a small proportion of unused definitions are real bugs. In this paper, we present a static analysis framework ValueCheck to address the challenges of detecting bugs from unused definitions. First, we make a unique observation that the unused definitions on the boundary of developers' interactions are prone to be bugs. Second, we summarize syntactic and semantic patterns where unused definitions are intentionally written, which should not be considered bugs. Thir d, to distill bugs from unused definitions, we adopt the code familiarity metrics from the software engineering field to rank the detected bugs, which enables developers to prioritize their focus. We evaluate ValueCheck with large system software and libraries including Linux, MySQL, OpenSSL, and NFS-ganesha. ValueCheck helps detect 210 unknown bugs from these applications. 154 bugs are confirmed by developers. Compared to state-of-the-art tools, ValueCheck demonstrates to effectively detect bugs with low false positives.

## 中文摘要

未使用的定义是指那些被赋值给变量却未被使用的值。由于未使用的定义通常被视为冗余代码，除了浪费 CPU 周期之外不会造成严重后果，系统开发者往往把它们当作轻微的警告而直接删除。本文重新评估了未使用定义的影响，并发现某些未使用的定义可能指示诸如安全问题或数据损坏之类的严重缺陷，这需要开发者给予更多关注。尽管已有检测未使用定义的技术，但从这些未使用的定义中检测关键缺陷仍然充满挑战，因为只有很小一部分未使用的定义是真正的缺陷。本文提出一个静态分析框架 ValueCheck，以应对从未使用的定义中检测缺陷的挑战。首先，我们给出一个独特的观察：位于开发者交互边界上的未使用定义容易成为缺陷。其次，我们总结了未使用的定义被有意写下的语法与语义模式，这些不应被视为缺陷。第三，为从未使用的定义中提炼出缺陷，我们采用软件工程领域中的代码熟悉度（code familiarity）度量对检测到的缺陷进行排序，使开发者能够优先关注重点。我们使用包括 Linux、MySQL、OpenSSL 和 NFS-ganesha 在内的大型系统软件与库对 ValueCheck 进行评估。ValueCheck 帮助在这些应用中检测到 210 个未知缺陷，其中 154 个得到了开发者的确认。与现有最先进的工具相比，ValueCheck 展现出以较低的误报率有效检测缺陷的能力。

## 英文关键词

Static Analysis; Software Engineering

## 中文关键词

静态分析；软件工程

[返回 Session H](index.md) · [EuroSys 2024 主页](../index.md)
