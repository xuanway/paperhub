---
title: "Multi-Dimensional and Message-Guided Fuzzing for Robotic Programs in Robot Operating System"
description: "ASPLOS 2024 · Session 6A · 面向机器人操作系统中机器人程序的多维与消息引导模糊测试"
tags:
  - "ASPLOS2024"
  - "Robot Operating System"
  - "fuzzing"
  - "dimension-level mutation"
---

# Multi-Dimensional and Message-Guided Fuzzing for Robotic Programs in Robot Operating System

**中文标题：** 面向机器人操作系统中机器人程序的多维与消息引导模糊测试

**所属 Session：** [Session 6A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Jia-Ju Bai, Hao-Xuan Song, Shi-Min Hu

**来源：** ASPLOS 2024 第 2 卷，pp. 763–778；[DOI](https://doi.org/10.1145/3620665.3640425)

## 英文摘要

An increasing number of robotic programs are implemented based on Robot Operating System (ROS), which provides many practical tools and libraries for robot development. To improve robot reliability and security, several recent approaches apply fuzzing to ROS programs for bug detection. However, these approaches still have some main limitations, including inefficient test case generation, ineffective program feedback and weak generality/automation. In this paper, we design a new fuzzing framework named ROFER, to effectively test robotic programs in ROS for bug detection. Compared to existing ROS fuzzing approaches, ROFER has two novel techniques: (1) a dimension-level mutation method that considers the contribution of each input dimension to testing coverage, to generate efficient test cases from multiple dimensions; (2) a message-guided fuzzing approach that uses a new coverage metric named message feature, to reflect the robot’s possible state transitions affected by multiple ROS nodes. We evaluate ROFER on 13 common robotic programs in ROS2, and it finds 88 real bugs, 46 of which have been confirmed by ROS developers. We compare ROFER to four state-of-the-art ROS fuzzing approaches, and it finds more bugs with higher testing coverage.

## 中文摘要

越来越多的机器人程序基于机器人操作系统（ROS）实现，ROS 为机器人开发提供了许多实用工具与库。为提高机器人的可靠性与安全性，近期若干方法将模糊测试应用于 ROS 程序以检测缺陷。然而，这些方法仍存在一些主要局限，包括测试用例生成效率低、程序反馈无效以及通用性/自动化程度较弱。本文设计了一个名为 ROFER 的新模糊测试框架，用于有效测试 ROS 中的机器人程序以检测缺陷。与现有 ROS 模糊测试方法相比，ROFER 有两项新技术：（1）一种维度级变异方法，它考虑每个输入维度对测试覆盖率的贡献，以从多个维度生成高效的测试用例；（2）一种消息引导的模糊测试方法，它使用名为消息特征的新覆盖率指标，以反映受多个 ROS 节点影响的机器人可能的状态转换。我们在 ROS2 中的 13 个常见机器人程序上评估了 ROFER，它发现了 88 个真实缺陷，其中 46 个已被 ROS 开发者确认。我们将 ROFER 与四种最先进的 ROS 模糊测试方法进行比较，它以更高的测试覆盖率发现了更多缺陷。

## 英文关键词

Robot Operating System ; fuzzing ; dimension-level mutation ; message feature ; coverage metric

## 中文关键词

机器人操作系统；模糊测试；维度级变异；消息特征；覆盖率指标

[返回 Session 6A](index.md) · [ASPLOS 2024 主页](../index.md)