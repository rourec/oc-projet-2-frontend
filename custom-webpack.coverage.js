const path = require('path');

module.exports = {
  module: {
    rules: [
      {
        test: /\.(ts|js)$/,
        include: path.join(__dirname, 'src/app'),
        exclude: [
          /\.spec\.ts$/,
          /node_modules/
        ],
        enforce: 'post',
        use: {
          loader: '@jsdevtools/coverage-istanbul-loader',
          options: {
            esModules: true
          }
        }
      }
    ]
  }
};
