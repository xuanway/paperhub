---
title: "EagleEye: Nanosatellite constellation design for high-coverage, high-resolution sensing"
description: "ASPLOS 2024 · Session 5B · EagleEye：面向高覆盖率、高分辨率感知的纳卫星星座设计"
tags:
  - "ASPLOS2024"
  - "orbital edge computing"
  - "nanosatellites"
  - "constellation design"
---

# EagleEye: Nanosatellite constellation design for high-coverage, high-resolution sensing

**中文标题：** EagleEye：面向高覆盖率、高分辨率感知的纳卫星星座设计

**所属 Session：** [Session 5B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Zhuo Cheng, Bradley Denby, Kyle McCleary, Brandon Lucia

**来源：** ASPLOS 2024 第 1 卷，pp. 117–132；[DOI](https://doi.org/10.1145/3617232.3624851)

## 英文摘要

Advances in nanosatellite technology and low launch costs have led to more Earth-observation satellites in low-Earth orbit. Prior work shows that satellite images are useful for geospatial analysis applications (e.g., ship detection, lake monitoring, and oil tank volume estimation). To maximize its value, a satellite constellation should achieve high coverage and provide high-resolution images of the targets. Existing homogeneous constellation designs cannot meet both requirements: a constellation with low-resolution cameras provides high coverage but only delivers low-resolution images; a constellation with high-resolution cameras images smaller geographic areas. We develop EagleEye, a novel mixed-resolution, leader-follower constellation design. The leader satellite has a low-resolution, high-coverage camera to detect targets with onboard image processing. The follower satellite(s), equipped with a high-resolution camera, receive commands from the leader and take high-resolution images of the targets. The leader must consider actuation time constraints when scheduling follower target acquisitions. Additionally, the leader must complete both target detection and follower scheduling in a limited time. We propose an ILP-based algorithm to schedule follower satellite target acquisition, based on positions identified by a leader satellite. We evaluate on four datasets and show that EagleEye achieves 11–194% more coverage compared to existing solutions.

## 中文摘要

纳卫星技术的进步与发射成本的降低，使低地球轨道上出现了更多的地球观测卫星。此前的工作表明，卫星图像对地理空间分析应用（例如船舶检测、湖泊监测和油罐体积估算）很有用。为最大化其价值，卫星星座应实现高覆盖率并对目标提供高分辨率图像。现有的同构星座设计无法同时满足这两项要求：配备低分辨率相机的星座提供高覆盖率，但只交付低分辨率图像；配备高分辨率相机的星座则只能对较小的地理区域成像。我们开发了 EagleEye，一种新颖的混合分辨率、领导者-跟随者（leader-follower）星座设计。领导者卫星配备低分辨率、高覆盖率的相机，通过星上图像处理检测目标。配备高分辨率相机的跟随者卫星接收来自领导者的命令，对目标拍摄高分辨率图像。领导者在调度跟随者的目标采集时必须考虑执行（actuation）时间约束。此外，领导者必须在有限时间内完成目标检测与跟随者调度两项工作。我们提出一种基于 ILP 的算法，根据领导者卫星识别出的位置来调度跟随者卫星的目标采集。我们在四个数据集上进行评估，表明 EagleEye 相比现有方案实现了 11–194% 更多的覆盖率。

## 英文关键词

orbital edge computing ; nanosatellites ; constellation design

## 中文关键词

轨道边缘计算；纳卫星；星座设计

[返回 Session 5B](index.md) · [ASPLOS 2024 主页](../index.md)