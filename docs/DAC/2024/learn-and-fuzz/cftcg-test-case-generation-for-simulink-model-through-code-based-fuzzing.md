---
title: "CFTCG: Test Case Generation for Simulink Model through Code Based Fuzzing"
description: "DAC 2024 · Learn and Fuzz! · CFTCG：通过基于代码的模糊测试为 Simulink 模型生成测试用例"
tags:
  - "DAC2024"
  - "Test Case Generation"
  - "Simulink Model"
  - "Fuzzing"
---

# CFTCG: Test Case Generation for Simulink Model through Code Based Fuzzing

**中文标题：** CFTCG：通过基于代码的模糊测试为 Simulink 模型生成测试用例

**所属 Session：** [Learn and Fuzz!](index.md) · [DAC 2024](../index.md)

**作者：** Zhuo Su, Zehong Yu, Dongyan Wang, Rui Wang, Yang Tao, Yu Jiang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a16；[DOI](https://doi.org/10.1145/3649329.3656216)

## 英文摘要

Simulink is extensively utilized in system design for its ability to facilitate modeling and synthesis of embedded controllers. It provides automatic test case generation to assist testers in inspecting the model. However, with the continuous increase in the model's scale, the control logic and internal states of the model are becoming more and more complex. Mainstream test case generation methods based on constraint solving and model simulation face challenges in achieving high coverage metrics. In this paper, we propose CFTCG, a fuzzing based test case generation method for Simulink models. First, CFTCG generates the fuzzing code, which includes the fuzz driver based on the model's input information and the fuzz code with model-level branch instrumentation. These codes are then compiled together to execute the model oriented fuzzing loop. During this fuzzing loop, we make use of the field information of the model inports and the coverage difference between iterative executions, allowing for more targeted input mutation. We evaluated CFTCG on several benchmark Simulink models. In comparison to the built-in Simulink Design Verifier and the state-of-the-art academic work SimCoTest, CFTCG demonstrates an average improvement of 47.2% and 100.8% on Decision Coverage, 38.3% and 44.6% on Condition Coverage, and 144.5% and 232.4% on Modified Condition Decision Coverage, respectively.

## 中文摘要

Simulink 因能够便利地对嵌入式控制器进行建模与综合而被广泛用于系统设计。它提供自动化的测试用例生成，以协助测试人员检查模型。然而，随着模型规模持续增大，模型的控制逻辑与内部状态变得愈发复杂。主流的基于约束求解和模型仿真的测试用例生成方法在达到高覆盖率指标方面面临挑战。本文提出 CFTCG，一种面向 Simulink 模型的基于模糊测试（fuzzing）的测试用例生成方法。首先，CFTCG 生成模糊测试代码，其中包括基于模型输入信息的模糊测试驱动（fuzz driver），以及带有模型级分支插桩的模糊测试代码。随后将这些代码一起编译，以执行面向模型的模糊测试循环。在该模糊测试循环中，我们利用模型输入端口（inport）的字段信息以及迭代执行之间的覆盖率差异，实现更有针对性的输入变异。我们在若干基准 Simulink 模型上评估了 CFTCG。与内置的 Simulink Design Verifier 以及最先进的学术工作 SimCoTest 相比，CFTCG 在判定覆盖率（Decision Coverage）上分别平均提升 47.2% 和 100.8%，在条件覆盖率（Condition Coverage）上分别平均提升 38.3% 和 44.6%，在修正条件判定覆盖率（Modified Condition Decision Coverage）上分别平均提升 144.5% 和 232.4%。

## 英文关键词

Test Case Generation ; Simulink Model ; Fuzzing ; Code Generation ; Coverage Metrics

## 中文关键词

测试用例生成；Simulink 模型；模糊测试；代码生成；覆盖率指标

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
