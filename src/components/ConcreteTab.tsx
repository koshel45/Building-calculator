import React from 'react'
import InputGroup from './common/InputGroup'

interface ConcreteTabProps {
  buildingLength: string
  setBuildingLength: (val: string) => void
  foundationDepth: string
  setFoundationDepth: (val: string) => void
}

const ConcreteTab: React.FC<ConcreteTabProps> = ({
  buildingLength,
  setBuildingLength,
  foundationDepth,
  setFoundationDepth
}) => {
  return (
    <div className="input-fields">
      <InputGroup>
        <label htmlFor="concreteLength">Довжина фундаменту (м):</label>
        <input
          id="concreteLength"
          type="number"
          min="0"
          step="any"
          placeholder="Введіть довжину"
          value={buildingLength}
          onChange={(e) => setBuildingLength(e.target.value)}
        />
      </InputGroup>

      <InputGroup>
        <label htmlFor="concreteDepth">Глибина закладання (м):</label>
        <input
          id="concreteDepth"
          type="number"
          min="0"
          step="any"
          placeholder="Введіть глибину"
          value={foundationDepth}
          onChange={(e) => setFoundationDepth(e.target.value)}
        />
      </InputGroup>

      {buildingLength && foundationDepth && (
        <div className="calculation-result">
          <strong>Площа фундаменту: {(parseFloat(buildingLength) * parseFloat(foundationDepth)).toFixed(2)} м²</strong>
        </div>
      )}
    </div>
  )
}

export default ConcreteTab

