---
title: "Cambricon-LLM: A Chiplet-Based Hybrid Architecture for On-Device Inference of 70B LLM"
description: "MICRO 2024 · Session 10B · Cambricon-LLM：面向 70B 大模型端侧推理的芯粒混合架构"
tags:
  - "MICRO2024"
  - "In-Flash Computing"
  - "Large Language Model Accelerator"
  - "Robotic Accelerator"
---

# Cambricon-LLM: A Chiplet-Based Hybrid Architecture for On-Device Inference of 70B LLM

**中文标题：** Cambricon-LLM：面向 70B 大模型端侧推理的芯粒混合架构

**所属 Session：** [Session 10B](index.md) · [MICRO 2024](../index.md)

**作者：** Zhongkai Yu, Shengwen Liang, Tianyun Ma, Yunke Cai, Ziyuan Nan, Di Huang, Xinkai Song, Yifan Hao, Jie Zhang, Tian Zhi, Yongwei Zhao, Zidong Du, Xing Hu, Qi Guo, Tianshi Chen

**来源：** MICRO 2024，pp. 1474–1488；[DOI](https://doi.org/10.1109/MICRO61859.2024.00108)

## 英文摘要

Deploying advanced large language models on edge devices, such as smartphones and robotics, is a growing trend that enhances user data privacy and network connectivity resilience while preserving intelligent capabilities. However, such a task exhibits single-batch computing with incredibly low arithmetic intensity, which poses the significant challenges of huge memory footprint and bandwidth demands on limited edge resources. To address these issues, we introduce Cambricon-LLM, a chiplet-based hybrid architecture with NPU and a dedicated NAND flash chip to enable efficient on-device inference of 70B LLMs. Such a hybrid architecture utilizes both the high computing capability of NPU and the data capacity of the NAND flash chip, with the proposed hardware-tiling strategy that minimizes the data movement overhead between NPU and NAND flash chip. Specifically, the NAND flash chip, enhanced by our innovative in-flash computing and on-die ECC techniques, excels at performing precise lightweight on-die processing. Simultaneously, the NPU collaborates with the flash chip for matrix operations and handles special function computations beyond the flash's on-die processing capabilities. Overall, Cambricon-LLM enables the on-device inference of 70B LLMs at a speed of 3.44 token/s, and 7B LLMs at a speed of 36.34 token/s, which is over 22× to 45× faster than existing flash-offloading technologies, showing the potentiality of deploying powerful LLMs in edge devices.

## 中文摘要

在智能手机、机器人等边缘设备上部署先进的大语言模型（LLM）正成为趋势，这既能增强用户数据隐私与网络连接韧性，又能保留智能能力。然而，此类任务呈现极低算术强度的单批次计算，对有限的边缘资源造成巨大的内存占用与带宽需求这两大挑战。为解决这些问题，我们提出 Cambricon-LLM——一种包含 NPU 与专用 NAND 闪存芯片的芯粒混合架构，以实现 70B LLM 的高效端侧推理。该混合架构同时利用 NPU 的高计算能力与 NAND 闪存芯片的数据容量，并借助所提硬件分块策略最小化 NPU 与 NAND 闪存芯片之间的数据移动开销。具体而言，经我们创新的闪存内计算（in-flash computing）与片上（on-die）ECC 技术增强的 NAND 闪存芯片，擅长执行精确的轻量级片上处理；同时，NPU 与闪存芯片协同完成矩阵运算，并处理超出闪存片上处理能力的特殊函数计算。总体而言，Cambricon-LLM 使 70B LLM 的端侧推理达到 3.44 token/s、7B LLM 达到 36.34 token/s，比现有闪存卸载技术快 22× 至 45× 以上，展现了在边缘设备部署强大 LLM 的潜力。

## 英文关键词

In-Flash Computing; Large Language Model Accelerator; Robotic Accelerator

## 中文关键词

闪存内计算；大语言模型加速器；机器人加速器

[返回 Session 10B](index.md) · [MICRO 2024 主页](../index.md)
