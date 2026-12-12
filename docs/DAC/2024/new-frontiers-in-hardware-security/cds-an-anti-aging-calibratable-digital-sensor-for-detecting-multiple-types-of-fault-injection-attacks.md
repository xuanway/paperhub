---
title: "CDS: An Anti-Aging Calibratable Digital Sensor for Detecting Multiple Types of Fault Injection Attacks"
description: "DAC 2024 · New Frontiers in Hardware Security · CDS：用于检测多种类型故障注入攻击的抗老化可校准数字传感器"
tags:
  - "DAC2024"
  - "fault injection attacks"
  - "digital delay-chain sensor"
  - "aging calibration"
---

# CDS: An Anti-Aging Calibratable Digital Sensor for Detecting Multiple Types of Fault Injection Attacks

**中文标题：** CDS：用于检测多种类型故障注入攻击的抗老化可校准数字传感器

**所属 Session：** [New Frontiers in Hardware Security](index.md) · [DAC 2024](../index.md)

**作者：** Zhiyuan Chen, Kun Yang, Kui Ren

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a249；[DOI](https://doi.org/10.1145/3649329.3657322)

## 英文摘要

Fault injection attacks (FIAs) are a class of active physical attacks that inject faults into computing devices to deliberately change their intended behaviors for malicious purposes such as security feature circumvention, privilege escalation, secret data extraction by analyzing the erroneous outputs, etc. Existing sensors that detect fault injection attacks are either susceptible to aging or suffer from complicated and costly calibration process. Worse still, most sensors will fail in the presence of dynamic voltage and frequency scaling (DVFS) because they are built upon fixed delay chains and cannot adapt to operating voltage and frequency variations. In this paper, we overcome these limitations by presenting CDS, a delay chain based digital sensor that exploits timing variations of both detector and protected object for detecting multiple types of fault injection attacks. CDS utilizes a calibration module to solve the accuracy degradation caused by aging phenomena and a dynamic adjustment module to acclimatize itself to the need of dynamically adjusting voltage according to operating frequency in the presence of DVFS. To demonstrate its capability, we use CDS to protect the hardware accelerator of PRESENT cryptographic algorithm against voltage and laser glitching attacks. Simulation results based on HSPICE show that (i) CDS can detect 100% of voltage and temperature coordinated glitching attacks with 4.1% early warning; (ii) CDS can detect 100% of laser glitching attacks with 9.1% early warning; (iii) CDS maintains outstanding aging resistance with only 1.1% false alarm rate increase after 7 years of use.

## 中文摘要

故障注入攻击（FIA）是一类主动物理攻击，它们向计算设备注入故障，以蓄意改变其预期行为，用于安全特性规避、权限提升、通过分析错误输出提取秘密数据等恶意目的。现有检测故障注入攻击的传感器要么易受老化影响，要么受制于复杂且昂贵的校准过程。更糟糕的是，大多数传感器在存在动态电压频率调节（DVFS）时会失效，因为它们基于固定的延迟链构建，无法适应工作电压和频率的变化。本文通过提出 CDS 克服了这些局限：CDS 是一种基于延迟链的数字传感器，利用检测器和被保护对象两者的时序变化来检测多种类型的故障注入攻击。CDS 利用校准模块解决老化现象导致的精度退化，并利用动态调整模块，在存在 DVFS 的情况下根据工作频率动态调整电压的需求自我适应。为展示其能力，我们使用 CDS 保护 PRESENT 密码算法的硬件加速器免受电压和激光毛刺攻击。基于 HSPICE 的仿真结果表明：（i）CDS 能够以 4.1% 的预警检测出 100% 的电压与温度协同毛刺攻击；（ii）CDS 能够以 9.1% 的预警检测出 100% 的激光毛刺攻击；（iii）CDS 在使用 7 年后仍保持出色的抗老化能力，误报率仅增加 1.1%。

## 英文关键词

fault injection attacks ; digital delay-chain sensor ; aging calibration ; dynamic voltage frequency scaling ; laser glitching attacks

## 中文关键词

故障注入攻击；数字延迟链传感器；老化校准；动态电压频率调节；激光毛刺攻击

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
