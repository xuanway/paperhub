---
title: "FwdLLM: Efficient Federated Finetuning of Large Language Models with Perturbed Inferences"
description: "ATC 2024 · ML Training · FwdLLM：基于扰动推理的高效大语言模型联邦微调"
tags:
  - "ATC2024"
  - "federated learning"
  - "large language models"
  - "backpropagation-free training"
---

# FwdLLM: Efficient Federated Finetuning of Large Language Models with Perturbed Inferences

**中文标题：** FwdLLM：基于扰动推理的高效大语言模型联邦微调

**所属 Session：** [ML Training](index.md) · [ATC 2024](../index.md)

**作者：** Mengwei Xu, Dongqi Cai, Yaozong Wu, Xiang Li, Shangguang Wang

**来源：** ATC 2024，pp. 579–596；[官方页面](https://www.usenix.org/conference/atc24/presentation/xu-mengwei)

## 英文摘要

Large Language Models (LLMs) are transforming the landscape of mobile intelligence. Federated Learning (FL), a method to preserve user data privacy, is often employed in fine-tuning LLMs to downstream mobile tasks, i.e., FedLLM. A vital challenge of FedLLM is the tension between LLM complexity and resource constraint of mobile devices. In response to this challenge, this work introduces FwdLLM, an innovative FL protocol designed to enhance the FedLLM efficiency. The key idea of FwdLLM is to employ backpropagation (BP)-free training methods, requiring devices only to execute "perturbed inferences". Consequently, FwdLLM delivers way better memory efficiency and time efficiency (expedited by mobile NPUs and an expanded array of participant devices). FwdLLM centers around three key designs: (1) it combines BP-free training with parameter-efficient training methods, an essential way to scale the approach to the LLM era; (2) it systematically and adaptively allocates computational loads across devices, striking a careful balance between convergence speed and accuracy; (3) it discriminatively samples perturbed predictions that are more valuable to model convergence. Comprehensive experiments illustrate FwdLLM's significant advantages over conventional methods, including up to three orders of magnitude faster convergence and a 14.6× reduction in memory footprint. Uniquely, FwdLLM paves the way for federated billion-parameter LLMs such as LLaMA on COTS mobile devices – a feat previously unattained.

## 中文摘要

大语言模型（LLM）正在改变移动智能的格局。联邦学习（FL）是一种保护用户数据隐私的方法，常被用于把 LLM 微调到下游移动任务，即 FedLLM。FedLLM 的一个关键挑战是 LLM 的复杂性同移动设备资源受限之间的张力。为应对该挑战，本文提出 FwdLLM，一个创新的 FL 协议，旨在提升 FedLLM 的效率。FwdLLM 的核心思想是采用免反向传播（BP-free）的训练方法，要求设备只执行“扰动推理”（perturbed inferences）。因此，FwdLLM 带来了远更优的内存效率与时间效率（得益于移动 NPU 以及扩展的参与者设备数量）。FwdLLM 围绕三项关键设计：(1) 把免 BP 训练与参数高效训练方法相结合，这是把该方法扩展到 LLM 时代的必要途径；(2) 系统且自适应地在设备间分配计算负载，在收敛速度与精度之间取得谨慎平衡；(3) 判别性地采样对模型收敛更有价值的扰动预测。全面的实验表明 FwdLLM 相比传统方法具有显著优势，包括收敛速度最高快三个数量级、内存占用降低 14.6×。尤为独特的是，FwdLLM 为在商用（COTS）移动设备上联邦训练 LLaMA 等十亿参数级 LLM 铺平了道路——这是此前未能实现的目标。

## 英文关键词

federated learning ; large language models ; backpropagation-free training ; perturbed inferences ; parameter-efficient training

## 中文关键词

联邦学习；大语言模型；免反向传播训练；扰动推理；参数高效训练

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
