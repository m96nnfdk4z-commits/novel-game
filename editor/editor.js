// エディターの基本機能

const Editor = {
    currentSceneId: null,
    scenes: [],

    init() {
        this.load();

        if (this.scenes.length === 0) {
            this.createScene();
        }

        this.renderSceneList();
        this.selectScene(this.scenes[0].id);
        console.log("Novel Editor initialized");
    },

    createScene() {
        const scene = {
            id: Date.now(),
            title: "新しいシーン",
            text: "",
            commands: []
        };

        this.scenes.push(scene);
        this.save();
        this.renderSceneList();
        this.selectScene(scene.id);
    },

    renderSceneList() {
        const list = document.getElementById("scene-list");
        if (!list) return;

        list.innerHTML = "";

        this.scenes.forEach(scene => {
            const button = document.createElement("button");

            button.textContent = scene.title;
            button.style.display = "block";
            button.style.width = "100%";
            button.style.marginTop = "8px";

            button.onclick = () => {
                this.selectScene(scene.id);
            };

            list.appendChild(button);
        });
    },

    selectScene(id) {
        const scene = this.scenes.find(s => s.id === id);
        if (!scene) return;

        this.currentSceneId = id;

        document.getElementById("scene-title").value =
            scene.title;

        document.getElementById("scene-text").value =
            scene.text || "";
    },

  updateScene() {
    const scene = this.scenes.find(
        s => s.id === this.currentSceneId
    );

    if (!scene) return;

    scene.title =
        document.getElementById("scene-title").value;

    scene.text =
        document.getElementById("scene-text").value;

    // プレビューを更新
    document.getElementById("preview-scene-title").textContent =
        scene.title;

    document.getElementById("preview-scene-text").textContent =
        scene.text;

    this.save();
    this.renderSceneList();

    alert("シーンを保存しました！");
},

    save() {
        localStorage.setItem(
            "novel_editor_scenes",
            JSON.stringify(this.scenes)
        );
    },

    load() {
        const data = localStorage.getItem(
            "novel_editor_scenes"
        );

        if (data) {
            this.scenes = JSON.parse(data);
        }
    }
};

window.Editor = Editor;
Editor.init();