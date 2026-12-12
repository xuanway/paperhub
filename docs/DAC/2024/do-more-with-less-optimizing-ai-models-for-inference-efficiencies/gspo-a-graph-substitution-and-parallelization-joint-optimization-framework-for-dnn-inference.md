---
title: "GSPO: A Graph Substitution and Parallelization Joint Optimization Framework for DNN Inference"
description: "DAC 2024 · Do-More-with-Less: Optimizing AI Models for Inference Efficiencies · GSPO：面向 DNN 推理的图替换与并行化联合优化框架"
tags:
  - "DAC2024"
  - "DNN inference"
  - "Graph substitution"
  - "Parallelization"
---

# GSPO: A Graph Substitution and Parallelization Joint Optimization Framework for DNN Inference

**中文标题：** GSPO：面向 DNN 推理的图替换与并行化联合优化框架

**所属 Session：** [Do-More-with-Less: Optimizing AI Models for Inference Efficiencies](index.md) · [DAC 2024](../index.md)

**作者：** Zheng Xu, Xu Dai, Shaojun Wei, Yang Hu, Shouyi Yin

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a214；[DOI](https://doi.org/10.1145/3649329.3655683)

## 英文摘要

This work proposes GSPO, an automatic unified framework that jointly applies graph substitution and parallelization for DNN inference. GSPO uses a joint optimization computation graph (JOCG) to represent graph substitution and parallelization at the operator level. Then, a novel cost model customized for joint optimization is used to evaluate the computation graph execution time quickly. With the graph partition and backtracking search algorithm, GSPO can find the optimal joint optimization solution within an acceptable search time. Compared to existing frameworks applying graph substitution or parallelization, GSPO can achieve up to 27.1% end- to-end performance improvement and reduce search time by up to 94.3%.

## 中文摘要

本工作提出 GSPO，一个自动化的统一框架，对 DNN 推理联合应用图替换与并行化。GSPO 使用联合优化计算图（JOCG）在算子层面表示图替换与并行化。随后，采用一种为联合优化定制的新颖代价模型来快速评估计算图的执行时间。借助图划分与回溯搜索算法，GSPO 能够在可接受的搜索时间内找到最优的联合优化方案。与仅应用图替换或并行化的现有框架相比，GSPO 最多可实现 27.1% 的端到端性能提升，并将搜索时间最多减少 94.3%。

## 英文关键词

DNN inference ; Graph substitution ; Parallelization ; Joint optimization ; cost model

## 中文关键词

DNN 推理；图替换；并行化；联合优化；代价模型

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
