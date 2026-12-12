---
title: "DFTracer: An Analysis-Friendly Data Flow Tracer for AI-Driven Workflows"
description: "SC 2024 · Workflow Characterization and Optimization · DFTracer：面向 AI 驱动工作流的分析友好型数据流追踪器"
tags:
  - "SC2024"
  - "Algorithms"
  - "Artificial Intelligence/Machine Learning"
  - "Data Movement and Memory"
---

# DFTracer: An Analysis-Friendly Data Flow Tracer for AI-Driven Workflows

**中文标题：** DFTracer：面向 AI 驱动工作流的分析友好型数据流追踪器

**所属 Session：** [Workflow Characterization and Optimization](index.md) · [SC 2024](../index.md)

**作者：** Hariharan Devarajan, Loïc Pottier, Kaushik Velusamy, Huihuo Zheng, Izzet Yildirim, Olga Kogiou, Weikuan Yu, Anthony Kougkas, Xian-He Sun, Jae S. Yeom, Kathryn Mohror

**来源：** SC 2024，pp. 224–247；[DOI](https://doi.org/10.1109/SC41406.2024.00023)

## 英文摘要

Modern HPC workflows involve intricate coupling of simulation, data analytics, and artificial intelligence (AI) applications to improve time to scientific insight. These workflows require a cohesive set of performance analysis tools to provide a comprehensive understanding of data exchange patterns in HPC systems. However, current tools are not designed to work with an AI-based I/O software stack that requires tracing at multiple levels of the application. To this end, we developed a data flow tracer called DFTracer to capture data-centric events from workflows and the I/O stack to build a detailed understanding of the data exchange within AI-driven workflows. DFTracer has the following three novel features, including a unified interface to capture trace data from different layers in the software stack, a trace format that is analysis-friendly and optimized to support efficiently loading multi-million events in a few seconds, and the capability to tag events with workflow-specific context to perform domain-centric data flow analysis for workflows. Additionally, we demonstrate that DFTracer has a 1.44x smaller runtime overhead and 1.3-7.1x smaller trace size than state-of-the-art tracing tools such as Score-P, Recorder, and Darshan. Moreover, with AI-driven workflows, Score-P, Recorder, and Darshan cannot find I/O accesses from dynamically spawned processes, and their load performance of 100M events is three orders of magnitude slower than DFTracer. In conclusion, we demonstrate that DFTracer can capture multi-level performance data, including contextual event tagging with a low overhead of 1-5% from AI-driven workflows such as MuMMI and Microsoft’s Megatron Deepspeed running on large-scale HPC systems.

## 中文摘要

现代 HPC 工作流将仿真、数据分析与人工智能（AI）应用复杂地耦合在一起，以缩短获得科学洞见所需的时间。这些工作流需要一整套紧密配合的性能分析工具，以便全面理解 HPC 系统中的数据交换模式。然而，现有工具并非为基于 AI 的 I/O 软件栈而设计，该类软件栈要求在应用的多个层级上进行追踪。为此，我们开发了一种名为 DFTracer 的数据流追踪器，从工作流和 I/O 栈中捕获以数据为中心的事件，从而细致地理解 AI 驱动工作流内部的数据交换。DFTracer 具有以下三项新颖特性：一个可从软件栈不同层捕获追踪数据的统一接口；一种对分析友好、并经过优化以支持在数秒内高效加载数百万条事件的追踪格式；以及为事件打上工作流相关上下文标签的能力，以便针对工作流执行以领域为中心的数据流分析。此外，我们证明 DFTracer 的运行开销比 Score-P、Recorder 和 Darshan 等最先进的追踪工具小 1.44×，追踪文件大小小 1.3-7.1×。而且，对于 AI 驱动的工作流，Score-P、Recorder 和 Darshan 无法发现动态派生的进程所产生的 I/O 访问，它们加载 1 亿条事件的性能比 DFTracer 慢三个数量级。总之，我们证明 DFTracer 能够捕获多层级性能数据，包括在运行于大规模 HPC 系统上的 MuMMI 和 Microsoft 的 Megatron Deepspeed 等 AI 驱动工作流中以 1-5% 的低开销完成上下文事件标注。

## 英文关键词

deep learning, workflows, I/O, tracer, multi-level, application apis, system calls, transparent, interception

## 中文关键词

深度学习；工作流；I/O；追踪器；多层级；应用 API；系统调用；透明；拦截

[返回 Workflow Characterization and Optimization](index.md) · [SC 2024 主页](../index.md)
