import React from "react"

const ParticleField = () => {
  const particles = Array.from({ length: 25 })

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((_, i) => (
        <span
          key={i}
          className="particle"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${6 + Math.random() * 6}s`,
            
          }}
        />
      ))}
    </div>
  )
}

export default ParticleField
