---
title: "GATE-SiP: Enabling Authenticated Encryption Testing in Systems-in-Package"
description: "DAC 2024 · Hardware Security Primitives · GATE-SiP：在系统级封装中实现认证加密测试"
tags:
  - "DAC2024"
  - "SiP"
  - "2.5/3D"
  - "chiplets"
---

# GATE-SiP: Enabling Authenticated Encryption Testing in Systems-in-Package

**中文标题：** GATE-SiP：在系统级封装中实现认证加密测试

**所属 Session：** [Hardware Security Primitives](index.md) · [DAC 2024](../index.md)

**作者：** Galib Ibne Haidar, Kimia Zamiri Azar, Hadi Mardani Kamali, Mark Tehranipoor, Farimah Farahmandi

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a299；[DOI](https://doi.org/10.1145/3649329.3656527)

## 英文摘要

A heterogeneous integrated system in package (SIP) system integrates chiplets outsourced from different vendors into the same substrate for better performance. However, during post-integration testing, the sensitive testing data designated for a specific chiplet can be blocked, tampered or sniffed by other malicious chiplets. This paper proposes GATE-SiP which is an authenticated partial encryption protocol to enable secure testing. Within GATE-SiP, the sensitive testing pattern will only be sent to the authenticated chiplet. In addition, partial encryption of the sensitive data prevents data sniff threats without causing significant penalties on timing overhead. Extensive simulation results show the GATE-SiP protocol only brings 6.74% and 14.31% on area and timing overhead, respectively.

## 中文摘要

异构集成的系统级封装（SIP）系统将来自不同供应商的小芯片（chiplet）集成到同一基板上以获得更好的性能。然而，在集成后测试期间，指定用于某个特定小芯片的敏感测试数据可能被其他恶意小芯片阻断、篡改或窃听。本文提出 GATE-SiP，一种认证式部分加密协议，以实现安全测试。在 GATE-SiP 中，敏感测试图形只会被发送给通过认证的小芯片。此外，对敏感数据进行部分加密可防止数据窃听威胁，同时不会对时序开销造成显著损失。大量仿真结果表明，GATE-SiP 协议在面积与时序上仅分别带来 6.74% 与 14.31% 的开销。

## 英文关键词

SiP ; 2.5/3D ; chiplets ; authentication ; partial encryption

## 中文关键词

系统级封装（SiP）；2.5/3D 集成；小芯片（chiplet）；认证；部分加密

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
