---
title: "Predicting Lemmas in Generalization of IC3"
description: "DAC 2024 · Verified Visions: New Frontiers in Formal Assurance · IC3 泛化过程中的引理预测"
tags:
  - "DAC2024"
  - "IC3 algorithm"
  - "inductive generalization"
  - "lemma prediction"
---

# Predicting Lemmas in Generalization of IC3

**中文标题：** IC3 泛化过程中的引理预测

**所属 Session：** [Verified Visions: New Frontiers in Formal Assurance](index.md) · [DAC 2024](../index.md)

**作者：** Yuheng Su, Qiusong Yang, Yiwei Ci

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a208；[DOI](https://doi.org/10.1145/3649329.3655970)

## 英文摘要

The IC3 algorithm, also known as PDR, has made a significant impact in the field of safety model checking in recent years due to its high efficiency, scalability, and completeness. The most crucial component of IC3 is inductive generalization, which involves dropping variables one by one and is often the most time-consuming step. In this paper, we propose a novel approach to predict a possible minimal lemma before dropping variables by utilizing the counterexample to propagation (CTP). By leveraging this approach, we can avoid dropping variables if predict successfully. The comprehensive evaluation demonstrates a commendable success rate in lemma prediction and a significant performance improvement achieved by our proposed method.

## 中文摘要

IC3 算法（也称为 PDR）因其高效性、可扩展性和完备性，近年来在安全性模型检查领域产生了重大影响。IC3 最关键的组成部分是归纳泛化，它涉及逐个丢弃变量，往往是最耗时的步骤。本文提出一种新方法，在丢弃变量之前利用传播反例（counterexample to propagation，CTP）来预测可能的最小引理。借助该方法，若预测成功，我们便可避免丢弃变量。全面的评估表明，所提出的方法在引理预测上取得了值得称赞的成功率，并实现了显著的性能提升。

## 英文关键词

IC3 algorithm ; inductive generalization ; lemma prediction ; counterexample to propagation ; safety model checking

## 中文关键词

IC3 算法；归纳泛化；引理预测；传播反例；安全性模型检查

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
