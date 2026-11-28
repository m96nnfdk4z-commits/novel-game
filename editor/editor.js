// エディターの基本機能

const Editor = {
    currentScenario: null,
    scenes: [],

    init() {
        this.load();
        this.renderSceneList();
        console.log("Novel Editor initialized");
    },

    createScene() {
        const scene = {
            id: Date.now(),
            title: "新しいシーン",
            commands: []
        };

        this.scenes.push(scene);
        this.renderSceneList();
        this.save();
    },

    renderSceneList() {
        const list = document.getElementById("scene-list");

        if (!list) return;

        list.innerHTML = "";

        this.scenes.forEach((scene) => {
            const button = document.createElement("button");
            button.textContent = scene.title;
            button.style.display = "block";
            button.style.width = "100%";
            button.style.marginTop = "8px";

            list.appendChild(button);
        });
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
Editor.init();