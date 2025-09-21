const path = require('path');

module.exports = {
  mode: 'production',
  entry: {
    task_0: './task_0/js/main.ts',
    task_1: './task_1/js/main.ts',
    task_2: './task_2/js/main.ts',
    task_3: './task_3/js/main.ts',
    task_4: './task_4/js/main.ts',
    task_5: './task_5/js/main.ts'
  },
  output: {
    filename: '[name].bundle.js',
    path: path.resolve(__dirname, 'dist'),
    clean: true
  },
  resolve: {
    extensions: ['.ts', '.js']
  },
  module: {
    rules: [
      { test: /\.ts$/, use: 'ts-loader', exclude: /node_modules/ }
    ]
  }
};
