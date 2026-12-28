import ClearDemo from "./ClearDemo"
import CrewDemo from "./CrewDemo"
import CropDemo from "./CropDemo"
import ExamDemo from "./ExamDemo"
import LoanDemo from "./LoanDemo"
import MatchDemo from "./MatchDemo"
import TestsDemo from "./TestsDemo"
import TrumpDemo from "./TrumpDemo"

const demos = { clear: ClearDemo, crew: CrewDemo, crop: CropDemo, exam: ExamDemo, loan: LoanDemo, match: MatchDemo, tests: TestsDemo, trump: TrumpDemo }

export default function Demo({ name }) {
  const It = demos[name]
  return It ? <It /> : null
}
