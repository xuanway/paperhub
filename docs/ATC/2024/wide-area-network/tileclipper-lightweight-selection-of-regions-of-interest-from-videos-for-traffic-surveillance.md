---
title: "TileClipper: Lightweight Selection of Regions of Interest from Videos for Traffic Surveillance"
description: "ATC 2024 · Wide Area Network · TileClipper：面向交通监控的轻量级视频感兴趣区域选择"
tags:
  - "ATC2024"
  - "tile sampling"
  - "region of interest"
  - "traffic surveillance"
---

# TileClipper: Lightweight Selection of Regions of Interest from Videos for Traffic Surveillance

**中文标题：** TileClipper：面向交通监控的轻量级视频感兴趣区域选择

**所属 Session：** [Wide Area Network](index.md) · [ATC 2024](../index.md)

**作者：** Shubham Chaudhary, Aryan Taneja, IIIT Delhi, Anjali Singh, Purbasha Roy, Sohum Sikdar, Mukulika Maity, Arani Bhattacharya

**来源：** ATC 2024，pp. 967–984；[官方页面](https://www.usenix.org/conference/atc24/presentation/chaudhary)

## 英文摘要

With traffic surveillance increasingly used, thousands of cameras on roads send video feeds to cloud servers to run computer vision algorithms, requiring high bandwidth. State-ofthe-art techniques reduce the bandwidth requirement by either sending a limited number of frames/pixels/regions or relying on re-encoding the important parts of the video. This imposes significant overhead on both the camera side and server side compute as re-encoding is expensive. In this work, we propose TILECLIPPER , a system that utilizes tile sampling, where a limited number of rectangular areas within the frames, known as tiles, are sent to the server. TILECLIPPER selects the tiles adaptively by utilizing its correlation with the tile bitrates. We evaluate TILECLIPPER on different datasets having 55 videos in total to show that, on average, our technique reduces ≈ 22% of data sent to the cloud while providing a detection accuracy of 92% with minimal calibration and compute compared to prior works. We show real-time tile filtering of TILECLIPPER even on cheap edge devices like Raspberry Pi 4 and nVidia Jetson Nano. We further create a live deployment of TILECLIPPER to show that it provides over 87% detection accuracy and over 55% bandwidth savings.

## 中文摘要

随着交通监控的日益普及，道路上的数千个摄像头将视频流发送到云服务器以运行计算机视觉算法，这需要很高的带宽。最先进的技术通过仅发送有限数量的帧/像素/区域，或者依赖对视频重要部分进行重编码来降低带宽需求。由于重编码代价高昂，这给摄像头端和服务器端的计算都带来了显著开销。本工作中，我们提出 TILECLIPPER，一个利用瓦片（tile）采样的系统，其中帧内有限数量的矩形区域（称为瓦片）被发送到服务器。TILECLIPPER 通过利用瓦片与瓦片码率之间的相关性来自适应地选择瓦片。我们在总共包含 55 个视频的不同数据集上评估 TILECLIPPER，结果表明，与先前工作相比，我们的技术平均减少约 22% 发送到云端的数据，同时提供 92% 的检测精度，且校准和计算开销极小。我们展示了 TILECLIPPER 即使在 Raspberry Pi 4 和 nVidia Jetson Nano 等廉价边缘设备上也能实现实时瓦片过滤。我们进一步创建了 TILECLIPPER 的实时部署，表明它提供超过 87% 的检测精度和超过 55% 的带宽节省。

## 英文关键词

tile sampling ; region of interest ; traffic surveillance ; bandwidth reduction ; edge device

## 中文关键词

瓦片采样；感兴趣区域；交通监控；带宽削减；边缘设备

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
