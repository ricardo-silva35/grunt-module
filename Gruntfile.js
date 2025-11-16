module.exports = function(grunt) {
    grunt.initConfig({
        pkg: grunt.file.readJSON("package.json"),

        less: {
            development: {
                files: {
                    './assets/dev/main-style/main-style.css': './src/css/main-style.less'
                }
            },

            production: {
                options: {
                    compress: true,
                },

                files: {
                    './dist/main-style/main-style.min.css': './src/css/main-style.less'
                }
            }
        },

        watch: {
            less: {
                files: ["src/css/**/*.less"],
                tasks: ["less:development"]
            },

            html: {
                files: ["./index.html"],
                tasks: ["replace:dev"]
            } 
        },

        replace: {
            dev: {
                options: {
                    patterns: [
                        {
                            match: 'CSS_ADDRESS_STYLE',
                            replacement: './main-style/main-style.css'
                        },

                        {
                            match: 'SCRIPT_ADDRESS_JS',
                            replacement: './src/js-grunt/main-script.js'
                        }
                    ]
                }
            },

            files: [
                {
                    expand: true,
                    flatten: true,
                    src: ['/index.html'],
                    dest: './assets/dev/main-style/'
                }
            ],

            dist: {
                options: {
                    patterns: [
                        {
                            match: 'CSS_ADDRESS_STYLE',
                            replacement: './main-style/main-style.min.css'
                        },

                        {
                            match: 'SCRIPT_ADDRESS_JS',
                            replacement: './main-script/main.min.js'
                        }
                    ]
                }
            },

            files: [
                {
                    expand: true,
                    flatten: true,
                    src: ['./build-temp/index.html'],
                    dest: './dist/'
                }
            ]
        },

        htmlmin: {
            dist: {
                options: {
                    removeComments: true,
                    collapseWhitepace: true
                },
                
                files: {
                    'build-temp/index.html': 'index.html'
                }
            }
        },

        clean: ["build-temp"],

        uglify: {
            target: {
                files: {
                    "./dist/main-script/main.min.js": "./src/js-grunt/main-script.js"
                }
            }
        }
        // sass: {
        //     dist: {
        //         options: {
        //             style: "compressed"
        //         },
        //         files: {
        //             './assets/main-grunt-sass.css': './src/js-grunt/main-grunt-sass.scss'
        //         }
        //     }
        // }
    })

    // grunt.registerTask("hi_grunt", function () {
    //     const all_done = this.async();
    //     setTimeout(function () {
    //         console.log("Hi Grunt do Capeta!");
    //         all_done();
    //     }, 4000);
    // })

    // grunt.loadNpmTasks("grunt-contrib-sass");
    grunt.loadNpmTasks("grunt-contrib-less");
    grunt.loadNpmTasks('grunt-contrib-clean');
    grunt.loadNpmTasks("grunt-contrib-htmlmin");
    grunt.loadNpmTasks("grunt-replace");
    grunt.loadNpmTasks("grunt-contrib-watch");
    grunt.loadNpmTasks("grunt-contrib-uglify");


    grunt.registerTask("default", ["watch"]);
    grunt.registerTask("build", ["less:production", "htmlmin:dist", "replace:dist", "clean", "uglify"]);
}