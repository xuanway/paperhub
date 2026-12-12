---
title: "Diagnosing Application-network Anomalies for Millions of IPs in Production Clouds"
description: "ATC 2024 · Deployed Systems · 诊断生产云中数百万 IP 的应用网络异常"
tags:
  - "ATC2024"
  - "application-network anomaly"
  - "TCP retransmission"
  - "anomaly detection"
---

# Diagnosing Application-network Anomalies for Millions of IPs in Production Clouds

**中文标题：** 诊断生产云中数百万 IP 的应用网络异常

**所属 Session：** [Deployed Systems](index.md) · [ATC 2024](../index.md)

**作者：** Zhe Wang, Huanwu Hu, Linghe Kong, Xinlei Kang, Teng Ma, Qiao Xiang, Jingxuan Li, Yang Lu, Zhuo Song, Peihao Yang, Jiejian Wu, Yong Yang, Tao Ma, Zheng Liu, Xianlong Zeng, Dennis Cai, Guihai Chen

**来源：** ATC 2024，pp. 885–900；[官方页面](https://www.usenix.org/conference/atc24/presentation/wang-zhe)

## 英文摘要

Timely detection and diagnosis of application-network anomalies is a key challenge of operating large-scale production clouds. We reveal three practical issues in a cloud-native era. First, impact assessment of anomalies at a (micro)service level is absent in currently deployed monitoring systems. Ping systems are oblivious to the "actual weights" of application traffic, e.g., traffic volume and the number of connections/instances. Failures of critical (micro)services with large weights can be easily overlooked by probing systems under prevalent network jitters. Second, the efficiency of anomaly routing (to a blamed application/network team) is still low with multiple attribution teams involved. Third, collecting fine-grained metrics at a (micro)service level incurs considerable computational/storage overheads, however, is indispensable for accurate impact assessment and anomaly routing. We introduce the application-network diagnosing (AND ) system in Alibaba cloud. AND exploits the single metric of TCP retransmission (retx) to capture anomalies at (micro)service levels and correlates applications with networks end-to-end. To resolve deployment challenges, AND further proposes three core designs: (1) a collecting tool to perform filtering/statistics on massive retxs at the (micro)service level, (2) a real-time detection procedure to extract anomalies from 'noisy' retxs with millions of time series, (3) an anomaly routing model to delimit anomalies among multiple target teams/scenarios. AND has been deployed in Alibaba cloud for over three years and enables minute-level anomaly detection/routing and fast failure recovery.

## 中文摘要

及时检测并诊断应用网络异常是运营大规模生产云的一项关键挑战。我们揭示了云原生时代的三个实际问题。第一，目前已部署的监控系统缺少（微）服务层面的异常影响评估。Ping 系统不了解应用流量的“实际权重”，例如流量大小以及连接/实例数量。在普遍的网络抖动下，权重较大的关键（微）服务的故障很容易被探测系统忽略。第二，在涉及多个归责团队时，异常路由（到被归责的应用/网络团队）的效率仍然很低。第三，在（微）服务层面收集细粒度指标会带来可观的计算/存储开销，但这对于准确的影响评估和异常路由不可或缺。我们介绍阿里巴巴云中的应用网络诊断（AND）系统。AND 利用 TCP 重传（retx）这一单一指标来捕获（微）服务层面的异常，并将应用与网络端到端关联起来。为应对部署挑战，AND 进一步提出三项核心设计：（1）一个在（微）服务层面对海量 retx 执行过滤/统计的采集工具；（2）一个从数百万时间序列的“嘈杂”retx 中提取异常的实时检测流程；（3）一个在多个目标团队/场景之间界定异常的异常路由模型。AND 已在阿里巴巴云部署三年多，实现了分钟级的异常检测/路由和快速故障恢复。

## 英文关键词

application-network anomaly ; TCP retransmission ; anomaly detection ; anomaly routing ; cloud-native

## 中文关键词

应用网络异常；TCP 重传；异常检测；异常路由；云原生

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
