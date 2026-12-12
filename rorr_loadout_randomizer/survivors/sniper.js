export const sniper = {
    name: "Sniper",
    color: "#4E506F",
    img_dir: "rorr_loadout_randomizer/images/survivors/sniper/",
    portrait: "Sniper.webp",
    skills: [
        {
            type: "Primary",
            choices: [
                {
                    name: "Snipe",
                    icon: "SniperZ1.webp"
                },
                {
                    name: "Improvise",
                    icon: "SniperZ2.webp"
                }
            ]
        },
        {
            type: "Secondary",
            choices: [
                {
                    name: "Steady Aim",
                    icon: "SniperX1.webp"
                },
                {
                    name: "Quickscope",
                    icon: "SniperX2.webp"
                }
            ]
        },
        {
            type: "Utility",
            choices: [
                {
                    name: "Military Training",
                    icon: "SniperC1.webp"
                },
                {
                    name: "Heavy Recoil",
                    icon: "SniperC2.webp"
                }
            ]
        },
        {
            type: "Special",
            choices: [
                {
                    name: "Spotter: SCAN",
                    icon: "SniperV1.webp"
                }
            ]
        }
    ]
}
