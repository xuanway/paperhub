---
title: "Morphling: A Throughput-Maximized TFHE-based Accelerator using Transform-domain Reuse"
description: "HPCA 2024 · Security"
tags:
  - "HPCA2024"
  - "Security"
---

# Morphling: A Throughput-Maximized TFHE-based Accelerator using Transform-domain Reuse

**作者：** Prasetiyo, Adiwena Putra, Joo-Young Kim（Korea Advanced Institute of Science and Technology）

**会议：** HPCA 2024，pp. 249–262；[DOI](https://doi.org/10.1109/HPCA57654.2024.00028)

---

## 中文标题

Morphling：利用变换域复用的吞吐最大化 TFHE 加速器

## 英文摘要

Fully Homomorphic Encryption (FHE) has become an increasingly important aspect in modern computing, particularly in preserving privacy in cloud computing by enabling computation directly on encrypted data. Despite its potential, FHE generally poses major computational challenges, including huge computational and memory requirements. The bootstrapping operation, which is essential particularly in Torus-FHE (TFHE) scheme, involves intensive computations characterized by an enormous number of polynomial multiplications. For instance, performing a single bootstrapping at the 128-bit security level requires more than 10,000 polynomial multiplications. Our in-depth analysis reveals that domain-transform operations, i.e., Fast Fourier Transform (FFT), contribute up to 88% of these operations, which is the bottleneck of the TFHE system. To address these challenges, we propose Morphling, an accelerator architecture that combines the 2D systolic array and strategic use of transform-domain reuse in order to reduce the overhead of domain-transform in TFHE. This novel approach effectively reduces the number of required domain-transform operations by up to 83.3%, allowing more computational cores in a given die area. In addition, we optimize its microarchitecture design for end-to-end TFHE operation, such as merge-split pipelined-FFT for efficient domain-transform operation, double-pointer method for high-throughput polynomial rotation, and specialized buffer design. Furthermore, we introduce custom instructions for tiling, batching, and scheduling of multiple ciphertext operations. This facilitates software-hardware co-optimization, effectively mapping high-level applications such as XGBoost classifier, Neural-Network, and VGG-9. As a result, Morphling, with four 2D systolic arrays and four vector units with domain-transform reuse, takes 74.79 mm² die area and 53.00 W power consumption in 28nm process. It achieves a throughput of up to 147,615 bootstrappings per second, demonstrating improvements of 3440× over the CPU, 143× over the GPU, and 14.7× over the state-of-the-art TFHE accelerator. It can run various deep learning models with sub-second latency.

## 中文摘要

全同态加密（FHE）在现代计算中日益重要，尤其是在云计算中通过直接在加密数据上计算来保护隐私。尽管潜力巨大，FHE 通常面临重大计算挑战，包括庞大的计算与内存需求。自举（bootstrapping）操作——在 Torus-FHE（TFHE）方案中尤为关键——包含大量多项式乘法为特征的密集计算。例如，在 128 比特安全级别下执行一次自举需要超过 10,000 次多项式乘法。我们的深入分析表明，域变换操作（即快速傅里叶变换 FFT）占其中最高 88%，正是 TFHE 系统的瓶颈。为应对这些挑战，我们提出 Morphling——一种将二维脉动阵列与变换域复用策略相结合的加速器架构，以降低 TFHE 中域变换的开销。这一新颖途径将所需的域变换操作数量最多减少 83.3%，从而可在给定裸片面积内布置更多计算核心。此外，我们针对端到端 TFHE 操作优化了微架构设计，包括用于高效域变换的合并—分裂流水线 FFT、用于高吞吐多项式旋转的双指针方法以及专用缓冲设计。我们还引入用于多密文操作分块、批处理与调度的定制指令，促进软硬件协同优化，有效映射 XGBoost 分类器、神经网络与 VGG-9 等高层应用。最终，配置四个二维脉动阵列与四个带变换域复用的向量单元的 Morphling，在 28nm 工艺下占用 74.79 mm² 裸片面积、功耗 53.00 W，吞吐高达每秒 147,615 次自举，相比 CPU 提升 3440×、相比 GPU 提升 143×、相比最先进的 TFHE 加速器提升 14.7×。它能够以亚秒级时延运行多种深度学习模型。

## 英文关键词

Fully Homomorphic Encryption; TFHE; Transform-domain Reuse; TFHE Accelerator; Bootstrapping

## 中文关键词

全同态加密；TFHE；变换域复用；TFHE 加速器；自举

[返回 Session 2B](index.md) · [HPCA 2024 主页](../index.md)
