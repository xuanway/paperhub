---
title: "Automatically Fixing RTL Syntax Errors with Large Language Model"
description: "DAC 2024 · Foundation Models for EDA and Beyond · RTLFixer：利用大语言模型自动修复 RTL 语法错误"
tags:
  - "DAC2024"
  - "Verilog syntax errors"
  - "large language models"
  - "Retrieval-Augmented Generation (RAG)"
---

# Automatically Fixing RTL Syntax Errors with Large Language Model

**中文标题：** RTLFixer：利用大语言模型自动修复 RTL 语法错误

**所属 Session：** [Foundation Models for EDA and Beyond](index.md) · [DAC 2024](../index.md)

**作者：** Da Tsai, Mingjie Liu, Haoxing Ren

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a53；[DOI](https://doi.org/10.1145/3649329)

## 英文摘要

This paper presents RTLFixer, a novel framework enabling automatic syntax errors fixing for Verilog code with Large Language Models (LLMs). Despite LLM's promising capabilities, our analysis indicates that approximately 55% of errors in LLM-generated Verilog are syntax-related, leading to compilation failures. To tackle this issue, we introduce a novel debugging framework that employs Retrieval-Augmented Generation (RAG) and ReAct prompting, enabling LLMs to act as autonomous agents in interactively debugging the code with feedback. This framework demonstrates exceptional proficiency in resolving syntax errors, successfully correcting about 98.5% of compilation errors in our debugging dataset, comprising 212 erroneous implementations derived from the VerilogEval benchmark. Our method leads to 32.3% and 10.1% increase in pass@1 success rates in the VerilogEval-Machine and VerilogEval-Human benchmarks, respectively. The source code and benchmark are available at https://github.com/NVlabs/RTLFixer.

## 中文摘要

本文提出 RTLFixer，一个新颖的框架，能够利用大语言模型（LLM）自动修复 Verilog 代码的语法错误。尽管 LLM 具备令人期待的能力，但我们的分析表明，LLM 生成的 Verilog 代码中约 55% 的错误与语法相关，会导致编译失败。为解决这一问题，我们引入一种新颖的调试框架，采用检索增强生成（RAG）和 ReAct 提示，使 LLM 能够作为自主智能体，借助反馈交互式地调试代码。该框架在解决语法错误方面展现出卓越的能力，在我们由 VerilogEval 基准衍生的 212 个错误实现所构成的调试数据集中，成功修正了约 98.5% 的编译错误。我们的方法使 VerilogEval-Machine 和 VerilogEval-Human 基准上的 pass@1 成功率分别提升了 32.3% 和 10.1%。源代码与基准可在 https://github.com/NVlabs/RTLFixer 获取。

## 英文关键词

Verilog syntax errors ; large language models ; Retrieval-Augmented Generation (RAG) ; ReAct prompting ; VerilogEval benchmark

## 中文关键词

Verilog 语法错误；大语言模型；检索增强生成（RAG）；ReAct 提示；VerilogEval 基准

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
