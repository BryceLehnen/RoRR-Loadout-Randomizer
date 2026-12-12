export const bandit = {
    name: "Bandit",
    color: "#CD7BD7",
    img_dir: "rorr_loadout_randomizer/images/survivors/bandit/",
    portrait: "Bandit.webp",
    skills: [
        {
            type: "Primary",
            choices: [
                {
                    name: "Blast",
                    icon: "BanditZ1.webp"
                },
                {
                    name: "Whip",
                    icon: "BanditZ2.webp"
                }
            ]
        },
        {
            type: "Secondary",
            choices: [
                {
                    name: "Dynamite Toss",
                    icon: "BanditX1.webp"
                }
            ]
        },
        {
            type: "Utility",
            choices: [
                {
                    name: "Smokebomb",
                    icon: "BanditC1.webp"
                },
                {
                    name: "Flashbang",
                    icon: "BanditC2.webp"
                }
            ]
        },
        {
            type: "Special",
            choices: [
                {
                    name: "Lights Out",
                    icon: "BanditV1.webp"
                },
                {
                    name: "Standoff",
                    icon: "BanditV2.webp"
                }
            ]
        }
    ]
}
