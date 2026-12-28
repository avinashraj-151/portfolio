import Stage from "../../clearfocus/Stage"

const scenes = [["article", "A news story about a ferry, with only its headline, picture and text"]]

/** The same news page with and without its ads. */
export default function ClearDemo() {
  return <Stage scenes={scenes} sizes="(max-width: 900px) 92vw, 620px" />
}
