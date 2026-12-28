import type { Metadata } from "next";
import { haversineKm, textbookPartnerExample } from "@/server/services/research/algorithms";

export const metadata: Metadata = { title: "Research" };

const papers = [
  {
    area: "Waste images",
    work: "Bircanoğlu et al., RecycleNet, INISTA 2018",
    used: "On TrashNet, DenseNet121 with ImageNet fine-tuning reached 95% test accuracy. RecycleNet changed dense-block skip connections and cut parameters from about 7 million to about 3 million.",
    href: "https://doi.org/10.1109/inista.2018.8466276",
  },
  {
    area: "Waste images",
    work: "Aral, Keskin, Kaya, and Haciömeroğlu, IEEE Big Data 2018",
    used: "TrashNet classes. DenseNet121 fine-tuned with Adam: they report 95% test accuracy. InceptionResNetV2: 94%.",
    href: "https://doi.org/10.1109/bigdata.2018.8622212",
  },
  {
    area: "Partner choice",
    work: "Önüt and Soner, Waste Management 2008",
    used: "Fuzzy TOPSIS, with AHP weights, to rank solid-waste transshipment sites in Istanbul.",
    href: "https://doi.org/10.1016/j.wasman.2007.05.019",
  },
  {
    area: "Partner choice",
    work: "Gümüş, Expert Systems with Applications 2009",
    used: "Fuzzy AHP then TOPSIS for hazardous-waste transport firms.",
    href: "https://doi.org/10.1016/j.eswa.2008.03.013",
  },
  {
    area: "Space",
    work: "Ahmad, Imran, Jamil, Iqbal, and Kim, IEEE Access 2020",
    used: "Haversine distance inside a route objective: shorter distance, more waste collected.",
    href: "https://doi.org/10.1109/access.2020.2988173",
  },
  {
    area: "Evidence",
    work: "Ossowski and Chaber, PAEE 2026",
    used: "aHash, dHash, pHash, and PDQ, matched by Hamming distance after social-media recompression.",
    href: "https://doi.org/10.1109/paee71887.2026.11660698",
  },
  {
    area: "Evidence",
    work: "Starling Lab and Four Corners",
    used: "C2PA manifest and Four Corners display. Integrity records on IOTA. Images stored on Filecoin and served over IPFS.",
    href: "https://starlinglab.org/case-studies/setting-the-record-straight-in-brazils-burning-wetlands/",
  },
  {
    area: "Citizen reports",
    work: "Baker et al., Citizen Science: Theory and Practice 2021",
    used: "259 ecological schemes; verification details found for 142. Expert review was the most common. They propose automation or community review first, then experts for flagged records.",
    href: "https://doi.org/10.5334/cstp.351",
  },
];

const steps = [
  "Keep the six evidence signals separate. One detector still does not decide the outcome.",
  "Add dHash beside the blockhash. It is stored. It is not yet a decision signal.",
  "Show TOPSIS as a worked example with made-up options, the way the papers do, until real partner coordinates exist.",
  "Use Haversine only when both sides have stored coordinates. None of the sample partners have coordinates.",
  "Leave vision classification at awaiting a model. No TrashNet accuracy is copied onto a GreenLoop photo.",
];

export default function ResearchPage() {
  const example = textbookPartnerExample();
  const degree = haversineKm({ lat: 0, lon: 0 }, { lat: 1, lon: 0 });
  return (
    <div className="space-y-8">
      <header>
        <p className="text-sm uppercase tracking-[0.16em] text-forest-mid">Review itinerary</p>
        <h1 className="mt-2 font-serif text-5xl text-forest-deep">Papers first. Then a formula you can rerun.</h1>
        <p className="mt-3 max-w-2xl text-muted">GreenLoop does not copy another paper’s accuracy onto its own photos. Each number below is either their reported result or a formula run on this page.</p>
      </header>
      <ol className="grid gap-3 md:grid-cols-2">
        {steps.map((step, index) => (
          <li key={step} className="rounded-3xl border border-line bg-white/80 p-4">
            <p className="text-xs text-forest-mid">Step {index + 1}</p>
            <p className="mt-1 text-sm">{step}</p>
          </li>
        ))}
      </ol>
      <section>
        <h2 className="font-serif text-3xl text-forest-deep">What already exists</h2>
        <ul className="mt-4 grid gap-3">
          {papers.map((paper) => (
            <li key={paper.href} className="rounded-3xl border border-line bg-white/80 p-4">
              <p className="text-xs uppercase tracking-wide text-forest-mid">{paper.area}</p>
              <h3 className="mt-1 font-medium text-forest-deep">{paper.work}</h3>
              <p className="mt-1 text-sm text-muted">{paper.used}</p>
              <a href={paper.href} className="mt-2 inline-block text-sm text-forest underline">{paper.href.replace("https://", "")}</a>
            </li>
          ))}
        </ul>
      </section>
      <section className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-[1.7rem] bg-forest p-5 text-ivory">
          <h2 className="font-serif text-2xl">Haversine check</h2>
          <p className="mt-2 text-sm text-sage-soft">One degree of latitude at the equator, Earth radius 6371 km. Not a GreenLoop site.</p>
          <p className="mt-4 font-serif text-5xl">{degree.toFixed(2)} km</p>
        </article>
        <article className="rounded-[1.7rem] border border-line bg-white/80 p-5">
          <h2 className="font-serif text-2xl text-forest-deep">TOPSIS example</h2>
          <p className="mt-2 text-sm text-muted">Example A, B, and C are not organisations. Weights: material 0.5, distance 0.3, verified 0.2.</p>
          <ol className="mt-4 space-y-2">
            {example.rank.map((index, place) => (
              <li key={example.names[index]} className="flex justify-between text-sm">
                <span>{place + 1}. {example.names[index]}</span>
                <span>{example.closeness[index].toFixed(3)}</span>
              </li>
            ))}
          </ol>
        </article>
      </section>
    </div>
  );
}
