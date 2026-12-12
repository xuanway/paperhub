---
title: "AccMoS: Accelerating Model Simulation for Simulink via Code Generation"
description: "DAC 2024 · Edgevolution: Transforming Edge Computing Paradigms · AccMoS：通过代码生成加速 Simulink 的模型仿真"
tags:
  - "DAC2024"
  - "Model-driven design"
  - "model simulation"
  - "code generation"
---

# AccMoS: Accelerating Model Simulation for Simulink via Code Generation

**中文标题：** AccMoS：通过代码生成加速 Simulink 的模型仿真

**所属 Session：** [Edgevolution: Transforming Edge Computing Paradigms](index.md) · [DAC 2024](../index.md)

**作者：** Yifan Cheng, Zehong Yu, Zhuo Su, Ting Chen, Xiaosong Zhang, Yu Jiang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a21；[DOI](https://doi.org/10.1145/3649329.3656218)

## 英文摘要

Simulink has been widely used in embedded software development, which supports simulation to validate the correctness of the constructed models. However, as the scale and complexity of models in industrial applications grow, it is time-consuming for the simulation engine of Simulink to achieve high coverage and detect potential errors, especially accumulative errors. In this paper, we propose AccMoS, an accelerating model simulation method for Simulink models via code generation. AccMoS generates simulation functionality code for Simulink models through simulation oriented instrumentation, including runtime actor information collection, coverage collection, and calculation diagnosis. The final simulation code is constructed by composing all the instrumentation code with actor code generated from a predefined template library and integrating test cases import. After compiling and executing the code, AccMoS generates simulation results including coverage and diagnostic information. We implemented AccMoS and evaluated it on several benchmark Simulink models. Compared to Simulink's simulation engine, AccMoS shows a 215.3× improvement in simulation efficiency, significantly reduces the time required for detecting errors. AccMoS also achieved greater coverage within equivalent time.

## 中文摘要

Simulink 已被广泛用于嵌入式软件开发，它支持通过仿真来验证所构建模型的正确性。然而，随着工业应用中模型的规模与复杂度增长，Simulink 的仿真引擎要实现高覆盖率并检测潜在错误（尤其是累积误差）变得十分耗时。本文提出 AccMoS，一种通过代码生成来加速 Simulink 模型仿真的方法。AccMoS 通过面向仿真的插桩为 Simulink 模型生成仿真功能代码，包括运行时 actor 信息收集、覆盖率收集与计算诊断。最终的仿真代码由所有插桩代码与依据预定义模板库生成的 actor 代码组合而成，并集成了测试用例导入。在编译并执行代码后，AccMoS 生成包含覆盖率与诊断信息的仿真结果。我们实现了 AccMoS 并在若干基准 Simulink 模型上进行了评估。相比 Simulink 的仿真引擎，AccMoS 在仿真效率上提升 215.3×，显著减少了检测错误所需的时间。AccMoS 还在同等时间内取得了更高的覆盖率。

## 英文关键词

Model-driven design ; model simulation ; code generation ; simulation-oriented instrumentation ; coverage collection

## 中文关键词

模型驱动设计；模型仿真；代码生成；面向仿真的插桩；覆盖率收集

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
