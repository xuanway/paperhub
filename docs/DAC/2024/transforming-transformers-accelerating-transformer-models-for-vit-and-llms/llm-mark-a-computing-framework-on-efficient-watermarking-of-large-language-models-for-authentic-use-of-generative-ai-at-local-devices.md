---
title: "LLM-MARK: A Computing Framework on Efficient Watermarking of Large Language Models for Authentic Use of Generative AI at Local Devices"
description: "DAC 2024 · Transforming Transformers: Accelerating Transformer Models for ViT and LLMs · LLM-Mark：面向本地设备上生成式 AI 可信使用的大语言模型高效水印计算框架"
tags:
  - "DAC2024"
  - "LLM watermarking"
  - "hardware hashing"
  - "pruned bitonic sorting network"
---

# LLM-MARK: A Computing Framework on Efficient Watermarking of Large Language Models for Authentic Use of Generative AI at Local Devices

**中文标题：** LLM-Mark：面向本地设备上生成式 AI 可信使用的大语言模型高效水印计算框架

**所属 Session：** [Transforming Transformers: Accelerating Transformer Models for ViT and LLMs](index.md) · [DAC 2024](../index.md)

**作者：** Shiyu Guo, Yuhao Ju, Xi Chen, Jie Gu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a253；[DOI](https://doi.org/10.1145/3649329.3656545)

## 英文摘要

— As generative AI such as ChatGPT rapidly evolves, the increasing incidence of data misconduct such as the proliferation of counterfeit news or unauthorized use of Large Language Models (LLMs) presents a significant challenge for consumers to obtain authentic information. While new watermarking schemes are recently being proposed to protect the intellectual property (IP) of LLM, the computation cost is unfortunately too high for the targeted real-time execution on local devices. In this work, a specialized hardware-efficient watermarking computing framework is proposed enabling model authentication at local devices. By employing the proposed hardware hashing for fast lookup and pruned bitonic sorting network acceleration, the developed architecture framework enables fast and efficient watermarking of LLM on the small local devices. The proposed architecture is evaluated on Xilinx XCZU15EG FPGA, demonstrating 30x computing speed-up, making this architecture highly suitable for integration into local mobile devices. The proposed algorithm to architecture codesign framework offers a practical solution to the immediate challenges posed by LLM misuse, providing a feasible hardware solution for Intellectual Property protection in the era of generative AI.

## 中文摘要

随着 ChatGPT 等生成式 AI 的快速发展，数据不当行为的发生率不断上升，例如虚假新闻的扩散或大语言模型（LLM）的未授权使用，这为消费者获取真实信息带来了重大挑战。尽管近期提出了新的水印方案以保护 LLM 的知识产权（IP），但其计算成本过高，无法满足在本地设备上实时执行的目标。本文提出一种专门的硬件高效水印计算框架，使模型认证能够在本地设备上完成。通过采用所提出的硬件哈希以实现快速查找，以及剪枝双调排序网络加速，所开发的架构框架能够在小型本地设备上实现 LLM 的快速高效水印。所提出的架构在 Xilinx XCZU15EG FPGA 上进行了评估，展示了 30x 的计算加速，使该架构非常适合集成到本地移动设备中。所提出的算法到架构的协同设计框架为 LLM 滥用带来的紧迫挑战提供了实用解决方案，为生成式 AI 时代的知识产权保护提供了可行的硬件方案。

## 英文关键词

LLM watermarking ; hardware hashing ; pruned bitonic sorting network ; FPGA accelerator ; intellectual property protection

## 中文关键词

LLM 水印；硬件哈希；剪枝双调排序网络；FPGA 加速器；知识产权保护

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
