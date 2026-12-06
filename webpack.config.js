var path = require('path');
var TerserPlugin = require('terser-webpack-plugin');

module.exports = {

  mode: 'production',

  // Two builds of the same entry: a readable one and a minified one.
  entry: {
    'calendar-heatmap': './src/index.js',
    'calendar-heatmap.min': './src/index.js',
  },

  externals: {
    'react': {
      root: 'React',
      commonjs2: 'react',
      commonjs: 'react',
      amd: 'react',
      umd: 'react',
    },
    'moment': 'moment',
    'd3': 'd3',
  },

  output: {
    filename: '[name].js',
    chunkFilename: '[id].chunk.js',
    path: path.resolve(__dirname, 'dist'),
    publicPath: '/',
    library: {
      name: 'CalendarHeatmap',
      type: 'umd',
      export: 'default',
    },
    globalObject: 'this',
  },

  devtool: 'source-map',

  optimization: {
    minimize: true,
    minimizer: [
      new TerserPlugin({
        include: /\.min\.js$/,
        extractComments: false,
      }),
    ],
  },

  module: {
    rules: [
      {
        test: /\.js?$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env', '@babel/preset-react'],
          },
        },
      }, {
        test: /\.css$/,
        // The component reads its class names from the stylesheet
        // (styles.heatmapTooltip and so on), so the CSS is loaded as a module.
        // '[local]' keeps the class names exactly as written.
        use: [
          'style-loader',
          {
            loader: 'css-loader',
            options: {
              modules: {
                namedExport: false,
                exportLocalsConvention: 'as-is',
                localIdentName: '[local]',
              },
            },
          },
        ],
      },
    ],
  },

};
