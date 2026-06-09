const path = require('path');
const { VueLoaderPlugin } = require('vue-loader');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = (env, argv) => {
  const isProd = argv.mode === 'production';

  return {
    entry: './src/main.ts',
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: isProd ? 'js/[name].[contenthash:8].js' : 'js/[name].js',
      clean: true,
      publicPath: '/',
    },
    resolve: {
      extensions: ['.ts', '.js', '.vue', '.json'],
      alias: {
        '@': path.resolve(__dirname, 'src'),
      },
    },
    module: {
      rules: [
        {
          test: /\.vue$/,
          loader: 'vue-loader',
        },
        {
          test: /\.ts$/,
          loader: 'ts-loader',
          exclude: /node_modules/,
          options: {
            // Let vue-loader's <script lang="ts"> blocks flow through ts-loader.
            appendTsSuffixTo: [/\.vue$/],
            // Type-checking is handled by the `typecheck` script (vue-tsc).
            transpileOnly: true,
          },
        },
        {
          test: /\.css$/,
          use: ['vue-style-loader', 'css-loader'],
        },
        {
          test: /\.s[ac]ss$/,
          use: [
            'vue-style-loader',
            'css-loader',
            {
              loader: 'sass-loader',
              options: {
                // Inject shared variables & mixins into every SCSS block.
                additionalData: '@use "variables" as *; @use "mixins" as *;',
                sassOptions: {
                  loadPaths: [path.resolve(__dirname, 'src/styles')],
                },
              },
            },
          ],
        },
        {
          test: /\.(png|jpe?g|gif|svg|woff2?|eot|ttf)$/i,
          type: 'asset',
        },
      ],
    },
    plugins: [
      new VueLoaderPlugin(),
      new HtmlWebpackPlugin({
        template: './public/index.html',
      }),
    ],
    devServer: {
      static: path.resolve(__dirname, 'public'),
      port: 8080,
      hot: true,
      open: true,
      historyApiFallback: true,
    },
    optimization: {
      // Split vendor (node_modules) into its own long-cacheable chunk.
      splitChunks: {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            priority: -10,
          },
        },
      },
      runtimeChunk: 'single',
    },
    devtool: isProd ? false : 'eval-cheap-module-source-map',
  };
};
