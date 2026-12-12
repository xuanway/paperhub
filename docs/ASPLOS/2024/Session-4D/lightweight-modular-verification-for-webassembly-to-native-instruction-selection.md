---
title: "Lightweight, Modular Verification for WebAssembly-to-Native Instruction Selection"
description: "ASPLOS 2024 · Session 4D · 轻量级模块化的 WebAssembly 到原生指令选择验证"
tags:
  - "ASPLOS2024"
  - "Instruction selection"
  - "source code generation"
  - "compiler verification"
---

# Lightweight, Modular Verification for WebAssembly-to-Native Instruction Selection

**中文标题：** 轻量级模块化的 WebAssembly 到原生指令选择验证

**所属 Session：** [Session 4D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Alexa VanHattum, Monica Pardeshi, Chris Fallin, Adrian Sampson, Fraser Brown

**来源：** ASPLOS 2024 第 1 卷，pp. 231–248；[DOI](https://doi.org/10.1145/3617232.3624862)

## 英文摘要

Language-level guarantees—like module runtime isolation for WebAssembly (Wasm)—are only as strong as the compiler that produces a final, native-machine-specific executable. The process of lowering language-level constructions to ISA-specific instructions can introduce subtle bugs that violate security guarantees. In this paper, we present Crocus, a system for lightweight, modular verification of instruction-lowering rules within Cranelift, a production retargetable Wasm native code generator. We use Crocus to verify lowering rules that cover WebAssembly 1.0 support for integer operations in the ARM aarch64 backend. We show that Crocus can reproduce 3 known bugs (including a 9.9/10 severity CVE), identify 2 previously-unknown bugs and an underspecified compiler invariant, and help analyze the root causes of a new bug.

## 中文摘要

语言级保证——例如 WebAssembly（Wasm）的模块运行时隔离——的强度只取决于生成最终原生机器特定可执行文件的编译器。将语言级构造下降到 ISA 特定指令的过程可能引入违反安全保证的细微错误。本文提出 Crocus，一个用于对 Cranelift（一个生产级可重定向 Wasm 原生代码生成器）中的指令下降规则进行轻量级模块化验证的系统。我们使用 Crocus 验证覆盖 WebAssembly 1.0 整数运算支持、面向 ARM aarch64 后端的下降规则。我们表明 Crocus 能够复现 3 个已知错误（包括一个严重性评分为 9.9/10 的 CVE），识别出 2 个此前未知的错误与一个刻画不充分的编译器不变式，并帮助分析一个新错误的根因。

## 英文关键词

Instruction selection ; source code generation ; compiler verification ; WebAssembly ; sandboxing

## 中文关键词

指令选择；代码生成；编译器验证；WebAssembly；沙箱

[返回 Session 4D](index.md) · [ASPLOS 2024 主页](../index.md)