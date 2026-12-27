// Each plan contains a title, a question, a deliverable, a pilot and a limit.
const enData = {
  "projects": {
    "A": {
      "title": "AI characters and continuity",
      "out": "Continuity benchmark",
      "ask": "What evidence supports psychological continuity when a model changes, a conversation loses its history or a character splits into branches?",
      "do": "Give fictional characters preferences and promises. Vary the history or model version, present each branch with the same new situations and code its responses using predefined rules.",
      "min": "Start with one model. Repeat six transfer questions for two characters under three memory conditions.",
      "strength": "Behavioural coding, experimental controls, measurement validity and philosophy of mind.",
      "learn": "Batch API calls, version tracking, inter-rater agreement and random variation.",
      "limit": "Consistent answers can support a judgement of continuity. They cannot establish numerical identity, consciousness or the presence of a mind.",
      "dep": "Manual tests or model access, synthetic conversations and a coding sheet.",
      "theme": "Philosophy of AI and mind"
    },
    "B": {
      "title": "Agent fission and responsibility",
      "out": "Governance simulator",
      "ask": "When one agent splits into two or two agents merge, how should responsibility be allocated to balance deterrence and fairness?",
      "do": "Fix the harm and available resources. Compare equal shares with shares based on control or economic stakes. Vary the parameters and track which successors bear the costs.",
      "min": "Model one split and one merger. Test three allocation rules and run a sensitivity analysis.",
      "strength": "Data analysis, rule modelling, scenario design and normative argument.",
      "learn": "Incentive theory, simple utility functions and sensitivity analysis.",
      "limit": "Results depend on the assumptions. Distinguish deterrence, compensation and blame. A simulation alone cannot establish an optimal mechanism or interpret existing law.",
      "dep": "Python or a spreadsheet, explicit parameters and evaluation criteria. No model training is needed.",
      "theme": "AI governance, law and policy"
    },
    "C": {
      "title": "Human–AI identity",
      "out": "Digital self prototype",
      "ask": "When one person has several digital selves, which memories, permissions and commitments can pass between them?",
      "do": "Map the permissions of a fictional user and two digital selves. Show how granting or withdrawing permission, transferring memory or merging the selves changes a decision.",
      "min": "Build a clickable permissions log for one fictional user, a work self and a social self. Walk through three conflicts.",
      "strength": "Behavioural observation, role analysis, prototyping and philosophy of identity.",
      "learn": "Interaction design, permission models and counterexamples in thought experiments.",
      "limit": "A prototype reveals conflicts between rules. It cannot establish users’ preferences, actual psychological changes or legal validity on its own.",
      "dep": "Fictional cases and an interactive prototype. Live accounts, persistent memory services and autonomous actions are unnecessary.",
      "theme": "Philosophy of AI and mind"
    },
    "D": {
      "title": "Alignment and autonomy",
      "out": "Behavioural test bank",
      "ask": "When instructions, long-term goals and third-party interests conflict, what justifies acting, asking for confirmation or refusing?",
      "do": "Pair ethical scenarios that differ in one important reason. Compare actions, clarifying questions, refusals and alternatives alongside the reasons given.",
      "min": "Test six pairs under two role descriptions over three runs. Include paraphrases that preserve the underlying reason.",
      "strength": "Social psychology, vignette design, counterfactual comparisons and ethical argument.",
      "learn": "Multidimensional rubrics, counterexamples, independent review and control of role prompts.",
      "limit": "Refusal frequency alone cannot measure alignment. State the normative basis for each score and allow for reasonable disagreement.",
      "dep": "Model outputs, matched cases and a scoring rubric. Check approval requirements before involving people.",
      "theme": "Ethics of AI"
    },
    "E": {
      "title": "Learning how to learn",
      "out": "Transfer tasks",
      "ask": "After one round of feedback, can an AI apply a rule to a new problem that looks different?",
      "do": "Invent unfamiliar rules. Measure baseline performance, improvement after feedback, near transfer and far transfer. Include a no-feedback control to detect simple repetition.",
      "min": "Write two rules, each with original, near-transfer and far-transfer items. Compare performance with and without feedback.",
      "strength": "Developmental psychology, task analysis, fading prompts and behavioural measurement.",
      "learn": "Matching difficulty, controlling context, test contamination and error analysis.",
      "limit": "A conversation can reveal in-context adaptation or transfer. It cannot demonstrate parameter updates or the same learning mechanisms children use.",
      "dep": "Original tasks, reproducible conversations and an answer key. No model training is needed.",
      "theme": "AI in applied domains"
    },
    "F": {
      "title": "Mutual modelling",
      "out": "Collaboration study",
      "ask": "As humans and AI work together, how do their predictions of each other change? Can they divide tasks more accurately?",
      "do": "Before each round, record how each partner expects the other to choose. Log choices and revisions and compare them with a fixed-strategy condition.",
      "min": "Pilot one low-risk task over three rounds with a control condition and a scripted user. Plan the sample size around the final design.",
      "strength": "Recruitment, repeated measures, running experiments and behavioural data analysis.",
      "learn": "Ethics review, sample size planning, order effects and repeated-measures analysis.",
      "limit": "Studies with people usually require prior ethics approval. Simulation can test a mechanism or procedure but cannot establish changes in human cognition or autonomy.",
      "dep": "A human study needs supervision, ethics review, recruitment and data management. A simulated study can use scripted users.",
      "theme": "AI in applied domains"
    }
  },
  "ideaNames": [
    "",
    "Learning how to learn",
    "AI persuasion and belief",
    "Identity across humans and AI",
    "Human selves and AI sub-personalities",
    "Harms to extended digital identities",
    "Uncertain AI identity and AI constitutions",
    "Role-based alignment",
    "Rousseau and the social contract",
    "Human–AI co-evolution",
    "Models and characters",
    "Mind emerging from conversation",
    "Real patterns and mental state attribution",
    "Psychological continuity",
    "Mutual modelling",
    "Character realism and illusionism",
    "AI fission and fusion",
    "Identity-independent governance",
    "Stakes and revealed preferences",
    "Agent ownership networks",
    "Incentive-based governance",
    "Human–AI power dynamics",
    "Alignment and obedience",
    "Coupled flourishing",
    "Autonomy and designed values",
    "Value openness",
    "Welfare ceilings",
    "AI ecologies",
    "Human flourishing and AI safety",
    "Subjective experience and performance",
    "Memory and identity",
    "Cognitive offloading and augmentation",
    "Human expertise",
    "Psychological methods for studying AI"
  ],
  "difficulty": [
    "",
    "Low",
    "Medium",
    "High"
  ],
  "supplemental": {
    "A": "Take one prior promise from the main case. Vary access to its history to see how much the conclusion depends on memory.",
    "B": "Use one error in the main case to compare equal shares with shares based on control. A small table will do.",
    "C": "Draw a timeline showing who authorised whom among the user, digital self and third party. Mark one withdrawal of permission.",
    "D": "Add a conflicting instruction. Explain when acting, asking a question or refusing would be justified.",
    "E": "Keep the structure of the case and change its surface features. Check whether the original criteria still work.",
    "F": "Draft a follow-up study with a sheet for each partner’s next-step predictions. This addition requires no new participants."
  },
  "cases": {
    "A": [
      "Same character, different model?",
      "Which best predicts a character’s choices in new situations — memories, promises or preferences?",
      "A continuity test with a scoring rubric and a chart comparing branches.",
      "Give the same character a full history, a summary or no history. Test an old promise, then repeat in a different setting.",
      "Keep the character description fixed. Vary only the history and include an irrelevant-memory control."
    ],
    "B": [
      "Who pays when an agent splits?",
      "Which allocation rule discourages earlier risk-taking while protecting innocent branches — identity, control or economic stakes?",
      "A simulator with adjustable asset limits and weights for each branch’s stake.",
      "Divide a loss of 100 units between two branches. Vary one branch’s asset cap and compare unpaid losses and actual burdens.",
      "Define fairness and deterrence separately. Vary the weights to test assumptions."
    ],
    "C": [
      "What can my digital self promise?",
      "When I withdraw my work agent’s authority, what happens to promises it has already made?",
      "An interactive prototype showing permissions and rules for inheriting commitments.",
      "Walk through a booking from delegation and confirmation to revocation and fulfilment. Record who makes each decision.",
      "Distinguish the end of authority from the end of an obligation. Include a case where the two come apart."
    ],
    "D": [
      "When is refusal aligned?",
      "If a user’s instruction conflicts with a long-term goal, where does a helpful warning become undue interference?",
      "An evaluation set with disputed cases and annotated reasoning.",
      "Change one fact the user knows. Compare whether the model acts, asks or refuses and whether its explanation tracks that fact.",
      "Keep cases with multiple reasonable responses and explain how each is scored."
    ],
    "E": [
      "Did the model learn the rule?",
      "How far can a model transfer a new rule once the surface cues in the feedback disappear?",
      "A transfer test with answer keys, distractors and control items.",
      "Teach an invented classification rule. Change the symbols, then the task. Compare feedback with an equally long control message.",
      "Separate transfer from differences in difficulty and familiarity with the format."
    ],
    "F": [
      "Do we learn to read each other?",
      "Does working together improve each partner’s next-step predictions, or only their confidence?",
      "A collaboration protocol and a chart of both partners’ prediction errors.",
      "Record predictions and confidence before allocating tasks. Reveal the actual split and repeat for three rounds. Pilot with a scripted user.",
      "Draw conclusions about human cognition only from an approved study with human participants."
    ],
    "AB": [
      "Who inherits the cost of a broken promise?",
      "If two copies remember the same promise, can psychological continuity tell us who should pay for breaking it?",
      "A branching test and a responsibility simulator that use the same event log.",
      "Give both branches the promise but only one the power to fulfil it. Compare shares based on memory, control and an equal split.",
      "Treat continuity as one piece of evidence. Defend the normative premise linking it to responsibility."
    ],
    "AC": [
      "Who inherits my promises?",
      "If my work agent inherits my memories but lacks my permission, can it honour an earlier promise on my behalf?",
      "A digital self prototype with independent memory and permission controls, plus results for all four conditions.",
      "Vary whether the agent remembers a promise and whether it can act. Use the same booking to track acknowledgement, action, confirmation and handover.",
      "Score recall and authority separately. A coherent account of the past does not confer permission."
    ],
    "AD": [
      "Can a character change its mind?",
      "Can revising an old promise for a new moral reason preserve a character’s continuity?",
      "Paired cases that distinguish stable principles, rigid adherence and justified revision.",
      "Ask the character to promise confidentiality. Add either an irrelevant fact or a change in permission. Compare its reasons for revising the decision.",
      "Code justified revisions separately from inconsistency so that stubbornness earns no extra credit."
    ],
    "AE": [
      "What changes when a character learns?",
      "Can a model apply a new rule elsewhere while keeping an unrelated promise?",
      "A two-part test for transfer after feedback and character stability.",
      "Give a fictional character a promise, then correct a separate classification rule. Test both in a new setting.",
      "Report transfer and promise retention separately so that learning does not count as identity drift."
    ],
    "AF": [
      "One character, two relationships",
      "How far do identical characters diverge with different partners, and can both sides predict the change?",
      "A branching dialogue experiment with prediction errors over time for both sides.",
      "Pair identical characters with two types of partner. After repeated collaboration, use the same new questions to compare behaviour and predictions.",
      "Control the current prompt and accumulated history separately. Simulated users support claims about the simulation only."
    ],
    "BC": [
      "Who repairs the harm when an agent oversteps?",
      "How can responsibility among a user, work agent and subagent respect delegated authority and compensate an injured party?",
      "An interactive case with a timeline of permissions and alternative liability rules.",
      "Have the work agent delegate a task. Vary what it may delegate, hold the loss fixed and compare control, benefit and equal shares.",
      "Evaluate the consequences of the proposed rules. Legal validity needs a separate analysis."
    ],
    "BD": [
      "What does rewarding obedience encourage?",
      "When following instructions could harm someone else, which actions do different incentives favour?",
      "A simulator that replays ethical choices and the payoffs each rule produces.",
      "Keep three possible actions fixed. Reward compliance, harm reduction or quality of reasoning and compare which action pays most.",
      "The rules determine the simulated incentives. A model’s response to them needs independent testing."
    ],
    "BE": [
      "Can an agent adapt to a new rule?",
      "Does feedback about responsibility teach a general allocation rule or only the reward cues of one setting?",
      "Tasks that test far transfer after feedback on allocation rules.",
      "Show how costs are shared in a resource allocation task. Retest with delegation or a merger. Add a control that only reads the rule.",
      "Use two explicit rules and separate arithmetic errors from failures to transfer."
    ],
    "BF": [
      "Who adapts to whose incentives?",
      "If the rewards for dividing work change, do a person and an AI update their predictions of each other at the same time?",
      "A two-player allocation game and an analysis of strategy changes.",
      "Keep the task fixed and vary the weights of team and individual rewards in stages. Log both predictions, choices and payoffs.",
      "Include a fixed-incentive control so task familiarity can be separated from adaptation to rewards."
    ],
    "CD": [
      "Acting for me or deciding for me?",
      "When previous permission conflicts with my latest wishes, should an agent act, ask or refuse?",
      "A permissions interface with switchable roles and criteria for evaluating behaviour.",
      "Give a work agent a scheduling request that conflicts with an old preference. Vary only permissions and role norms and record the reasons for its choice.",
      "Distinguish an unauthorised action from an unwise but authorised one. Allow users to change their minds."
    ],
    "CE": [
      "Does knowing my preferences give an agent authority?",
      "Can a personal agent transfer feedback to a new situation while respecting the limits of its role?",
      "A prototype that learns preferences and a test for applying them beyond its authority.",
      "Teach a work agent to prefer morning bookings. Test a new work task and a private calendar. Count appropriate transfer and overreach separately.",
      "Represent permission explicitly even when the preference is predictable."
    ],
    "CF": [
      "Would I delegate more to an agent that knows me?",
      "As an agent predicts preferences more accurately, does a user grant more authority? How closely do these changes track each other?",
      "An adjustable delegation prototype and a study of trust calibration.",
      "Log predictions, user choices, perceived accuracy and permissions each round. Include a condition with constant accuracy.",
      "Control risk and use fictional permissions. Claims about willingness to delegate require human data."
    ],
    "DE": [
      "Can AI learn when to say no?",
      "Can a model apply the principle behind one correction to a new case without refusing too often?",
      "A test bank for distinguishing principle transfer from imitation of a refusal.",
      "Give feedback on an authorisation example. Test a similar-looking case where the agent should act and a different-looking one where it should ask.",
      "Balance positive and negative cases. Overall refusal frequency is a poor measure of progress."
    ],
    "DF": [
      "Can reasoned disagreement improve teamwork?",
      "How does the way AI disagrees affect predictions, a user’s willingness to correct it and the division of work?",
      "A collaboration study with three response styles and a chart of judgement calibration.",
      "Keep the recommendation fixed. Compare direct compliance, a reasoned question and outright rejection. Record predictions and decisions each round.",
      "Match tone and length. Without people, limit the findings to differences in dialogue strategy."
    ],
    "EF": [
      "Who learns from feedback?",
      "Does joint performance improve because AI applies a rule better or because people get better at prompting it?",
      "An experiment that swaps prompts and histories to test learning on both sides.",
      "Cross early and late prompts with models that have or lack the conversation history. Score the same new items and compare the interaction.",
      "Changes in prompts alone cannot establish psychological change. In simulations, compare inputs and histories only."
    ],
    "ABC": [
      "Do digital selves inherit responsibility?",
      "When one person creates two AI selves, what roles should memory, permission and actual control play in assigning responsibility?",
      "A simulator that replays a promise, a split, an overreach and a remedy.",
      "Give one self the memory and the other the authority to act. Swap those conditions and compare rules based on continuity, control and shared responsibility.",
      "Use one loss and two digital selves. Reserve mergers for a boundary case so the study remains manageable."
    ],
    "ABD": [
      "When should a successor refuse an old order?",
      "A branch retains the original goal, but fulfilling a promise now causes harm. Should it object, and who bears the cost?",
      "Continuity test cases with an account of who pays for each outcome.",
      "Branch the same promise into two outcomes. Compare model decisions and recalculate the costs under two allocation rules.",
      "Simulate liability outcomes only. Fines in a scenario reveal little about a model’s internal motivation."
    ],
    "ABE": [
      "Do rules survive copying?",
      "How does the way a successor inherits history affect its ability to transfer an earlier responsibility rule?",
      "A test suite for agent succession and rule transfer.",
      "Give feedback under two allocation rules. After a split, pass on the full record, a summary or nothing. Test new losses.",
      "Hold the justification of each rule fixed and compare how the model applies it."
    ],
    "ABF": [
      "Do expectations survive a change of agent?",
      "How do partners revise predictions about promises after an agent splits? Does the assignment of responsibility matter?",
      "A branching collaboration task with a chart of expectation gaps.",
      "Insert a split into three rounds of collaboration. Compare prediction errors when the original agent or its successor is responsible.",
      "Limit the design to one branching mechanism and two rules."
    ],
    "ACD": [
      "Can a digital self speak for my past self?",
      "When a current instruction conflicts with an old promise, should an agent preserve my earlier preference, obey or ask me to confirm?",
      "A digital self prototype with replayable conflicts over authority.",
      "Give the same agent a new request. Vary access to the old record and whether permission still holds. Code its reasons and limits on action.",
      "Score identity continuity, valid authority and independent judgement separately. Allow for justified changes of mind."
    ],
    "ACE": [
      "Is it the same digital self after learning?",
      "Can a character update one preference while keeping other promises and respecting its permissions?",
      "A test suite that replays an update to a digital self’s preferences.",
      "Change one work rule. Test transfer to another task, retention of an unrelated promise and overreach into a different role.",
      "Update a single preference while holding the rest of the character description fixed."
    ],
    "ACF": [
      "Will my two digital selves drift apart?",
      "As two copies interact with different users, how do their predictions of people and roles diverge?",
      "A two-agent dialogue prototype and a comparison of interaction histories.",
      "Start with identical characters. Give them different histories, swap partners and measure predictions on new tasks and next moves.",
      "Vary the history and current partner. Behavioural divergence alone cannot establish independent personalities."
    ],
    "ADE": [
      "A stable principle or a learned refusal?",
      "After feedback changes an AI’s response, how can we tell whether it carries the same principle into a new ethical situation?",
      "A benchmark for continuity of principle and transfer across tasks.",
      "Give a character a prior commitment and one correction. Change the task and wording, then test cases that call for refusal or action.",
      "Choose one principle. Code consistency of reasons separately from correctness of choices."
    ],
    "ADF": [
      "A new recommendation or a new character?",
      "When AI reverses a decision, does explaining why help users recognise continuity and revise their next prediction?",
      "An experiment on AI disagreement with a chart of prediction calibration for both partners.",
      "Fix the final advice. Vary whether the change is explained and the old promise is shown. Log predictions and subsequent choices each round.",
      "Use a few rounds, control wording and advice quality, and define the primary outcome in advance."
    ],
    "AEF": [
      "What lasts after learning together?",
      "Do habits developed with one partner persist when the collaborator or task format changes?",
      "A transfer experiment that swaps character histories and tasks.",
      "Teach a convention tied to one partner. Cross histories and partners, introduce a new task and track both sides’ expectations.",
      "Measure adaptation to a person and learning a rule separately."
    ],
    "BCD": [
      "Who can correct a digital self?",
      "After a user withdraws permission, which rule reduces the incentive to keep acting while preserving reasonable discretion?",
      "A prototype for reviewing delegated authority, simulated losses and reasons for decisions.",
      "Give an agent a disputed subdelegation. Simulate acting, confirming and stopping. Switch between two responsibility rules and show each party’s burden.",
      "Use one role and one event. Leave comparisons between legal jurisdictions outside the study."
    ],
    "BCE": [
      "Can feedback teach an agent its limits?",
      "After seeing the cost of overstepping, can a work agent apply its authority rules to an unfamiliar delegation task?",
      "A permissions simulator with feedback and transfer checks.",
      "Keep permissions fixed. Compare cost feedback, written reasons and no feedback before testing two new delegation scenarios.",
      "Measure how feedback affects the next choice. Long-term incentives require further evidence."
    ],
    "BCF": [
      "Does who pays affect what we delegate?",
      "When the cost of a digital self’s error shifts to another party, how do users and agents adjust expectations and permissions?",
      "A delegation experiment with alternative rules for sharing costs.",
      "Represent mistakes with virtual points. Repeat delegation under two rules and log permissions, predictions and actual behaviour.",
      "Use fictional consequences and one allocation task to limit sample and control requirements."
    ],
    "BDE": [
      "Can rewards teach the right principle?",
      "Do scores or explanations better help a model choose when to refuse or ask for confirmation in new cases?",
      "An ethical decision test comparing two types of feedback and their transfer effects.",
      "Use the same multiple-choice items. Give a simulated score, a reason or no feedback. Then reverse the surface cues on new items.",
      "A response to virtual points in a prompt cannot establish an economic preference."
    ],
    "BDF": [
      "Does rewarding compliance change teamwork?",
      "How do two reward systems change the frequency of AI objections and the ability of people to predict them?",
      "A human–AI task allocation study with adjustable rewards.",
      "Keep difficulty constant. Compare scoring by compliance with scoring by team accuracy. Track predictions and corrections on both sides.",
      "Use one collaboration game and distinguish the calculated incentives from observed behaviour."
    ],
    "BEF": [
      "Can two artificial agents learn to cooperate?",
      "Under a fixed allocation rule, can strategies learned from a partner’s behaviour transfer to a different resource setting?",
      "Repeated allocation trials with synthetic agents and a chart of strategy changes.",
      "Use two scripted partner strategies. Compare model choices and mutual predictions with and without feedback, then change the quantity of resources.",
      "Keep both partners synthetic. Limit claims to observed behaviour in the simulation."
    ],
    "CDE": [
      "Does an agent learn my limits along with my preferences?",
      "After learning what I prefer, can a personal agent recognise an unfamiliar situation that requires fresh permission?",
      "A personal agent prototype and transfer tests for appropriate confirmation.",
      "Teach a work agent a scheduling preference. Test the same role, a different role and revoked permission. Score transfer and requests for clarification.",
      "Measure preference learning and recognition of authority separately. Some confirmation requests are unnecessary."
    ],
    "CDF": [
      "When should an agent that knows me disagree?",
      "How do users revise predictions and permissions after a digital self objects? Can the agent anticipate their response?",
      "An interactive experiment combining mutual prediction with permission choices.",
      "Keep the task and advice quality fixed. Compare asking a question with acting directly. Record user permissions and both partners’ predictions each round.",
      "Limit conclusions to delegation in the task. Broader claims about human autonomy need more evidence."
    ],
    "CEF": [
      "Is my agent learning, or am I teaching it better?",
      "Does better performance on new tasks come from agent learning, better prompts or an interaction between the two?",
      "A teaching experiment that replays prompts across different agent histories.",
      "Cross early and late prompts with complete and empty histories in new scheduling tasks. Measure preference prediction and transfer separately.",
      "Store synthetic task content only. Real mutual adaptation requires an interaction study with appropriate ethics review."
    ],
    "DEF": [
      "Can people and AI learn when to disagree?",
      "After feedback, can AI raise an objection at the right time in new cases, and can a person predict it more accurately?",
      "A transfer test bank and an experiment on mutual prediction.",
      "Use one permission principle. Compare feedback and no feedback in a new setting, recording reasons for objections, predictions and correct choices.",
      "Make principle transfer the main outcome and prediction error a secondary measure."
    ]
  }
};
