import './LimitationCard.css'

function LimitationCard({ icon, title, description }) {
    return (
        <article className="limitation-card" >
            <div className="limitation-card__header">
                <img src={icon} alt="" className="limitation-card__icon" />
                <h3 className="limitation-card__title">{title}</h3>
            </div>
            <p className="limitation-card__description">{description}</p>
        </article>
    )
}
export default LimitationCard