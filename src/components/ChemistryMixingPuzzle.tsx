import { useState, useEffect } from 'react'

interface Chemical {
  id: string
  name: string
  formula: string
  type: 'gas' | 'liquid' | 'solid'
}

const chemicals: Chemical[] = [
  { id: 'methane', name: 'Methane', formula: 'CH₄', type: 'gas' },
  { id: 'nitrogen', name: 'Nitrogen', formula: 'N₂', type: 'gas' },
  { id: 'oxygen', name: 'Oxygen', formula: 'O₂', type: 'gas' },
  { id: 'hydrogen', name: 'Hydrogen', formula: 'H₂', type: 'gas' },
  { id: 'carbonmonoxide', name: 'Carbon Monoxide', formula: 'CO', type: 'gas' },
  { id: 'formaldehyde', name: 'Formaldehyde', formula: 'CH₂O', type: 'gas' },
  { id: 'ethylene', name: 'Ethylene', formula: 'C₂H₄', type: 'gas' },
  { id: 'ethane', name: 'Ethane', formula: 'C₂H₆', type: 'gas' },
  { id: 'ammonia', name: 'Ammonia', formula: 'NH₃', type: 'gas' },
  { id: 'nitricoxide', name: 'Nitric Oxide', formula: 'NO', type: 'gas' },
  { id: 'sulfurdioxide', name: 'Sulfur Dioxide', formula: 'SO₂', type: 'gas' },
  { id: 'sulfurtrioxide', name: 'Sulfur Trioxide', formula: 'SO₃', type: 'gas' },
  { id: 'ethanol', name: 'Ethanol', formula: 'C₂H₅OH', type: 'liquid' },
  { id: 'water', name: 'Water', formula: 'H₂O', type: 'liquid' },
  { id: 'sulfur', name: 'Sulfur', formula: 'S', type: 'solid' },
  { id: 'methanol', name: 'Methanol', formula: 'CH₃OH', type: 'liquid' },
  { id: 'aceticacid', name: 'Acetic Acid', formula: 'CH₃COOH', type: 'liquid' },
  { id: 'nitricacid', name: 'Nitric Acid', formula: 'HNO₃', type: 'liquid' },
  { id: 'sulfuricacid', name: 'Sulfuric Acid', formula: 'H₂SO₄', type: 'liquid' },
]

const initialChemicals = [
  'methane', 'nitrogen', 'oxygen', 'hydrogen', 'carbonmonoxide', 'ethanol', 'water', 'sulfur'
]

interface ChemistryMixingPuzzleProps {
  onGoalCompleted?: () => void
}

const ChemistryMixingPuzzle = ({ onGoalCompleted }: ChemistryMixingPuzzleProps) => {
  const [temperature, setTemperature] = useState<'off' | 'warm' | 'hot' | 'very hot'>('off')
  const [catalyst, setCatalyst] = useState<'none' | 'weak' | 'medium' | 'strong' | 'very strong'>('none')
  const [mixedChemicals, setMixedChemicals] = useState<string[]>([])
  const [draggedChemical, setDraggedChemical] = useState<string | null>(null)
  const [isExploding, setIsExploding] = useState(false)
  const [isReacting, setIsReacting] = useState(false)
  const [unlockedChemicals, setUnlockedChemicals] = useState<string[]>(initialChemicals)
  const [completedGoals, setCompletedGoals] = useState<string[]>([])

  const gases = chemicals.filter(c => c.type === 'gas' && unlockedChemicals.includes(c.id))
  const nonGases = chemicals.filter(c => c.type !== 'gas' && unlockedChemicals.includes(c.id))

  // Check for successful reactions
  const checkForSuccessfulReaction = () => {
    const hasMethane = mixedChemicals.includes('methane')
    const hasOxygen = mixedChemicals.includes('oxygen')
    const hasHydrogen = mixedChemicals.includes('hydrogen')
    const hasNitrogen = mixedChemicals.includes('nitrogen')
    const hasAmmonia = mixedChemicals.includes('ammonia')
    const hasNO = mixedChemicals.includes('nitricoxide')
    const hasWater = mixedChemicals.includes('water')
    const hasSulfur = mixedChemicals.includes('sulfur')
    const hasSO2 = mixedChemicals.includes('sulfurdioxide')
    const hasSO3 = mixedChemicals.includes('sulfurtrioxide')
    const hasMethanol = mixedChemicals.includes('methanol')
    const hasFormaldehyde = mixedChemicals.includes('formaldehyde')
    const hasCO = mixedChemicals.includes('carbonmonoxide')
    const hasEthanol = mixedChemicals.includes('ethanol')
    const hasEthylene = mixedChemicals.includes('ethylene')
    
    // Reaction 1: CH₄ + O₂ → CH₃OH (Heat: warm, Catalyst: medium)
    if (hasMethane && hasOxygen && temperature === 'warm' && catalyst === 'medium') {
      return { product: 'methanol', isGoal: false, consumedChemicals: ['methane'] }
    }
    
    // Reaction 2: CH₃OH + O₂ → CH₂O (Heat: hot, Catalyst: strong)
    if (hasMethanol && hasOxygen && temperature === 'hot' && catalyst === 'strong') {
      return { product: 'formaldehyde', isGoal: false, consumedChemicals: ['methanol'] }
    }
    
    // Reaction 3 (GOAL): CH₂O + CO + O₂ → CH₃COOH (Heat: warm, Catalyst: very strong)
    if (hasFormaldehyde && hasCO && hasOxygen && temperature === 'warm' && catalyst === 'very strong') {
      return { product: 'aceticacid', isGoal: true, consumedChemicals: ['formaldehyde', 'carbonmonoxide'] }
    }
    
    // Reaction 4: C₂H₅OH → C₂H₄ (Heat: hot, Catalyst: weak)
    if (hasEthanol && temperature === 'hot' && catalyst === 'weak') {
      return { product: 'ethylene', isGoal: false, consumedChemicals: ['ethanol'] }
    }
    
    // Reaction 5 (GOAL): C₂H₄ + H₂ → C₂H₆ (Heat: warm, Catalyst: very strong)
    if (hasEthylene && hasHydrogen && temperature === 'warm' && catalyst === 'very strong') {
      return { product: 'ethane', isGoal: true, consumedChemicals: ['ethylene'] }
    }
    
    // Reaction 6: N₂ + H₂ → NH₃ (Heat: hot, Catalyst: medium)
    if (hasNitrogen && hasHydrogen && temperature === 'hot' && catalyst === 'medium') {
      return { product: 'ammonia', isGoal: false, consumedChemicals: ['nitrogen'] }
    }
    
    // Reaction 7: NH₃ + O₂ → NO (Heat: very hot, Catalyst: very strong)
    if (hasAmmonia && hasOxygen && temperature === 'very hot' && catalyst === 'very strong') {
      return { product: 'nitricoxide', isGoal: false, consumedChemicals: ['ammonia'] }
    }
    
    // Reaction 8 (GOAL): NO + O₂ + H₂O → HNO₃ (Heat: off, Catalyst: none)
    if (hasNO && hasOxygen && hasWater && temperature === 'off' && catalyst === 'none') {
      return { product: 'nitricacid', isGoal: true, consumedChemicals: ['nitricoxide'] }
    }
    
    // Reaction 9: S + O₂ → SO₂ (Heat: warm, Catalyst: none)
    if (hasSulfur && hasOxygen && temperature === 'warm' && catalyst === 'none') {
      return { product: 'sulfurdioxide', isGoal: false, consumedChemicals: ['sulfur'] }
    }
    
    // Reaction 10: SO₂ + O₂ → SO₃ (Heat: hot, Catalyst: medium)
    if (hasSO2 && hasOxygen && temperature === 'hot' && catalyst === 'medium') {
      return { product: 'sulfurtrioxide', isGoal: false, consumedChemicals: ['sulfurdioxide'] }
    }
    
    // Reaction 11 (GOAL): SO₃ + H₂O → H₂SO₄ (Heat: off, Catalyst: none)
    if (hasSO3 && hasWater && temperature === 'off' && catalyst === 'none') {
      return { product: 'sulfuricacid', isGoal: true, consumedChemicals: ['sulfurtrioxide'] }
    }
    
    return null
  }

  // Check for explosive combinations
  const checkForExplosion = () => {
    const hasOxygen = mixedChemicals.includes('oxygen')
    const hasHydrogen = mixedChemicals.includes('hydrogen')
    const hasCO = mixedChemicals.includes('carbonmonoxide')
    const hasSulfur = mixedChemicals.includes('sulfur')
    const hasSO2 = mixedChemicals.includes('sulfurdioxide')
    const hasSO3 = mixedChemicals.includes('sulfurtrioxide')
    const hasWater = mixedChemicals.includes('water')
    
    // Explosion Rule 1: If (CH₄ OR CH₃OH OR Ethanol OR Ethylene OR H₂ OR CO) AND O₂ AND Heat >= hot
    // Exception: Don't explode CH₃OH + O₂ at hot temperature (formaldehyde synthesis temperature)
    const hasFuel = mixedChemicals.some(chem => 
      ['methane', 'methanol', 'ethanol', 'ethylene', 'hydrogen', 'carbonmonoxide'].includes(chem)
    )
    const hasMethanol = mixedChemicals.includes('methanol')
    const hotEnough = temperature === 'hot' || temperature === 'very hot'
    
    // Allow methanol + oxygen at hot temperature (but not very hot)
    if (hasFuel && hasOxygen && hotEnough) {
      // Exception: methanol + oxygen + hot (not very hot) is allowed
      if (hasMethanol && hasOxygen && temperature === 'hot') {
        // This is the formaldehyde synthesis temperature, don't explode
      } else {
        return true
      }
    }
    
    // Explosion Rule 2: If H₂ AND (O₂ OR NO OR SO₃) AND Catalyst >= strong
    const hasOxidizer = mixedChemicals.some(chem => 
      ['oxygen', 'nitricoxide', 'sulfurtrioxide'].includes(chem)
    )
    const strongCatalyst = catalyst === 'strong' || catalyst === 'very strong'
    
    if (hasHydrogen && hasOxidizer && strongCatalyst) {
      return true
    }
    
    // Explosion Rule 3: If (CH₃OH OR Ethanol OR CH₂O) AND Heat = very hot
    const hasOrganicVapor = mixedChemicals.some(chem => 
      ['methanol', 'ethanol', 'formaldehyde'].includes(chem)
    )
    const veryHot = temperature === 'very hot'
    
    if (hasOrganicVapor && veryHot) {
      return true
    }
    
    // Explosion Rule 4: If CO AND (Heat = very hot OR Catalyst = very strong)
    // Exception: Don't explode if formaldehyde is present (indicates acetic acid synthesis attempt)
    const hasFormaldehyde = mixedChemicals.includes('formaldehyde')
    const veryStrongCatalyst = catalyst === 'very strong'
    
    if (hasCO && (veryHot || veryStrongCatalyst) && !hasFormaldehyde) {
      return true
    }
    
    // Explosion Rule 5: If NH₃ AND O₂ AND Heat = very hot
    // Exception: Don't explode if both ammonia and oxygen are present (allow NO synthesis)
    // This rule is disabled to allow ammonia + oxygen reactions
    
    // Explosion Rule 6: If (Sulfur + O₂) AND Heat >= hot
    if (hasSulfur && hasOxygen && hotEnough) {
      return true
    }
    
    // Explosion Rule 7: If (SO₂ + O₂ + very strong catalyst) AND Heat = very hot
    if (hasSO2 && hasOxygen && veryStrongCatalyst && veryHot) {
      return true
    }
    
    // Explosion Rule 8: If SO₃ + H₂O AND Heat >= warm
    const warmOrHotter = temperature !== 'off'
    if (hasSO3 && hasWater && warmOrHotter) {
      return true
    }
    
    // Explosion Rule 9: If (NO OR HNO₃) AND Heat = very hot
    const hasNitrogenOxide = mixedChemicals.some(chem => 
      ['nitricoxide', 'nitricacid'].includes(chem)
    )
    if (hasNitrogenOxide && veryHot) {
      return true
    }
    
    // Explosion Rule 10: If at least 3 from {H₂, O₂, CH₄, CO, Ethylene, NH₃} AND Heat >= hot
    const reactiveGases = ['hydrogen', 'oxygen', 'methane', 'carbonmonoxide', 'ethylene', 'ammonia']
    const reactiveGasCount = reactiveGases.filter(gas => mixedChemicals.includes(gas)).length
    if (reactiveGasCount >= 3 && hotEnough) {
      return true
    }
    
    return false
  }

  // Monitor for reactions and explosions whenever conditions change
  useEffect(() => {
    if (isExploding || isReacting) return
    
    // Check for successful reactions FIRST (before explosions)
    // This allows specific reaction conditions to take precedence
    const result = checkForSuccessfulReaction()
    if (result) {
      setIsReacting(true)
      
      // Unlock the product and clear the mix after reaction animation (1.5 seconds)
      setTimeout(() => {
        // Remove consumed chemicals from unlocked chemicals
        if (result.consumedChemicals && result.consumedChemicals.length > 0) {
          setUnlockedChemicals(prev => prev.filter(id => !result.consumedChemicals.includes(id)))
        }
        
        // Only add to draggable reagents if it's not a goal
        if (!result.isGoal && !unlockedChemicals.includes(result.product)) {
          setUnlockedChemicals(prev => [...prev, result.product])
        }
        // If it's a goal, add to completed goals
        if (result.isGoal && !completedGoals.includes(result.product)) {
          setCompletedGoals(prev => [...prev, result.product])
          // Notify parent that a goal was completed
          if (onGoalCompleted) {
            onGoalCompleted()
          }
        }
        setMixedChemicals([])
        setIsReacting(false)
      }, 1500)
      return
    }
    
    // Then check for explosions
    if (checkForExplosion()) {
      setIsExploding(true)
      
      // Clear the mix after explosion animation (1.5 seconds)
      setTimeout(() => {
        setMixedChemicals([])
        setIsExploding(false)
      }, 1500)
    }
  }, [mixedChemicals, temperature, catalyst])


  const handleDragStart = (chemicalId: string) => {
    setDraggedChemical(chemicalId)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    if (draggedChemical && !isExploding && !isReacting) {
      setMixedChemicals(prev => [...prev, draggedChemical])
      setDraggedChemical(null)
    }
  }

  const handleClear = () => {
    setMixedChemicals([])
  }

  const getFlameEmoji = () => {
    switch (temperature) {
      case 'warm': return '🔥'
      case 'hot': return '🔥🔥'
      case 'very hot': return '🔥🔥🔥'
      default: return null
    }
  }

  const renderChemicalSource = (chemical: Chemical) => {
    return (
      <div
        key={chemical.id}
        className="chem-source"
        draggable
        onDragStart={() => handleDragStart(chemical.id)}
      >
        <div className={`chem-icon chem-icon--${chemical.type}`}>
          {chemical.type === 'gas' && (
            <svg width="40" height="60" viewBox="0 0 60 80">
              <rect x="10" y="20" width="40" height="50" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
              <rect x="20" y="10" width="20" height="15" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
              <circle cx="30" cy="17" r="3" fill="rgba(255,255,255,0.5)" />
            </svg>
          )}
          {chemical.type === 'liquid' && (
            <svg width="40" height="60" viewBox="0 0 60 80">
              <path d="M15 30 L15 60 Q15 70 25 70 L35 70 Q45 70 45 60 L45 30 L35 10 L25 10 Z" fill="rgba(100,150,255,0.2)" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
            </svg>
          )}
          {chemical.type === 'solid' && (
            <svg width="40" height="60" viewBox="0 0 60 80">
              <path d="M15 30 L15 60 Q15 70 25 70 L35 70 Q45 70 45 60 L45 30 L35 10 L25 10 Z" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
              <rect x="22" y="50" width="6" height="6" fill="rgba(255,255,255,0.3)" />
              <rect x="32" y="52" width="6" height="6" fill="rgba(255,255,255,0.3)" />
              <rect x="25" y="58" width="6" height="6" fill="rgba(255,255,255,0.3)" />
            </svg>
          )}
        </div>
        <div className="chem-label">
          <div className="chem-name">{chemical.name}</div>
          <div className="chem-formula">{chemical.formula}</div>
        </div>
      </div>
    )
  }

  return (
    <div className="chem-puzzle-container">
      {/* Top - Goal beakers */}
      <div className="chem-goals">
        <div className="chem-goal-label">Goals:</div>
        <div className="chem-goal-beakers">
          {completedGoals.map((goalId, idx) => {
            const chem = chemicals.find(c => c.id === goalId)
            return (
              <div key={idx} className="chem-beaker chem-beaker--completed">
                <svg width="60" height="80" viewBox="0 0 60 80">
                  <path d="M20 10 L20 30 L15 70 Q15 75 20 75 L40 75 Q45 75 45 70 L40 30 L40 10 Z" 
                        fill="rgba(98, 126, 255, 0.3)" 
                        stroke="rgba(98, 126, 255, 0.8)" 
                        strokeWidth="2" />
                </svg>
                <div className="chem-beaker-label">{chem?.formula}</div>
              </div>
            )
          })}
          {Array.from({ length: 4 - completedGoals.length }).map((_, idx) => (
            <div key={`empty-${idx}`} className="chem-beaker">
              <svg width="60" height="80" viewBox="0 0 60 80">
                <path d="M20 10 L20 30 L15 70 Q15 75 20 75 L40 75 Q45 75 45 70 L40 30 L40 10 Z" 
                      fill="rgba(255,255,255,0.05)" 
                      stroke="rgba(255,255,255,0.3)" 
                      strokeWidth="2" />
              </svg>
            </div>
          ))}
        </div>
      </div>

      <div className="chem-main-area">
        {/* Left side - Gas tanks */}
        <div className="chem-sources">
          {gases.map(renderChemicalSource)}
        </div>

        {/* Middle - Mixing area */}
        <div
          className="chem-mixing-area"
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <div className="chem-catalyst-container">
            <div className="chem-catalyst-label">Catalyst:</div>
            <div className="chem-catalyst-controls">
              <button
                className={`chem-catalyst-btn ${catalyst === 'none' ? 'chem-catalyst-btn--active' : ''}`}
                onClick={() => setCatalyst('none')}
              >
                None
              </button>
              <button
                className={`chem-catalyst-btn ${catalyst === 'weak' ? 'chem-catalyst-btn--active' : ''}`}
                onClick={() => setCatalyst('weak')}
              >
                Weak
              </button>
              <button
                className={`chem-catalyst-btn ${catalyst === 'medium' ? 'chem-catalyst-btn--active' : ''}`}
                onClick={() => setCatalyst('medium')}
              >
                Medium
              </button>
              <button
                className={`chem-catalyst-btn ${catalyst === 'strong' ? 'chem-catalyst-btn--active' : ''}`}
                onClick={() => setCatalyst('strong')}
              >
                Strong
              </button>
              <button
                className={`chem-catalyst-btn ${catalyst === 'very strong' ? 'chem-catalyst-btn--active' : ''}`}
                onClick={() => setCatalyst('very strong')}
              >
                Very Strong
              </button>
            </div>
          </div>
          
          <div className="chem-mixer">
            <div className={`chem-mixer-vessel ${isExploding ? 'chem-mixer-vessel--exploding' : ''} ${isReacting ? 'chem-mixer-vessel--reacting' : ''}`}>
              {isExploding && (
                <div className="chem-explosion">
                  💥🔥💥
                </div>
              )}
              {isReacting && (
                <div className="chem-reaction">
                  ✨⚗️✨
                </div>
              )}
            </div>
            <div className="chem-gas-tube">
              <div className="chem-tube-line"></div>
              <div className="chem-tube-outlet"></div>
            </div>
          </div>
          <div className="chem-temperature-container">
            <div className="chem-temperature-label">Temperature:</div>
            <div className="chem-temperature-controls">
              <button
                className={`chem-temp-btn ${temperature === 'off' ? 'chem-temp-btn--active' : ''}`}
                onClick={() => setTemperature('off')}
              >
                Off
              </button>
              <button
                className={`chem-temp-btn ${temperature === 'warm' ? 'chem-temp-btn--active' : ''}`}
                onClick={() => setTemperature('warm')}
              >
                Warm
              </button>
              <button
                className={`chem-temp-btn ${temperature === 'hot' ? 'chem-temp-btn--active' : ''}`}
                onClick={() => setTemperature('hot')}
              >
                Hot
              </button>
              <button
                className={`chem-temp-btn ${temperature === 'very hot' ? 'chem-temp-btn--active' : ''}`}
                onClick={() => setTemperature('very hot')}
              >
                Very Hot
              </button>
            </div>
            {temperature !== 'off' && (
              <div className="chem-flame">
                {getFlameEmoji()}
              </div>
            )}
          </div>
          <button className="chem-clear-btn" onClick={handleClear}>
            Clear Mix
          </button>
          
          {/* Show current mixture */}
          {mixedChemicals.length > 0 && (
            <div className="chem-current-mix">
              <div className="chem-current-mix-label">Current mixture:</div>
              <div className="chem-mixer-contents">
                {mixedChemicals.map((id, idx) => {
                  const chem = chemicals.find(c => c.id === id)
                  return <span key={idx} className="chem-mixed-item">{chem?.formula}</span>
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right side - Liquids and solids */}
        <div className="chem-sources">
          {nonGases.map(renderChemicalSource          )}
        </div>
      </div>
    </div>
  )
}

export default ChemistryMixingPuzzle

