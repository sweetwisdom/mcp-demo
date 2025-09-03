import typescript from '@rollup/plugin-typescript';
import { nodeResolve } from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import copy from 'rollup-plugin-copy';

export default {
  input: 'src/main/index.ts',
  output: [
    {
      file: 'dist/index.cjs',
      format: 'cjs',
      sourcemap: false
    },
    {
      file: 'dist/index.mjs',
      format: 'esm',
      sourcemap: false
    }
  ],
  plugins: [
    nodeResolve(),
    commonjs(),
    typescript({ 
      tsconfig: './tsconfig.json',
      sourceMap: false
    }),
    copy({
      targets: [
        { 
          src: 'src/resources', 
          dest: 'dist' 
        }
      ]
    })
  ],
  external: [
    '@modelcontextprotocol/sdk',
    'zod'
  ]
};
