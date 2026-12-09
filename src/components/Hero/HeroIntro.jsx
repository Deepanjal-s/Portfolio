import { HERO_CONTENT } from './heroConfig'

function HeroIntro() {
  const { name, role, tagline, availability } = HERO_CONTENT

  return (
    <>
      <p className="hero-credential hero-enter">{role}</p>
      <h1 className="hero-name hero-enter">{name}</h1>
      <p className="hero-role hero-enter">{tagline}</p>
      <p className="hero-availability hero-enter">{availability}</p>
    </>
  )
}

export default HeroIntro
