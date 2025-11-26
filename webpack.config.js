const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
    mode: 'development',

    entry: {
        main: './src/index.js',
        // Puedes agregar más puntos de entrada aquí
        // admin: './src/admin.js',
    },

    output: {
        filename: 'js/[name].[contenthash].js',
        path: path.resolve(__dirname, 'dist'),
        clean: true,
        assetModuleFilename: 'assets/[hash][ext][query]'
    },

    module: {
        rules: [
            // CSS
            {
                test: /\.css$/i,
                use: ['style-loader', 'css-loader'],
            },

            // Imágenes
            {
                test: /\.(png|svg|jpg|jpeg|gif|webp|avif)$/i,
                type: 'asset/resource',
                generator: {
                    filename: 'images/[hash][ext][query]'
                }
            },

            // Fuentes
            {
                test: /\.(woff|woff2|eot|ttf|otf)$/i,
                type: 'asset/resource',
                generator: {
                    filename: 'fonts/[hash][ext][query]'
                }
            },

            // Archivos JSON (para datos)
            {
                test: /\.json$/i,
                type: 'asset/resource',
                generator: {
                    filename: 'data/[hash][ext][query]'
                }
            }
        ],
    },

    plugins: [
        new HtmlWebpackPlugin({
            template: './src/index.html',
            title: 'Mi Proyecto Odin',
            description: 'Un proyecto increíble creado con esta plantilla',
            templateParameters: {
                // Variables adicionales para el template
                author: 'Ayfos',
                year: new Date().getFullYear()
            },
            minify: {
                removeComments: true,
                collapseWhitespace: true,
                removeRedundantAttributes: true,
                useShortDoctype: true,
                removeEmptyAttributes: true,
                removeStyleLinkTypeAttributes: true,
                keepClosingSlash: true,
                minifyJS: true,
                minifyCSS: true,
                minifyURLs: true,
            },
        }),
    ],

    devServer: {
        static: {
            directory: path.join(__dirname, 'dist'),
        },
        port: 3000,
        open: true,
        hot: true,
        liveReload: true,
        historyApiFallback: true, // Importante para SPAs
    },

    devtool: 'eval-source-map',

    optimization: {
        splitChunks: {
            chunks: 'all',
            cacheGroups: {
                vendor: {
                    test: /[\\/]node_modules[\\/]/,
                    name: 'vendors',
                    chunks: 'all',
                },
            },
        },
    },

    // Resolución de imports
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'src'),
            '@styles': path.resolve(__dirname, 'src/styles'),
            '@modules': path.resolve(__dirname, 'src/modules'),
            '@assets': path.resolve(__dirname, 'src/assets'),
            '@utils': path.resolve(__dirname, 'src/utils'),
        },
        extensions: ['.js', '.json'],
    },
};