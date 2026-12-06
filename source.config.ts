import { defineConfig } from 'fumadocs-mdx/config';
import { remarkSteps } from 'fumadocs-core/mdx-plugins/remark-steps';

// 标题写成 `1. 标题` 或 `标题 [step]` 时由 remark-steps 生成
// fd-steps / fd-step 结构，样式来自 fumadocs-ui/css 的 @utility 定义
export default defineConfig({
  mdxOptions: {
    remarkPlugins: [remarkSteps],
  },
});
