---
title: MambaIRv2 图像修复
summary: 微调 MambaIRv2 模型做图像修复，给灰度图自动上色。
year: 2025
tags: [计算机视觉, 深度学习]
featured: true
order: 1
url: https://github.com/Jipeng02/PatternAnalysis-2025/tree/topic-recognition/recognition/s4839921_mamba
repo: https://github.com/Jipeng02/PatternAnalysis-2025/tree/topic-recognition/recognition/s4839921_mamba
---

## 背景

昆士兰大学模式分析课程（Pattern Analysis）的真实场景案例研究：输入低质量或灰度图像，输出修复后的彩色图像。

## 我做了什么

- 调研 Mamba 架构在图像修复方向的应用，选定 MambaIRv2 作为基础模型
- 在图像数据上微调模型，完成灰度图自动上色等修复任务
- 对比微调前后的修复效果，记录实验过程

## 结果

模型能从灰度输入还原出自然的彩色结果。代码和实验记录都在 GitHub 仓库里。
