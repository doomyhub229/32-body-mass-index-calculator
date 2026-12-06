import BMICalculator from "../features/bmi/components/BMICalculator";
import './HeroSection.css'
import logo from '../assets/images/logo.svg'

function HeroSection() {
    return (
        <section className="hero">
            <div className="hero__intro">
                <img src={logo} alt="" className="hero__logo" />
                <h1 className="hero__title">
                    Body Mass Index Calculator
                </h1>
                <p className="hero__description">
                    Better understand your weight in relation to your height using our body mass index (BMI) calculator. While BMI is not the sole determinant of a healthy weight, it offers a valuable starting point to evaluate your overall health and well-being.
                </p>
            </div>
            <BMICalculator />
        </section>
    )
}
export default HeroSection
