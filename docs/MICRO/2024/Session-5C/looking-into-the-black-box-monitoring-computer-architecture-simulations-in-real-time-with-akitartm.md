---
title: "Looking into the Black Box: Monitoring Computer Architecture Simulations in Real-Time with AkitaRTM"
description: "MICRO 2024 · Session 5C · 借 AkitaRTM 实时观测计算机体系结构仿真的黑箱"
tags:
  - "MICRO2024"
  - "Computer Architecture Simulation"
  - "Real-Time Monitoring"
  - "Debugging"
---

# Looking into the Black Box: Monitoring Computer Architecture Simulations in Real-Time with AkitaRTM

**中文标题：** 借 AkitaRTM 实时观测计算机体系结构仿真的黑箱

**所属 Session：** [Session 5C](index.md) · [MICRO 2024](../index.md)

**作者：** Ali Mosallaei, Katherine E. Isaacs, Yifan Sun

**来源：** MICRO 2024，pp. 780–794；[DOI](https://doi.org/10.1109/MICRO61859.2024.00063)

## 英文摘要

Computer architecture simulators are essential for validating novel chip designs. However, they often provide little transparency during execution. This opaqueness limits the ability of users to identify issues during the simulation, leading to both wasted computational and human time. We address these issues by providing an intuitive user experience during simulation execution. Particularly, we reveal the status of executions and allow users to control the execution of a computer architecture simulator through AkitaRTM, an interactive web-based tool for real-time monitoring of computer architecture simulations. We based its design on the design workflow inefficiencies experienced by computer architects when using simulations. We demonstrate AkitaRTM's utility through two case studies, the second leading to a patch in the simulator. Additionally, we conducted a user study with computer architects, aiming to validate AkitaRTM. We found that, in addition to solving the observed problems, AkitaRTM also provided an educational benefit by making simulators more transparent to users. Based on these findings, we reflect upon the design of AkitaRTM and provide guidance for future human-centered tools in this space.

## 中文摘要

计算机体系结构模拟器对于验证新颖芯片设计不可或缺，但其在执行过程中往往透明度很低。这种不透明性限制了用户在仿真期间识别问题的能力，造成计算时间与人力时间的双重浪费。我们通过在仿真执行期间提供直观的用户体验来应对这些问题。具体而言，我们借助 AkitaRTM 揭示执行状态并允许用户控制体系结构模拟器的执行——AkitaRTM 是一个用于实时监控计算机体系结构仿真的交互式网页工具。其设计基于计算机体系结构专家在使用仿真时所经历的设计流程低效问题。我们通过两个案例研究展示了 AkitaRTM 的实用性，其中第二个案例促成了模拟器的一处补丁。此外，我们面向计算机体系结构专家开展了用户研究，以验证 AkitaRTM。我们发现，除了解决已观察到的问题之外，AkitaRTM 还通过使模拟器对用户更透明而带来了教学价值。基于这些发现，我们反思了 AkitaRTM 的设计，并为该领域未来以人为中心的工具提供指导。

## 英文关键词

computer architecture simulation; real-time monitoring; debugging; user study

## 中文关键词

计算机体系结构仿真；实时监控；调试；用户研究

## 代码与研究制品

- Docker 化演示仓库：[https://github.com/mosa11aei/akitartm-docker](https://github.com/mosa11aei/akitartm-docker)

以上入口来自论文正文或 Artifact 附录。

[返回 Session 5C](index.md) · [MICRO 2024 主页](../index.md)
