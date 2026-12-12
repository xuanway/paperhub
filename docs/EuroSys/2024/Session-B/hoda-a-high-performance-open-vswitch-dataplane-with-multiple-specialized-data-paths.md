---
title: "Hoda: a High-performance Open vSwitch Dataplane with Multiple Specialized Data Paths"
description: "EuroSys 2024 · Session B · Hoda：具备多条专用数据通路的高性能 Open vSwitch 数据面"
tags:
  - "EuroSys2024"
  - "Open vSwitch"
  - "Software Dataplane"
  - "Packet Parsing"
---

# Hoda: a High-performance Open vSwitch Dataplane with Multiple Specialized Data Paths

**中文标题：** Hoda：具备多条专用数据通路的高性能 Open vSwitch 数据面

**所属 Session：** [Session B](index.md) · [EuroSys 2024](../index.md)

**作者：** Heng Pan（Computer Network Information Center, Chinese Academy of Sciences）；Peng He（ByteDance Inc）；Zhenyu Li（Institute of Computing Technology, Chinese Academy of Sciences）；Pan Zhang（Intel Corporation）；Junjie Wan, Yuhao Zhou, XiongChun Duan, Yu Zhang（ByteDance Inc）；Gaogang Xie（Computer Network Information Center, Chinese Academy of Sciences）

**来源：** EuroSys 2024，pp. 82–98；[DOI](https://doi.org/10.1145/3627703.3629564)

## 英文摘要

Open vSwitch (OvS) has been widely used in cloud networks in view of its pro grammability and flexibility. However, weobserve a huge performance drop when it loads practical cloud networking services (e.g., tunneling and firewalling). Our further analysis reveals that the root cause lies in the gap between the needs of supporting various selections of packet header fields and the one-size-fits-all data path in the vanilla OvS. Motivated by this, we design Hoda, a high-performance OvS dataplane with multiple specialized data paths. Specifically, Hoda constructs the specialized parser and microflow cache for each OpenFlow program so as to achieve lightweight parsing and caching. We also propose a configurable version of Hoda that introduces configuration knobs in the data path to ease special ization. The experiments with real-life OpenFlow rules show that Hoda achieves up to 1.7× speed up over the state-of-the-art OvS and 1.5× speed up over mSwitch. Hoda has also been deployed in a large cloud to serve various online services; the A/B test in the cloud reveals a 20% request process time reduction for Ngnix services.

## 中文摘要

Open vSwitch（OvS）凭借可编程性与灵活性被广泛应用于云网络。然而作者观察到，当 OvS 承载实际的云网络服务（如隧道与防火墙）时性能会大幅下降。进一步分析表明，根因在于：各类报文首部字段选择的需求，与原生 OvS 中「一刀切」式的单一数据通路之间存在鸿沟。受此启发，作者设计了 Hoda：一个具备多条专用数据通路的高性能 OvS 数据面。具体而言，Hoda 针对每个 OpenFlow 程序分别构建专用解析器与微流缓存，从而实现轻量级解析与缓存。作者还提出 Hoda 的可配置版本，在数据通路中引入配置旋钮（configuration knobs）以便于专用化。基于真实 OpenFlow 规则的实验表明，Hoda 相较最先进的 OvS 最高提速 1.7×，相较 mSwitch 提速 1.5×。Hoda 已在大型云中部署以服务各类在线业务；云上 A/B 测试显示，Nginx 服务的请求处理时间降低了 20%。

## 英文关键词

Open vSwitch; Software Dataplane; Packet Parsing; Microflow Cache; Cloud Networking

## 中文关键词

Open vSwitch；软件数据面；报文解析；微流缓存；云网络

> 原论文未提供 Keywords 字段，以上 5 个关键词依摘要内容选取。

[返回 Session B](index.md) · [EuroSys 2024 主页](../index.md)
