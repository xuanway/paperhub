---
title: "SpecInfer: Accelerating Large Language Model Serving with Tree-based Speculative Inference and Verification"
description: "ASPLOS 2024 · Session 2D · SpecInfer：基于树形推测推理与验证的大语言模型服务加速"
tags:
  - "ASPLOS2024"
  - "large language model serving"
  - "speculative decoding"
  - "token tree verification"
---

# SpecInfer: Accelerating Large Language Model Serving with Tree-based Speculative Inference and Verification

**中文标题：** SpecInfer：基于树形推测推理与验证的大语言模型服务加速

**所属 Session：** [Session 2D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Xupeng Miao, Gabriele Oliaro, Zhihao Zhang, Xinhao Cheng, Zeyu Wang, Zhengxin Zhang, Rae Ying Yee Wong, Alan Zhu, Lijie Yang, Xiaoxiang Shi, Chunan Shi, Zhuoming Chen, Daiyaan Arfeen, Reyna Abhyankar, Zhihao Jia

**来源：** ASPLOS 2024 第 3 卷，pp. 932–949；[DOI](https://doi.org/10.1145/3620666.3651335)

## 英文摘要

This paper introduces SpecInfer, a system that accelerates generative large language model (LLM) serving with tree-based speculative inference and verification. The key idea behind SpecInfer is leveraging small speculative models to predict the LLM’s outputs; the predictions are organized as a token tree, whose nodes each represent a candidate token sequence. The correctness of all candidate token sequences represented by a token tree is verified against the LLM in parallel using a novel tree-based parallel decoding mechanism. SpecInfer uses an LLM as a token tree verifier instead of an incremental decoder, which significantly reduces the end-to-end latency and computational requirement for serving generative LLMs while provably preserving model quality. Our evaluation shows that SpecInfer outperforms existing LLM serving systems by 1.5-2.8× for distributed LLM inference and by 2.6-3.5× for offloading-based LLM inference, while preserving the same generative performance. SpecInfer is publicly available at https://github.com/flexflow/FlexFlow/

## 中文摘要

本文介绍 SpecInfer，一个利用基于树的推测推理与验证来加速生成式大语言模型（LLM）服务的系统。SpecInfer 的核心思想是利用小型推测模型来预测 LLM 的输出；这些预测被组织成一棵 token 树，树的每个节点分别代表一个候选 token 序列。借助一种新颖的基于树的并行解码机制，token 树所表示的所有候选 token 序列的正确性都会与 LLM 并行地进行验证。SpecInfer 使用 LLM 作为 token 树验证器，而不是增量式解码器，这显著降低了服务生成式 LLM 的端到端延迟与计算需求，同时可证明地保持模型质量。我们的评估表明，在保持相同生成性能的前提下，SpecInfer 在分布式 LLM 推理上比现有 LLM 服务系统快 1.5-2.8×，在基于卸载（offloading）的 LLM 推理上快 2.6-3.5×。SpecInfer 已在 https://github.com/flexflow/FlexFlow/ 公开可用。

## 英文关键词

large language model serving ; speculative decoding ; token tree verification

## 中文关键词

大语言模型服务；推测解码；token 树验证

[返回 Session 2D](index.md) · [ASPLOS 2024 主页](../index.md)