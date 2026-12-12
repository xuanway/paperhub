---
title: "MoNDE: Mixture of Near-Data Experts for Large-Scale Sparse Models"
description: "DAC 2024 · Where Processing-in-Memory Fits Best in the System · MoNDE：面向大规模稀疏模型的近数据专家混合架构"
tags:
  - "DAC2024"
  - "Mixture-of-Experts (MoE)"
  - "near-data computing"
  - "parameter offloading"
---

# MoNDE: Mixture of Near-Data Experts for Large-Scale Sparse Models

**中文标题：** MoNDE：面向大规模稀疏模型的近数据专家混合架构

**所属 Session：** [Where Processing-in-Memory Fits Best in the System](index.md) · [DAC 2024](../index.md)

**作者：** Taehyun Kim, Kwanseok Choi, Youngmock Cho, Jaehoon Cho, Hyuk-Jae Lee, Jaewoong Sim

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a221；[DOI](https://doi.org/10.1145/3649329.3655951)

## 英文摘要

Mixture-of-Experts (MoE) large language models (LLM) have memory requirements that often exceed the GPU memory capacity, requiring costly parameter movement from secondary memories to the GPU for expert computation. In this work, we present Mixture of Near-Data Experts (MoNDE), a near-data computing solution that efficiently enables MoE LLM inference. MoNDE reduces the volume of MoE parameter movement by transferring only the hot experts to the GPU, while computing the remaining cold experts inside the host memory device. By replacing the transfers of massive expert parameters with the ones of small activations, MoNDE enables far more communication-efficient MoE inference, thereby resulting in substantial speedups over the existing parameter offloading frameworks for both encoder and decoder operations.

## 中文摘要

混合专家（Mixture-of-Experts，MoE）大语言模型（LLM）的内存需求常常超出 GPU 的内存容量，因而需要将参数从二级存储器代价高昂地搬运至 GPU 以进行专家计算。在本工作中，我们提出了近数据专家混合（Mixture of Near-Data Experts，MoNDE），一种能够高效支持 MoE LLM 推理的近数据计算方案。MoNDE 仅将热专家（hot expert）传输到 GPU，同时在主机内存设备内部计算其余的冷专家（cold expert），从而减少 MoE 参数的搬运量。通过用少量激活值的传输替代海量专家参数的传输，MoNDE 实现了通信效率高得多的 MoE 推理，从而在编码器与解码器运算上相较现有的参数卸载框架带来大幅加速。

## 英文关键词

Mixture-of-Experts (MoE) ; near-data computing ; parameter offloading ; large language model (LLM) ; hot/cold experts

## 中文关键词

混合专家（MoE）；近数据计算；参数卸载；大语言模型（LLM）；热/冷专家

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
