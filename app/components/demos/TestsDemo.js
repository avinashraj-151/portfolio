const sets = [["24 topic tests, 45 minutes each", 18], ["12 subject tests, 90 minutes each", 18], ["12 full tests, 180 minutes each", 36]]

export default function TestsDemo() {
  return (
    <div>
      <ul className="tests">{sets.map(([name, hours]) => <li key={name}>{name}<span>{hours} hours</span><i style={{ "--w": `${(hours / 36) * 100}%` }} /></li>)}</ul>
      <p className="note">Exam practice in the full series, by time.</p>
    </div>
  )
}
