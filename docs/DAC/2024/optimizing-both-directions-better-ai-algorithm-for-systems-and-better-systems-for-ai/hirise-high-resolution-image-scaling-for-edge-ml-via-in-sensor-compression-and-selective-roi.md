---
title: "HiRISE: High-Resolution Image Scaling for Edge ML via In-Sensor Compression and Selective ROI"
description: "DAC 2024 · Optimizing Both Directions: Better AI Algorithm for Systems and Better Systems for AI · HiRISE：通过传感器内压缩与选择性 ROI 为边缘机器学习实现高分辨率图像缩放"
tags:
  - "DAC2024"
  - "high-resolution images"
  - "in-sensor image scaling"
  - "region-of-interest"
---

# HiRISE: High-Resolution Image Scaling for Edge ML via In-Sensor Compression and Selective ROI

**中文标题：** HiRISE：通过传感器内压缩与选择性 ROI 为边缘机器学习实现高分辨率图像缩放

**所属 Session：** [Optimizing Both Directions: Better AI Algorithm for Systems and Better Systems for AI](index.md) · [DAC 2024](../index.md)

**作者：** Brendan Reidy, Sepehr Tabrizchi, Mohammad, Reza Mohammadi, Shaahin Angizi, Arman Roohi, Ramtin Zand

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a275；[DOI](https://doi.org/10.1145/3649329.3656539)

## 英文摘要

With the rise of tiny IoT devices powered by machine learning (ML), many researchers have directed their focus toward compressing models to fit on tiny edge devices. Recent works have achieved remarkable success in compressing ML models for object detection and image classification on microcontrollers with small memory, e.g., 512kB SRAM. However, there remain many challenges prohibiting the deployment of ML systems that require high-resolution images. Due to fundamental limits in memory capacity for tiny IoT devices, it may be physically impossible to store large images without external hardware. To this end, we propose a high-resolution image scaling system for edge ML, called HiRISE, which is equipped with selective region-of-interest (ROI) capability leveraging analog in-sensor image scaling. Our methodology not only significantly reduces the peak memory requirements, but also achieves up to 17.7× reduction in data transfer and energy consumption.

## 中文摘要

随着由机器学习（ML）驱动的微型物联网设备的兴起，许多研究者将注意力转向压缩模型以适配微型边缘设备。近期工作在针对微控制器（例如 512kB SRAM）上的目标检测与图像分类压缩 ML 模型方面取得了显著成功。然而，部署需要高分辨率图像的 ML 系统仍面临诸多挑战。由于微型物联网设备在内存容量上的根本限制，在没有外部硬件的情况下，存储大尺寸图像在物理上可能是不可能的。为此，我们提出一种面向边缘 ML 的高分辨率图像缩放系统，名为 HiRISE，它借助模拟式传感器内图像缩放，具备选择性感兴趣区域（ROI）能力。我们的方法不仅显著降低了峰值内存需求，还将数据传输与能耗降低了高达 17.7×。

## 英文关键词

high-resolution images ; in-sensor image scaling ; region-of-interest ; peak memory requirements ; edge ML

## 中文关键词

高分辨率图像；传感器内图像缩放；感兴趣区域；峰值内存需求；边缘机器学习

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
