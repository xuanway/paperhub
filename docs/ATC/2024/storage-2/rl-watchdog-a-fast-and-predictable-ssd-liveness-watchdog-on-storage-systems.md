---
title: "RL-Watchdog: A Fast and Predictable SSD Liveness Watchdog on Storage Systems"
description: "ATC 2024 · Storage 2 · RL-Watchdog：存储系统上快速且可预测的 SSD 存活看门狗"
tags:
  - "ATC2024"
  - "SSD liveness"
  - "reinforcement learning-based watchdog"
  - "timeout prediction"
---

# RL-Watchdog: A Fast and Predictable SSD Liveness Watchdog on Storage Systems

**中文标题：** RL-Watchdog：存储系统上快速且可预测的 SSD 存活看门狗

**所属 Session：** [Storage 2](index.md) · [ATC 2024](../index.md)

**作者：** Jin Yong Ha, Sangjin Lee, Heon Young Yeom, Yongseok Son

**来源：** ATC 2024，pp. 1083–1100；[官方页面](https://www.usenix.org/conference/atc24/presentation/ha)

## 英文摘要

This paper proposes a reinforcement learning-based watchdog (RLW) that examines solid-state drive (SSD) liveness or failures by faults (e.g., controller/power faults and high temperature) quickly, precisely, and online to minimize application data loss. To do this, we first provide a lightweight watchdog (LWW) to actively and lightly examine SSD liveness by issuing a liveness-dedicated command to the SSD. Second, we introduce a reinforcement learning-based timeout predictor (RLTP) which predicts the timeout of the dedicated command, enabling the detection of a failure point regardless of the SSD model. Finally, we propose fast failure notification (FFN) to immediately notify the applications of the failure to minimize their potential data loss. We implement RLW with three techniques in a Linux kernel 6.0.0 and evaluate it in a single SSD and RAID using realistic power fault injection. The experimental results reveal that RLW reduces the data loss by up to 96.7% compared with the existing scheme, and its accuracy in predicting failure points reaches up to 99.8%.

## 中文摘要

本文提出了一种基于强化学习的看门狗（RLW），它快速、精确且在线地检查固态硬盘（SSD）的存活状态或由故障（例如控制器/电源故障与高温）引起的失效，以最小化应用数据丢失。为此，我们首先提供一个轻量级看门狗（LWW），通过向 SSD 下发一条专用于存活检查的命令，主动且轻量地检查 SSD 的存活状态。其次，我们引入基于强化学习的超时预测器（RLTP），它预测该专用命令的超时时间，从而使失效点的检测不受 SSD 型号限制。最后，我们提出快速故障通知（FFN），立即将故障告知应用，以最小化其潜在的数据丢失。我们在 Linux kernel 6.0.0 中用三种技术实现了 RLW，并在单块 SSD 与 RAID 上使用真实的电源故障注入进行评估。实验结果表明，与现有方案相比，RLW 最多可将数据丢失减少 96.7%，其预测失效点的准确率最高可达 99.8%。

## 英文关键词

SSD liveness ; reinforcement learning-based watchdog ; timeout prediction ; failure notification ; power fault injection

## 中文关键词

SSD 存活检查；基于强化学习的看门狗；超时预测；故障通知；电源故障注入

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
