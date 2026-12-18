# Last Things: literature review

**Designing banking support for the bereaved in the UK: what HCI, psychology, regulation and service research tell us**

Prepared for the Last Things concept case study (unaffiliated; written for UK banks in general, no bank named). December 2026.

---

## Abstract

When someone dies in the UK, a relative or executor must find the accounts, tell each bank, stop payments, fund the funeral, apply for probate and settle what is left. This review brings together 60 sources from human-computer interaction (HCI), bereavement psychology, public administration, behavioural economics, UK financial regulation and charity research to ask how a banking app could carry more of that load. HCI has studied death for well over fifteen years, but mostly through digital legacy, memorialisation and social media; the financial paperwork of death is almost absent. UK grey literature fills part of the gap: 61% of bereaved adults with administrative responsibilities had difficulty with at least one task, and around four in ten executors wait more than three months for a bank to settle. Psychology suggests the problem is less that grief destroys reasoning and more that distress, divided attention and poorly designed processes compound each other. We derive design implications and map each to a product surface.

---

## 1. Method of the review

### 1.1 What kind of review this is

This is a narrative, thematic review, not a systematic review. It was carried out by one reviewer over a single working session in December 2026, without a second screener and without a registered protocol. It should be read as a structured, honest map of the field rather than an exhaustive census. No primary research was carried out; every claim below rests on an external source that was checked to exist.

### 1.2 Where we searched

- **Web search** (general engine, standard and extended modes) to locate papers, regulator pages and charity reports.
- **Crossref REST API** (`api.crossref.org/works`, bibliographic query) to confirm title, authors, venue, year, pages and DOI for every academic source. This is the main verification step. Every DOI in the reference list resolved to the stated metadata.
- **Semantic Scholar Graph API** and **PubMed E-utilities** to retrieve abstracts for the psychology papers, so findings are reported from the abstract rather than from memory.
- **ACM Digital Library** records (via Crossref and DOI pages) for CHI, CSCW, DIS and NordiCHI papers.
- **Primary documents** read in full or in large part: FCA FG21/1 (57 pages) and FG22/5, the Marie Curie *Making "Sadmin" Simple* briefing (2024), Towers, Reed and Balazs (2023), both Which? investigations (2021, 2025), the HMCTS Family Court Statistics Quarterly for April to June 2026, the ONS death registration summary for 2024, two FCA multi-firm review pages, two Cifas releases, and the Hussain (2021) article on Chayn's principles.

### 1.3 Search terms

Combinations of: *thanatosensitive*, *bereavement* AND (*technology* OR *HCI* OR *design*), *digital legacy*, *post-mortem data*, *legacy contact*, *technology heirlooms*, *digital inheritance*, *death administration*, *sadmin*, *executor* AND *bank*, *probate* AND (*delay* OR *statistics*), *grief* AND (*cognition* OR *executive function* OR *attention*), *prolonged grief disorder prevalence*, *trauma-informed design* OR *trauma-informed computing*, *sensitive settings*, *life transitions* OR *life disruptions*, *unofficial proxy* AND *banking*, *administrative burden*, *sludge*, *vulnerable customers* AND *FCA*, *Consumer Duty* AND *friction*, *Death Notification Service*, *Tell Us Once*, *Bereavement Principles*, *deceased identity fraud* OR *impersonation of the deceased*.

### 1.4 Inclusion and exclusion

Included:

1. Peer-reviewed HCI, CSCW or design research on death, bereavement, digital legacy, or sensitive life transitions.
2. Peer-reviewed psychology on grief and cognition, preferring meta-analyses and population studies.
3. Foundational design and behavioural sources that the case study applies directly (heuristics, value-sensitive design, calm technology, service blueprinting, sludge, administrative burden).
4. UK regulator, government, court and official statistics publications.
5. UK charity and consumer-body research with a stated method and sample.

Excluded: vendor marketing; undated or unsourced statistics (for example, older figures on deceased-identity fraud that circulate without a traceable primary report); preprints whose venue could not be confirmed; US-only legal guidance; anything whose existence or key figure could not be checked. Where a figure was requested in the brief but could not be found in a primary source, it is omitted rather than reported (see 1.6).

### 1.5 Numbers

Roughly 120 records were returned across all searches and API queries. About 85 were screened on title, abstract or landing page. 60 met the criteria and are included: 38 peer-reviewed papers and proceedings items, 6 books, chapters, law-review or practitioner articles, and 16 grey-literature items (regulator, government, official statistics, charity, consumer body, industry). The primary text was read in full or in the relevant sections for 12 of the grey-literature items and for one peer-reviewed article (Towers et al., 2023); the remaining sources were assessed from abstracts, publisher records and, for a few, secondary descriptions. This matters: where we characterise a paper's argument we have tried to stay close to its abstract.

### 1.6 Limits and honesty notes

- **Single reviewer, one session.** Selection bias is likely; well-cited HCI work is over-represented relative to less-indexed venues.
- **Not found.** No peer-reviewed HCI paper was found that studies the bank-side administration of a death (closing accounts, releasing funeral money, probate thresholds). We searched specifically for it. That absence is a finding, but we may have missed conference workshop papers or theses.
- **Requested items we could not verify.** No current Cifas figure isolating deceased-identity ("ghosting") cases was found; the only recent Cifas reference is qualitative (Cifas, 2025). The Bereavement Principles date from 2016 and were updated in 2026. The full text was not retrieved, so only the three principles quoted in a secondary source are used. A "Scott et al., CHI 2023" trauma-informed paper could not be located; the nearest verified work is Randazzo and Ammari (2023) and the CSCW 2023 workshop it fed into.
- **Survey data quality.** Which? panels and charity polls are not probability samples of all bereaved people. They are reported with their base sizes and should be read as indicative.
- **Date.** Statistics are the latest found as of December 2026.

---

## 2. Thematic synthesis

Seven themes came out of the reading. Each sets out what the literature says, where sources disagree or leave tension, and a single design implication for Last Things.

### Theme 1. HCI has studied death for well over fifteen years, but mostly as memory and data, not money

**What the literature says.** Massimi and Charise (2009) coined *thanatosensitivity*: an approach that brings mortality, dying and death into HCI research and design rather than treating users as immortal. Massimi and Baecker's (2010) survey and interview study was one of the first to describe how bereaved people inherit devices and digital estates, and Odom, Harper, Sellen, Kirk and Banks (2010) showed how families negotiate which of the dead person's things are kept, displayed or put away. Massimi, Odom, Banks and Kirk (2011) then framed the end of life as one more stage of a *lifespan-oriented* HCI, and Massimi and Baecker (2011) set out practical guidance for building systems for the bereaved. Later work on *technology heirlooms* (Odom et al., 2012) and *digital artifacts as legacy* (Gulotta et al., 2013) asked what digital things are worth passing on.

UK work led by Moncur widened the frame from objects to the period between death and final disposition. Moncur, Bikker, Kasket and Troyer (2012) mapped the roles technology plays in that post-mortem interval, including the practical business of informing people. Brubaker's programme moved the discussion from inheritance to *stewardship*: in Brubaker, Hayes and Dourish (2013) Facebook expanded mourning in time and space; in Brubaker et al. (2014) the people left managing a profile described duties and relationships, not ownership; and Brubaker and Callison-Burch (2016) describe how that stewardship framing became Facebook's Legacy Contact. Gach and Brubaker (2021) found that people pick the friend they feel closest to, but expect things of post-mortem profile management that the tool doesn't do. Doyle and Brubaker's (2023) systematic review of digital legacy work confirms the shape of the field: memorialisation, data and identity dominate.

**Tensions.** Two framings compete. *Inheritance* treats the dead person's things as property that passes to someone. *Stewardship* treats the survivor as acting on behalf of the dead and of other people, with responsibilities rather than rights (Brubaker et al., 2014). Bank administration sits awkwardly between the two: probate law is about inheritance, but the lived work of an executor is stewardship, carried out for siblings, beneficiaries and creditors. A second tension is scope. The early agenda (Massimi & Baecker, 2010; Massimi et al., 2011) explicitly included the practical and the mundane, yet the field that followed concentrated on social media and keepsakes. We found no peer-reviewed HCI study of closing a bank account after a death.

**Design implication.** Model the user as a *steward with a defined role* (executor, administrator, joint account holder, next of kin helping), each with its own permissions and its own view of what is theirs to do, rather than as a generic "customer who reported a death".

### Theme 2. Grief, attention and decisions: what the evidence actually supports

**What the literature says.** Bereavement is associated with raised risks to physical and mental health and with higher mortality, particularly early on (Stroebe, Schut & Stroebe, 2007). Most people adapt over time; a minority develop prolonged or complicated grief (Shear, 2015), with a meta-analytic pooled prevalence of 9.8% among adults bereaved by non-violent deaths (Lundorff et al., 2017). The Dual Process Model (Stroebe & Schut, 1999) is the most useful lens for designers: grieving people *oscillate* between loss-oriented coping (attending to the loss itself) and restoration-oriented coping (dealing with the new tasks and roles the death creates). Paperwork is restoration work. The model says that moving between the two, and taking time off from both, is healthy.

On cognition the evidence is more careful than popular accounts. Ward, Mathias and Hitchings (2007) found that recently widowed older adults did worse on attention, processing speed and verbal fluency, but that the differences largely disappeared once depression, anxiety and stress were controlled for. In the population-based Rotterdam Study, Saavedra Pérez et al. (2015) found small but measurable cognitive and brain-volume differences in people with complicated grief, and none in normal grief. O'Connor and Arizmendi (2014) found that people with complicated grief were slowed specifically by grief-related words, without general deficits in working memory or set-shifting. Cognitive load theory (Sweller, 1988) and the scarcity research of Mani, Mullainathan, Shafir and Zhao (2013) add a mechanism: when attention is consumed by a pressing concern, less is left for unfamiliar, multi-step tasks.

**Tensions.** There is a real risk of over-claiming that "grief impairs executive function" and designing as if bereaved users cannot cope. The better-controlled studies suggest that ordinary grief does not, by itself, damage reasoning; the burden comes from distress, divided attention, and process complexity acting together. That supports designing for interruption and emotional load rather than for incapacity. A second tension: grief-related cues (the dead person's name, photograph, account nickname) are unavoidable in this product, and O'Connor and Arizmendi found that grief-related words slowed people with complicated grief. They tested words, not photographs, so applying the result to images is our inference.

**Design implication.** Design for *oscillating, interruptible attention*, not diminished intelligence: one decision per screen, everything saved automatically, no session time-outs that lose work, the ability to step away and come back to a clear "where you left off", and user control over how prominently the person who died is named or pictured.

### Theme 3. Death administration is administrative burden, and much of it is sludge

**What the literature says.** UK sociology now names the problem directly. Towers, Reed and Balazs (2023) interviewed 21 bereaved people and describe death administration as a complex set of time-sensitive procedures during a period of vulnerability; every participant had difficulty with banks, companies or government in some way. Participants reported documents sent to one part of a bank not reaching another, repeated identity checks, and firms that would only pay the dead account holder. Towers and Reed (2025) add that success depends on the cultural and social capital people can draw on, so the burden falls hardest on those with fewer resources. The UK Commission on Bereavement (2022) found that 61% of bereaved adults with administrative responsibilities had difficulty with at least one practical or administrative task, and Marie Curie's (2024) follow-up polling put numbers on the volume: on average 6.4 organisations to notify, with 28% taking seven months or more to close accounts. Which? found around four in ten executors waiting more than three months for a bank to settle (Which?, 2025), up sharply during the pandemic (Which?, 2021).

Public administration offers the theory. Moynihan, Herd and Harvey (2015) split administrative burden into *learning costs* (finding out what to do), *compliance costs* (doing it) and *psychological costs* (stress, stigma, loss of autonomy). Herd and Moynihan (2018) argue that such burdens are often policy by other means rather than accidents. Sunstein (2019) calls the unnecessary friction *sludge*, and proposes *sludge audits* to find and remove it (Sunstein, 2022). UK regulation has adopted the word: the FCA's Consumer Duty guidance tells firms to avoid "sludge" that stops customers acting in their interests and to justify any added step (FCA, 2022, paras 5.46, 9.19–9.25).

**Tensions.** Some friction is legitimate. Probate thresholds, proof of death and identity checks protect the estate and the beneficiaries (see Theme 5). The FCA's own framing separates "positive friction" from sludge but leaves firms to judge which is which. A second tension is digital exclusion: Towers et al. (2023) report participants who found online-only processes a barrier, so moving the journey into an app can reduce burden for some and add it for others.

**Design implication.** Run a *sludge audit* on the bank's bereavement journey and design out learning and compliance costs: say up front everything that will be needed, accept documents once and share them across the bank, show the status and the next date for every task, and keep a phone and branch route that uses the same case record.

### Theme 4. Bereavement is a named vulnerability, and regulation sets the floor

**What the literature says.** The FCA's guidance on vulnerable customers lists four drivers of vulnerability, and life events "such as bereavement" are one of them (FCA, 2021, para 2.5). It warns that bereavement can lead to further vulnerability such as mental ill-health or low resilience (para 2.10), that stressful circumstances after bereavement can make people more susceptible to harm when communications are unclear (para 4.63), and that customers "should not have to repeat information" (para 4.60). It gives good practice (a specialist adviser who explains the process and cancels the partner's direct debits) and poor practice (a customer told to come back tomorrow because no one "does bereavement today"). It names a trade-association "tell us once" service for notifying several banks at once, which is the Death Notification Service. The Consumer Duty (FCA, 2022) raises the bar from fair treatment to good outcomes. The industry's own Bereavement Principles, announced in 2016, already committed banks to allow payments from the deceased's account for funeral bills, probate fees and inheritance tax, to train staff in empathy, and to offer one-stop notification across a bank's brands (British Bankers' Association, 2016, as reported in The Gazette).

Supervisory work shows the gap between principle and practice. The FCA's 2025 multi-firm review of how banks handle bereavement and power of attorney found staff unclear on what to do and how fast, people unable to reach funds for essential bills, and customers having to repeat information across departments, while also noting that most firms had dedicated bereavement teams (FCA, 2025). A 2026 review of investment firms found some still charging advice fees until an original death certificate arrived (FCA, 2026).

**Tensions.** FG21/1 is guidance, not rules, and it deliberately avoids prescribing journeys. It encourages specialist bereavement teams but also expects every frontline colleague to cope, which pulls in two directions: concentrate expertise, or spread it. The regulator also frames vulnerability as a spectrum ("all customers are at risk of becoming vulnerable"), which argues against a separate, stigmatising "vulnerable" mode.

**Design implication.** Treat FG21/1 and the Bereavement Principles as *acceptance criteria*: a visible route to release funeral money directly to the funeral director, a single case record that any colleague can see, a warm handover to a named specialist on request, and plain-language communication tested with people under stress.

### Theme 5. Protecting the estate without punishing the genuine bereaved

**What the literature says.** A death creates an opening for fraud in two directions. Criminals misuse the identities of dead people; Cifas (2025) reported that a 109% rise in gambling-related identity fraud in the first half of 2025 involved criminals exploiting onboarding weaknesses "such as misusing identities of deceased individuals". Criminals also target the living: Cifas (2020) warned that fraudsters were "increasingly targeting people recently bereaved", posing as debt collectors or as bearers of news of an inheritance. Banks respond by freezing accounts and asking for proof of death and authority, which is where the bereaved meet repeated identity checks and lost documents (Towers et al., 2023; FCA, 2025).

HCI research on banking proxies shows what happens when the official route is too hard. Older adults routinely share online banking credentials with close others who help them, an "unofficial proxy" arrangement that puts privacy and security at risk (Latulipe, Dsouza & Cumbers, 2022). A UK replication and co-design study found the same pattern and called for flexible, easily authenticated ways to formalise the helper's role (Barber, Soubutts, Knowles & Singh, 2025). Families who already use a parent's login before the death are likely to keep using it after, which is both unlawful and invisible to the bank.

**Tensions.** The Consumer Duty treats anti-fraud steps as legitimate "positive friction" (FCA, 2022, para 9.24), but the same checks, applied without proportion, become the sludge described in Theme 3. Chayn's trauma-informed principles name this trade-off directly: remove unnecessary obstacles but keep friction that protects data and rights (Hussain, 2021). There is no published evidence we could find on the size of the deceased-identity fraud problem in the UK today, so the right level of friction cannot yet be set from data.

**Design implication.** Use *proportionate, tiered verification*: low-risk actions (telling the bank, stopping marketing, freezing cards, seeing which products exist) need light proof; moving money or changing payees needs strong proof; and every check explains, in one sentence, what it protects. Offer a legitimate helper role so families do not fall back on shared passwords, and warn about bereavement scams inside the journey.

### Theme 6. Designing in a sensitive setting: care, tone and calm

**What the literature says.** Waycott et al. (2015) describe the ethical and emotional demands of technology research in sensitive settings, including care for participants and for researchers. Trauma-informed approaches offer a practical vocabulary. The UK working definition lists six principles: safety, trust, choice, collaboration, empowerment and cultural consideration (Office for Health Improvement and Disparities, 2022). Chen et al. (2022) translate the same tradition into *trauma-informed computing*, arguing that ordinary technology can retraumatise and that safety, trust and enablement should be design goals for all users. Randazzo and Ammari (2023) show how trauma survivors judge online spaces by their sense of safety and control, and a CSCW workshop extended this into collaborative trauma-informed design (Randazzo et al., 2023). Chayn's nine principles, written up by Hussain (2021), add *empathy* in the form of warm, minimal interfaces and *hope* in the avoidance of harsh words and distressing imagery.

From older design traditions, calm technology argues that technology should move easily between the periphery and the centre of attention rather than demand it (Weiser & Brown, 1997); value-sensitive design asks designers to name the values at stake for direct and indirect stakeholders and to trade them off explicitly (Friedman & Hendry, 2019); and usability heuristics such as visibility of system status, user control and error prevention (Nielsen, 1994; Norman, 2013) apply with extra weight when errors cost a grieving person money or a second phone call. Progressive disclosure (Nielsen, 2006) offers a way to keep the full complexity of probate available without showing it all at once.

HCI work on life transitions shows that people need technology to help them find a "new normal" after disruption (Massimi, Dimond & Le Dantec, 2012), and studies of relationship break-ups show that deciding what to keep or dispose of from a shared digital life is emotionally loaded and often put off (Sas & Whittaker, 2013; Herron, Moncur & van den Hoven, 2017). Getty et al. (2011) found that people keep writing to the dead on Facebook, maintaining *continuing bonds* rather than closing the relationship.

**Tensions.** Most grief is not trauma, and importing trauma language wholesale risks pathologising an ordinary experience. The principles are still useful because they describe what safety and control feel like, not a diagnosis. Calm design also pulls against urgency: some tasks (stopping a payment, protecting against fraud) do need prompt attention. And the language of banking ("close", "deceased", "estate") clashes with the continuing-bonds finding that people do not experience the relationship as ended.

**Design implication.** Make *calm the default and urgency the exception*: no marketing, no celebration animations or progress gamification, notifications the user schedules, wording reviewed for warmth ("the account in Dad's name" rather than "deceased account" where the user chooses), and a human route visible on every screen.

### Theme 7. The journey crosses organisations, so it is a service-design problem

**What the literature says.** The bereaved do not experience "a bank". They experience a registrar, Tell Us Once, several banks, utilities, the probate registry, the funeral director and HMRC in an overlapping sequence. Tell Us Once covers most of government, but not private firms, and 59% of bereaved people polled were unaware of it (Marie Curie, 2024). Towers et al. (2023) found Tell Us Once was valued by participants, while none had heard of the private-sector Death Notification Service or Life Ledger. Probate itself now runs mostly online: 92% of probate applications in April to June 2026 were digital, and grants took about five weeks, but grants that were stopped took about 14 weeks (Ministry of Justice, 2026). Service blueprinting (Shostack, 1984; Bitner, Ostrom & Morgan, 2008) exists to make exactly these backstage handoffs visible: which department holds the death certificate, who can release funeral money, what triggers a stopped grant.

**Tensions.** A single bank can only fix its own part. Cross-industry notification services exist but are little known, and a bank-built app risks becoming one more place to tell. The FCA's guidance favours "tell us once" behaviour within and across firms (FCA, 2021, para 4.60), yet the market incentive to integrate is weak.

**Design implication.** Blueprint the end-to-end service, not the screens: show the user the whole map (what the bank does, what the probate registry does, what they do), integrate with or point to the Death Notification Service and Tell Us Once at the right moment, and design the backstage so a document uploaded once reaches every team that needs it.

---

## 3. Summary table

| Theme | Key sources | Design implication | Where it shows up in the product |
|---|---|---|---|
| 1. Death in HCI: memory and data, not money | Massimi & Charise (2009); Massimi & Baecker (2010, 2011); Massimi et al. (2011); Odom et al. (2010, 2012); Moncur et al. (2012); Brubaker et al. (2013, 2014); Brubaker & Callison-Burch (2016); Gach & Brubaker (2021); Doyle & Brubaker (2023) | Model the user as a steward with a defined role and permissions | Role selection at start ("I'm the executor / joint holder / helping family"); role-specific task list; shared view for co-executors |
| 2. Grief, attention and decisions | Stroebe & Schut (1999); Stroebe et al. (2007); Shear (2015); Lundorff et al. (2017); Ward et al. (2007); Saavedra Pérez et al. (2015); O'Connor & Arizmendi (2014); Sweller (1988); Mani et al. (2013) | Design for oscillating, interruptible attention, not incapacity | One decision per screen; autosave and "pick up where you left off"; no time-outs; setting for how the person who died is named and pictured |
| 3. Administrative burden and sludge | Towers et al. (2023); Towers & Reed (2025); UK Commission on Bereavement (2022); Marie Curie (2024); Which? (2021, 2025); Moynihan et al. (2015); Herd & Moynihan (2018); Sunstein (2019, 2022); FCA (2022) | Audit and remove learning and compliance costs | Upfront "what you'll need" checklist; upload once; live status with next dates per task; same case record by phone and in branch |
| 4. Regulated vulnerability | FCA (2021, 2022, 2025, 2026); British Bankers' Association (2016) | Treat FG21/1 and the Bereavement Principles as acceptance criteria | "Pay the funeral director" flow from the frozen account; warm handover to a named specialist; plain-language letters and screens |
| 5. Fraud and proportionate verification | Cifas (2020, 2025); FCA (2022); Hussain (2021); Latulipe et al. (2022); Barber et al. (2025) | Tiered verification, explained; legitimate helper role | Light checks to notify and freeze, strong checks to move money; "why we ask" line on every check; invite-a-helper; in-flow scam warnings |
| 6. Care, tone and calm | Waycott et al. (2015); OHID (2022); Chen et al. (2022); Randazzo & Ammari (2023); Randazzo et al. (2023); Hussain (2021); Weiser & Brown (1997); Friedman & Hendry (2019); Nielsen (1994, 2006); Norman (2013); Massimi et al. (2012); Getty et al. (2011); Sas & Whittaker (2013); Herron et al. (2017) | Calm by default, urgency by exception | No marketing or gamification; user-scheduled reminders; user-chosen wording; progressive disclosure of probate detail; human contact always one tap away |
| 7. Cross-organisation service | Shostack (1984); Bitner et al. (2008); Marie Curie (2024); Towers et al. (2023); Ministry of Justice (2026); FCA (2021) | Blueprint the whole service and the backstage | End-to-end map of who does what; prompts to use Tell Us Once and the Death Notification Service; one document store shared across bank teams |

---

## 4. Gaps in the literature this concept addresses

1. **No HCI study of bank-side death administration.** HCI's death research concentrates on memorialisation, social media and digital legacy (Doyle & Brubaker, 2023). The money, which is what most families must deal with first, is studied by sociologists (Towers et al., 2023; Towers & Reed, 2025) and charities, not by interaction designers. Practice has moved further: Settld and Leeds Building Society, for example, have redesigned parts of this journey with bereaved people (Three Hands case study, not one of the 60 sources). Last Things treats the financial journey as the primary design object.
2. **Stewardship has been applied to profiles, not to accounts.** The stewardship framing (Brubaker et al., 2014) has shaped social media but not banking, where roles such as executor, administrator and surviving joint holder carry legal weight. The concept tests whether role-based stewardship works for money.
3. **Grief psychology has not been translated into interaction design rules.** The cognition studies (Ward et al., 2007; Saavedra Pérez et al., 2015; O'Connor & Arizmendi, 2014) and the Dual Process Model have not been turned into concrete interface guidance. The concept proposes specific patterns (resumability, cue control, single decisions) and makes them testable.
4. **Regulation describes outcomes, not interfaces.** FG21/1 and the Consumer Duty say what good looks like but not how a screen should behave. The concept is a worked example of mapping guidance paragraphs to interface decisions.
5. **The verification trade-off is unquantified.** We found no recent public figure isolating deceased-identity fraud in the UK, and no study of how verification steps affect bereaved users. The concept makes the trade-off explicit (tiered checks) and flags it as the first thing to evaluate.
6. **Helpers are invisible.** Unofficial proxy research (Latulipe et al., 2022; Barber et al., 2025) stops at the point of death. The concept extends the helper role through bereavement.

Any of these could be a study in its own right. Because this case study does no primary research, each is stated as a design hypothesis to be tested, not a finding.

---

## 5. Key statistics

Only figures checked in the primary or near-primary source are listed. Base sizes are given where known.

| # | Statistic | Source and date |
|---|---|---|
| 1 | 570,988 deaths were registered in England and Wales in 2025 | ONS, death registration summary statistics, published 27 May 2026 |
| 2 | 61% of bereaved adults with administrative responsibilities had difficulty with at least one practical or administrative task after a death | UK Commission on Bereavement (2022), as reported in Marie Curie (2024) |
| 3 | Around four in ten executors said settling the deceased's finances with their bank took more than three months (807 Which? members who had settled affairs with a bank or financial provider; surveyed April 2025) | Which?, 7 August 2025 |
| 4 | One in five of those executors found settling with their bank "difficult" | Which?, 7 August 2025 |
| 5 | 28% of bereaved people involved in practical tasks said closing the deceased's accounts took at least seven months; 10% could not close them all within 12 months | Marie Curie (2024), citing Opinium poll of 2,500 recently bereaved people, November 2023 |
| 6 | On average, people had to contact 6.4 organisations after a death; 26% had to notify 10 or more | Marie Curie (2024), Opinium, November 2023 |
| 7 | 31% had to speak to five or more people at a single organisation | Marie Curie (2024), Opinium, November 2023 |
| 8 | 40% had to send at least five copies of the death certificate | Marie Curie (2024), Opinium, November 2023 |
| 9 | One in three kept receiving post addressed to the person who died after notifying firms | Marie Curie (2024), Opinium, November 2023 |
| 10 | 59% were unaware of the Tell Us Once service | Marie Curie (2024), Opinium, November 2023 |
| 11 | Probate grants took about 5 weeks (mean) from application in April to June 2026; stopped grants took 14 weeks against 2 weeks for those not stopped. These are probate grants only: letters of administration took about 22 weeks with a will and 10 without | Ministry of Justice, Family Court Statistics Quarterly, published 24 September 2026 |
| 12 | 92% of probate applications in April to June 2026 were made digitally; 44% of grants issued were personal (non-solicitor) applications | Ministry of Justice, 24 September 2026 |
| 13 | Probate cases taking over a year rose from 587 in 2020 to 1,371 in 2023 | Which?, 7 August 2025 (reported figure; primary HMCTS table not checked) |
| 14 | During the pandemic, 37% of executors whose bank process spanned the first lockdown waited more than three months, against 17% who finished before it (around 1,600 Which? members) | Which?, 15 February 2021 |
| 15 | Pooled prevalence of prolonged grief disorder among adults bereaved by non-violent death: 9.8% (95% CI 6.8–14.0) | Lundorff et al., 2017 (meta-analysis of 14 studies) |
| 16 | Gambling-related identity fraud rose 109% in January to June 2025, with criminals misusing the identities of deceased people among the tactics; over 118,000 identity fraud cases recorded in that period | Cifas, 5 August 2025 |

Note on the 682,196 figure: Marie Curie (2024) estimates that 682,196 people a year in the UK have difficulty with death administration. This combines the UK Commission's 61% with a separate 2023 poll and is a modelled estimate, not a count.

---

## 6. Pull-quotes for the case study page

All verbatim, each under 25 words.

1. "There isn't anyone here who does bereavement today. Come back tomorrow." (Customer told by bank staff, FCA FG21/1 poor-practice case study, 2021, p. 34)
2. "Consumers should not have to repeat information." (FCA, FG21/1, 2021, para 4.60, p. 37)
3. "All customers are at risk of becoming vulnerable" (FCA, FG21/1, 2021, para 2.5, p. 9)
4. "We expect firms to be able to justify and evidence the customer benefits of additional steps in customer journeys." (FCA, FG22/5 Consumer Duty guidance, 2022, para 9.21, p. 98)
5. "Dealing with someone's finances after a death should not mean a battle with paperwork." (Kate Tuckley, FCA, press release, 23 November 2026)
6. "So, yes, it's an endurance exercise." (Participant "Diana" on sending ID to different parts of one bank, Towers, Reed & Balazs, 2023, p. 6)
7. "It would be quite good if there was somewhere that just did everything" (Participant quoted in the title of Towers, Reed & Balazs, 2023)
8. "They wouldn't even say that they were sorry or have any compassion whatsoever." (Participant "Margaret", Towers, Reed & Balazs, 2023, p. 5)
9. "[T]here are forms to fill in that I just can't get my head around. It's like a foreign language to me." (UKCB respondent, Marie Curie, 2024, p. 4)
10. "Constantly chasing things up because they didn't happen in the time frame given." (UKCB respondent, Marie Curie, 2024, p. 5)
11. "We wasted hours and hours on hold, and got useless, disjointed replies to emails." (Which? member, Which?, 7 August 2025)
12. "[T]here may be a neurological correlate of complicated grief, but not of normal grief" (Saavedra Pérez et al., 2015, abstract, Conclusions)

---

## 7. References (APA 7th)

### Peer-reviewed papers and chapters

Barber, P., Soubutts, E., Knowles, B., & Singh, A. (2025). Beyond the "unofficial proxy": Navigating technology support for older adults' banking activities with close others. In *Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems* (pp. 1–16). ACM. https://doi.org/10.1145/3706598.3713160

Bitner, M. J., Ostrom, A. L., & Morgan, F. N. (2008). Service blueprinting: A practical technique for service innovation. *California Management Review, 50*(3), 66–94. https://doi.org/10.2307/41166446

Brubaker, J. R., & Callison-Burch, V. (2016). Legacy contact: Designing and implementing post-mortem stewardship at Facebook. In *Proceedings of the 2016 CHI Conference on Human Factors in Computing Systems* (pp. 2908–2919). ACM. https://doi.org/10.1145/2858036.2858254

Brubaker, J. R., Dombrowski, L. S., Gilbert, A. M., Kusumakaulika, N., & Hayes, G. R. (2014). Stewarding a legacy: Responsibilities and relationships in the management of post-mortem data. In *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems* (pp. 4157–4166). ACM. https://doi.org/10.1145/2556288.2557059

Brubaker, J. R., Hayes, G. R., & Dourish, P. (2013). Beyond the grave: Facebook as a site for the expansion of death and mourning. *The Information Society, 29*(3), 152–163. https://doi.org/10.1080/01972243.2013.777300

Chen, J. X., McDonald, A., Zou, Y., Tseng, E., Roundy, K. A., Tamersoy, A., Schaub, F., Ristenpart, T., & Dell, N. (2022). Trauma-informed computing: Towards safer technology experiences for all. In *Proceedings of the 2022 CHI Conference on Human Factors in Computing Systems* (pp. 1–20). ACM. https://doi.org/10.1145/3491102.3517475

Doyle, D. T., & Brubaker, J. R. (2023). Digital legacy: A systematic literature review. *Proceedings of the ACM on Human-Computer Interaction, 7*(CSCW2), 1–26. https://doi.org/10.1145/3610059

Gach, K. Z., & Brubaker, J. R. (2021). Getting your Facebook affairs in order: User expectations in post-mortem profile management. *Proceedings of the ACM on Human-Computer Interaction, 5*(CSCW1), 1–29. https://doi.org/10.1145/3449248

Getty, E., Cobb, J., Gabeler, M., Nelson, C., Weng, E., & Hancock, J. (2011). I said your name in an empty room: Grieving and continuing bonds on Facebook. In *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems* (pp. 997–1000). ACM. https://doi.org/10.1145/1978942.1979091

Gulotta, R., Odom, W., Forlizzi, J., & Faste, H. (2013). Digital artifacts as legacy: Exploring the lifespan and value of digital data. In *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems* (pp. 1813–1822). ACM. https://doi.org/10.1145/2470654.2466240

Herron, D., Moncur, W., & van den Hoven, E. (2017). Digital decoupling and disentangling: Towards design for romantic break up. In *Proceedings of the 2017 Conference on Designing Interactive Systems* (pp. 1175–1185). ACM. https://doi.org/10.1145/3064663.3064765

Latulipe, C., Dsouza, R., & Cumbers, M. (2022). Unofficial proxies: How close others help older adults with banking. In *Proceedings of the 2022 CHI Conference on Human Factors in Computing Systems* (pp. 1–13). ACM. https://doi.org/10.1145/3491102.3501845

Lundorff, M., Holmgren, H., Zachariae, R., Farver-Vestergaard, I., & O'Connor, M. (2017). Prevalence of prolonged grief disorder in adult bereavement: A systematic review and meta-analysis. *Journal of Affective Disorders, 212*, 138–149. https://doi.org/10.1016/j.jad.2017.01.030

Mani, A., Mullainathan, S., Shafir, E., & Zhao, J. (2013). Poverty impedes cognitive function. *Science, 341*(6149), 976–980. https://doi.org/10.1126/science.1238041

Massimi, M., & Baecker, R. M. (2010). A death in the family: Opportunities for designing technologies for the bereaved. In *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems* (pp. 1821–1830). ACM. https://doi.org/10.1145/1753326.1753600

Massimi, M., & Baecker, R. M. (2011). Dealing with death in design: Developing systems for the bereaved. In *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems* (pp. 1001–1010). ACM. https://doi.org/10.1145/1978942.1979092

Massimi, M., & Charise, A. (2009). Dying, death, and mortality: Towards thanatosensitivity in HCI. In *CHI '09 Extended Abstracts on Human Factors in Computing Systems* (pp. 2459–2468). ACM. https://doi.org/10.1145/1520340.1520349

Massimi, M., Dimond, J. P., & Le Dantec, C. A. (2012). Finding a new normal: The role of technology in life disruptions. In *Proceedings of the ACM 2012 Conference on Computer Supported Cooperative Work* (pp. 719–728). ACM. https://doi.org/10.1145/2145204.2145314

Massimi, M., Odom, W., Banks, R., & Kirk, D. (2011). Matters of life and death: Locating the end of life in lifespan-oriented HCI research. In *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems* (pp. 987–996). ACM. https://doi.org/10.1145/1978942.1979090

Moncur, W., Bikker, J., Kasket, E., & Troyer, J. (2012). From death to final disposition: Roles of technology in the post-mortem interval. In *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems* (pp. 531–540). ACM. https://doi.org/10.1145/2207676.2207750

Moynihan, D., Herd, P., & Harvey, H. (2015). Administrative burden: Learning, psychological, and compliance costs in citizen-state interactions. *Journal of Public Administration Research and Theory, 25*(1), 43–69. https://doi.org/10.1093/jopart/muu009

Nielsen, J. (1994). Enhancing the explanatory power of usability heuristics. In *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems* (pp. 152–158). ACM. https://doi.org/10.1145/191666.191729

O'Connor, M.-F., & Arizmendi, B. J. (2014). Neuropsychological correlates of complicated grief in older spousally bereaved adults. *The Journals of Gerontology, Series B: Psychological Sciences and Social Sciences, 69*(1), 12–18. https://doi.org/10.1093/geronb/gbt025

Odom, W., Banks, R., Kirk, D., Harper, R., Lindley, S., & Sellen, A. (2012). Technology heirlooms? Considerations for passing down and inheriting digital materials. In *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems* (pp. 337–346). ACM. https://doi.org/10.1145/2207676.2207723

Odom, W., Harper, R., Sellen, A., Kirk, D., & Banks, R. (2010). Passing on & putting to rest: Understanding bereavement in the context of interactive technologies. In *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems* (pp. 1831–1840). ACM. https://doi.org/10.1145/1753326.1753601

Randazzo, C., & Ammari, T. (2023). "If someone downvoted my posts—that'd be the end of the world": Designing safer online spaces for trauma survivors. In *Proceedings of the 2023 CHI Conference on Human Factors in Computing Systems* (pp. 1–18). ACM. https://doi.org/10.1145/3544548.3581453

Randazzo, C., Scott, C. F., Bellini, R., Ammari, T., DeVito, M. A., Semaan, B., & Andalibi, N. (2023). Trauma-informed design: A collaborative approach to building safer online spaces. In *Companion Publication of the 2023 Conference on Computer Supported Cooperative Work and Social Computing* (pp. 470–475). ACM. https://doi.org/10.1145/3584931.3611277

Saavedra Pérez, H. C., Ikram, M. A., Direk, N., Prigerson, H. G., Freak-Poli, R., Verhaaren, B. F. J., Hofman, A., Vernooij, M., & Tiemeier, H. (2015). Cognition, structural brain changes and complicated grief: A population-based study. *Psychological Medicine, 45*(7), 1389–1399. https://doi.org/10.1017/S0033291714002499

Sas, C., & Whittaker, S. (2013). Design for forgetting: Disposing of digital possessions after a breakup. In *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems* (pp. 1823–1832). ACM. https://doi.org/10.1145/2470654.2466241

Shear, M. K. (2015). Complicated grief. *New England Journal of Medicine, 372*(2), 153–160. https://doi.org/10.1056/NEJMcp1315618

Stroebe, M., & Schut, H. (1999). The dual process model of coping with bereavement: Rationale and description. *Death Studies, 23*(3), 197–224. https://doi.org/10.1080/074811899201046

Stroebe, M., Schut, H., & Stroebe, W. (2007). Health outcomes of bereavement. *The Lancet, 370*(9603), 1960–1973. https://doi.org/10.1016/S0140-6736(07)61816-9

Sunstein, C. R. (2019). Sludge and ordeals. *Duke Law Journal, 68*(8), 1843–1883. https://scholarship.law.duke.edu/dlj/vol68/iss8/6

Sunstein, C. R. (2022). Sludge audits. *Behavioural Public Policy, 6*(4), 654–673. https://doi.org/10.1017/bpp.2019.32

Sweller, J. (1988). Cognitive load during problem solving: Effects on learning. *Cognitive Science, 12*(2), 257–285. https://doi.org/10.1207/s15516709cog1202_4

Towers, L., & Reed, K. (2025). Capital of life *in* death: How bereaved individuals mobilise cultural and social capital in UK death administration. *The British Journal of Sociology, 76*(5), 1076–1086. https://doi.org/10.1111/1468-4446.70024

Towers, L., Reed, K., & Balazs, A. (2023). "It would be quite good if there was somewhere that just did everything": Perspectives on death administration following a bereavement. *Bereavement: Journal of Grief and Responses to Death, 2*. https://doi.org/10.54210/bj.2023.1114

Ward, L., Mathias, J. L., & Hitchings, S. E. (2007). Relationships between bereavement and cognitive functioning in older adults. *Gerontology, 53*(6), 362–372. https://doi.org/10.1159/000104787

Waycott, J., Wadley, G., Schutt, S., Stabolidis, A., & Lederman, R. (2015). The challenge of technology research in sensitive settings: Case studies in "sensitive HCI". In *Proceedings of the Annual Meeting of the Australian Special Interest Group for Computer Human Interaction (OzCHI '15)* (pp. 240–249). ACM. https://doi.org/10.1145/2838739.2838773

Weiser, M., & Brown, J. S. (1997). The coming age of calm technology. In P. J. Denning & R. M. Metcalfe (Eds.), *Beyond calculation: The next fifty years of computing* (pp. 75–85). Springer. https://doi.org/10.1007/978-1-4612-0685-9_6

### Books and practitioner articles

Friedman, B., & Hendry, D. G. (2019). *Value sensitive design: Shaping technology with moral imagination*. MIT Press. https://doi.org/10.7551/mitpress/7585.001.0001

Herd, P., & Moynihan, D. P. (2018). *Administrative burden: Policymaking by other means*. Russell Sage Foundation. https://doi.org/10.7758/9781610448789

Norman, D. A. (2013). *The design of everyday things* (Revised and expanded ed.). Basic Books.

Shostack, G. L. (1984). Designing services that deliver. *Harvard Business Review, 62*(1), 133–139.

### Regulator, government and official statistics

Financial Conduct Authority. (2021). *Guidance for firms on the fair treatment of vulnerable customers* (FG21/1). https://www.fca.org.uk/publication/finalised-guidance/fg21-1.pdf

Financial Conduct Authority. (2022). *Final non-Handbook guidance for firms on the Consumer Duty* (FG22/5). https://www.fca.org.uk/publication/finalised-guidance/fg22-5.pdf

Financial Conduct Authority. (2025). *Retail banks' treatment of customers in vulnerable circumstances multi-firm review: Good practice and areas for improvement*. https://www.fca.org.uk/publications/multi-firm-reviews/retail-banks-treatment-customers-vulnerable-circumstances-multi-firm-review

Financial Conduct Authority. (2026, November 23). *Bereaved families need support, not a battle with paperwork* [Press release]. https://www.fca.org.uk/news/press-releases/bereaved-families-need-support-not-battle-paperwork

Ministry of Justice. (2026, September 24). *Family Court Statistics Quarterly: April to June 2026*. GOV.UK. https://www.gov.uk/government/statistics/family-court-statistics-quarterly-april-to-june-2026/family-court-statistics-quarterly-april-to-june-2026

Office for Health Improvement and Disparities. (2022, November 2). *Working definition of trauma-informed practice*. GOV.UK. https://www.gov.uk/government/publications/working-definition-of-trauma-informed-practice

Office for National Statistics. (2026, May 27). *Death registration summary statistics, England and Wales: 2025*. https://www.ons.gov.uk/peoplepopulationandcommunity/birthsdeathsandmarriages/deaths/bulletins/deathregistrationsummarystatisticsenglandandwales/2025

### Charity, consumer, industry and practitioner sources

British Bankers' Association. (2016). *Bereavement principles* [Industry code; reported in "New banking code will ease the burden of grieving families"]. The Gazette. https://www.thegazette.co.uk/all-notices/content/100668

Cifas. (2020, May 7). *Cifas weekly coronavirus scam update: Callous fraudsters prey on bereaved families*. https://www.cifas.org.uk/newsroom/cifas-weekly-coronavirus-scam-update-07-05-2020

Cifas. (2025, August 5). *AI fuels surge in identity fraud, as people sell their personal information: Fraudscape six-month report*. https://www.cifas.org.uk/newsroom/fraudscape-2025-6monthupdate

Hussain, H. (2021, June 30). *Trauma-informed design: Understanding trauma and healing*. UX Magazine. https://uxmag.com/articles/trauma-informed-design-understanding-trauma-and-healing

Marie Curie. (2024). *Making "sadmin" simple: Policy briefing*. https://www.mariecurie.org.uk/document/making-sadmin-simple

Nielsen, J. (2006, December 3). *Progressive disclosure*. Nielsen Norman Group. https://www.nngroup.com/articles/progressive-disclosure/

UK Commission on Bereavement. (2022). *Bereavement is everyone's business: Full report*. https://bereavementcommission.org.uk/ukcb-findings

Which? (2021, February 15). *Banks failing bereaved families as coronavirus hits services*. https://www.which.co.uk/news/article/banks-failing-bereaved-families-as-coronavirus-hits-services-a43p22J7x0ss

Which? (2025, August 7). *Probate unpacked: Executors reveal the challenges they've faced when dealing with banks* (H. Lanyon). https://www.which.co.uk/news/article/probate-unpacked-one-in-five-find-settling-loved-ones-affairs-difficult-aUnzn5p0ShvK
