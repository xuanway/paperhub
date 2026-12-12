---
title: "NSPG: Natural language Processing-based Security Property Generator for Hardware Security Assurance"
description: "DAC 2024 · Learn and Fuzz! · NSPG：面向硬件安全保障的基于自然语言处理的安全属性生成器"
tags:
  - "DAC2024"
  - "Hardware Security Property"
  - "Property Generation"
  - "Natural Language Processing (NLP)"
---

# NSPG: Natural language Processing-based Security Property Generator for Hardware Security Assurance

**中文标题：** NSPG：面向硬件安全保障的基于自然语言处理的安全属性生成器

**所属 Session：** [Learn and Fuzz!](index.md) · [DAC 2024](../index.md)

**作者：** Xingyu Meng, Amisha Srivastava, Ayush Arunachalam, Avik Ray, Pedro Silva, Rafail Psiakis, Yiorgos Makris, Kanad Basu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a154；[DOI](https://doi.org/10.1145/3649329.3656255)

## 英文摘要

The efficiency of validating complex System-on-Chips (SoCs) is contingent on the quality of the security properties provided. Generating security properties with traditional approaches often requires expert intervention and is limited to a few IPs, thereby resulting in a time-consuming and non-robust process. To address this issue, we, for the first time, propose a novel and automated Natural Language Processing (NLP)-based Security Property Generator (NSPG). Specifically, our approach utilizes hardware documentation in order to propose the first hardware security-specific language model, HS-BERT, for extracting security properties dedicated to hardware design. It is capable of phasing a significant amount of hardware specification, and the generated security properties can be easily converted into hardware assertions, thereby reducing the manual effort required for hardware verification. NSPG is trained using sentences from several SoC documentations and achieves up to 88% accuracy for property classification, outperforming ChatGPT. When assessed on five untrained OpenTitan hardware IP documents, NSPG aided in identifying eight security vulnerabilities in the buggy OpenTitan SoC presented in Hack@DAC 2022.

## 中文摘要

验证复杂系统级芯片（SoC）的效率取决于所提供的安全属性的质量。采用传统方法生成安全属性往往需要专家介入，且仅局限于少数 IP，从而导致过程耗时且鲁棒性不足。为解决该问题，我们首次提出一种新颖且自动化的基于自然语言处理（NLP）的安全属性生成器（NSPG）。具体而言，我们的方法利用硬件文档，提出了首个面向硬件安全专用的语言模型 HS-BERT，用于抽取专属于硬件设计的安全属性。它能够对大量硬件规格书进行分阶段处理，且所生成的安全属性可便捷地转换为硬件断言，从而减少硬件验证所需的人工投入。NSPG 使用来自多个 SoC 文档的语句进行训练，在属性分类上达到最高 88% 的准确率，优于 ChatGPT。在五个未经训练的 OpenTitan 硬件 IP 文档上评估时，NSPG 帮助在 Hack@DAC 2022 中提出的含缺陷 OpenTitan SoC 上识别出八个安全漏洞。

## 英文关键词

Hardware Security Property ; Property Generation ; Natural Language Processing (NLP) ; Hardware Specification ; SoC Security Assurance

## 中文关键词

硬件安全属性；属性生成；自然语言处理（NLP）；硬件规格书；SoC 安全保障

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
