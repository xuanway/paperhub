---
title: "SIRO: Empowering Version Compatibility in Intermediate Representations via Program Synthesis"
description: "ASPLOS 2024 · Session 7B · SIRO：通过程序综合增强中间表示的版本兼容性"
tags:
  - "ASPLOS2024"
  - "intermediate representation"
  - "LLVM IR"
  - "program synthesis"
---

# SIRO: Empowering Version Compatibility in Intermediate Representations via Program Synthesis

**中文标题：** SIRO：通过程序综合增强中间表示的版本兼容性

**所属 Session：** [Session 7B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Bowen Zhang, Wei Chen, Peisen Yao, Chengpeng Wang, Wensheng Tang, Charles Zhang

**来源：** ASPLOS 2024 第 3 卷，pp. 882–899；[DOI](https://doi.org/10.1145/3620666.3651366)

## 英文摘要

This paper presents Siro, a new program transformation framework that translates between different versions of Intermediate Representations (IR), aiming to better address the issue of IR version incompatibility on IR-based software, such as static analyzers. We introduce a generic algorithm skeleton for Siro based on the divide-and-conquer principle. To minimize labor-intensive tasks of the implementation process, we further employ program synthesis to automatically generate translators for IR instructions within vast search spaces. Siro is instantiated on LLVM IR and has effectively helped to produce ten well-functioning IR translators for different version pairs, each taking less than three hours. From a practical perspective, we utilize these translators to assist static analyzers and fuzzers in reporting bugs and achieving accuracy of 91% and 95%, respectively. Remarkably, Siro has already been deployed in real-world scenarios and makes existing static analyzers available to safeguard the Linux kernel by uncovering 80 new vulnerabilities.

## 中文摘要

本文提出 Siro，一个在中间表示（IR）不同版本之间进行转换的新程序变换框架，旨在更好地解决基于 IR 的软件（如静态分析器）所面临的 IR 版本不兼容问题。我们基于分治原则为 Siro 引入了一个通用的算法骨架。为尽量减少实现过程中劳动密集的任务，我们进一步采用程序综合，在巨大的搜索空间中自动生成针对 IR 指令的转换器。Siro 在 LLVM IR 上实例化，已有效帮助为不同的版本对生成十个运行良好的 IR 转换器，每个耗时不到三小时。从实践角度看，我们利用这些转换器辅助静态分析器和模糊测试器报告 bug，分别达到 91% 和 95% 的准确率。值得注意的是，Siro 已在真实场景中部署，使现有静态分析器能够守护 Linux 内核，发现了 80 个新漏洞。

## 英文关键词

intermediate representation ; LLVM IR ; program synthesis ; version compatibility ; static analyzer

## 中文关键词

中间表示；LLVM IR；程序综合；版本兼容性；静态分析器

[返回 Session 7B](index.md) · [ASPLOS 2024 主页](../index.md)