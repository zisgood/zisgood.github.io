import {sidebar} from "vuepress-theme-hope";

export default sidebar({
    "/": [
        {
            text: "技术文档",
            icon: "laptop-code",
            prefix: "technical/",
            children: [
                {
                    text: "计算机基础",
                    icon: "icon-park:computer",
                    prefix: "computer/",
                    collapsible: true,
                    expanded: false,
                    children: [
                        {
                            text: "数据结构",
                            icon: "icon-park:tree-list",
                            prefix: "data-structure/",
                            collapsible: true,
                            expanded: false,
                            children: [
                                "data-structure",
                            ]
                        },
                    ]
                },
                {
                    text: "错误处理",
                    icon: "icon-park:error",
                    prefix: "error/",
                    collapsible: true,
                    expanded: false,
                    children: [
                        "git",
                    ]
                },
                {
                    text: "JVM",
                    icon: "icon-park:coffee-machine",
                    prefix: "jvm/",
                    collapsible: true,
                    expanded: false,
                    children: [
                        "openjdk_download",
                    ]
                },
                {
                    text: "学习路线图",
                    icon: "icon-park:map-road",
                    prefix: "learning-roadmap/",
                    collapsible: true,
                    expanded: false,
                    children: [
                        "frontend",
                        "go",
                        "python",
                    ]
                },
                "build_web",
            ],
        },
        {
            text: "官方文档|个人博客",
            icon: "icon-park:document-folder",
            prefix: "official/",
            children: [
                "document",
                "blog",
                "links",
            ],
        },
        {
            text: "pdf书籍",
            icon: "icon-park:file-pdf",
            prefix: "pdf/",
            children: [
                "pdf1",
            ],
        },
    ],
});
