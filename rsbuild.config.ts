import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginSvgr } from '@rsbuild/plugin-svgr';
import path from 'path';

export default defineConfig({
    plugins: [
        pluginReact(),
        pluginSvgr({
            svgrOptions: {
                exportType: 'default',
            },
        }),
    ],
    tools: {
        rspack: {
            resolve: {
                extensions: ['.tsx', '.ts', '.jsx', '.js', '.json', '.svg'],
                alias: {
                    '@': path.resolve(__dirname, 'src'),
                },
            },
        },
    },
});

// export default defineConfig({
//   // 入口配置，指定应用的主入口
//   source: {
//     entry: {
//       main: './src/index.tsx', // 你的入口文件
//     },
//   },

//   // 输出配置，控制打包目录和文件名
//   output: {
//     distPath: {
//       root: './dist', // 打包输出目录
//     },
//     cleanDistPath: true, // 每次打包清空 dist
//   },

//   // 开发服务器配置
//   server: {
//     port: 3000, // 启动端口
//     open: true, // 启动后自动打开浏览器
//     proxy: {
//       "/api": "http://localhost:8080",
//     },
//   },
// });
