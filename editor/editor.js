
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
            background: "",
            character: "",
            characterSize: 90,
            characterX: 50,
            characterY: 100,
            commands: []
        };

        this.scenes.push(scene);
        this.save();
        this.renderSceneList();
        this.selectScene(scene.id);
    },

    duplicateScene(id) {
        const original = this.scenes.find(
            scene => scene.id === id
        );

        if (!original) return;

        const copy = {
            ...original,
            id: Date.now(),
            title: original.title + "（コピー）"
        };

        const index = this.scenes.findIndex(
            scene => scene.id === id
        );

        this.scenes.splice(index + 1, 0, copy);

        this.save();
        this.renderSceneList();
        this.selectScene(copy.id);
    },

    renderSceneList() {
        const list = document.getElementById("scene-list");
        if (!list) return;

        list.innerHTML = "";

        this.scenes.forEach(scene => {
            const container = document.createElement("div");
            container.style.display = "flex";
            container.style.gap = "6px";
            container.style.marginTop = "8px";

            const button = document.createElement("button");
            button.textContent = scene.title;
            button.style.flex = "1";
            button.dataset.sceneId = scene.id;
            if (String(scene.id) === String(this.currentSceneId)) {
    button.style.background = "#2563eb";
    button.style.border = "2px solid #93c5fd";
    button.style.color = "white";
    button.style.fontWeight = "bold";
}

            button.onclick = () => {
                this.selectScene(scene.id);
            };

            const upButton = document.createElement("button");
            upButton.textContent = "↑";
            upButton.style.width = "55px";
            upButton.style.flex = "0 0 55px";
            upButton.onclick = () => {
                this.moveScene(scene.id, -1);
            };

            const downButton = document.createElement("button");
            downButton.textContent = "↓";
            downButton.style.width = "55px";
            downButton.style.flex = "0 0 55px";
            downButton.onclick = () => {
                this.moveScene(scene.id, 1);
            };
            const duplicateButton = document.createElement("button");
            duplicateButton.textContent = "複製";
            duplicateButton.style.width = "55px";
            duplicateButton.style.flex = "0 0 55px";
            duplicateButton.onclick = () => {
                this.duplicateScene(scene.id);
            };
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "削除";
            deleteButton.style.background = "#8b3030";
            deleteButton.style.color = "white";
            deleteButton.style.flex = "0 0 55px";
            deleteButton.style.width = "55px";
            deleteButton.style.padding = "8px 4px";
            deleteButton.style.fontSize = "13px";

            deleteButton.onclick = () => {
                this.deleteScene(scene.id);
            };

            container.appendChild(upButton);
            container.appendChild(button);
            container.appendChild(downButton);
            container.appendChild(duplicateButton);
            container.appendChild(deleteButton);
            list.appendChild(container);
        });
    },

moveScene(id, direction) {
    const index = this.scenes.findIndex(
        scene => scene.id === id
    );

    const newIndex = index + direction;

    if (newIndex < 0 || newIndex >= this.scenes.length) {
        return;
    }

    const temp = this.scenes[index];
    this.scenes[index] = this.scenes[newIndex];
    this.scenes[newIndex] = temp;

    this.save();
    this.renderSceneList();
},

    deleteScene(id) {
        if (this.scenes.length <= 1) {
            alert("最後のシーンは削除できません。");
            return;
        }

        if (!confirm("このシーンを削除しますか？")) {
            return;
        }

        this.scenes = this.scenes.filter(
            scene => scene.id !== id
        );

        this.save();
        this.renderSceneList();

        if (this.currentSceneId === id) {
            this.selectScene(this.scenes[0].id);
        }
    },

    selectScene(id) {
        const scene = this.scenes.find(s => s.id === id);
        if (!scene) return;

        this.currentSceneId = id;
        this.renderSceneList();

        document.getElementById("scene-title").value =
            scene.title;

        document.getElementById("scene-text").value =
            scene.text || "";
        document.getElementById("scene-background").value =
            scene.background || "";
            document.getElementById("scene-character").value =
    scene.character || "";
    document.getElementById("character-size").value =
    scene.characterSize ?? 90;
document.getElementById("character-x").value =
    scene.characterX ?? 50;
document.getElementById("character-y").value =
    scene.characterY ?? 100;

        document.getElementById("preview-scene-title").textContent =
            scene.title;

        document.getElementById("preview-scene-text").textContent =
            scene.text || "";
        document.getElementById("preview-background").style.backgroundImage =
            scene.background
                ? `url("${scene.background}")`
                : "none";
        document.getElementById("preview-character").style.backgroundImage =
            scene.character
        ? `url("${scene.character}")`
        : "none";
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

        scene.background =
            document.getElementById("scene-background").value;
        scene.character =
            document.getElementById("scene-character").value;
            scene.characterSize =
    Number(document.getElementById("character-size").value);

scene.characterX =
    Number(document.getElementById("character-x").value);

scene.characterY =
    Number(document.getElementById("character-y").value);
        this.save();
        this.renderSceneList();

        document.getElementById("preview-scene-title").textContent =
            scene.title;

        document.getElementById("preview-scene-text").textContent =
            scene.text;

        document.getElementById("preview-background").style.backgroundImage =
            scene.background
                ? `url("${scene.background}")`
                : "none";
        document.getElementById("preview-character").style.backgroundImage =
            scene.character
                ? `url("${scene.character}")`
                : "none";

        alert("シーンを保存しました！");
    },

    save() {
        localStorage.setItem(
            "novel_editor_scenes",
            JSON.stringify(this.scenes)
        );
    },

exportScenario() {
    const scenario = this.scenes.map(scene => ({
        name: scene.title,
        text: scene.text || "",
        background: (scene.background || "").replace(/^\.\.\//, ""),
        character: (scene.character || "").replace(/^\.\.\//, "")
    }));

    const blob = new Blob(
        [JSON.stringify(scenario, null, 2)],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "scenario01.json";
    link.click();

    URL.revokeObjectURL(url);
},
    
load() {
    const data = localStorage.getItem(
        "novel_editor_scenes"
    );

    if (!data) {
        this.scenes = [];
        return;
    }

    try {
        const parsed = JSON.parse(data);

        if (!Array.isArray(parsed)) {
            throw new Error("保存データの形式が不正です。");
        }

        this.scenes = parsed;

    } catch (error) {
        console.error("保存データの読み込みに失敗:", error);

        // 壊れたデータをバックアップ
        localStorage.setItem(
            "novel_editor_scenes_backup",
            data
        );

        this.scenes = [];

        alert("保存データに問題があったため、新しいシーンで起動します。");
    }
}
};

window.Editor = Editor;
Editor.init();
