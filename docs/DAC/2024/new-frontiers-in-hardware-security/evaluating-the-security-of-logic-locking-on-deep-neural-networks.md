---
title: "Evaluating the Security of Logic Locking on Deep Neural Networks"
description: "DAC 2024 · New Frontiers in Hardware Security · 评估深度神经网络上逻辑锁定的安全性"
tags:
  - "DAC2024"
  - "IP protection"
  - "Logic locking"
  - "Reverse engineering neural networks"
---

# Evaluating the Security of Logic Locking on Deep Neural Networks

**中文标题：** 评估深度神经网络上逻辑锁定的安全性

**所属 Session：** [New Frontiers in Hardware Security](index.md) · [DAC 2024](../index.md)

**作者：** You Li, Guannan Zhao, Yunqi He, Hai Zhou

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a286；[DOI](https://doi.org/10.1145/3649329.3658248)

## 英文摘要

Deep neural networks are susceptible to model piracy and adversarial attacks when malicious end-users have full access to the model parameters. Recently, a logic locking scheme called HPNN has been proposed. HPNN utilizes hardware root-of-trust to prevent end-users from accessing the model parameters. This paper investigates whether logic locking is secure on deep neural networks. Specifically, it presents a systematic I/O attack that combines algebraic and learning-based approaches. This attack incrementally extracts key values from the network to minimize sample complexity. Besides, it employs a rigorous procedure to ensure the correctness of the extracted key values. Our experiments demonstrate the accuracy and efficiency of this attack on large networks with complex architectures. Consequently, we conclude that HPNN-style logic locking and its variants we can foresee are insecure on deep neural networks.

## 中文摘要

当恶意终端用户能够完全访问模型参数时，深度神经网络容易遭受模型盗版和对抗攻击。最近，一种名为 HPNN 的逻辑锁定方案被提出。HPNN 利用硬件信任根来阻止终端用户访问模型参数。本文研究逻辑锁定在深度神经网络上是否安全。具体而言，本文提出一种系统性的 I/O 攻击，它结合了代数方法与基于学习的方法。该攻击从网络中增量式地提取密钥值，以最小化样本复杂度。此外，它采用严格的程序来确保所提取密钥值的正确性。我们的实验证明了该攻击在具有复杂架构的大型网络上的准确性与高效性。因此，我们得出结论：HPNN 风格的逻辑锁定及其我们所能预见的变体在深度神经网络上是不安全的。

## 英文关键词

IP protection ; Logic locking ; Reverse engineering neural networks ; I/O attack ; hardware root-of-trust

## 中文关键词

IP 保护；逻辑锁定；神经网络逆向工程；I/O 攻击；硬件信任根

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
