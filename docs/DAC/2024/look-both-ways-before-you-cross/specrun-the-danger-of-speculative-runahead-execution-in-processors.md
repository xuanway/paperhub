---
title: "SPECRUN: The Danger of Speculative Runahead Execution in Processors"
description: "DAC 2024 · "Look Both Ways Before You Cross" · SPECRUN：处理器中推测式超前执行的危险"
tags:
  - "DAC2024"
  - "Runahead Execution"
  - "Transient Execution Attack"
  - "Speculative Execution"
---

# SPECRUN: The Danger of Speculative Runahead Execution in Processors

**中文标题：** SPECRUN：处理器中推测式超前执行的危险

**所属 Session：** ["Look Both Ways Before You Cross"](index.md) · [DAC 2024](../index.md)

**作者：** Chaoqun Shen, Gang Qu, Jiliang Zhang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a162；[DOI](https://doi.org/10.1145/3649329.3655932)

## 英文摘要

Runahead execution is a continuously evolving microarchitectural technique for processor performance. This paper introduces the first transient execution attack on the runahead execution, called SPECRUN, which exploits the unresolved branch prediction during runahead execution. We show that SPECRUN eliminates the limitation on the number of transient instructions posed by the reorder buffer size, enhancing the exploitability and harmfulness of the attack. We concretely demonstrate a proof-of-concept attack that causes leaking secrets from a victim process, validate the merit of SPECRUN, and design a secure runahead execution scheme. This paper highlights the need to consider the security of potential optimization techniques before implementing them in a processor.

## 中文摘要

超前执行（runahead execution）是一种持续演进的微架构技术，用于提升处理器性能。本文提出了首个针对超前执行的瞬态执行攻击，称为 SPECRUN，它利用了超前执行期间尚未解决的分支预测。我们表明，SPECRUN 消除了重排序缓冲区大小对瞬态指令数量所施加的限制，从而增强了该攻击的可利用性与危害性。我们具体演示了一个概念验证攻击，可从受害进程中泄露机密信息，验证了 SPECRUN 的价值，并设计了一种安全的超前执行方案。本文强调了在处理器中实施潜在优化技术之前必须考虑其安全性的必要性。

## 英文关键词

Runahead Execution ; Transient Execution Attack ; Speculative Execution ; Reorder Buffer Limit ; Secure Runahead Scheme

## 中文关键词

超前执行；瞬态执行攻击；推测执行；重排序缓冲区限制；安全超前执行方案

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
