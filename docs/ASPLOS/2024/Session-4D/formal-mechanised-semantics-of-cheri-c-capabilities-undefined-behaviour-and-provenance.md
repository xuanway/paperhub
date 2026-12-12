---
title: "Formal Mechanised Semantics of CHERI C: Capabilities, Undefined Behaviour, and Provenance"
description: "ASPLOS 2024 · Session 4D · CHERI C 的形式化机器可验证语义：能力、未定义行为与来源"
tags:
  - "ASPLOS2024"
  - "CHERI C"
  - "formal semantics"
  - "capabilities"
---

# Formal Mechanised Semantics of CHERI C: Capabilities, Undefined Behaviour, and Provenance

**中文标题：** CHERI C 的形式化机器可验证语义：能力、未定义行为与来源

**所属 Session：** [Session 4D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Vadim Zaliva, Kayvan Memarian, Ricardo Almeida, Jessica Clarke, Brooks Davis, Alexander Richardson, David Chisnall, Brian Campbell, Ian Stark, Robert N. M. Watson, Peter Sewell

**来源：** ASPLOS 2024 第 1 卷，pp. 181–196；[DOI](https://doi.org/10.1145/3617232.3624859)

## 英文摘要

Memory safety issues are a persistent source of security vulnerabilities, with conventional architectures and the C codebase chronically prone to exploitable errors. The CHERI research project has shown how one can provide radically improved security for that existing codebase with minimal modification, using unforgeable hardware capabilities in place of machine-word pointers in CHERI dialects of C, implemented as adaptions of Clang/LLVM and GCC. CHERI was first prototyped as extensions of MIPS and RISC-V; it is currently being evaluated by Arm and others with the Arm Morello experimental architecture, processor, and platform, to explore its potential for mass-market adoption, and by Microsoft in their CHERIoT design for embedded cores. There is thus considerable practical experience with CHERI C implementation and use, but exactly what CHERI C’s semantics is (or should be) remains an open question. In this paper, we present the first attempt to rigorously and comprehensively define CHERI C semantics, discuss key semantics design questions relating to capabilities, provenance, and undefined behaviour, and clarify them with semantics in multiple complementary forms: in prose, as an executable semantics adapting the Cerberus C semantics, and mechanised in Coq. This establishes a solid foundation for CHERI C, for those porting code to it, for compiler implementers, and for future semantics and verification.

## 中文摘要

内存安全问题是一类持续存在的安全漏洞来源，传统架构与 C 代码库长期易于出现可被利用的错误。CHERI 研究项目已表明，通过用不可伪造的硬件能力（capability）替代 CHERI 方言 C 中的机器字指针（实现为 Clang/LLVM 与 GCC 的改造版本），人们能够以极少的修改为现有代码库带来大幅提升的安全性。CHERI 最初是作为 MIPS 与 RISC-V 的扩展而原型化的；目前 Arm 及其他机构正通过 Arm Morello 实验性架构、处理器与平台对其进行评估，以探索其大规模市场应用的潜力，微软也在其面向嵌入式核心的 CHERIoT 设计中对其进行探索。因此，在 CHERI C 实现与使用方面已有相当多的实践经验，但 CHERI C 的语义究竟是什么（或应该是什么）仍是一个开放问题。本文首次尝试严谨而全面地定义 CHERI C 语义，讨论与能力、来源和未定义行为相关的关键语义设计问题，并以多种互补形式加以澄清：散文形式、改编 Cerberus C 语义的可执行语义形式，以及在 Coq 中机器可验证的形式。这为 CHERI C 建立了坚实的基础，服务于将代码移植到 CHERI C 的人员、编译器实现者以及未来的语义与验证工作。

## 英文关键词

CHERI C ; formal semantics ; capabilities ; undefined behaviour ; provenance

## 中文关键词

CHERI C；形式化语义；能力；未定义行为；来源

[返回 Session 4D](index.md) · [ASPLOS 2024 主页](../index.md)