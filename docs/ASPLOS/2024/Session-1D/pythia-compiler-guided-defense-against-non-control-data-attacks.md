---
title: "Pythia: Compiler-Guided Defense Against Non-Control Data Attacks"
description: "ASPLOS 2024 · Session 1D · Pythia：编译器引导的非控制数据攻击防御"
tags:
  - "ASPLOS2024"
  - "Control-Flow Bending"
  - "ARM-PA"
  - "Program Slices"
---

# Pythia: Compiler-Guided Defense Against Non-Control Data Attacks

**中文标题：** Pythia：编译器引导的非控制数据攻击防御

**所属 Session：** [Session 1D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Sharjeel Khan, Bodhisatwa Chatterjee, Santosh Pande

**来源：** ASPLOS 2024 第 3 卷，pp. 850–866；[DOI](https://doi.org/10.1145/3620666.3651343)

## 英文摘要

Modern C/C++ applications are susceptible to Non-Control Data Attacks, where an adversary attempts to exploit memory corruption vulnerabilities for security breaches such as privilege escalation, control-flow manipulation, etc. One such popular class of non-control data attacks is Controlflow Bending, where the attacker manipulates the program data to flip branch outcomes, and divert the program control flow into alternative paths to gain privileges. Unfortunately, despite tremendous advancements in software security, state-of-art defense mechanisms such as Control-flow Integrity (CFI), are ineffective against control-flow bending attacks especially those involving flipping of branch predicates. In this work, we propose a performance-aware defensive scheme, Pythia, which utilizes ARM’s pointer authentication (PA) hardware support for dynamic integrity checking of forward slices of vulnerable program variables that can be affected by input channels, and backward slices of branch variables (including pointers) that may be misused by the attacker. We first show that a naive scheme of protecting all vulnerabilities can suffer from an average runtime overhead of 47.88%. We then demonstrate how overheads can be minimized by selectively adding ARM PA-based canaries for statically-allocated program variables and creating secure sections for dynamically-allocated variables to avoid overflows by input channels. Our experiments show that employing this hybrid approach results in an average overhead to 13.07%. We empirically show that Pythia offers better security than state-of-the-art data flow integrity (DFI) technique, especially in pointer-intensive code and C++ applications with 92% branches secured on an average and 100 % secured in case of 3 applications.

## 中文摘要

现代 C/C++ 应用易受非控制数据攻击的影响，攻击者试图利用内存破坏漏洞实现提权、控制流操纵等安全破坏。其中一类流行的非控制数据攻击是控制流弯曲（Control-flow Bending），攻击者操纵程序数据以翻转分支结果，并将程序控制流导向其他路径以获取特权。不幸的是，尽管软件安全领域取得了巨大进展，诸如控制流完整性（CFI）这样的最先进防御机制对控制流弯曲攻击（尤其是涉及翻转分支谓词的攻击）仍然无效。在本工作中，我们提出一种性能感知的防御方案 Pythia，它利用 ARM 的指针认证（PA）硬件支持，对可能受输入通道影响的易受攻击程序变量的前向切片，以及可能被攻击者滥用的分支变量（包括指针）的后向切片，进行动态完整性检查。我们首先表明，保护所有漏洞的朴素方案可能带来平均 47.88% 的运行时开销。然后我们演示如何通过选择性地为静态分配的程序变量添加基于 ARM PA 的 canary，并为动态分配的变量创建安全区以避免输入通道造成的溢出，来最小化开销。我们的实验表明，采用这种混合方法使平均开销降至 13.07%。我们通过实验表明，Pythia 提供了比最先进的数据流完整性（DFI）技术更好的安全性，尤其是在指针密集型代码和 C++ 应用中，平均有 92% 的分支得到保护，而在 3 个应用中有 100% 的分支得到保护。

## 英文关键词

Control-Flow Bending ; ARM-PA ; Program Slices ; Stack Canaries

## 中文关键词

控制流弯曲；ARM-PA；程序切片；栈金丝雀

[返回 Session 1D](index.md) · [ASPLOS 2024 主页](../index.md)