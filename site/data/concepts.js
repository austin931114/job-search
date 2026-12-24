// The cheat sheet (read.html): which concepts belong to which topic, and which checked sentences each of them shows. Chosen by hand.
// Each area has a file of its own in data/concepts/, which calls add(area, { topics, lines, cards, titles, heads, short, forms, drop, rows }). This file explains the
// fields and says which areas a round is about.
// These files hold choices. A fact is corrected where it stands (data/t/, data/interview/), and the sheet shows the new text. There are two
// exceptions, which are written here: the short lines of the 15 min version (lines), and the short cells of the tables (rows). Names are written
// here too (name, full, titles, heads, forms). site/concepts.js puts the pieces together and explains them. tests/concepts-test.js fails when a pointer names nothing, when such a cell holds a number, a command or a
// word that its source does not have, or when a name is an interview question.
//
// areas   The areas (ids in data/subjects.js) that a round is about. A sheet divides its words over them, by the reports on their topics.
//         A technical round and a test show technical areas only, a recruiter call and a final round the others.
// own     Areas, topics and texts that are about the interview itself, so that advice for it is what there is to know.
// candidates  Words and texts in which a candidate is nobody at an interview: a passage that a search finds, or a server in an election.
// topics  The concepts of a topic (its id in data/subjects.js), the most basic one first: the first ones become Must know. A concept
//         may stand in several topics, also of other areas. Then it counts more, and it is shown once: in a topic of its own area when the plan has one.
// basic   What everybody has to know who is asked about an area, also when no report names a topic with it: { area, ids, asked }. These concepts are
//         in every version, each in a topic that has it. asked: only when a report names a topic of the area.
// business  What a recruiter call and a final round (rounds) are about besides the person. all: how to find out what the business of an employer is.
//         jobs: the market of the job, unless the plan has a topic of these areas already. A new job needs a line there. From research/41, which counts the industries of the
//         saved postings: most of the employers sell software.
// lines   The concept in one short line, for the 15 min version: { dns: 'Turns a name into an IP address' }. 12 words at most. Its source is what
//         the concept says in the longer versions: after a correction there, read the line again. The file with the line says which area is the
//         concept's own (home).
// cards   What a concept shows. Without a card, a concept is a word of data/t/ with that id: its short, more, ex and vs.
//           what, how, ex, vs   other sentences for that part. "1-2" or "2": these sentences of the word's own field. "test:1": of another
//                               field. "tcp.vs:1", "network#dns.deep:2/1", "gi-vo-loop.points:2": of another word, text or section of the
//                               study guide (read in site/concepts.js names their fields). "principles.list:3": the third of the 16 Leadership
//                               Principles in data/workstyles.js. "-": nothing fits, so this part stays out below Full. The test lists these gaps. "+" in front, as in "+short": this sentence comes one version later than its part.
//           not                 the thing it is taken for: "Not the same as UDP". Without it, the label is "Don't confuse".
//           name, full          when the word's own name does not fit
//           texts               the checked texts that Full adds, with their charts, tables, steps, faults and commands
//           also                smaller words that Full adds at the end
//           only                the jobs (ids in data/paths.js) or the rounds whose plans have the concept, when it is about them alone
// capital Words of data/t/ that start with a small letter there and are no command: on the sheet, where they are names in a list, with a capital one.
// titles  Other headings for texts whose title is a question or something that a customer says.
// heads   Plain names for paragraphs of the texts that start with a question, and for the columns of their tables: { 'Why two kinds of keys?': 'Two kinds of keys' }. The question pages show
//         the question, and the sheet the name. "-" leaves the paragraph out, because it is advice for an interview.
// short   Words whose short form the sentences of the area use and none of its concepts explains. The first time one stands on a sheet,
//         its long form follows in brackets: "an EC2 (Amazon Elastic Compute Cloud) instance".
// forms   Long forms that no word of data/t/ has, each with the place where it stands: { LVM: ['logical volume manager', 'linux#lvm.what:1'] }.
//         Where no text has it either, the place is the address of a page that has it. Those in forms.all below mean the same in every area.
//         What an area says itself comes first.
// drop    Sentences that never show here, because they are advice for an interview and not knowledge. What says so by its words (ADVICE in
//         site/concepts.js) stays out by itself.
// skip    Texts of a topic that the sheet leaves out, because they are no knowledge to read: a list of one person's applications or dates,
//         or a text that is only about how a round runs.
// rows    The lines of the tables, by table (facts, commands, pairs), and those of the facts by group: ports, codes, addresses, limits. A
//         line is [version, concept, left, right, where it stands], or [version, concept, left, where it stands] to show that sentence or
//         the second cell of that row, or [version, concept, row of a table]. The version is the first one that may show the line. A line
//         is read alone, so its left cell says what it is about: "Xid 79" and not "79".
window.CONCEPTS = {
  areas: {
    tech: 'net linux web aws ship db data ai code design dc trouble customer pm buying biz industry',
    test: 'net linux web aws ship db data ai code design dc trouble customer pm buying biz industry screens',
    recruiter: 'talk hire biz industry market',
    'final': 'talk hire customer biz industry market'
  },
  own: 'talk hire screens hr-data support#p-plain',
  candidates: 'aieng#b-embed aieng#r-index aieng#r-rerank aieng#d-recsys aieng#d-towers aieng#d-rank aieng#d-serve two-tower-model ndcg am-recsys aieng#b-sampling coding#reconcile gdb-legacy analytics#pr-notest gdb-crm gdb-ipaas-flows pm-sysdesign ginf-access ghr-employee-privacy ' +
    'temperature time-to-fill time-to-hire raft-consensus pay-transparency vendor-management-system duplicate-submission similarity-check',
  capital: 'measure filter-context absolute-reference power sample-ratio-mismatch unit-economics user-story win-rate pipeline-coverage forecast-category ' +
    'stage-conversion weighted-pipeline sales-velocity survivorship-rule validation-rule sandbox required-field record-owner upsert account-hierarchy ' +
    'territory speed-to-lead round-robin quota-attainment ramp-time operating-model golden-case fill-rate intent-signal lead-scoring enrichment-waterfall ' +
    'gate-review color-team four-party interchange roll-rate model-risk first-party-fraud third-party-fraud document-verification step-up-verification ' +
    'sanctions-screening fraud-label device-intelligence first-payment-default de-identification value-based-care small-cell margin-of-error combined-ratio ' +
    'net-charge-off synthetic-identity payment-stablecoin rltc neocloud minimum-demand-charge capacity-auction take-or-pay medical-loss-ratio ' +
    'prior-authorization risk-adjustment saas-gross-margin usage-pricing outcome-pricing seat-compression data-processing-agreement fiscal-year ' +
    'continuing-resolution outcome-measure book-to-bill remediation-sla third-party-risk ssp dsp header-bidding ad-fill-rate reporting-discrepancy ' +
    'guaranteed-maximum-price design-build look-ahead-schedule recovery-schedule critical-chain iframe goroutine',
  basic: [
    { area: 'net', ids: 'ip-address subnet cidr port tcp udp dns tls http load-balancer nat firewall ipsec-vpn cdn' },
    { area: 'aws', ids: 'region availability-zone ec2 s3 ebs rds', asked: true }
  ],
  business: {
    rounds: 'recruiter final', areas: 'industry market', all: 'ind-how',
    jobs: {
      'aws-support': 'ind-dc', 'it-gov': 'ind-gov', support: 'ind-saas', devops: 'ind-saas', 'dc-tech': 'ind-dc', solutions: 'ind-saas', fde: 'ind-saas', implementation: 'ind-saas', gtm: 'ind-saas',
      'analytics-eng': 'ind-saas', 'data-analyst': 'ind-gov ind-fin', 'data-eng': 'ind-saas', 'data-sci': 'ind-fin', 'ml-eng': 'ind-saas', 'ai-eng': 'ind-saas', swe: 'ind-saas', bizops: 'ind-saas', controls: 'ind-build',
      procure: 'ind-dc', logistics: 'ind-dc', ie: 'ind-dc', 'dc-capacity': 'ind-dc', 'dc-ops': 'ind-dc'
    }
  },
  topics: {}, home: {}, lines: {}, cards: {}, titles: {}, heads: {}, short: {}, drop: '', skip: '', rows: { facts: {}, commands: [], pairs: [] },
  forms: {
    all: {
      // on the site
      SLA: ['service level agreement', 'sol-cs.trap:1'], CRM: ['customer relationship management', 'design#crm.what:1'],
      REST: ['Representational State Transfer', 'rest-api.short:1'], PO: ['purchase order', 'purchase-order.short:1'],
      RFI: ['request for information', 'request-for-information.short:1'], RFP: ['request for proposal', 'request-for-proposal.short:1'],
      RFQ: ['request for quotation', 'request-for-quotation.short:1'], SOW: ['statement of work', 'statement-of-work.short:1'],
      PDU: ['power distribution unit', 'pdu.short:1'], UPS: ['uninterruptible power supply', 'ups.short:1'], RPP: ['remote power panel', 'rpp.short:1'],
      DIMM: ['dual inline memory module', 'dimm.short:1'], ARR: ['annual recurring revenue', 'arr.short:1'],
      GRR: ['gross revenue retention', 'grr.short:1'], DB: ['database', 'rds.short:1'], TLS: ['Transport Layer Security', 'tls.short:1'],
      CI: ['continuous integration', 'ci-cd.short:1'], BI: ['business intelligence', 'power-bi.short:1'],
      IDIQ: ['indefinite-delivery, indefinite-quantity', 'idiq.short:1'], MPC: ['multi-party computation', 'mpc-wallet.short:1'],
      DDP: ['delivered duty paid', 'gi-tx-vat.points:4'], DAP: ['delivered at place', 'gi-tx-vat.points:4'], JSONL: ['JSON Lines', 'coding#etl.checks:1'],
      ELB: ['Elastic Load Balancing', 'load-balancer.more:1'],
      AZ: ['Availability Zone', 'availability-zone.short'], ORM: ['object-relational mapper', 'coding#apibuild.more:3'],
      KEV: ['Known Exploited Vulnerabilities', 'kev.short'], XSS: ['cross-site scripting', 'xss.short'], OIDC: ['OpenID Connect', 'devops#cisecret.what:2'],
      CORS: ['cross-origin resource sharing', 'web#web-cors.what:2'], VBA: ['Visual Basic for Applications', 'revops#sheettest.more:7'],
      LLM: ['large language model', 'foundation-model.short:1'], RPC: ['remote procedure call', 'json-rpc.short'],
      TP: ['true positives', 'confusion-matrix.short:1'], FP: ['false positives', 'confusion-matrix.short:1'], FN: ['false negatives', 'confusion-matrix.short:1'],
      MRR: ['monthly recurring revenue', 'arr.more:1'], VM: ['virtual machine', 'linux#container.points:1'], SSD: ['solid-state drive', 'drive.short:1'],
      MLR: ['medical loss ratio', 'medical-loss-ratio.short'], CPT: ['Current Procedural Terminology', 'cpt-code.short'], HL7: ['Health Level Seven', 'hl7-v2.short'],
      DRG: ['Diagnosis Related Group', 'ms-drg.short'], SSN: ['Social Security number', 'synthetic-identity.short:2'],
      SQS: ['Simple Queue Service', 'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html'], CHIP: ['Children\'s Health Insurance Program', 'industry#hc-data.table:8'],
      // machines and software
      GPU: ['graphics processing unit', 'https://aws.amazon.com/what-is/gpu/'],
      HTTPS: ['Hypertext Transfer Protocol Secure', 'https://developer.mozilla.org/en-US/docs/Glossary/HTTPS'],
      SSL: ['Secure Sockets Layer', 'https://www.rfc-editor.org/rfc/rfc6101.txt'],
      SOAP: ['Simple Object Access Protocol', 'https://www.w3.org/TR/2000/NOTE-SOAP-20000508/'],
      EFS: ['Elastic File System', 'https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html'],
      EMR: ['Elastic MapReduce', 'https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-what-is-emr.html'],
      CDK: ['Cloud Development Kit', 'https://docs.aws.amazon.com/cdk/v2/guide/home.html'],
      EKS: ['Amazon Elastic Kubernetes Service', 'https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html'],
      HDD: ['hard disk drive', 'https://csrc.nist.gov/glossary/term/hard_disk_drive'],
      SOC: ['System and Organization Controls', 'https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2'],
      OS: ['operating system', 'https://csrc.nist.gov/glossary/term/operating_system'],
      UI: ['user interface', 'https://developer.mozilla.org/en-US/docs/Glossary/UI'],
      IDE: ['integrated development environment', 'https://aws.amazon.com/what-is/ide/'],
      CLI: ['command line interface', 'https://aws.amazon.com/what-is/cli/'],
      HAR: ['HTTP Archive', 'https://developer.chrome.com/docs/devtools/network/reference'],
      HLS: ['HTTP Live Streaming', 'https://www.rfc-editor.org/rfc/rfc8216.html'],
      RDMA: ['remote direct memory access', 'https://www.rfc-editor.org/rfc/rfc5040.txt'],
      GA4: ['Google Analytics 4', 'https://support.google.com/analytics/answer/11583528'],
      DAX: ['Data Analysis Expressions', 'https://learn.microsoft.com/en-us/dax/dax-overview'],
      RNN: ['recurrent neural network', 'https://www.tensorflow.org/guide/keras/working_with_rnns'],
      LSTM: ['long short-term memory network', 'https://keras.io/api/layers/recurrent_layers/lstm/'],
      MAE: ['mean absolute error', 'https://otexts.com/fpp3/accuracy.html'],
      MTTR: ['mean time to resolve', 'https://www.atlassian.com/incident-management/kpis/common-metrics'],
      FEA: ['finite element analysis', 'https://www.ansys.com/simulation-topics/what-is-finite-element-analysis'],
      WCAG: ['Web Content Accessibility Guidelines', 'https://www.w3.org/WAI/standards-guidelines/wcag/'],
      PII: ['personally identifiable information', 'https://csrc.nist.gov/glossary/term/personally_identifiable_information'],
      HVAC: ['heating, ventilation and air conditioning', 'https://www.epa.gov/iaq-schools/heating-ventilation-and-air-conditioning-systems-part-indoor-air-quality-design-tools'],
      // the delivery terms of the ICC
      EXW: ['ex works', 'https://www.trade.gov/know-your-incoterms'], FCA: ['free carrier', 'https://www.trade.gov/know-your-incoterms'],
      FAS: ['free alongside ship', 'https://www.trade.gov/know-your-incoterms'], FOB: ['free on board', 'https://www.trade.gov/know-your-incoterms'],
      CFR: ['cost and freight', 'https://www.trade.gov/know-your-incoterms'],
      CIF: ['cost, insurance and freight', 'https://www.trade.gov/know-your-incoterms'],
      // offices and bodies
      NIST: ['National Institute of Standards and Technology', 'https://www.nist.gov/'],
      CISA: ['Cybersecurity and Infrastructure Security Agency', 'https://www.cisa.gov/about'], IRS: ['Internal Revenue Service', 'https://www.irs.gov/'],
      FTC: ['Federal Trade Commission', 'https://www.federalregister.gov/agencies/federal-trade-commission'],
      FDA: ['Food and Drug Administration', 'https://www.fda.gov/about-fda'],
      SEC: ['Securities and Exchange Commission', 'https://www.investor.gov/introduction-investing/investing-basics/role-sec'],
      FDIC: ['Federal Deposit Insurance Corporation', 'https://www.federalregister.gov/agencies/federal-deposit-insurance-corporation'],
      NCUA: ['National Credit Union Administration', 'https://ncua.gov/about-ncua'],
      OCC: ['Office of the Comptroller of the Currency', 'ghr-fraud-types.deep:1/2'],
      OSHA: ['Occupational Safety and Health Administration', 'https://www.osha.gov/aboutosha'],
      NOAA: ['National Oceanic and Atmospheric Administration', 'https://www.noaa.gov/about-our-agency'],
      USGS: ['US Geological Survey', 'https://www.usgs.gov/about/about-us'], NIH: ['National Institutes of Health', 'https://www.nih.gov/about-nih'],
      CFTC: ['Commodity Futures Trading Commission', 'https://www.cftc.gov/About/AboutTheCommission'],
      FINRA: ['Financial Industry Regulatory Authority', 'https://www.finra.org/about'],
      PMI: ['Project Management Institute', 'https://www.pmi.org/about'],
      IETF: ['Internet Engineering Task Force', 'https://www.ietf.org/about/introduction/'],
      ISO: ['International Organization for Standardization', 'https://csrc.nist.gov/glossary/term/iso'],
      IEC: ['International Electrotechnical Commission', 'https://csrc.nist.gov/glossary/term/iec'],
      ICC: ['International Chamber of Commerce', 'https://iccwbo.org/about-icc-2/'],
      CPA: ['certified public accountant', 'https://nasba.org/licensure/whatisacpa/']
    }
  },
  // What one file adds. An area can have several files.
  add: function (area, x) {
    var all = this, k;
    function into(to, from) { for (k in from) to[k] = from[k]; }
    for (k in x.lines) all.home[k] = area;
    into(all.topics, x.topics); into(all.lines, x.lines); into(all.cards, x.cards); into(all.titles, x.titles); into(all.heads, x.heads);
    all.short[area] = (all.short[area] || '') + ' ' + (x.short || '');
    into(all.forms[area] = all.forms[area] || {}, x.forms);
    all.drop += ' ' + (x.drop || '');
    all.skip += ' ' + (x.skip || '');
    for (k in x.rows.facts) all.rows.facts[k] = (all.rows.facts[k] || []).concat(x.rows.facts[k]);
    ['commands', 'pairs'].forEach(function (t) { all.rows[t] = all.rows[t].concat(x.rows[t] || []); });
  }
};
