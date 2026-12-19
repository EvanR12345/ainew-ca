import styles from "./december.module.css";

const azure = "https://learn.microsoft.com/en-us/azure/databricks/release-notes/product/2026/december";
const entries = [
  ["Who closes an AI investigation?", "Azure Databricks introduced Lakewatch investigations that group alerts and let Genie query evidence and propose a verdict. The analyst can correct the findings before closing the case. A useful audit would count how often the analyst reverses that first verdict.", azure],
  ["One question can now reach several data teams", "In a Databricks beta, a lead Genie agent can delegate parts of a question to specialist agents. Ask sales and finance for quarterly revenue and they may return different totals. Check whether both counted refunds in the same quarter before combining their charts.", azure],
  ["Copilot gets a route into company tools", "Databricks added support for connecting the GitHub Copilot app to models, tools and skills through Unity Gateway. For a software team, the first decision is which actions a coding assistant should inherit. Reading an issue and changing its status carry different consequences.", azure],
  ["A single AI rule can cover a whole catalogue", "A Unity Gateway beta lets administrators apply a guardrail across multiple services. That cuts repetitive configuration work, but a mistaken rule can travel just as far. Test an ordinary request and a sensitive one before widening its scope.", azure],
  ["What does a correct answer cost in electricity?", "At PowerWise AI in Sfax, Tunisia, a panel put energy efficiency alongside computing performance. For a fair comparison, include the energy used by failed attempts. A small model that needs three retries may lose its apparent advantage.", "https://events.vtools.ieee.org/m/601066"],
  ["An efficiency challenge ends with a playable game", "On the second day in Sfax, teams built hardware and used it to play a game. That makes delay visible to the player. To turn a working prototype into evidence of energy savings, teams would also need power readings under the same workload.", "https://events.vtools.ieee.org/m/601439"],
  ["Genie can look beyond the company network", "Databricks began rolling out web search in Genie Code and Genie One to eligible workspaces. The default depends on the security profile. Before using it to research a client, check which parts of a question could leave the organization.", azure],
  ["What did that AI pilot actually cost?", "A new beta table estimates each workload’s share of a shared Databricks bill. That gives teams a starting point for comparing pilots. Divide the estimate by accepted outputs and include staff review time before comparing it with a manual process.", azure],
  ["A sideways invoice gets a second chance", "Databricks reported improvements to parsing rotated scans and detecting typed or electronic signatures. Try the same invoice upright and sideways, then compare totals and line items. Detecting a signature still leaves the signer’s identity unresolved.", azure],
  ["Anthropic revisits two risks in its August report", "Anthropic updated its assessments of misalignment and automated AI research. The distinction matters. A system might follow its instructions closely while speeding up work beyond a team’s ability to review it. Each risk calls for a different test.", "https://www.anthropic.com/news"],
  ["An old model name can break a working app", "Azure Databricks retired GPT-5, mini and nano on its platform and said requests would not automatically redirect. Teams migrating a workflow should replay old inputs and check output formats. A valid answer in a new format can still break a spreadsheet import.", azure],
  ["An AI request gets a clearer paper trail", "A preview of the Databricks usage table separates who initiated a request from the identity it ran under. That matters when an employee starts a job that uses a shared service account. Both identities help explain why a file was accessible.", azure],
  ["Reliability engineers take on large models", "The IEEE Xi’an chapter scheduled a meeting on how large models change reliability engineering. One problem worth bringing to that discussion is intermittent failure. Run the same maintenance question repeatedly and record the rare unsafe answer alongside the typical one.", "https://events.vtools.ieee.org/m/601950"],
  ["Can researchers still explain an agent’s work?", "OpenAI described efforts to preserve human understanding as AI takes on more research tasks. A practical test for a lab meeting is to close the generated report and ask a colleague to explain which assumption would overturn the result.", "https://openai.com/index/preserving-human-understanding/"],
  ["How independent is an evaluator inside an AI lab?", "Anthropic proposed seven principles for outside evaluators working within frontier labs. Access can reveal failures that public testing misses. The question for readers is whether the evaluator can report a finding the host disputes.", "https://www.anthropic.com/news/policy-principles-embedded-evaluators"],
  ["A common interface for lab equipment", "Anthropic described a hardware standard with Arm and HHMI’s Janelia Research Campus that lets agents operate instruments within device limits. A lab considering the preview should identify where each limit is enforced and who can stop the equipment.", "https://www.anthropic.com/news/model-hardware-standard-arm"],
  ["A catalogue of scientific leads opens for scrutiny", "Anthropic announced Claude Conjectures and up to US$100 million in grants to pursue candidate findings from public data. A pattern spotted in an archive is a lead. Independent confirmation on fresh data is what would make it useful evidence.", "https://www.anthropic.com/news"],
  ["Anthropic sets new boundaries for AI research", "Anthropic described restrictions on pretraining research assistance for its next Opus model. For research teams, a visible refusal matters because it distinguishes an intentional limit from a failed job that might otherwise be retried for hours.", "https://www.anthropic.com/news/expanding-safeguards-ai-research"],
  ["What should a student still be able to do alone?", "Taiwan Tech’s Human-Centered AI workshop scheduled a panel on changes to work and learning. A Canadian classroom could test that question with two assignments. Let students use an assistant for the first, then ask them to explain and correct an unfamiliar example independently.", "https://sites.google.com/view/hcai-workshop2026/program"],
] as const;

export function DecemberBriefing() {
  return <section className={`shell ${styles.digest}`} id="december" aria-labelledby="digest-title">
    <header><p>DAILY BRIEFING · DECEMBER 1–19, 2026</p>
      <h2 id="digest-title">19 days in AI</h2>
      <p>From a sideways invoice to a science grant, one story for each day. Published December 19. Dates refer to announcements and events.</p>
    </header>
    <div>{entries.map(([title, body, url], index) => {
      const day = index + 1;
      return <details key={title} open={day === 19}>
        <summary><time dateTime={`2026-12-${String(day).padStart(2,"0")}`}>Dec {day}</time>{title}</summary>
        <p>{body}</p>
        <a href={url}>{url === azure ? "Microsoft release notes" : new URL(url).hostname.replace("www.", "")}</a>
      </details>;
    }).reverse()}</div>
  </section>;
}
