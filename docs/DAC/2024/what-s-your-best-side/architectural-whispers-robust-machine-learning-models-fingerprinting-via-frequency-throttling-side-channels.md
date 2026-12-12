---
title: "Architectural Whispers: Robust Machine Learning Models Fingerprinting via Frequency Throttling Side-Channels"
description: "DAC 2024 · What's Your Best Side? · Architectural Whispers：利用频率降频侧信道指纹识别揭示机器学习模型"
tags:
  - "DAC2024"
  - "model architecture fingerprinting"
  - "frequency throttling"
  - "power side channel"
---

# Architectural Whispers: Robust Machine Learning Models Fingerprinting via Frequency Throttling Side-Channels

**中文标题：** Architectural Whispers：利用频率降频侧信道指纹识别揭示机器学习模型

**所属 Session：** [What's Your Best Side?](index.md) · [DAC 2024](../index.md)

**作者：** Najmeh Nazari, Chongzhou Fang, Hosein Mohammadi Makrani, Behnam Omidi, Mahdi Eslamimehr, Setareh Rafatirad, Avesta Sasan, Hossein Sayadi, Khaled N. Khasawneh, Houman Homayoun

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a179；[DOI](https://doi.org/10.1145/3649329.3657388)

## 英文摘要

Machine Learning (ML) security practices include hiding ML model architectures to protect intellectual property and prevent attacks. We introduce a novel fingerprinting attack using frequency throttlingbased Side-Channel Attack (SCA) to detect an ML model's architecture family by converting power side-channel data into timing variations. This method involves using adversary kernels and a time series ML classifier to discern the architecture from execution time patterns during model operation. We achieved up to 96% accuracy in identifying known ML models' architecture families under Ring 0 privileges and we demonstrated its effectiveness across different platforms. Moreover, our code is publicly available 1.

## 中文摘要

机器学习（ML）安全实践包括隐藏 ML 模型架构，以保护知识产权并防止攻击。我们提出了一种新颖的指纹识别攻击，它利用基于频率降频（frequency throttling）的侧信道攻击（SCA），将功耗侧信道数据转化为时序变化，从而检测 ML 模型所属的架构族。该方法使用对抗性内核（adversary kernel）以及一个时间序列 ML 分类器，从模型运行期间执行时间的模式中辨别架构。在 Ring 0 特权下，我们在识别已知 ML 模型的架构族方面达到了最高 96% 的准确率，并在不同平台上验证了其有效性。此外，我们的代码已公开可用 1。

## 英文关键词

model architecture fingerprinting ; frequency throttling ; power side channel ; timing variation ; machine learning classifier

## 中文关键词

模型架构指纹识别；频率降频；功耗侧信道；时序变化；机器学习分类器

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
