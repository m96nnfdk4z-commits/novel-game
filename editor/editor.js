// エディターの基本機能

const Editor = {
    currentScenario: null,
    scenes: [],

    init() {
        console.log("Novel Editor initialized");
    },

    createScene() {
        const scene = {
            id: Date.now(),
            title: "新しいシーン",
            commands: []
        };

        this.scenes.push(scene);
        return scene;
    },

    save() {
        localStorage.setItem(
            "novel_editor_scenes",
            JSON.stringify(this.scenes)
        );
    },

    load() {
        const data = localStorage.getItem("novel_editor_scenes");

        if (data) {
            this.scenes = JSON.parse(data);
        }
    }
};

window.Editor = Editor;