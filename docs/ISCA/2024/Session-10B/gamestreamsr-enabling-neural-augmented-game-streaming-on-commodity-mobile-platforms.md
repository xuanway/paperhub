---
title: "GameStreamSR: Enabling Neural-Augmented Game Streaming on Commodity Mobile Platforms"
description: "ISCA 2024 · Session 10B · GameStreamSR：在商用移动平台上实现神经增强的游戏串流"
tags:
  - "ISCA2024"
  - "games"
  - "mobile computing"
  - "interactive systems"
---

# GameStreamSR: Enabling Neural-Augmented Game Streaming on Commodity Mobile Platforms

**中文标题：** GameStreamSR：在商用移动平台上实现神经增强的游戏串流

**所属 Session：** [Session 10B](index.md) · [ISCA 2024](../index.md)

**作者：** Sandeepa Bhuyan, Ziyu Ying, Mahmut T. Kandemir, Mahanth Gowda, Chita R. Das

**来源：** ISCA 2024，pp. 1309–1322；[DOI](https://doi.org/10.1109/ISCA59077.2024.00097)

## 英文摘要

Cloud gaming (also referred to as Game Streaming) is a rapidly emerging application that is changing the way people enjoy video games. However, if the user demands a high-resolution (e.g., 2K or 4K) stream, the game frames require high bandwidth and the stream often suffers from a significant number of frame drops due to network congestion degrading the Quality of Experience (QoE). Recently, the DNN-based Super Resolution (SR) technique has gained prominence as a practical alternative for streaming low-resolution frames and upscaling them at the client for enhanced video quality. However, performing such DNN-based tasks on resource-constrained and battery-operated mobile platforms is very expensive and also fails to meet the real-time requirement (60 frames per second (FPS)). Unlike traditional video streaming, where the frames can be downloaded and buffered, and then upscaled by their playback turn, Game Streaming is real-time and interactive, where the frames are generated on the fly and cannot tolerate high latency/lags for frame upscaling. Thus, state-of-the-art (SOTA) DNN-based SR cannot satisfy the mobile Game Streaming requirements. Towards this, we propose GameStreamSR, a framework for enabling real-time Super Resolution for Game Streaming applications on mobile platforms. We take visual perception nature into consideration and propose to only apply DNN-based SR to the regions with high visual importance and upscale the remaining regions using traditional solutions such as bilinear interpolation. Especially, we leverage the depth data from the game rendering pipeline to intelligently localize the important regions, called regions of importance (RoI), in the rendered game frames. Our evaluation of ten popular games on commodity mobile platforms shows that our proposal can enable real-time (60 FPS) neurally-augmented SR. Our design achieves a 13× frame rate speed-up (and ≈4× Motion-to-Photon latency improvement) for the reference frames and a 1.6× frame rate speed-up for the non-reference frames, which translates to, on average 2× FPS performance improvement and 26-33% energy savings over the SOTA DNN-based SR execution, while achieving about 2dB PSNR gain and better perceptual quality than the current SOTA.

## 中文摘要

云游戏（也称游戏串流）是一项快速兴起、正在改变人们享受电子游戏方式的应用。然而，若用户要求高分辨率（如 2K 或 4K）串流，游戏帧需要很高的带宽，且串流常因网络拥塞而出现大量掉帧，从而降低体验质量（QoE）。近来，基于 DNN 的超分辨率（SR）技术作为实用替代方案崭露头角：串流低分辨率帧并在客户端上采样以提升视频质量。然而，在资源受限且电池供电的移动平台上执行这类基于 DNN 的任务代价高昂，且无法满足实时性要求（60 帧每秒，FPS）。传统视频串流可以下载并缓存帧，再按播放顺序上采样；与之不同，游戏串流是实时且交互式的，帧是即时生成的，无法容忍帧上采样带来的高延迟/卡顿。因此，最先进的基于 DNN 的 SR 无法满足移动游戏串流的需求。为此，我们提出 GameStreamSR 框架，在移动平台上为游戏串流应用实现实时超分辨率。我们考虑视觉感知特性，提出仅对视觉重要性高的区域应用基于 DNN 的 SR，其余区域则使用双线性插值等传统方案上采样。特别地，我们利用游戏渲染流水线中的深度数据，智能地定位渲染游戏帧中的重要区域（称为感兴趣区域，RoI）。我们在商用移动平台上对十款流行游戏进行评估，结果表明本方案可实现实时（60 FPS）的神经增强 SR。我们的设计对参考帧取得 13× 的帧率加速（以及约 4× 的运动到成像延迟改善），对非参考帧取得 1.6× 的帧率加速，折算为相比最先进的基于 DNN 的 SR 执行平均提升 2× FPS 性能并节省 26–33% 能耗，同时获得约 2dB 的 PSNR 增益以及优于当前最先进的感知质量。

## 英文关键词

games; mobile computing; interactive systems; real-time systems; client/server systems; emerging technologies

## 中文关键词

游戏；移动计算；交互式系统；实时系统；客户端/服务器系统；新兴技术

[返回 Session 10B](index.md) · [ISCA 2024 主页](../index.md)
