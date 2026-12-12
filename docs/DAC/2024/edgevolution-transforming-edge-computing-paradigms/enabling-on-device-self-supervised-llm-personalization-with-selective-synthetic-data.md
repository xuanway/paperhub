---
title: "Enabling On-Device Self-Supervised LLM Personalization with Selective Synthetic Data"
description: "DAC 2024 · Edgevolution: Transforming Edge Computing Paradigms · 以自监督数据选择与合成实现端侧大语言模型（LLM）个性化"
tags:
  - "DAC2024"
  - "on-device LLM personalization"
  - "self-supervised data selection"
  - "synthetic data synthesis"
---

# Enabling On-Device Self-Supervised LLM Personalization with Selective Synthetic Data

**中文标题：** 以自监督数据选择与合成实现端侧大语言模型（LLM）个性化

**所属 Session：** [Edgevolution: Transforming Edge Computing Paradigms](index.md) · [DAC 2024](../index.md)

**作者：** Ruiyang Qin, Jun Xia, Zhenge Jia, Meng Jiang, Ahmed Abbasi, Peipei Zhou, Jingtong Hu, Yiyu Shi

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a29；[DOI](https://doi.org/10.1145/3649329.3655665)

## 英文摘要

After a large language model (LLM) is deployed on edge devices, it is desirable for these devices to learn from user-generated conversation data to generate user-specific and personalized responses in real-time. However, user-generated data usually contains sensitive and private information, and uploading such data to the cloud for annotation is not preferred if not prohibited. While it is possible to obtain annotation locally by directly asking users to provide preferred responses, such annotations have to be sparse to not affect user experience. In addition, the storage of edge devices is usually too limited to enable large-scale fine-tuning with full user-generated data. It remains an open question how to enable on-device LLM personalization, considering sparse annotation and limited on-device storage. In this paper, we propose a novel framework to select and store the most representative data online in a self-supervised way. Such data has a small memory footprint and allows infrequent requests of user annotations for further fine-tuning. To enhance fine-tuning quality, multiple semantically similar pairs of question texts and expected responses are generated using the LLM. Our experiments show that the proposed framework achieves the best user-specific content-generating capability (accuracy) and fine-tuning speed (performance) compared with vanilla baselines. To the best of our knowledge, this is the very first on-device LLM personalization framework.

## 中文摘要

在大语言模型（LLM）部署到边缘设备之后，这些设备最好能够从用户生成的对话数据中学习，以实时生成用户专属且个性化的回复。然而，用户生成的数据通常包含敏感和私密信息，将此类数据上传到云端进行标注即使未被禁止也不受欢迎。虽然可以通过直接请求用户提供偏好回复的方式在本地获得标注，但此类标注必须稀疏，以免影响用户体验。此外，边缘设备的存储通常十分有限，无法利用全部用户生成数据进行大规模微调。考虑到稀疏标注与有限的端侧存储，如何实现端侧 LLM 个性化仍是一个开放问题。本文提出一种新颖的框架，以自监督的方式在线选择并存储最具代表性的数据。此类数据内存占用小，并允许不频繁地请求用户标注以进行进一步微调。为提升微调质量，我们使用 LLM 生成多组语义相似的问题文本与预期回复对。我们的实验表明，与未加改进的基线相比，所提出的框架取得了最佳的用户专属内容生成能力（精度）和微调速度（性能）。据我们所知，这是首个端侧 LLM 个性化框架。

## 英文关键词

on-device LLM personalization ; self-supervised data selection ; synthetic data synthesis ; data fine-tuning ; edge devices

## 中文关键词

端侧 LLM 个性化；自监督数据选择；合成数据生成；数据微调；边缘设备

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
