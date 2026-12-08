import './TipsSection.css'
import TipCard from '../components/TipCard'

import eatingIcon from '../assets/images/icon-eating.svg'
import exerciseIcon from '../assets/images/icon-exercise.svg'
import sleepIcon from '../assets/images/icon-sleep.svg'

const tips = [
    {
        id: 'healthy-eating',
        icon: eatingIcon,
        title: 'Healthy eating',
        description: 'Healthy eating promotes weight control, disease prevention, better digestion, immunity, mental clarity, and mood.'
    },
    {
        id: 'regular-exercise',
        icon: exerciseIcon,
        title: 'Regular exercise',
        description: 'Exercise improves fitness, aids weight control, elevates mood, and reduces disease risk, fostering wellness and longevity.'
    },
    {
        id: 'adequate-sleep',
        icon: sleepIcon,
        title: 'Adequate sleep',
        description: 'Sleep enhances mental clarity, emotional stability, and physical wellness, promoting overall restoration and rejuvenation.'
    }
]

function TipsSection() {
    return (
        <section className="tips">
            <h2 className="visually-hidden">Healthy lifestyle tips</h2>
            {tips.map((tip) => (
                <TipCard
                    key={tip.id}
                    icon={tip.icon}
                    title={tip.title}
                    description={tip.description}
                />
            ))}
        </section>
    )
}
export default TipsSection