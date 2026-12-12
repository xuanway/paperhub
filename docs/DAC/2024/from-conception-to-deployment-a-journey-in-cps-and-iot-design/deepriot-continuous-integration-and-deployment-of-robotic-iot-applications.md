---
title: "DeepRIoT: Continuous Integration and Deployment Of Robotic-IoT Applications"
description: "DAC 2024 · From Conception to Deployment, a Journey in CPS and IoT Design · DeepRIoT：机器人 IoT 应用的持续集成与持续部署"
tags:
  - "DAC2024"
  - "Deep Reinforcement Learning"
  - "Sim2Real"
  - "DevOps"
---

# DeepRIoT: Continuous Integration and Deployment Of Robotic-IoT Applications

**中文标题：** DeepRIoT：机器人 IoT 应用的持续集成与持续部署

**所属 Session：** [From Conception to Deployment, a Journey in CPS and IoT Design](index.md) · [DAC 2024](../index.md)

**作者：** Meixun Qu, Jie He, Zlatan Tucakovic, Ezio Bartocci, Dejan Nickovic, Haris Isakovic, Radu Grosu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a300；[DOI](https://doi.org/10.1145/3649329.3658250)

## 英文摘要

We present DeepRIoT, a continuous integration and continuous deployment (CI/CD) based architecture that accelerates the learning and deployment of a Robotic-IoT system trained from deep reinforcement learning (RL). We adopted a multi-stage approach that agilely trains a multi-objective RL controller in the simulator. We then collected traces from the real robot to optimize its plant model, and used transfer learning to adapt the controller to the updated model. We automated our framework through CI/CD pipelines, and finally, with low cost, succeeded in deploying our controller in a real F1tenth car that is able to reach the goal and avoid collision from a virtual car through mixed reality.

## 中文摘要

我们提出 DeepRIoT，一种基于持续集成与持续部署（CI/CD）的架构，可加速由深度强化学习（RL）训练而成的机器人 IoT 系统的学习与部署。我们采用多阶段方法，在仿真器中敏捷地训练一个多目标 RL 控制器。随后，我们从真实机器人上采集运行轨迹以优化其被控对象模型，并使用迁移学习使控制器适配更新后的模型。我们通过 CI/CD 流水线实现了框架的自动化，最终以低成本成功将控制器部署到真实的 F1tenth 小车上，该小车能够到达目标，并在混合现实环境中避开虚拟车辆的碰撞。

## 英文关键词

Deep Reinforcement Learning ; Sim2Real ; DevOps ; CI/CD ; Transfer Learning

## 中文关键词

深度强化学习；仿真到现实（Sim2Real）；DevOps；持续集成与持续部署（CI/CD）；迁移学习

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
