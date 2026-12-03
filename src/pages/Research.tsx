const STUDIES = [
  ["[1] Tunio et al. (2025)", "Technology in modernizing the judiciary and legal process in Pakistan", "Access barriers: backlogs, cost, distance — technology can widen access."],
  ["[2] Ullah et al. (2022)", "Causes of delay in civil suits in Swat (361 litigants)", "About 65% believed stronger parties drag out cases to pressure weaker ones."],
  ["[3] Yuan et al. (2024)", "Legal question bank with large-scale pre-trained language model (Hong Kong)", "Lay descriptions can be mapped to legal information; transfer to Pakistan/Urdu needs testing."],
  ["[4] Li et al. (2024, preprint)", "Legal AI question-answering for access to justice", "Small verified corpora and careful design improve reliability."],
  ["[5] Goodson & Lu (2023, preprint)", "Intention/context elicitation in legal-aid intake", "Clarifying questions improve intake quality — basis for AdlAI's Analyse step."]
];
const REFS = [
  "[1] S. H. Tunio, A. Almani, and Z. Amber, “The role of technology in modernizing the judiciary and legal process in Pakistan,” Al-Salihat J. Women, Soc. Religion, vol. 4, no. 4, Oct.–Dec. 2025.",
  "[2] F. Ullah, Mansoor, and S. Badshah, “Multiple frames of reference: Causes of delay in civil suits in Swat, Khyber Pakhtunkhwa,” Pak. Soc. Sci. Rev., vol. 6, no. 2, pp. 929–941, Apr.–Jun. 2022, doi: 10.35484/pssr.2022(6-II)77.",
  "[3] M. Yuan, B. Kao, T.-H. Wu, M. M. K. Cheung, H. W. H. Chan, A. S. Y. Cheung, F. W. H. Chan, and Y. Chen, “Bringing legal knowledge to the public by constructing a legal question bank using large-scale pre-trained language model,” Artif. Intell. Law, vol. 32, no. 3, pp. 769–805, Sep. 2024, doi: 10.1007/s10506-023-09367-6.",
  "[4] J. Li, R. V. Bhambhoria, S. Dahan, and X. Zhu, “Experimenting with legal AI solutions: The case of question-answering for access to justice,” arXiv:2409.07713, Sep. 2024.",
  "[5] N. Goodson and R. Lu, “Intention and context elicitation with large language models in the legal aid intake process,” arXiv:2311.13281, Nov. 2023."
];
export default function Research() {
  return <div><p className="kicker">Research grounding · Report §§1–2</p><h1 className="text-3xl font-bold text-forest-800">Why AdlAI is designed this way</h1>
  <section className="card p-5 mt-4"><h2 className="font-bold text-xl">The problem</h2><p className="mt-2">Ordinary citizens often cannot match their situation to the right law, cannot parse legal language, and cannot find the complaint route. In Swat, Ullah et al. [2] surveyed <strong>361 litigants</strong> and found <strong>about 65%</strong> believed stronger parties drag out cases to pressure weaker ones. Backlogs, cost and rural distance widen the gap [1].</p>
  <h3 className="font-bold mt-4">Research gap</h3><p>Pakistani studies describe access problems without testing citizen-facing AI; AI-assistant studies are largely foreign and English-based. AdlAI tests verified-source, trilingual design for Pakistan.</p></section>
  <section className="card p-5 mt-4"><h2 className="font-bold text-xl">Table 1 — Summary of reviewed studies</h2><div className="overflow-x-auto mt-2"><table className="w-full text-sm"><thead><tr className="text-left"><th className="p-2">Study</th><th className="p-2">Focus</th><th className="p-2">Lesson for AdlAI</th></tr></thead><tbody>{STUDIES.map(s => <tr key={s[0]} className="border-t"><td className="p-2 font-bold">{s[0]}</td><td className="p-2">{s[1]}</td><td className="p-2">{s[2]}</td></tr>)}</tbody></table></div></section>
  <section className="card p-5 mt-4"><h2 className="font-bold text-xl">Existing platforms &amp; comparison framework</h2><p className="mt-2">The report names LawYaar, Wakeel.org and NAZ Assist as existing local platforms and makes <strong>no claims</strong> about them. AdlAI's comparison framework — verified citations, trilingual handling, safeguards, evaluation — is <strong>to be validated</strong> through competitor comparison and user research; no competitor features or prices are asserted here.</p></section>
  <section className="card p-5 mt-4"><h2 className="font-bold text-xl">References</h2><ol className="mt-2 space-y-2 text-sm">{REFS.map(r => <li key={r}>{r}</li>)}</ol><p className="text-sm mt-3">Two of the five sources ([4], [5]) are preprints that have not yet been peer reviewed — disclosed in the report and here.</p></section></div>;
}
