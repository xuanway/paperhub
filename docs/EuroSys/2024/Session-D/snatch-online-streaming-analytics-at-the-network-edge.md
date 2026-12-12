---
title: "Snatch: Online Streaming Analytics at the Network Edge"
description: "EuroSys 2024 · Session D · Snatch：网络边缘的在线流式分析"
tags:
  - "EuroSys2024"
  - "Online Streaming Analytics"
  - "Network Edge"
---

# Snatch: Online Streaming Analytics at the Network Edge

**中文标题：** Snatch：网络边缘的在线流式分析

**所属 Session：** [Session D](index.md) · [EuroSys 2024](../index.md)

**作者：** Yunming Xiao（Northwestern University）；Yibo Zhao（Boston University）；Sen Lin, Aleksandar Kuzmanovic（Northwestern University）

**来源：** EuroSys 2024，pp. 349–369；[DOI](https://doi.org/10.1145/3627703.3629577)

**获奖：** EuroSys 2024 **Best Student Paper Award**

## 英文摘要

In recent years, we have witnessed a growing trend of content hyper-giants deploying server infrastructure and services close to end-users, in "eyeball" networks. Still, one of the services that remained largely unaffected by this trend is online streaming analytics. This is despite the fact that most of the "big data" is received in real time and is most valuable at the time of arrival. The in ability to process requests at the network edge is caused by a common setting where user profiles, necessary for analytics, are stored deep in the data center back-ends. This setting also carries privacy concerns as such user profiles are individually identifiable, yet the users are almost blind to what data is associated with their identities and how the data is analyzed. In this paper, we revise this arrangement, and plant encrypted semantic cookies at the user end. Without altering any of the existing protocols, this enables capturing and analytically pre-processing user requests soon after they are generated, at edge ISPs or content providers' off-nets. In addition, it ensures user anonymity perseverance during the analytics. We design and implement Snatch, a QUIC-based streaming analytics prototype, and demonstrate that it speeds up user analytics by up to 200x, and by 10-30x in the common case.

## 中文摘要

近年来，内容巨头纷纷把服务器基础设施与服务部署到靠近终端用户的「眼球」网络中。然而，在线流式分析仍是几乎未受这一趋势影响的服务之一——尽管大部分「大数据」都是实时接收、且在到达时刻最具价值。无法在网络边缘处理请求，源于一种普遍设置：分析所需的用户画像被深藏在数据中心后端。这种设置还带来隐私顾虑，因为此类用户画像可识别到个人，而用户几乎无从知晓哪些数据与其身份关联、又是如何被分析。本文改变了这一安排，在用户端植入加密的语义 cookie。在不改动任何现有协议的前提下，这使得用户请求一经产生，即可在边缘 ISP 或内容提供商的 off-net 上被捕获并进行分析性预处理。此外，它确保分析过程中用户匿名性得以保持。作者设计并实现了 Snatch——一个基于 QUIC 的流式分析原型，并证明它将用户分析加速最多 200×，常见情形下加速 10×–30×。

## 英文关键词

Online Streaming Analytics; Network Edge

## 中文关键词

在线流式分析；网络边缘

[返回 Session D](index.md) · [EuroSys 2024 主页](../index.md)
