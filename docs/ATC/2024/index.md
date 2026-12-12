---
title: "ATC 2024 论文集"
description: "USENIX ATC 2024 Main Program 全部 21 个论文 Session、77 篇论文的中英文索引。"
tags:
  - "ATC2024"
  - "Computer Systems"
---

# ATC 2024

本页按 [USENIX ATC '24 Technical Sessions](https://www.usenix.org/conference/atc24/technical-sessions) 收录全部 **21 个论文 Session、77 篇论文**。会议于 2024 年 7 月 10–12 日在美国加州圣克拉拉（Santa Clara, CA）举行，与 OSDI '24 同期举办，共录用 77 篇论文（投稿 488 篇，录用率 15.8%）。

**📌 论文演示文稿（Slides）**：可在 [官方主议程](https://www.usenix.org/conference/atc24/technical-sessions)中找到对应论文，点击 Slides 图标或进入论文页面查看；是否提供以官方页面为准。

**相关链接：** [ATC 2025](../2025/index.md) · [ATC 2026](../2026/index.md) · [Paperhub 首页](../../index.md)

## Session 导航 {#session-nav}

| Session | 中文主题 | 论文数 |
| --- | --- | ---: |
| [Cloud Computing](cloud-computing/index.md) | 云计算 | 4 |
| [ML Inference](ml-inference/index.md) | 机器学习推理 | 4 |
| [Storage 1](storage-1/index.md) | 存储 1 | 4 |
| [Networks 1](networks-1/index.md) | 网络 1 | 4 |
| [Edge Computing](edge-computing/index.md) | 边缘计算 | 4 |
| [Operating Systems 1](operating-systems-1/index.md) | 操作系统 1 | 5 |
| [Operating Systems 2](operating-systems-2/index.md) | 操作系统 2 | 4 |
| [Correctness](correctness/index.md) | 正确性 | 4 |
| [ML Training](ml-training/index.md) | 机器学习训练 | 3 |
| [Security 1](security-1/index.md) | 安全 1 | 3 |
| [ML-System Co-Design](ml-system-co-design/index.md) | 机器学习与系统协同设计 | 4 |
| [Networks 2](networks-2/index.md) | 网络 2 | 4 |
| [Memory](memory/index.md) | 内存 | 3 |
| [Reliability](reliability/index.md) | 可靠性 | 3 |
| [Deployed Systems](deployed-systems/index.md) | 已部署系统 | 3 |
| [Wide Area Network](wide-area-network/index.md) | 广域网 | 3 |
| [Virtualization](virtualization/index.md) | 虚拟化 | 3 |
| [Security 2](security-2/index.md) | 安全 2 | 3 |
| [Storage 2](storage-2/index.md) | 存储 2 | 4 |
| [Hardware](hardware/index.md) | 硬件 | 4 |
| [Potpourri](potpourri/index.md) | 综合专题 | 4 |

## 获奖论文

| 论文 | 奖项 |
| --- | --- |
| [FastCommit: resource-efficient, performant and cost-effective file system journaling](storage-1/fastcommit-resource-efficient-performant-and-cost-effective-file-system-journaling.md) | Best Paper |
| [An Empirical Study of Rust-for-Linux: The Success, Dissatisfaction, and Compromise](operating-systems-2/an-empirical-study-of-rust-for-linux-the-success-dissatisfaction-and-compromise.md) | Best Paper |
| [SuperBench: Improving Cloud AI Infrastructure Reliability with Proactive Validation](reliability/superbench-improving-cloud-ai-infrastructure-reliability-with-proactive-validation.md) | Best Paper |
| [Starburst: A Cost-aware Scheduler for Hybrid Cloud](cloud-computing/starburst-a-cost-aware-scheduler-for-hybrid-cloud.md) | Distinguished Artifact Award |

## 全部论文索引

### Cloud Computing {#cloud-computing}

**中文主题：** 云计算 · [Session 目录](cloud-computing/index.md)

| 英文标题 | 中文标题 |
| --- | --- |
| [Harmonizing Efficiency and Practicability: Optimizing Resource Utilization in Serverless Computing with Jiagu](cloud-computing/harmonizing-efficiency-and-practicability-optimizing-resource-utilization-in-serverless-computing-with-jiagu.md) | 协调效率与实用性：用 Jiagu 优化无服务器计算中的资源利用率 |
| [ALPS: An Adaptive Learning, Priority OS Scheduler for Serverless Functions](cloud-computing/alps-an-adaptive-learning-priority-os-scheduler-for-serverless-functions.md) | ALPS：面向无服务器函数的自适应学习优先级操作系统调度器 |
| [Starburst: A Cost-aware Scheduler for Hybrid Cloud](cloud-computing/starburst-a-cost-aware-scheduler-for-hybrid-cloud.md) ★ **Distinguished Artifact Award** | Starburst：面向混合云的成本感知调度器 |
| [StreamBox: A Lightweight GPU SandBox for Serverless Inference Workflow](cloud-computing/streambox-a-lightweight-gpu-sandbox-for-serverless-inference-workflow.md) | StreamBox：面向无服务器推理工作流的轻量级 GPU 沙箱 |

### ML Inference {#ml-inference}

**中文主题：** 机器学习推理 · [Session 目录](ml-inference/index.md)

| 英文标题 | 中文标题 |
| --- | --- |
| [Power-aware Deep Learning Model Serving with μ-Serve](ml-inference/power-aware-deep-learning-model-serving-with-serve.md) | μ-Serve：功耗感知的深度学习模型服务 |
| [Fast Inference for Probabilistic Graphical Models](ml-inference/fast-inference-for-probabilistic-graphical-models.md) | 概率图模型的快速推理 |
| [Cost-Efficient Large Language Model Serving for Multi-turn Conversations with CachedAttention](ml-inference/cost-efficient-large-language-model-serving-for-multi-turn-conversations-with-cachedattention.md) | 利用 CachedAttention 实现多轮对话的高性价比大语言模型服务 |
| [PUZZLE: Efficiently Aligning Large Language Models through Light-Weight Context Switch](ml-inference/puzzle-efficiently-aligning-large-language-models-through-light-weight-context-switch.md) | PUZZLE：通过轻量级上下文切换高效对齐大语言模型 |

### Storage 1 {#storage-1}

**中文主题：** 存储 1 · [Session 目录](storage-1/index.md)

| 英文标题 | 中文标题 |
| --- | --- |
| [ScalaAFA: Constructing User-Space All-Flash Array Engine with Holistic Designs](storage-1/scalaafa-constructing-user-space-all-flash-array-engine-with-holistic-designs.md) | ScalaAFA：以整体化设计构建用户态全闪存阵列引擎 |
| [FastCommit: resource-efficient, performant and cost-effective file system journaling](storage-1/fastcommit-resource-efficient-performant-and-cost-effective-file-system-journaling.md) ★ **Best Paper** | FastCommit：资源高效、高性能且高性价比的文件系统日志机制 |
| [ZMS: Zone Abstraction for Mobile Flash Storage](storage-1/zms-zone-abstraction-for-mobile-flash-storage.md) | ZMS：面向移动闪存存储的分区抽象 |
| [Ethane: An Asymmetric File System for Disaggregated Persistent Memory](storage-1/ethane-an-asymmetric-file-system-for-disaggregated-persistent-memory.md) | Ethane：面向分离式持久内存的非对称文件系统 |

### Networks 1 {#networks-1}

**中文主题：** 网络 1 · [Session 目录](networks-1/index.md)

| 英文标题 | 中文标题 |
| --- | --- |
| [PeRF: Preemption-enabled RDMA Framework](networks-1/perf-preemption-enabled-rdma-framework.md) | PeRF：启用抢占的 RDMA 框架 |
| [CyberStar: Simple, Elastic and Cost-Effective Network Functions Management in Cloud Network at Scale](networks-1/cyberstar-simple-elastic-and-cost-effective-network-functions-management-in-cloud-network-at-scale.md) | CyberStar：大规模云网络中简单、弹性且高性价比的网络功能管理 |
| [OSMOSIS: Enabling Multi-Tenancy in Datacenter SmartNICs](networks-1/osmosis-enabling-multi-tenancy-in-datacenter-smartnics.md) | OSMOSIS：在数据中心 SmartNIC 中实现多租户 |
| [ETC: An Elastic Transmission Control Using End-to-End Available Bandwidth Perception](networks-1/etc-an-elastic-transmission-control-using-end-to-end-available-bandwidth-perception.md) | ETC：基于端到端可用带宽感知的弹性传输控制 |

### Edge Computing {#edge-computing}

**中文主题：** 边缘计算 · [Session 目录](edge-computing/index.md)

| 英文标题 | 中文标题 |
| --- | --- |
| [More is Different: Prototyping and Analyzing a New Form of Edge Server with Massive Mobile SoCs](edge-computing/more-is-different-prototyping-and-analyzing-a-new-form-of-edge-server-with-massive-mobile-socs.md) | 多即是不同：一种由大量移动 SoC 构成的新型边缘服务器的原型与剖析 |
| [HiP4-UPF: Towards High-Performance Comprehensive 5G User Plane Function on P4 Programmable Switches](edge-computing/hip4-upf-towards-high-performance-comprehensive-5g-user-plane-function-on-p4-programmable-switches.md) | HiP4-UPF：面向 P4 可编程交换机的高性能全功能 5G 用户面功能 |
| [KEPC-Push: A Knowledge-Enhanced Proactive Content Push Strategy for Edge-Assisted Video Feed Streaming](edge-computing/kepc-push-a-knowledge-enhanced-proactive-content-push-strategy-for-edge-assisted-video-feed-streaming.md) | KEPC-Push：面向边缘辅助视频信息流流媒体的知识增强主动内容推送策略 |
| [High-density Mobile Cloud Gaming on Edge SoC Clusters](edge-computing/high-density-mobile-cloud-gaming-on-edge-soc-clusters.md) | 边缘 SoC 集群上的高密度移动云游戏 |

### Operating Systems 1 {#operating-systems-1}

**中文主题：** 操作系统 1 · [Session 目录](operating-systems-1/index.md)

| 英文标题 | 中文标题 |
| --- | --- |
| [Limitations and Opportunities of Modern Hardware Isolation Mechanisms](operating-systems-1/limitations-and-opportunities-of-modern-hardware-isolation-mechanisms.md) | 现代硬件隔离机制的局限与机遇 |
| [FetchBPF: Customizable Prefetching Policies in Linux with eBPF](operating-systems-1/fetchbpf-customizable-prefetching-policies-in-linux-with-ebpf.md) | FetchBPF：用 eBPF 在 Linux 中实现可定制的预取策略 |
| [Fast (Trapless) Kernel Probes Everywhere](operating-systems-1/fast-trapless-kernel-probes-everywhere.md) | 快速（无陷入）内核探针随处可用 |
| [HydraRPC: RPC in the CXL Era](operating-systems-1/hydrarpc-rpc-in-the-cxl-era.md) | HydraRPC：CXL 时代的 RPC |
| [ExtMem: Enabling Application-Aware Virtual Memory Management for Data-Intensive Applications](operating-systems-1/extmem-enabling-application-aware-virtual-memory-management-for-data-intensive-applications.md) | ExtMem：为数据密集型应用提供应用感知的虚拟内存管理 |

### Operating Systems 2 {#operating-systems-2}

**中文主题：** 操作系统 2 · [Session 目录](operating-systems-2/index.md)

| 英文标题 | 中文标题 |
| --- | --- |
| [Telescope: Telemetry for Gargantuan Memory Footprint Applications](operating-systems-2/telescope-telemetry-for-gargantuan-memory-footprint-applications.md) | Telescope：面向超大规模内存占用应用的遥测技术 |
| [An Empirical Study of Rust-for-Linux: The Success, Dissatisfaction, and Compromise](operating-systems-2/an-empirical-study-of-rust-for-linux-the-success-dissatisfaction-and-compromise.md) ★ **Best Paper** | Rust-for-Linux 的实证研究：成功、不满与妥协 |
| [Scalable and Effective Page-table and TLB management on NUMA Systems](operating-systems-2/scalable-and-effective-page-table-and-tlb-management-on-numa-systems.md) | NUMA 系统上可扩展且高效的页表与 TLB 管理 |
| [UniMem: Redesigning Disaggregated Memory within A Unified Local-Remote Memory Hierarchy](operating-systems-2/unimem-redesigning-disaggregated-memory-within-a-unified-local-remote-memory-hierarchy.md) | UniMem：在统一的本地-远程内存层次中重新设计分解式内存 |

### Correctness {#correctness}

**中文主题：** 正确性 · [Session 目录](correctness/index.md)

| 英文标题 | 中文标题 |
| --- | --- |
| [WingFuzz: Implementing Continuous Fuzzing for DBMSs](correctness/wingfuzz-implementing-continuous-fuzzing-for-dbmss.md) | WingFuzz：为 DBMS 实现持续模糊测试 |
| [Balancing Analysis Time and Bug Detection: Daily Development-friendly Bug Detection in Linux](correctness/balancing-analysis-time-and-bug-detection-daily-development-friendly-bug-detection-in-linux.md) | 平衡分析时间与缺陷检测：面向日常开发的 Linux 缺陷检测 |
| [Kivi: Verification for Cluster Management](correctness/kivi-verification-for-cluster-management.md) | Kivi：面向集群管理的验证 |
| [Monarch: A Fuzzing Framework for Distributed File Systems](correctness/monarch-a-fuzzing-framework-for-distributed-file-systems.md) | Monarch：面向分布式文件系统的模糊测试框架 |

### ML Training {#ml-training}

**中文主题：** 机器学习训练 · [Session 目录](ml-training/index.md)

| 英文标题 | 中文标题 |
| --- | --- |
| [Accelerating the Training of Large Language Models using Efficient Activation Rematerialization and Optimal Hybrid Parallelism](ml-training/accelerating-the-training-of-large-language-models-using-efficient-activation-rematerialization-and-optimal-hybrid-parallelism.md) | 使用高效激活重算与最优混合并行加速大语言模型的训练 |
| [Metis: Fast Automatic Distributed Training on Heterogeneous GPUs](ml-training/metis-fast-automatic-distributed-training-on-heterogeneous-gpus.md) | Metis：异构 GPU 上的快速自动分布式训练 |
| [FwdLLM: Efficient Federated Finetuning of Large Language Models with Perturbed Inferences](ml-training/fwdllm-efficient-federated-finetuning-of-large-language-models-with-perturbed-inferences.md) | FwdLLM：基于扰动推理的高效大语言模型联邦微调 |

### Security 1 {#security-1}

**中文主题：** 安全 1 · [Session 目录](security-1/index.md)

| 英文标题 | 中文标题 |
| --- | --- |
| [A Secure, Fast, and Resource-Efficient Serverless Platform with Function REWIND](security-1/a-secure-fast-and-resource-efficient-serverless-platform-with-function-rewind.md) | 基于函数 REWIND 的安全、快速且资源高效的无服务器平台 |
| [SimEnc: A High-Performance Similarity-Preserving Encryption Approach for Deduplication of Encrypted Docker Images](security-1/simenc-a-high-performance-similarity-preserving-encryption-approach-for-deduplication-of-encrypted-docker-images.md) | SimEnc：面向加密 Docker 镜像去重的高性能保相似性加密方法 |
| [mmTLS: Scaling the Performance of Encrypted Network Traffic Inspection](security-1/mmtls-scaling-the-performance-of-encrypted-network-traffic-inspection.md) | mmTLS：扩展加密网络流量检测的性能 |

### ML-System Co-Design {#ml-system-co-design}

**中文主题：** 机器学习与系统协同设计 · [Session 目录](ml-system-co-design/index.md)

| 英文标题 | 中文标题 |
| --- | --- |
| [Pecan: Cost-Efficient ML Data Preprocessing with Automatic Transformation Ordering and Hybrid Placement](ml-system-co-design/pecan-cost-efficient-ml-data-preprocessing-with-automatic-transformation-ordering-and-hybrid-placement.md) | Pecan：具备自动变换排序与混合放置的低成本 ML 数据预处理 |
| [OPER: Optimality-Guided Embedding Table Parallelization for Large-scale Recommendation Model](ml-system-co-design/oper-optimality-guided-embedding-table-parallelization-for-large-scale-recommendation-model.md) | OPER：面向大规模推荐模型的最优性引导嵌入表并行化 |
| [MAGPY: Compiling Eager Mode DNN Programs by Monitoring Execution States](ml-system-co-design/magpy-compiling-eager-mode-dnn-programs-by-monitoring-execution-states.md) | MAGPY：通过监控执行状态编译 eager 模式的 DNN 程序 |
| [Quant-LLM: Accelerating the Serving of Large Language Models via FP6-Centric Algorithm-System Co-Design on Modern GPUs](ml-system-co-design/quant-llm-accelerating-the-serving-of-large-language-models-via-fp6-centric-algorithm-system-co-design-on-modern-gpus.md) | Quant-LLM：在现代 GPU 上通过以 FP6 为中心的算法-系统协同设计加速大语言模型服务 |

### Networks 2 {#networks-2}

**中文主题：** 网络 2 · [Session 目录](networks-2/index.md)

| 英文标题 | 中文标题 |
| --- | --- |
| [QDSR: Accelerating Layer-7 Load Balancing by Direct Server Return with QUIC](networks-2/qdsr-accelerating-layer-7-load-balancing-by-direct-server-return-with-quic.md) | QDSR：用 QUIC 的直接服务器返回加速七层负载均衡 |
| [Evaluating Chiplet-based Large-Scale Interconnection Networks via Cycle-Accurate Packet-Parallel Simulation](networks-2/evaluating-chiplet-based-large-scale-interconnection-networks-via-cycle-accurate-packet-parallel-simulation.md) | 通过周期精确的包并行仿真评估基于 chiplet 的大规模互连网络 |
| [Config-Snob: Tuning for the Best Configurations of Networking Protocol Stack](networks-2/config-snob-tuning-for-the-best-configurations-of-networking-protocol-stack.md) | Config-Snob：调优以获得网络协议栈的最佳配置 |
| [Conspirator: SmartNIC-Aided Control Plane for Distributed ML Workloads](networks-2/conspirator-smartnic-aided-control-plane-for-distributed-ml-workloads.md) | Conspirator：面向分布式 ML 负载的 SmartNIC 辅助控制平面 |

### Memory {#memory}

**中文主题：** 内存 · [Session 目录](memory/index.md)

| 英文标题 | 中文标题 |
| --- | --- |
| [FBMM: Making Memory Management Extensible With Filesystems](memory/fbmm-making-memory-management-extensible-with-filesystems.md) | FBMM：用文件系统让内存管理变得可扩展 |
| [Mangosteen: Fast Transparent Durability for Linearizable Applications using NVM](memory/mangosteen-fast-transparent-durability-for-linearizable-applications-using-nvm.md) | Mangosteen：使用 NVM 为线性一致应用提供快速透明的持久性 |
| [FlexMem: Adaptive Page Profiling and Migration for Tiered Memory](memory/flexmem-adaptive-page-profiling-and-migration-for-tiered-memory.md) | FlexMem：面向分层内存的自适应页面剖析与迁移 |

### Reliability {#reliability}

**中文主题：** 可靠性 · [Session 目录](reliability/index.md)

| 英文标题 | 中文标题 |
| --- | --- |
| [SuperBench: Improving Cloud AI Infrastructure Reliability with Proactive Validation](reliability/superbench-improving-cloud-ai-infrastructure-reliability-with-proactive-validation.md) ★ **Best Paper** | SuperBench：通过主动验证提升云 AI 基础设施可靠性 |
| [Removing Obstacles before Breaking Through the Memory Wall: A Close Look at HBM Errors in the Field](reliability/removing-obstacles-before-breaking-through-the-memory-wall-a-close-look-at-hbm-errors-in-the-field.md) | 突破内存墙之前先扫除障碍：深入考察实际生产中的 HBM 错误 |
| [MSFRD: Mutation Similarity based SSD Failure Rating and Diagnosis for Complex and Volatile Production Environments](reliability/msfrd-mutation-similarity-based-ssd-failure-rating-and-diagnosis-for-complex-and-volatile-production-environments.md) | MSFRD：面向复杂多变生产环境的基于突变相似性的 SSD 故障评级与诊断 |

### Deployed Systems {#deployed-systems}

**中文主题：** 已部署系统 · [Session 目录](deployed-systems/index.md)

| 英文标题 | 中文标题 |
| --- | --- |
| [Diagnosing Application-network Anomalies for Millions of IPs in Production Clouds](deployed-systems/diagnosing-application-network-anomalies-for-millions-of-ips-in-production-clouds.md) | 诊断生产云中数百万 IP 的应用网络异常 |
| [Data Caching for Enterprise-Grade Petabyte-Scale OLAP](deployed-systems/data-caching-for-enterprise-grade-petabyte-scale-olap.md) | 面向企业级 PB 级 OLAP 的数据缓存 |
| [Full Lifecycle Data Analysis on a Large-scale and Leadership Supercomputer: What Can We Learn from It?](deployed-systems/full-lifecycle-data-analysis-on-a-large-scale-and-leadership-supercomputer-what-can-we-learn-from-it.md) | 大规模领导级超级计算机上的全生命周期数据分析：我们能从中学习什么？ |

### Wide Area Network {#wide-area-network}

**中文主题：** 广域网 · [Session 目录](wide-area-network/index.md)

| 英文标题 | 中文标题 |
| --- | --- |
| [Panorama: Optimizing Internet-scale Users’ Routes from End to End](wide-area-network/panorama-optimizing-internet-scale-users-routes-from-end-to-end.md) | Panorama：端到端优化互联网规模用户的路由 |
| [Enhancing Resource Management of the World's Largest PCDN System for On-Demand Video Streaming](wide-area-network/enhancing-resource-management-of-the-world-s-largest-pcdn-system-for-on-demand-video-streaming.md) | 提升全球最大 PCDN 系统面向点播视频流的资源管理 |
| [TileClipper: Lightweight Selection of Regions of Interest from Videos for Traffic Surveillance](wide-area-network/tileclipper-lightweight-selection-of-regions-of-interest-from-videos-for-traffic-surveillance.md) | TileClipper：面向交通监控的轻量级视频感兴趣区域选择 |

### Virtualization {#virtualization}

**中文主题：** 虚拟化 · [Session 目录](virtualization/index.md)

| 英文标题 | 中文标题 |
| --- | --- |
| [Expeditious High-Concurrency MicroVM SnapStart in Persistent Memory with an Augmented Hypervisor](virtualization/expeditious-high-concurrency-microvm-snapstart-in-persistent-memory-with-an-augmented-hypervisor.md) | 在持久内存中借助增强型 hypervisor 实现快速高并发 microVM SnapStart |
| [Taming Hot Bloat Under Virtualization with HUGESCOPE](virtualization/taming-hot-bloat-under-virtualization-with-hugescope.md) | 用 HUGESCOPE 驯服虚拟化下的热点膨胀 |
| [CrossMapping: Harmonizing Memory Consistency in Cross-ISA Binary Translation](virtualization/crossmapping-harmonizing-memory-consistency-in-cross-isa-binary-translation.md) | CrossMapping：在跨 ISA 二进制翻译中协调内存一致性 |

### Security 2 {#security-2}

**中文主题：** 安全 2 · [Session 目录](security-2/index.md)

| 英文标题 | 中文标题 |
| --- | --- |
| [Efficient Decentralized Federated Singular Vector Decomposition](security-2/efficient-decentralized-federated-singular-vector-decomposition.md) | 高效的去中心化联邦奇异向量分解 |
| [Models on the Move: Towards Feasible Embedded AI for Intrusion Detection on Vehicular CAN Bus](security-2/models-on-the-move-towards-feasible-embedded-ai-for-intrusion-detection-on-vehicular-can-bus.md) | 移动中的模型：面向车载 CAN 总线入侵检测的可行嵌入式 AI |
| [CPC: Flexible, Secure, and Efficient CVM Maintenance with Confidential Procedure Calls](security-2/cpc-flexible-secure-and-efficient-cvm-maintenance-with-confidential-procedure-calls.md) | CPC：以机密过程调用实现灵活、安全、高效的 CVM 维护 |

### Storage 2 {#storage-2}

**中文主题：** 存储 2 · [Session 目录](storage-2/index.md)

| 英文标题 | 中文标题 |
| --- | --- |
| [RL-Watchdog: A Fast and Predictable SSD Liveness Watchdog on Storage Systems](storage-2/rl-watchdog-a-fast-and-predictable-ssd-liveness-watchdog-on-storage-systems.md) | RL-Watchdog：存储系统上快速且可预测的 SSD 存活看门狗 |
| [Exploit both SMART Attributes and NAND Flash Wear Characteristics to Effectively Forecast SSD-based Storage Failures in Clusters](storage-2/exploit-both-smart-attributes-and-nand-flash-wear-characteristics-to-effectively-forecast-ssd-based-storage-failures-in-clusters.md) | 结合 SMART 属性与 NAND 闪存磨损特征有效预测集群中基于 SSD 的存储故障 |
| [StreamCache: Revisiting Page Cache for File Scanning on Fast Storage Devices](storage-2/streamcache-revisiting-page-cache-for-file-scanning-on-fast-storage-devices.md) | StreamCache：为快速存储设备上的文件扫描重新审视页缓存 |
| [Scalable Billion-point Approximate Nearest Neighbor Search Using SmartSSDs](storage-2/scalable-billion-point-approximate-nearest-neighbor-search-using-smartssds.md) | 使用 SmartSSD 的可扩展十亿点近似最近邻搜索 |

### Hardware {#hardware}

**中文主题：** 硬件 · [Session 目录](hardware/index.md)

| 英文标题 | 中文标题 |
| --- | --- |
| [gVulkan: Scalable GPU Pooling for Pixel-Grained Rendering in Ray Tracing](hardware/gvulkan-scalable-gpu-pooling-for-pixel-grained-rendering-in-ray-tracing.md) | gVulkan：面向光线追踪中像素粒度渲染的可扩展 GPU 池化 |
| [vFPIO: A Virtual I/O Abstraction for FPGA-accelerated I/O Devices](hardware/vfpio-a-virtual-i-o-abstraction-for-fpga-accelerated-i-o-devices.md) | vFPIO：面向 FPGA 加速 I/O 设备的虚拟 I/O 抽象 |
| [ScalaCache: Scalable User-Space Page Cache Management with Software-Hardware Coordination](hardware/scalacache-scalable-user-space-page-cache-management-with-software-hardware-coordination.md) | ScalaCache：软硬件协同的可扩展用户态页缓存管理 |
| [Centimani: Enabling Fast AI Accelerator Selection for DNN Training with a Novel Performance Predictor](hardware/centimani-enabling-fast-ai-accelerator-selection-for-dnn-training-with-a-novel-performance-predictor.md) | Centimani：借助新颖性能预测器实现 DNN 训练的快速 AI 加速器选型 |

### Potpourri {#potpourri}

**中文主题：** 综合专题 · [Session 目录](potpourri/index.md)

| 英文标题 | 中文标题 |
| --- | --- |
| [A Difference World: High-performance, NVM-invariant, Software-only Intermittent Computation](potpourri/a-difference-world-high-performance-nvm-invariant-software-only-intermittent-computation.md) | 差分世界：高性能、NVM 无关的纯软件间歇计算 |
| [Efficient Large Graph Processing with Chunk-Based Graph Representation Model](potpourri/efficient-large-graph-processing-with-chunk-based-graph-representation-model.md) | 基于块图表示模型的高效大图处理 |
| [SlimArchive: A Lightweight Architecture for Ethereum Archive Nodes](potpourri/slimarchive-a-lightweight-architecture-for-ethereum-archive-nodes.md) | SlimArchive：面向以太坊归档节点的轻量级架构 |
| [Every Mapping Counts in Large Amounts: Folio Accounting](potpourri/every-mapping-counts-in-large-amounts-folio-accounting.md) | 大量映射每一次都重要：folio 记账 |

[返回页面顶部](#session-nav) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
