import ClearDemo from "./ClearDemo"
import CrewDemo from "./CrewDemo"
import ExamDemo from "./ExamDemo"
import LoanDemo from "./LoanDemo"
import MatchDemo from "./MatchDemo"
import SnapDemo from "./SnapDemo"
import TestsDemo from "./TestsDemo"
import TrumpDemo from "./TrumpDemo"

const demos = { clear: ClearDemo, crew: CrewDemo, exam: ExamDemo, loan: LoanDemo, match: MatchDemo, snap: SnapDemo, tests: TestsDemo, trump: TrumpDemo }

export default function Demo({ name }) {
  const It = demos[name]
  return It ? <It /> : null
}
