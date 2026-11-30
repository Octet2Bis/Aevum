import Foundation

// MARK: - Catalogue embarqué (repli quand les JSON ne sont pas chargés)
public struct LongevityCatalog {
    public static let allProtocols: [LongevityProtocol] = [
        LongevityProtocol(
            id: "RESP-01",
            title: "Le Soupir Physiologique",
            subtitle: "Baisse immédiate du rythme cardiaque & régulation vagale",
            category: .nervousSystem,
            durationSeconds: 26,
            scientificSource: "Balban et al. · Cell Reports Medicine · 2023",
            clinicalCitation: "Brief structured respiration practices enhance mood and reduce physiological arousal (essai randomisé) · pubmed.ncbi.nlm.nih.gov/36630953",
            triggerBehavior: "Déverrouillage réflexe du téléphone (moins de 5 min après le précédent)",
            biologicalMechanism: "Deux inspirations puis une longue expiration, répétées : la respiration ralentit",
            targetAnatomy: "Respiration",
            immediateBenefit: "Un moment de calme ; pratiqué 5 minutes par jour pendant un mois, il a amélioré l'humeur dans l'étude citée",
            xpReward: 15,
            steps: [
                ProtocolStep(phaseName: "Double Inspiration", durationSeconds: 3.5, instructionText: "Inspirez à fond par le nez, puis reprenez une courte gorgée d'air."),
                ProtocolStep(phaseName: "Expiration Lente", durationSeconds: 5.5, instructionText: "Expirez lentement par la bouche comme dans une paille."),
                ProtocolStep(phaseName: "Double Inspiration", durationSeconds: 3.5, instructionText: "Ré-ouvrez les alvéoles avec cette double inspiration nasale."),
                ProtocolStep(phaseName: "Expiration Lente", durationSeconds: 5.5, instructionText: "Relâchez toutes les tensions de la nuque et du visage."),
                ProtocolStep(phaseName: "Intégration", durationSeconds: 8.0, instructionText: "Respirez naturellement et observez le calme intérieur.")
            ],
            targetCircadianSlot: [.morning, .afternoon, .evening]
        ),
        LongevityProtocol(
            id: "POST-01",
            title: "Extension Décompression C1-C7",
            subtitle: "Régression de la cyphose cervicale due au Text Neck",
            category: .postureMobility,
            durationSeconds: 30,
            scientificSource: "Hansraj · Surgical Technology International · 2014",
            clinicalCitation: "Assessment of stresses in the cervical spine caused by posture and position of the head (modèle des charges) · pubmed.ncbi.nlm.nih.gov/25393825",
            triggerBehavior: "Session de scrolling continue > 20 minutes",
            biologicalMechanism: "Plus la tête avance, plus la nuque porte de charge : l'étude citée l'estime selon l'angle de la tête",
            targetAnatomy: "Nuque et épaules",
            immediateBenefit: "La tête revient au-dessus des épaules, la nuque se détend",
            xpReward: 20,
            steps: [
                ProtocolStep(phaseName: "Rétraction Mentonnière", durationSeconds: 10.0, instructionText: "Reculez le menton à l'horizontale en créant un double menton sans baisser la tête."),
                ProtocolStep(phaseName: "Extension Scapulaire", durationSeconds: 10.0, instructionText: "Resserrez vos omoplates vers le bas et l'arrière en ouvrant la cage thoracique."),
                ProtocolStep(phaseName: "Alignement Royal", durationSeconds: 10.0, instructionText: "Grandissez-vous vers le ciel comme tiré par un fil invisible.")
            ],
            targetCircadianSlot: [.morning, .afternoon]
        ),
        LongevityProtocol(
            id: "VIS-01",
            title: "Défocalisation 20-20-20 & Regard Lointain",
            subtitle: "Relaxation du muscle ciliaire & prévention de la myopie numérique",
            category: .visionBrain,
            durationSeconds: 20,
            scientificSource: "Talens-Estarelles et al. · Contact Lens & Anterior Eye · 2023",
            clinicalCitation: "The effects of breaks on digital eye strain, dry eye and binocular vision: testing the 20-20-20 rule · pubmed.ncbi.nlm.nih.gov/35963776",
            triggerBehavior: "Fixation d'écran à 25 cm sans clignement",
            biologicalMechanism: "De près, les yeux font la mise au point en continu",
            targetAnatomy: "Yeux",
            immediateBenefit: "Les yeux se reposent de la mise au point de près",
            xpReward: 15,
            steps: [
                ProtocolStep(phaseName: "Fixation Lointaine", durationSeconds: 10.0, instructionText: "Portez votre regard vers l'objet le plus éloigné à l'horizon (> 6 mètres)."),
                ProtocolStep(phaseName: "Clignement Conscient", durationSeconds: 10.0, instructionText: "Clignez doucement 5 fois pour renouveler le film lacrymal.")
            ],
            targetCircadianSlot: [.afternoon, .evening]
        ),
        LongevityProtocol(
            id: "HYDR-01",
            title: "Hydratation & Rétablissement Circadien",
            subtitle: "Apport d'eau pure pour relancer la perfusion cérébrale",
            category: .hydrationMetabolism,
            durationSeconds: 30,
            scientificSource: "",
            clinicalCitation: "",
            triggerBehavior: "Usage matinal ou fatigue de milieu d'après-midi",
            biologicalMechanism: "Un verre d'eau et quelques respirations : une pause qui fait lever les yeux de l'écran",
            targetAnatomy: "Hydratation",
            immediateBenefit: "Une vraie pause, loin du flux",
            xpReward: 15,
            steps: [
                ProtocolStep(phaseName: "Prise d'Eau", durationSeconds: 15.0, instructionText: "Buvez 250 ml d'eau fraîche lentement."),
                ProtocolStep(phaseName: "Post-Hydratation", durationSeconds: 15.0, instructionText: "Prenez 3 respirations amples pour réveiller le métabolisme.")
            ],
            targetCircadianSlot: [.morning, .afternoon]
        )
    ]
    
    public static func getProtocol(by id: String) -> LongevityProtocol? {
        return allProtocols.first { $0.id == id }
    }
}
