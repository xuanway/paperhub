---
title: "Pentimento: Data Remanence in Cloud FPGAs"
description: "ASPLOS 2024 · Session 2B · Pentimento：云 FPGA 中的数据残留"
tags:
  - "ASPLOS2024"
  - "Bias Temperature Instability"
  - "Time-to-Digital Converter"
  - "Side-channel"
---

# Pentimento: Data Remanence in Cloud FPGAs

**中文标题：** Pentimento：云 FPGA 中的数据残留

**所属 Session：** [Session 2B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Colin Drewes, Olivia Weng, Andres Meza, Alric Althoff, David Kohlbrenner, Ryan Kastner, Dustin Richmond

**来源：** ASPLOS 2024 第 2 卷，pp. 862–878；[DOI](https://doi.org/10.1145/3620665.3640355)

## 英文摘要

Remote attackers can recover “FPGA pentimento” – long-removed data belonging to a prior user or proprietary design image on a cloud FPGA. Just as a pentimento of a painting can be exposed by infrared imaging, FPGA pentimentos can be exposed by signal timing sensors. The data constituting an FPGA pentimento is imprinted on the device through bias temperature instability effects on the underlying transistors. Measuring this degradation using a time-to-digital converter allows an attacker to (1) extract proprietary details or keys from an encrypted FPGA design image available on the AWS marketplace and (2) recover information from a previous user of a cloud-FPGA. These threat models are validated on AWS F1, with successful AES key recovery under one model.

## 中文摘要

远程攻击者能够恢复「FPGA pentimento」——即属于云 FPGA 上先前用户或专有设计镜像的、早已被移除的数据。正如画作的 pentimento（重绘痕迹）可被红外成像揭示，FPGA pentimento 也可被信号时序传感器揭示。构成 FPGA pentimento 的数据通过底层晶体管上的偏置温度不稳定性（BTI）效应被印刻在器件上。使用时间-数字转换器测量这种退化，可使攻击者（1）从 AWS 市场上可获得的加密 FPGA 设计镜像中提取专有细节或密钥，以及（2）从云 FPGA 的先前用户处恢复信息。这些威胁模型在 AWS F1 上得到了验证，其中一个模型下成功恢复了 AES 密钥。

## 英文关键词

Bias Temperature Instability ; Time-to-Digital Converter ; Side-channel ; Field Programmable Gate Array

## 中文关键词

偏置温度不稳定性；时间-数字转换器；侧信道；现场可编程门阵列

[返回 Session 2B](index.md) · [ASPLOS 2024 主页](../index.md)