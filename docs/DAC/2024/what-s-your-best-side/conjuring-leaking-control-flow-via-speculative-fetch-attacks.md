---
title: "Conjuring: Leaking Control Flow via Speculative Fetch Attacks"
description: "DAC 2024 · What's Your Best Side? · Conjuring：通过推测取指攻击泄露控制流"
tags:
  - "DAC2024"
  - "speculative fetch"
  - "Pattern History Table (PHT)"
  - "control flow leakage"
---

# Conjuring: Leaking Control Flow via Speculative Fetch Attacks

**中文标题：** Conjuring：通过推测取指攻击泄露控制流

**所属 Session：** [What's Your Best Side?](index.md) · [DAC 2024](../index.md)

**作者：** Ali Hajiabadi, Trevor E. Carlson

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a9；[DOI](https://doi.org/10.1145/3649329.3655895)

## 英文摘要

In this work, we propose a new attack called Conjuring that exploits one of the main features of CPUs' frontend: speculative fetch of instructions. We show that the Pattern History Table (PHT) in modern CPUs are a great channel to learn and leak control flow of victim applications. Unlike prior work, Conjuring does not require that one primes the PHT or interferes with the victim execution enabling a realistic and unprivileged attacker to leak control flow information. By improving the branch predictors, our attack becomes even more serious and practical. We demonstrate the feasibility of our attack on different existing Intel, AMD, and Apple CPUs.

## 中文摘要

在本工作中，我们提出了一种名为 Conjuring 的新型攻击，它利用了 CPU 前端的主要特性之一：指令的推测取指（speculative fetch）。我们表明，现代 CPU 中的模式历史表（Pattern History Table，PHT）是学习和泄露受害者应用程序控制流的一条绝佳信道。与先前的工作不同，Conjuring 既不要求攻击者预先填充 PHT，也不要求干扰受害者的执行，从而使现实中的无特权攻击者能够泄露控制流信息。随着分支预测器的不断改进，我们的攻击甚至变得更加严重和实用。我们在不同的现有 Intel、AMD 和 Apple CPU 上验证了该攻击的可行性。

## 英文关键词

speculative fetch ; Pattern History Table (PHT) ; control flow leakage ; branch predictor ; side-channel attack

## 中文关键词

推测取指；模式历史表（PHT）；控制流泄露；分支预测器；侧信道攻击

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
