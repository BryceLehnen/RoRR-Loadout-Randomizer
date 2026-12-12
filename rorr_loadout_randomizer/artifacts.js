
let artifact_list = {
    img_dir: "rorr_loadout_randomizer/images/artifacts/",
    choices: [
        {
            name: "Artifact of Honor",
            icon: "Artifact_of_Honor.webp",
            desc: "Enemies always spawn as elites."
        },
        {
            name: "Artifact of Kin",
            icon: "Artifact_of_Kin.webp",
            desc: "Only one enemy type spawns per stage."
        },
        {
            name: "Artifact of Distortion",
            icon: "Artifact_of_Distortion.webp",
            desc: "Lock a random skill every minute, but skills have decreased cooldowns."
        },
        {
            name: "Artifact of Spite",
            icon: "Artifact_of_Spite.webp",
            desc: "Enemies explode on death."
        },
        {
            name: "Artifact of Glass",
            icon: "Artifact_of_Glass.webp",
            desc: "Deal 500% damage, but have 10% health."
        },
        {
            name: "Artifact of Enigma",
            icon: "Artifact_of_Enigma.webp",
            desc: "Spawn with a random Equipment that changes every time it's activated."
        },
        {
            name: "Artifact of Sacrifice",
            icon: "Artifact_of_Sacrifice.webp",
            desc: "Chests no longer spawn; monsters now drop items on death."
        },
        {
            name: "Artifact of Command",
            icon: "Artifact_of_Command.webp",
            desc: "Items are no longer random."
        },
        {
            name: "Artifact of Spirit",
            icon: "Artifact_of_Spirit.webp",
            desc: "Characters run faster at lower health."
        },
        {
            name: "Artifact of Origin",
            icon: "Artifact_of_Origin.webp",
            desc: "Imps invade the map every 10 minutes."
        },
        {
            name: "Artifact of Prestige",
            icon: "Artifact_of_Prestige.webp",
            desc: "At least one Shrine of the Mountain spawns every stage. Shrine of the Mountain effects are permanent."
        },
        {
            name: "Artifact of Dissonance",
            icon: "Artifact_of_Dissonance.webp",
            desc: "Monsters can appear outside their usual environments."
        },
        {
            name: "Artifact of Tempus",
            icon: "Artifact_of_Tempus.webp",
            desc: "Items are worth multiple stacks. All items are temporary."
        },
        {
            name: "Artifact of Cognation",
            icon: "Artifact_of_Cognation.webp",
            desc: "Enemies create a temporary clone after death."
        }
    ]


}


export function randomizeArtifacts(seed, rangeInput) {

    // Get and clear the divs
    let artifacts_div = document.getElementById("artifacts");
    artifacts_div.innerHTML = "";
    let artifact_info_div = document.getElementById("artifact-info");
    artifact_info_div.innerHTML = "";

    // Create the random function for the current seed
    let seeded_rng = new alea(seed);
    let min = Number(rangeInput[0].value);
    let max = Number(rangeInput[1].value);

    // Randomly select from 2 to 6 artifacts by default
    // If the slider is changed, selects based on that
    // Default is 2-6 artifacts
    let artifact_num = Number(Math.round(Math.random() * (max - min)) + min);

    let artifacts_picked = [];
    while (artifacts_picked.length < artifact_num) {
        let new_artifact = Math.floor(seeded_rng() * artifact_list.choices.length);
        if (!artifacts_picked.includes(new_artifact)) {
            artifacts_picked.push(new_artifact);
        }
    }

    // Generate the grid
    for (let a = 0; a < artifact_list.choices.length; a++) {
        let artifact = artifact_list.choices[a];

        let style_tag = "dark"
        if (artifacts_picked.includes(a)) {
            style_tag = "bright"
            // Add the artifact descriptor
            artifact_info_div.innerHTML += `
                <div class="artifact-box">
                    <div class="text side artifact-name">
                        ` + artifact.name + `:
                    </div>
                    <div class="text side artifact-desc">
                        ` + artifact.desc + `
                    </div>
                </div>
            `
        }

        // Add the artifact element to the div
        artifacts_div.innerHTML += `
            <img
                class="artifact-image ` + style_tag + `"
                src="` + artifact_list.img_dir + artifact.icon + `"
                alt="` + artifact.name + `"
            >
        `
    }

}