---
title: "RTL2MµPATH: Multi-µPATH Synthesis with Applications to Hardware Security Verification"
description: "MICRO 2024 · Session 4A · RTL2MµPATH：面向硬件安全验证的多 µPATH 综合"
tags:
  - "MICRO2024"
  - "Hardware Security Verification"
  - "Microarchitectural Execution Paths"
  - "Formal Methods"
---

# RTL2MµPATH: Multi-µPATH Synthesis with Applications to Hardware Security Verification

**中文标题：** RTL2MµPATH：面向硬件安全验证的多 µPATH 综合

**所属 Session：** [Session 4A](index.md) · [MICRO 2024](../index.md)

**作者：** Yao Hsiao, Nikos Nikoleris, Artem Khyzha, Dominic P. Mulligan, Gustavo Petri, Christopher W. Fletcher, Caroline Trippel

**来源：** MICRO 2024，pp. 507–524；[DOI](https://doi.org/10.1109/MICRO61859.2024.00045)

## 英文摘要

The Check tools automate formal memory consistency model and security verification of processors by analyzing abstract models of microarchitectures, called µSPEC models. Despite the efficacy of this approach, a verification gap between µSPEC models, which must be manually written, and RTL limits the Check tools' broad adoption. Our prior work, called RTL2µSPEC, narrows this gap by automatically synthesizing formally verified µSPEC models from SystemVerilog implementations of simple processors. But, RTL2µSPEC assumes input designs where an instruction (e.g., a load) cannot exhibit more than one microarchitectural execution path (µPATH, e.g., a cache hit or miss path)—its single-execution-path assumption. In this paper, we first propose an automated approach and tool, called RTL2MµPATH, that resolves RTL2µSPEC's single-execution-path assumption. Given a SystemVerilog processor design, instruction encodings, and modest design metadata, RTL2MµPATH finds a complete set of formally verified µPATHs for each instruction. Next, we make an important observation: an instruction that can exhibit more than one µPATH strongly indicates the presence of a microarchitectural side channel in the input design. Based on this observation, we then propose an automated approach and tool, called SYNTHLC, that extends RTL2MµPATH with a symbolic information flow analysis to support synthesizing a variety of formally verified leakage contracts from SystemVerilog processor designs. Leakage contracts are foundational to state-of-the-art defenses against hardware side-channel attacks. SYNTHLC is the first automated methodology for formally verifying hardware adherence to them.

## 中文摘要

Check 系列工具通过分析称为 µSPEC 模型的微架构抽象模型，自动完成处理器的形式化内存一致性模型与安全验证。尽管该方法有效，但必须手工编写的 µSPEC 模型与 RTL 之间存在验证鸿沟，限制了 Check 工具的广泛采用。我们此前的工作 RTL2µSPEC 通过从简单处理器的 SystemVerilog 实现自动综合出经过形式化验证的 µSPEC 模型，缩小了这一鸿沟。然而，RTL2µSPEC 假设输入设计中一条指令（例如一次 load）最多只能呈现一条微架构执行路径（µPATH，例如缓存命中或缺失路径）——即其“单执行路径假设”。本文首先提出一种自动化方法与工具 RTL2MµPATH，解决 RTL2µSPEC 的单执行路径假设。给定 SystemVerilog 处理器设计、指令编码与少量设计元数据，RTL2MµPATH 可为每条指令找到一整套经过形式化验证的 µPATH。随后我们提出一个重要观察：一条指令若能呈现多条 µPATH，强烈表明输入设计中存在微架构侧信道。基于这一观察，我们进一步提出自动化方法与工具 SYNTHLC，它在 RTL2MµPATH 基础上扩展了符号信息流分析，以支持从 SystemVerilog 处理器设计中综合出多种经过形式化验证的泄漏契约（leakage contracts）。泄漏契约是当前最先进的硬件侧信道攻击防御的基础，而 SYNTHLC 是首个用于形式化验证硬件是否遵循这些契约的自动化方法。

## 英文关键词

hardware security verification; microarchitectural execution paths; formal verification; side channel; leakage contracts

## 中文关键词

硬件安全验证；微架构执行路径；形式化验证；侧信道；泄漏契约

## 代码与研究制品

- 综合工具仓库：[https://github.com/yaohsiaopid/synthlc](https://github.com/yaohsiaopid/synthlc)
- 研究制品归档：[https://doi.org/10.5281/zenodo.13288445](https://doi.org/10.5281/zenodo.13288445)

以上入口来自论文正文或 Artifact 附录。

[返回 Session 4A](index.md) · [MICRO 2024 主页](../index.md)
