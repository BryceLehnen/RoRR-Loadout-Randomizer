export const pilot = {
    name: "Pilot",
    color: "#38944D",
    img_dir: "rorr_loadout_randomizer/images/survivors/pilot/",
    portrait: "Pilot.webp",
    skills: [
        {
            type: "Primary",
            choices: [
                {
                    name: "Clusterfire",
                    icon: "PilotZ1.webp"
                },
                {
                    name: "Rapid Fire",
                    icon: "PilotZ2.webp"
                }
            ]
        },
        {
            type: "Secondary",
            choices: [
                {
                    name: "Target Acquired!",
                    icon: "PilotX1.webp"
                }
            ]
        },
        {
            type: "Utility",
            choices: [
                {
                    name: "Rapid Deployment",
                    icon: "PilotC1.webp"
                },
                {
                    name: "Aerobatics",
                    icon: "PilotC2.webp"
                }
            ]
        },
        {
            type: "Special",
            choices: [
                {
                    name: "Airstrike",
                    icon: "PilotV1.webp"
                },
                {
                    name: "Aerial Support",
                    icon: "PilotV2.webp"
                }
            ]
        }
    ]
}
